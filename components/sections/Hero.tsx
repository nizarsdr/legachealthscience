import type { Content } from "@/content";
import { HelixStatic } from "@/components/ui/HelixStatic";
import { HeroMotion } from "./HeroMotion";

/**
 * Hero: who we are in one line, what we do in one sentence, where to go next.
 * Static SVG helix poster (LCP-safe, reduced-motion fallback); <HeroMotion>
 * lazily mounts the WebGL helix and runs the entrance.
 */
export function Hero({ c }: { c: Content }) {
  const h = c.hero;
  return (
    <section id="top" aria-labelledby="hero-title" className="relative min-h-[100svh] overflow-hidden bg-[var(--bg)]">
      <div data-hero-poster className="absolute inset-x-0 top-[calc(var(--nav-h)+84px)] pointer-events-none transition-opacity duration-[1400ms]" aria-hidden>
        <HelixStatic className="w-[160%] md:w-full max-w-none -ml-[30%] md:ml-0 text-[var(--fg)] opacity-40" />
      </div>
      <HeroMotion />

      <div className="wrap relative flex min-h-[100svh] flex-col justify-end pb-14 md:pb-20 pt-[calc(var(--nav-h)+56px)]">
        <p data-hero-fade className="t-label muted mb-6 md:mb-8">{h.label}</p>
        <h1 id="hero-title" className="t-display">
          {h.headline.map((line) => (
            <span key={line} data-hero-line className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span className="block">{line}</span>
            </span>
          ))}
        </h1>
        <div className="grid12 mt-10 md:mt-12 gap-y-8 items-end">
          <p data-hero-fade className="t-lead muted col-span-12 md:col-span-7 lg:col-span-5 max-w-[44ch]">
            {h.descriptor}
          </p>
          <div data-hero-fade className="col-span-12 md:col-span-5 lg:col-start-8 lg:col-span-5 flex flex-wrap items-center gap-x-8 gap-y-4 md:justify-end">
            <a href="#companies" className="btn" data-magnetic>
              {h.cta.primary}
            </a>
            <a href="#contact" className="link-wipe t-label">
              {h.cta.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
