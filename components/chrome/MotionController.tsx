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
 *   data-magnetic          element drifts toward the pointer (fine pointers)
 *   data-count-to="n"      tabular count-up on enter
 *   data-draw="x|y"        hairline scales in along x or y (inside data-draw-group)
 *   data-draw-path         SVG paths stroke-draw on enter
 *   data-timeline          line scrubs with scroll, [data-tl-node] light up
 *   data-bg-shift          section background crossfades from the previous
 *                          section's colour into its own as it enters
 *
 * Reduced motion: nothing is hidden, nothing moves; counters show final values.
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
          duration: 1.2,
          stagger: 0.035,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      // ── Fades ─────────────────────────────────────────────────────────
      const fades = gsap.utils.toArray<HTMLElement>("[data-fade]");
      gsap.set(fades, { opacity: 0, y: 16 });
      ScrollTrigger.batch(fades, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08 }),
      });

      // ── Counters ──────────────────────────────────────────────────────
      document.querySelectorAll<HTMLElement>("[data-count-to]").forEach((el) => {
        const to = Number(el.dataset.countTo);
        const suffix = el.dataset.suffix ?? "";
        const o = { v: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(o, {
          v: to,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => (el.textContent = `${Math.round(o.v)}${suffix}`),
        });
      });

      // ── Structure diagram: hairlines draw, nodes appear in sequence ────
      document.querySelectorAll<HTMLElement>("[data-draw-group]").forEach((group) => {
        const steps = group.querySelectorAll<HTMLElement>("[data-draw], [data-draw-node]");
        steps.forEach((s) => {
          if (s.dataset.draw === "x") gsap.set(s, { scaleX: 0, transformOrigin: "center" });
          else if (s.dataset.draw === "y") gsap.set(s, { scaleY: 0, transformOrigin: "top" });
          else gsap.set(s, { opacity: 0, y: 10 });
        });
        const tl = gsap.timeline({ scrollTrigger: { trigger: group, start: "top 72%", once: true } });
        steps.forEach((s) => {
          const order = Number(s.dataset.step ?? 0) * 0.32;
          if (s.dataset.draw === "x") tl.to(s, { scaleX: 1, duration: 1 }, order);
          else if (s.dataset.draw === "y") tl.to(s, { scaleY: 1, duration: 0.8 }, order);
          else tl.to(s, { opacity: 1, y: 0, duration: 0.9 }, order);
        });
      });

      // ── SVG stroke drawing (charts, glyphs) ───────────────────────────
      document.querySelectorAll<SVGSVGElement>("[data-draw-path]").forEach((svg) => {
        const shapes = svg.querySelectorAll<SVGGeometryElement>("path, circle, ellipse, rect, polyline, line, polygon");
        shapes.forEach((s) => {
          if (s.getAttribute("fill") && s.getAttribute("fill") !== "none") return;
          s.setAttribute("pathLength", "1");
          s.style.strokeDasharray = "1";
          s.style.strokeDashoffset = "1";
        });
        gsap.to(shapes, {
          strokeDashoffset: 0,
          duration: 1.4,
          stagger: 0.06,
          ease: "power2.inOut",
          scrollTrigger: { trigger: svg, start: "top 85%", once: true },
        });
      });

      // ── Timeline: line scrubs, nodes light as it passes ───────────────
      document.querySelectorAll<HTMLElement>("[data-timeline]").forEach((tlEl) => {
        const line = tlEl.querySelector<HTMLElement>("[data-tl-line]");
        const nodes = [...tlEl.querySelectorAll<HTMLElement>("[data-tl-node]")];
        if (!line) return;
        const vertical = () => getComputedStyle(line).width === "1px";
        gsap.set(line, { transformOrigin: "left top" });
        ScrollTrigger.create({
          trigger: tlEl,
          start: "top 78%",
          end: () => (vertical() ? "bottom 60%" : "top 30%"),
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (st) => {
            const p = st.progress;
            gsap.set(line, vertical() ? { scaleY: p, scaleX: 1 } : { scaleX: p, scaleY: 1 });
            nodes.forEach((n, i) => n.classList.toggle("is-lit", p >= i / Math.max(1, nodes.length - 1) - 0.001 && p > 0.02));
          },
        });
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
