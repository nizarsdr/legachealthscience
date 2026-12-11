import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { Clock } from "@/components/ui/Clock";
import { WorldMap } from "./WorldMap";
import { OfficeButton } from "./OfficeButton";

/**
 * Global presence: interactive dot-matrix map (WorldMap) and the office
 * list with live local time for each city.
 */

export function Presence({ c }: { c: Content }) {
  const p = c.presence;
  return (
    <section id="presence" aria-labelledby="presence-title" data-bg-shift className="section theme-navy" style={{ background: "var(--bg)" }}>
      <div className="wrap">
        <SectionHead label={p.label} />
        <div className="grid12 mt-16 md:mt-24">
          <h2 id="presence-title" data-reveal className="t-h1 col-span-12 lg:col-start-2 lg:col-span-8">
            {p.title}
          </h2>
        </div>

        <div className="mt-16 md:mt-24">
          <WorldMap c={c} />
        </div>

        <ul className="mt-16 md:mt-20">
          {p.offices.map((o) => (
            <li key={o.id} className="grid grid-cols-12 items-baseline gap-x-[var(--gutter)] py-3">
              <span className="col-span-6 sm:col-span-5 text-[17px]">
                <OfficeButton id={o.id} label={o.city} hint={p.map.open} />
              </span>
              <span className="hidden sm:block sm:col-span-4 t-body muted">{o.role}</span>
              <span className="col-span-6 sm:col-span-3 text-right">
                <span className="sr-only">{p.localTime}: </span>
                <Clock tz={o.tz} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
