"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Hairline-bordered cursor follower. Fine pointers only, off under reduced motion.
 * Grows over interactive elements. mix-blend-difference keeps it visible on
 * both white and navy surfaces without a second colour.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    const r = ring.current!;
    const d = dot.current!;
    document.documentElement.classList.add("has-cursor");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, scale = 1, ts = 1, raf = 0, shown = false;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        rx = x; ry = y;
        r.style.opacity = d.style.opacity = "1";
      }
      const interactive = (e.target as HTMLElement).closest("a, button, select, input, textarea, [data-cursor]");
      ts = interactive ? 2.2 : 1;
    };
    const leave = () => {
      shown = false;
      r.style.opacity = d.style.opacity = "0";
    };
    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      scale += (ts - scale) * 0.12;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
      d.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95] h-8 w-8 rounded-full border border-white opacity-0 mix-blend-difference transition-opacity duration-500" style={{ borderWidth: 1 }} />
      <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95] h-[3px] w-[3px] rounded-full bg-white opacity-0 mix-blend-difference transition-opacity duration-500" />
    </>
  );
}
