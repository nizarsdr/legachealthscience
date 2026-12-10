"use client";

import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/brand/Mark";
import { setupGsap, markReady, prefersReducedMotion } from "@/lib/motion";

const KEY = "lhs-intro";

/**
 * Preloader (≤ 1.8s, first visit only).
 * 1. A hairline draws across the screen while the mark builds from its strokes
 *    and a tabular counter runs to 100.
 * 2. The navy panel splits like a shutter to reveal the hero.
 * Repeat visits and reduced motion skip it: the inline head script adds
 * `.no-intro` to <html> before paint, so it never flashes.
 */
export function Preloader({ label }: { label: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("no-intro") || prefersReducedMotion()) {
      markReady();
      setDone(true);
      return;
    }
    const gsap = setupGsap();
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const counter = { v: 0 };
    const out = q("[data-count]")[0] as HTMLElement;

    const lenis = (window as Window & { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();

    const tl = gsap.timeline({
      defaults: { ease: "swiss" },
      onComplete: () => {
        try { localStorage.setItem(KEY, "1"); } catch {}
        (window as Window & { __lenis?: { start(): void } }).__lenis?.start();
        setDone(true);
      },
    });
    tl.to(q("[data-line]"), { scaleX: 1, duration: 1.05, ease: "power2.inOut" }, 0)
      .to(counter, { v: 100, duration: 1.05, ease: "power2.inOut", onUpdate: () => (out.textContent = String(Math.round(counter.v)).padStart(3, "0")) }, 0)
      .to(q("[data-stroke]"), { strokeDashoffset: 0, duration: 0.9, stagger: 0.05, ease: "power2.inOut" }, 0.05)
      .to(q("[data-fill]"), { opacity: 1, duration: 0.4 }, 0.8)
      .to(q("[data-meta]"), { opacity: 0, duration: 0.3 }, 1.05)
      .add(() => markReady(), 1.2)
      .to(q("[data-half='top']"), { yPercent: -100, duration: 0.65, ease: "power3.inOut" }, 1.12)
      .to(q("[data-half='bottom']"), { yPercent: 100, duration: 0.65, ease: "power3.inOut" }, 1.12)
      .to(q("[data-center]"), { opacity: 0, duration: 0.25 }, 1.12);

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="preloader fixed inset-0 z-[200] text-white" aria-hidden>
      <div data-half="top" className="absolute inset-x-0 top-0 h-1/2 bg-[#141c2b]" />
      <div data-half="bottom" className="absolute inset-x-0 bottom-0 h-1/2 bg-[#141c2b]" />
      <div data-center className="absolute inset-0">
        <span data-line className="absolute left-0 right-0 top-1/2 h-px origin-left scale-x-0 bg-white/60" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#141c2b] p-5">
          <Mark size={64} />
        </div>
        <div data-meta className="wrap absolute inset-x-0 top-[calc(50%+18px)] flex justify-between t-mono text-white/60">
          <span>{label}</span>
          <span data-count className="tnum">000</span>
        </div>
      </div>
    </div>
  );
}
