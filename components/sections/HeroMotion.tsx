"use client";

import { useEffect, useRef } from "react";
import { setupGsap, onReady, prefersReducedMotion } from "@/lib/motion";

/**
 * Client half of the hero:
 * - lazily boots the WebGL helix after first paint (idle callback), never under
 *   reduced motion; the static SVG poster stays as fallback and cross-fades out
 * - runs the entrance once the preloader opens: masked line slide-up for the
 *   headline, then fades for the descriptor and meta rows
 */
export function HeroMotion() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const gsap = setupGsap();
    const reduced = prefersReducedMotion();
    const hero = document.getElementById("top")!;
    const lines = hero.querySelectorAll("[data-hero-line] > span");
    const fades = hero.querySelectorAll("[data-hero-fade]");

    const offReady = onReady(() => {
      if (reduced) {
        gsap.set(lines, { yPercent: 0, y: 0 });
        gsap.fromTo(fades, { opacity: 0 }, { opacity: 1, duration: 0.6 });
        return;
      }
      gsap.fromTo(lines, { yPercent: 105, y: 0 }, { yPercent: 0, y: 0, duration: 1.3, stagger: 0.12 });
      gsap.fromTo(fades, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08, delay: 0.45 });
    });

    let dispose: (() => void) | undefined;
    let cancelled = false;
    if (!reduced && canvas.current) {
      const boot = () =>
        import("@/components/gl/helix").then(({ createHelix }) => {
          if (cancelled || !canvas.current) return;
          try {
            dispose = createHelix(canvas.current, {
              scrollTarget: hero,
              onFirstFrame: () => {
                canvas.current!.style.opacity = "1";
                hero.querySelector<HTMLElement>("[data-hero-poster]")?.style.setProperty("opacity", "0");
              },
            });
          } catch {
            /* WebGL unavailable: keep the static poster */
          }
        });
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) w.requestIdleCallback(boot, { timeout: 1200 });
      else setTimeout(boot, 300);
    }

    return () => {
      cancelled = true;
      offReady();
      dispose?.();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[1400ms] [transition-timing-function:var(--ease-swiss)]"
    />
  );
}
