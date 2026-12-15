"use client";

import { useEffect } from "react";
import { setupGsap, ScrollTrigger, prefersReducedMotion, onReady } from "@/lib/motion";

/**
 * Site-wide scroll motion, driven by data attributes so section components
 * stay declarative (server components, no motion code inside them).
 *
 *   data-reveal            heading: split into words, masked slide-up on enter
 *   data-reveal-hover      …and words shift weight on hover
 *   data-fade              fade + 16px rise on enter (batched)
 *   data-tree              connectors draw and nodes appear in data-tree-order
 *   data-magnetic          element drifts toward the pointer (fine pointers)
 *   data-bg-shift          section background crossfades from the previous
 *                          section's colour into its own as it enters
 *
 * Reduced motion: nothing is hidden, nothing moves.
 * Initial hidden states are applied here (never in CSS), so content is always
 * visible without JavaScript.
 */
export function MotionController() {
  useEffect(() => {
    const gsap = setupGsap();
    const reduced = prefersReducedMotion();
    const cleanups: (() => void)[] = [];
    const ctx = gsap.context(() => {});

    if (reduced) return;

    ctx.add(() => {
      // ── Split headings into masked words ──────────────────────────────
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (!el.dataset.split) {
          if (/^H[1-6]$/.test(el.tagName)) el.setAttribute("aria-label", el.textContent?.replace(/\s+/g, " ").trim() ?? "");
          splitWords(el);
          el.dataset.split = "1";
        }
        const words = el.querySelectorAll(".rv-word");
        gsap.set(words, { yPercent: 110 });
        gsap.to(words, {
          yPercent: 0,
          duration: 0.8,
          stagger: 0.025,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      // ── Fades ─────────────────────────────────────────────────────────
      const fades = gsap.utils.toArray<HTMLElement>("[data-fade]");
      gsap.set(fades, { opacity: 0, y: 16 });
      ScrollTrigger.batch(fades, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, stagger: 0.05 }),
      });

      // ── Trees: connectors draw in, nodes appear, in data-tree-order ───────
      document.querySelectorAll<HTMLElement>("[data-tree]").forEach((tree) => {
        const items = [...tree.querySelectorAll<HTMLElement>("[data-tree-order]")].filter((el) => el.offsetParent !== null);
        const orders = [...new Set(items.map((el) => Number(el.dataset.treeOrder)))].sort((a, b) => a - b);
        const tl = gsap.timeline({ paused: true });
        orders.forEach((o) => {
          const group = items.filter((el) => Number(el.dataset.treeOrder) === o);
          group.forEach((el) => {
            const line = el.dataset.treeLine;
            if (line === "y") gsap.set(el, { scaleY: 0, transformOrigin: "50% 0%" });
            else if (line === "x") gsap.set(el, { scaleX: 0, transformOrigin: "50% 50%" });
            else if (line === "x-left") gsap.set(el, { scaleX: 0, transformOrigin: "0% 50%" });
            else gsap.set(el, { opacity: 0, y: 14 });
          });
          const isLine = !!group[0].dataset.treeLine;
          tl.to(group, isLine ? { scaleX: 1, scaleY: 1, duration: 0.35, ease: "power2.inOut" } : { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, isLine ? ">-0.15" : ">-0.1");
        });
        ScrollTrigger.create({ trigger: tree, start: "top 78%", once: true, onEnter: () => tl.play() });
      });

      // ── Background crossfade into navy sections ───────────────────────
      document.querySelectorAll<HTMLElement>("[data-bg-shift]").forEach((sec) => {
        const prev = sec.previousElementSibling as HTMLElement | null;
        if (!prev) return;
        const to = getComputedStyle(sec).backgroundColor;
        const from = getComputedStyle(prev).backgroundColor;
        if (to === from) return;
        gsap.fromTo(
          sec,
          { backgroundColor: from },
          {
            backgroundColor: to,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { trigger: sec, start: "top 95%", end: "top 35%", scrub: true },
          },
        );
      });
    });

    // ── Magnetic elements (fine pointers only) ────────────────────────────
    if (matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const strength = Number(el.dataset.magnetic) || 0.28;
        const xTo = gsap.quickTo(el, "x", { duration: 0.9, ease: "swiss" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.9, ease: "swiss" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * strength);
          yTo((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    // fonts and the preloader change layout: recompute trigger positions
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const off = onReady(() => ScrollTrigger.refresh());

    return () => {
      off();
      cleanups.forEach((f) => f());
      ctx.revert();
    };
  }, []);

  return null;
}

/** Wrap every word of every text node in <span.rv-mask><span.rv-word>. */
function splitWords(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  const hover = root.hasAttribute("data-reveal-hover");
  texts.forEach((t) => {
    const parts = (t.textContent ?? "").split(/(\s+)/);
    const frag = document.createDocumentFragment();
    parts.forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(" "));
        return;
      }
      const mask = document.createElement("span");
      mask.className = "rv-mask";
      mask.setAttribute("aria-hidden", "true");
      const word = document.createElement("span");
      word.className = hover ? "rv-word rv-word--hover" : "rv-word";
      word.textContent = part;
      mask.appendChild(word);
      frag.appendChild(mask);
    });
    t.replaceWith(frag);
  });
}
