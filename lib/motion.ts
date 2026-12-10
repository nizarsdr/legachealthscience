/**
 * Motion constants and helpers. One source of truth for easing and timing.
 * Easing: cubic-bezier(0.22, 1, 0.36, 1). Durations 0.8–1.4s. Nothing bouncy.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

let registered = false;
export function setupGsap() {
  if (registered || typeof window === "undefined") return gsap;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create("swiss", "0.22,1,0.36,1");
  gsap.defaults({ ease: "swiss", duration: 1.1 });
  registered = true;
  return gsap;
}

export const EASE = "swiss";
export const DUR = { short: 0.8, base: 1.1, long: 1.4 } as const;

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Fired once the preloader has opened (or immediately if it is skipped). */
export const READY_EVENT = "lhs:ready";
export function onReady(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const w = window as Window & { __lhsReady?: boolean };
  if (w.__lhsReady) {
    cb();
    return () => {};
  }
  window.addEventListener(READY_EVENT, cb, { once: true });
  return () => window.removeEventListener(READY_EVENT, cb);
}
export function markReady() {
  const w = window as Window & { __lhsReady?: boolean };
  if (w.__lhsReady) return;
  w.__lhsReady = true;
  window.dispatchEvent(new Event(READY_EVENT));
}

export { gsap, ScrollTrigger };
