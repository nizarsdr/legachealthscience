import type { Content } from "@/content";
import { HelixStatic } from "@/components/ui/HelixStatic";
import { HeroMotion } from "./HeroMotion";

/**
 * 01 Hero: full viewport. Headline, one sentence, one quiet line.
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
        <h1 id="hero-title" className="t-display">
          {h.headline.map((line) => (
            <span key={line} data-hero-line className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span className="block">{line}</span>
            </span>
          ))}
        </h1>
        <div className="grid12 mt-10 md:mt-14 gap-y-6 items-end">
          <p data-hero-fade className="t-lead muted col-span-12 md:col-span-6 lg:col-span-4 max-w-[40ch]">
            {h.descriptor}
          </p>
          <p data-hero-fade className="t-label muted col-span-12 md:col-span-6 lg:col-start-9 lg:col-span-4 md:text-right">
            {h.meta}
          </p>
        </div>
      </div>
    </section>
  );
}
