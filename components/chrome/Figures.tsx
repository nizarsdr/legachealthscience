"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Mounts the site-wide particle field (components/gl/field.ts) after first
 * paint. Under reduced motion the figures still appear in their slots, but
 * nothing spins, breathes or travels between sections.
 */
export function Figures() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const boot = () =>
      import("@/components/gl/field").then(({ createField }) => {
        if (cancelled || !canvas.current) return;
        try {
          dispose = createField(canvas.current, { reduced: prefersReducedMotion() });
        } catch {
          /* WebGL unavailable: slots stay empty */
        }
      });
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(boot, { timeout: 2000 });
    else setTimeout(boot, 600);
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);
  return <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-[20] h-full w-full" />;
}
