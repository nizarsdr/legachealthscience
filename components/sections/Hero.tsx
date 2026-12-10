import type { Content } from "@/content";
import { HelixStatic } from "@/components/ui/HelixStatic";
import { HeroMotion } from "./HeroMotion";

/**
 * 01 Hero: full viewport.
 * Server-rendered layout + static SVG helix poster (LCP-safe, reduced-motion
 * fallback). <HeroMotion> lazily mounts the WebGL helix and runs the entrance.
 */
export function Hero({ c }: { c: Content }) {
  const h = c.hero;
  return (
    <section id="top" aria-labelledby="hero-title" className="relative min-h-[100svh] overflow-hidden bg-[var(--bg)]">
      {/* Helix field (poster) */}
      <div data-hero-poster className="absolute inset-x-0 top-[calc(var(--nav-h)+84px)] pointer-events-none transition-opacity duration-[1400ms]" aria-hidden>
        <HelixStatic className="w-[160%] md:w-full max-w-none -ml-[30%] md:ml-0 text-[var(--fg)] opacity-40" />
      </div>

      <HeroMotion />

      {/* Grid crosshairs */}
      <div className="pointer-events-none absolute inset-0 wrap" aria-hidden>
        <div className="relative h-full">
          <span className="cross" style={{ left: 0, top: "calc(var(--nav-h) + 32px)" }} />
          <span className="cross" style={{ left: "100%", top: "calc(var(--nav-h) + 32px)" }} />
          <span className="cross hidden md:block" style={{ left: "50%", top: "calc(var(--nav-h) + 32px)" }} />
          <span className="cross" style={{ left: 0, bottom: 0, top: "auto", transform: "translate(-50%,50%)" }} />
          <span className="cross" style={{ left: "100%", bottom: 0, top: "auto", transform: "translate(-50%,50%)" }} />
        </div>
      </div>

      <div className="wrap relative flex min-h-[100svh] flex-col justify-between pt-[calc(var(--nav-h)+56px)] pb-8">
        <div className="grid12 t-mono muted" data-hero-fade>
          <span className="col-span-2 md:col-span-1">{h.index}</span>
          <span className="col-span-10 md:col-span-5 t-label" style={{ color: "var(--fg)" }}>
            {h.label}
          </span>
          <span className="hidden md:block md:col-span-6 text-right">{c.brand.hqCoords}</span>
        </div>

        <div className="grid12 gap-y-10 items-end">
          <h1 id="hero-title" className="t-display col-span-12 lg:col-span-9">
            {h.headline.map((line) => (
              <span key={line} data-hero-line className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span className="block">{line}</span>
              </span>
            ))}
          </h1>
          <p data-hero-fade className="t-lead col-span-12 md:col-span-6 lg:col-span-3 muted lg:pb-3 max-w-[40ch]">{h.descriptor}</p>
        </div>

        <div data-hero-fade className="grid12 items-center border-t border-[var(--rule)] pt-4 mt-12">
          <ul className="col-span-9 flex flex-wrap gap-x-3 t-label">
            {h.meta.map((m, i) => (
              <li key={m} className="flex gap-3">
                {i > 0 && <span className="muted" aria-hidden>·</span>}
                {m}
              </li>
            ))}
          </ul>
          <a href="#approach" className="col-span-3 flex items-center justify-end gap-3 t-label">
            {h.scroll}
            <span className="relative block h-8 w-px overflow-hidden bg-[var(--rule)]" aria-hidden>
              <span className="scroll-pulse absolute inset-x-0 top-0 h-1/2 bg-[var(--fg)]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
