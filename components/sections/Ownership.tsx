import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { Mark } from "@/components/brand/Mark";

/**
 * 06 Ownership & governance: the single-family-office link. Always navy.
 * Motion (via MotionController data attributes):
 * - structure diagram: nodes appear and hairlines draw in sequence (data-step)
 * - figures count up with tabular numerals
 * - ownership chart: a flat line at 100%, drawn on scroll
 */
export function Ownership({ c }: { c: Content }) {
  const o = c.ownership;
  const cos = c.companies.items;
  return (
    <section id="ownership" aria-labelledby="ownership-title" className="section theme-navy" style={{ background: "var(--bg)" }}>
      <div className="wrap">
        <SectionHead index={o.index} label={o.label} />

        <div className="grid12 mt-16 md:mt-24 gap-y-12">
          <h2 id="ownership-title" data-reveal data-reveal-hover className="t-h1 col-span-12 lg:col-start-2 lg:col-span-7">
            {o.headline.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
          <div data-fade className="col-span-12 md:col-span-8 lg:col-span-3 lg:col-start-10 self-end space-y-4">
            {o.body.map((p) => (
              <p key={p} className="t-body">
                {p}
              </p>
            ))}
            <p className="text-[15px] pt-4 border-t border-[var(--rule)]">{o.statement}</p>
          </div>
        </div>

        {/* Structure diagram */}
        <figure data-draw-group className="mt-20 md:mt-32" aria-label="Group structure">
          <div className="flex flex-col items-center">
            <Node step={0} name={o.structure.parent.name} role={o.structure.parent.role} mark />
            <span data-draw="y" data-step="1" className="block h-14 w-px bg-[var(--rule-strong)]" aria-hidden />
            <Node step={2} name={o.structure.holding.name} role={o.structure.holding.role} strong />
            <span data-draw="y" data-step="3" className="block h-14 w-px bg-[var(--rule-strong)]" aria-hidden />
          </div>
          <div className="relative">
            <span
              data-draw="x"
              data-step="4"
              className="absolute top-0 hidden h-px bg-[var(--rule-strong)] md:block"
              style={{ left: "calc((100% - 4 * var(--gutter)) / 10)", right: "calc((100% - 4 * var(--gutter)) / 10)" }}
              aria-hidden
            />
            <ul className="grid grid-cols-1 md:grid-cols-5 md:gap-[var(--gutter)]">
              {cos.map((co, i) => (
                <li key={co.id} className="relative flex flex-col items-center">
                  <span
                    data-draw="y"
                    data-step="5"
                    className={`h-4 w-px bg-[var(--rule-strong)] md:h-10 ${i === 0 ? "hidden md:block" : "block"}`}
                    aria-hidden
                  />
                  <div data-draw-node data-step={6 + i * 0.25} className="w-full border border-[var(--rule)] p-4 text-center">
                    <span className="t-mono muted">{String(i + 1).padStart(2, "0")}</span>
                    <p className="mt-2 text-[14px] leading-snug">{co.name}</p>
                    <p className="t-mono muted mt-1">{co.jurisdiction}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className="t-label muted mt-6 text-center">{o.structure.companiesLabel}</figcaption>
        </figure>

        {/* Figures + ownership chart */}
        <div className="mt-20 md:mt-32 grid12 gap-y-14">
          <dl className="col-span-12 lg:col-span-6 grid grid-cols-2 border-t border-[var(--rule)]">
            {o.figures.map((f, i) => (
              <div
                key={f.label}
                className={`pt-6 pb-6 border-[var(--rule)] ${i % 2 ? "border-l pl-6" : ""} ${i > 1 ? "border-t" : ""}`}
              >
                <dt className="t-label muted">{f.label}</dt>
                <dd className="t-display tnum mt-4" style={{ fontWeight: 200 }} data-count-to={f.value} data-suffix={f.suffix}>
                  {f.value}
                  {f.suffix}
                </dd>
              </div>
            ))}
          </dl>
          <OwnershipChart chart={o.chart} />
        </div>

        <div className="mt-20 md:mt-28 flex flex-col gap-6 border-t border-[var(--rule)] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="t-label">{o.group.label}</p>
          <a href={c.brand.parentUrl} rel="noopener" className="btn self-start" data-magnetic style={{ borderColor: "var(--signal)" }}>
            {o.group.link} <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Node({ name, role, strong, mark, step }: { name: string; role: string; strong?: boolean; mark?: boolean; step: number }) {
  return (
    <div
      data-draw-node
      data-step={step}
      className={`flex min-w-[260px] items-center gap-4 border px-6 py-5 ${strong ? "border-[var(--signal)]" : "border-[var(--rule)]"}`}
    >
      {mark && <Mark size={28} />}
      <div>
        <p className="text-[18px] tracking-[-0.02em]">{name}</p>
        <p className="t-mono muted mt-1">{role}</p>
      </div>
    </div>
  );
}

/** Thin instrument-style line chart. One data point (2026) in the signal colour. */
function OwnershipChart({ chart }: { chart: Content["ownership"]["chart"] }) {
  const W = 600, H = 260, L = 44, R = 12, T = 20, B = 34;
  const x = (i: number) => L + (i * (W - L - R)) / (chart.years.length - 1);
  const y = (pct: number) => T + ((100 - pct) * (H - T - B)) / 100;
  return (
    <figure className="col-span-12 lg:col-span-5 lg:col-start-8 border-t border-[var(--rule)] pt-6">
      <figcaption className="flex items-baseline justify-between">
        <span className="t-label muted">{chart.title}</span>
        <span className="t-mono tnum">{chart.value}</span>
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-6 w-full"
        role="img"
        aria-label={`${chart.title}: ${chart.value}, ${chart.years[0]} to ${chart.years[chart.years.length - 1]}`}
      >
        <g fill="currentColor" opacity="0.6" style={{ fontSize: 11, fontFamily: "var(--font-mono)" }}>
          {[0, 50, 100].map((v) => (
            <text key={v} x={0} y={y(v) + 4}>
              {v}%
            </text>
          ))}
          {chart.years.map((yr, i) => (
            <text key={yr} x={x(i)} y={H - 8} textAnchor="middle">
              {yr}
            </text>
          ))}
        </g>
        <g stroke="currentColor" strokeWidth="1" opacity="0.18">
          {[0, 50, 100].map((v) => (
            <line key={v} x1={L} x2={W - R} y1={y(v)} y2={y(v)} />
          ))}
          {chart.years.map((yr, i) => (
            <line key={yr} x1={x(i)} x2={x(i)} y1={y(100) - 6} y2={y(0)} strokeDasharray="2 4" />
          ))}
        </g>
        <g data-draw-path fill="none" stroke="currentColor" strokeWidth="1.25">
          <path d={`M${x(0)} ${y(100)} H${x(chart.years.length - 1)}`} />
        </g>
        <circle cx={x(0)} cy={y(100)} r="4" fill="var(--signal)" />
        <circle cx={x(0)} cy={y(100)} r="9" fill="none" stroke="var(--signal)" strokeWidth="1" opacity="0.6" />
      </svg>
      <p className="t-mono muted mt-3">{chart.caption}</p>
    </figure>
  );
}
