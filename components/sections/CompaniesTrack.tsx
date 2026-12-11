"use client";

import { useEffect } from "react";
import { setupGsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion";

/**
 * Motion for the portfolio (renders nothing).
 * - ≥1024px, fine pointer, motion allowed: pin the section and translate the
 *   track horizontally with scroll (scrub). Keyboard focus inside a card
 *   scrolls the page to the matching position so it is always visible.
 * - Otherwise: native horizontal scroll with snap (CSS) and the counter /
 *   progress bar follow the scroll position.
 * - Cards tilt up to 4° toward the pointer (fine pointers only).
 */
export function CompaniesTrack() {
  useEffect(() => {
    const gsap = setupGsap();
    const section = document.getElementById("companies")!;
    const pin = section.querySelector<HTMLElement>("[data-pin]")!;
    const viewport = section.querySelector<HTMLElement>("[data-viewport]")!;
    const track = section.querySelector<HTMLElement>("[data-track]")!;
    const cards = [...section.querySelectorAll<HTMLElement>("[data-card]")];
    const counter = section.querySelector<HTMLElement>("[data-counter]")!;
    const progress = section.querySelector<HTMLElement>("[data-progress]")!;
    const n = cards.length;

    const setMeta = (p: number) => {
      progress.style.transform = `scaleX(${p})`;
      counter.textContent = String(Math.min(n, Math.floor(p * (n - 0.001)) + 1)).padStart(2, "0");
    };

    const mm = gsap.matchMedia();
    const reduced = prefersReducedMotion();

    // ── Desktop: pinned horizontal scroll ───────────────────────────────
    mm.add("(min-width: 1024px) and (pointer: fine)", () => {
      if (reduced) return;
      section.classList.add("is-pinned");
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: pin,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (st) => setMeta(st.progress),
        },
      });

      // keep keyboard focus in view: map card offset → scroll position
      const onFocus = (e: FocusEvent) => {
        const wrap = (e.target as HTMLElement).closest<HTMLElement>("[data-card-wrap]");
        const st = tween.scrollTrigger;
        if (!wrap || !st) return;
        const d = distance();
        const x = Math.min(d, Math.max(0, wrap.offsetLeft - viewport.clientWidth * 0.1));
        const y = st.start + (d ? x / d : 0) * (st.end - st.start);
        const lenis = (window as Window & { __lenis?: { scrollTo(y: number, o?: object): void } }).__lenis;
        if (lenis) lenis.scrollTo(y, { immediate: true });
        else window.scrollTo(0, y);
      };
      track.addEventListener("focusin", onFocus);

      return () => {
        section.classList.remove("is-pinned");
        track.removeEventListener("focusin", onFocus);
      };
    });

    // ── Touch / narrow / reduced: native scroll drives the meta row ─────
    mm.add("(max-width: 1023px), (pointer: coarse), (prefers-reduced-motion: reduce)", () => {
      const onScroll = () => {
        const max = viewport.scrollWidth - viewport.clientWidth;
        setMeta(max > 0 ? viewport.scrollLeft / max : 0);
      };
      viewport.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => viewport.removeEventListener("scroll", onScroll);
    });

    // ── 3D tilt (fine pointers, motion allowed) ─────────────────────────
    const cleanups: (() => void)[] = [];
    if (!reduced && matchMedia("(pointer: fine)").matches) {
      cards.forEach((card) => {
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(card, { rotateY: px * 8, rotateX: -py * 6, duration: 0.8, overwrite: "auto" });
        };
        const leave = () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: 1.2, overwrite: "auto" });
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        });
      });
    }

    // fonts can change layout widths: refresh once they settle
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      mm.revert();
      cleanups.forEach((f) => f());
    };
  }, []);

  return null;
}
