import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { Clock } from "@/components/ui/Clock";
import { WorldMap } from "./WorldMap";
import { OfficeButton } from "./OfficeButton";

/**
 * 05 Global presence: interactive dot-matrix map (WorldMap) and the office
 * list with live local time for each city.
 */

export function Presence({ c }: { c: Content }) {
  const p = c.presence;
  return (
    <section id="presence" aria-labelledby="presence-title" data-bg-shift className="section theme-navy" style={{ background: "var(--bg)" }}>
      <div className="wrap">
        <SectionHead index={p.index} label={p.label} aside={c.brand.hqCoords} />
        <div className="grid12 mt-16 md:mt-24">
          <h2 id="presence-title" data-reveal className="t-h1 col-span-12 lg:col-start-2 lg:col-span-8">
            {p.title}
          </h2>
        </div>

        <div className="mt-16 md:mt-24 border-t border-b border-[var(--rule)] py-8 md:py-10">
          <WorldMap c={c} />
        </div>

        <table className="mt-12 w-full text-left">
          <caption className="sr-only">Offices and local time</caption>
          <thead>
            <tr className="t-label muted border-b border-[var(--rule)]">
              <th scope="col" className="py-3 font-medium w-12">#</th>
              <th scope="col" className="py-3 font-medium">City</th>
              <th scope="col" className="py-3 font-medium hidden md:table-cell">Country</th>
              <th scope="col" className="py-3 font-medium hidden sm:table-cell">Role</th>
              <th scope="col" className="py-3 font-medium hidden lg:table-cell">Coordinates</th>
              <th scope="col" className="py-3 font-medium text-right">{p.localTime}</th>
            </tr>
          </thead>
          <tbody>
            {p.offices.map((o, i) => (
              <tr key={o.id} className="border-b border-[var(--rule)]">
                <td className="py-4 t-mono muted">{String(i + 1).padStart(2, "0")}</td>
                <td className="py-4 text-[17px]">
                  <OfficeButton id={o.id} label={o.city} hint={p.map.open} />
                  {i === 0 && <span className="ml-3 inline-block h-[6px] w-[6px] rounded-full bg-[var(--signal)] align-middle" aria-hidden />}
                </td>
                <td className="py-4 t-body hidden md:table-cell">{o.country}</td>
                <td className="py-4 t-label muted hidden sm:table-cell">{o.role}</td>
                <td className="py-4 t-mono muted hidden lg:table-cell">
                  {Math.abs(o.lat).toFixed(4)}°{o.lat >= 0 ? "N" : "S"} · {Math.abs(o.lon).toFixed(4)}°{o.lon >= 0 ? "E" : "W"}
                </td>
                <td className="py-4 text-right">
                  <Clock tz={o.tz} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
