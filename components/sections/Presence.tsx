import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { Clock } from "@/components/ui/Clock";
import land from "@/lib/land-dots.json";

/**
 * 05 Global presence: dot-matrix world map + office list with live local time.
 * Stage 1: static SVG map. Stage 3: WebGL map with pulsing pins, hover
 * leader lines, company panels and keyboard navigation.
 */
const W = 360;
const LAT_TOP = 84;
const LAT_BOTTOM = -58;
const H = LAT_TOP - LAT_BOTTOM;
const project = (lon: number, lat: number) => [lon + 180, LAT_TOP - lat] as const;

export function Presence({ c }: { c: Content }) {
  const p = c.presence;
  const r = land.step * 0.22;
  return (
    <section id="presence" aria-labelledby="presence-title" className="section theme-navy" style={{ background: "var(--bg)" }}>
      <div className="wrap">
        <SectionHead index={p.index} label={p.label} aside={c.brand.hqCoords} />
        <div className="grid12 mt-16 md:mt-24">
          <h2 id="presence-title" className="t-h1 col-span-12 lg:col-start-2 lg:col-span-8">
            {p.title}
          </h2>
        </div>

        <div className="mt-16 md:mt-24 border-t border-b border-[var(--rule)] py-8">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Map of LegaC Health Sciences offices">
            <g fill="currentColor" opacity="0.32">
              {land.dots.map(([lon, lat], i) => {
                const [x, y] = project(lon, lat);
                return <circle key={i} cx={x} cy={y} r={r} />;
              })}
            </g>
            {p.offices.map((o) => {
              const [x, y] = project(o.lon, o.lat);
              return (
                <g key={o.id}>
                  <circle cx={x} cy={y} r={2.6} fill="none" stroke="var(--signal)" strokeWidth={0.25} />
                  <circle cx={x} cy={y} r={0.9} fill="var(--signal)" />
                </g>
              );
            })}
          </svg>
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
                  {o.city}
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
