"use client";

import { useEffect } from "react";
import { setupGsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion";

/**
 * Motion for the portfolio (renders nothing).
 * - ≥1024px, fine pointer, motion allowed: pin the section and translate the
 *   track horizontally with scroll (scrub). Keyboard focus inside a card
 *   scrolls the page to the matching position so it is always visible.
 * - Otherwise: native horizontal scroll with snap (CSS).
 */
export function CompaniesTrack() {
  useEffect(() => {
    const gsap = setupGsap();
    const section = document.getElementById("companies")!;
    const pin = section.querySelector<HTMLElement>("[data-pin]")!;
    const viewport = section.querySelector<HTMLElement>("[data-viewport]")!;
    const track = section.querySelector<HTMLElement>("[data-track]")!;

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


    // fonts can change layout widths: refresh once they settle
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
