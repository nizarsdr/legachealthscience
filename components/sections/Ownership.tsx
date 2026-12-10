import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { Mark } from "@/components/brand/Mark";

/**
 * 06 Ownership & governance: the single-family-office link. Always navy.
 * Stage 4: hairlines draw between structure nodes on scroll; counters count up.
 */
export function Ownership({ c }: { c: Content }) {
  const o = c.ownership;
  const cos = c.companies.items;
  return (
    <section id="ownership" aria-labelledby="ownership-title" className="section theme-navy" style={{ background: "var(--bg)" }}>
      <div className="wrap">
        <SectionHead index={o.index} label={o.label} />

        <div className="grid12 mt-16 md:mt-24 gap-y-12">
          <h2 id="ownership-title" className="t-h1 col-span-12 lg:col-start-2 lg:col-span-7">
            {o.headline.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
          <div className="col-span-12 md:col-span-8 lg:col-span-3 lg:col-start-10 self-end space-y-4">
            {o.body.map((p) => (
              <p key={p} className="t-body">
                {p}
              </p>
            ))}
            <p className="text-[15px] pt-4 border-t border-[var(--rule)]">{o.statement}</p>
          </div>
        </div>

        {/* Structure diagram */}
        <figure className="mt-20 md:mt-32" aria-label="Group structure">
          <div className="flex flex-col items-center">
            <Node name={o.structure.parent.name} role={o.structure.parent.role} mark />
            <span className="h-14 w-px bg-[var(--rule-strong)]" aria-hidden />
            <Node name={o.structure.holding.name} role={o.structure.holding.role} strong />
            <span className="h-14 w-px bg-[var(--rule-strong)]" aria-hidden />
          </div>
          <div className="relative">
            <span
              className="absolute top-0 hidden h-px bg-[var(--rule-strong)] md:block"
              style={{ left: "calc((100% - 4 * var(--gutter)) / 10)", right: "calc((100% - 4 * var(--gutter)) / 10)" }}
              aria-hidden
            />
            <ul className="grid grid-cols-1 md:grid-cols-5 md:gap-[var(--gutter)]">
              {cos.map((co, i) => (
                <li key={co.id} className="relative flex flex-col items-center">
                  <span className={`h-4 w-px bg-[var(--rule-strong)] md:h-10 ${i === 0 ? "hidden md:block" : "block"}`} aria-hidden />
                  <div className="w-full border border-[var(--rule)] p-4 text-center">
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

        {/* Figures */}
        <dl className="mt-20 md:mt-32 grid grid-cols-2 md:grid-cols-4 border-t border-[var(--rule)]">
          {o.figures.map((f, i) => (
            <div key={f.label} className={`pt-6 pb-6 border-[var(--rule)] ${i > 0 ? "md:border-l md:pl-6" : ""} ${i % 2 ? "border-l pl-6" : ""} ${i > 1 ? "border-t md:border-t-0" : ""}`}>
              <dt className="t-label muted">{f.label}</dt>
              <dd className="t-display tnum mt-4" style={{ fontWeight: 200 }}>
                {f.value}
                {f.suffix}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-20 md:mt-28 flex flex-col gap-6 border-t border-[var(--rule)] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="t-label">{o.group.label}</p>
          <a href={c.brand.parentUrl} rel="noopener" className="btn" style={{ borderColor: "var(--signal)" }}>
            {o.group.link} <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Node({ name, role, strong, mark }: { name: string; role: string; strong?: boolean; mark?: boolean }) {
  return (
    <div
      className={`flex min-w-[280px] items-center gap-4 border px-6 py-5 ${
        strong ? "border-[var(--signal)]" : "border-[var(--rule)]"
      }`}
    >
      {mark && <Mark size={28} />}
      <div>
        <p className="text-[18px] tracking-[-0.02em]">{name}</p>
        <p className="t-mono muted mt-1">{role}</p>
      </div>
    </div>
  );
}
