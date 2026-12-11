import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";

/**
 * Ownership & governance: the single-family-office link. Always navy.
 * The group structure reads as three plain columns: owner, holding, companies.
 */
export function Ownership({ c }: { c: Content }) {
  const o = c.ownership;
  const st = o.structure;
  return (
    <section id="ownership" aria-labelledby="ownership-title" className="section theme-navy" style={{ background: "var(--bg)" }}>
      <div className="wrap">
        <SectionHead label={o.label} />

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
            <p className="text-[15px] pt-2">{o.statement}</p>
          </div>
        </div>

        <dl data-fade className="grid12 mt-24 md:mt-36 gap-y-10" aria-label="Group structure">
          <div className="col-span-12 md:col-span-4 lg:col-start-2 lg:col-span-3">
            <dt className="t-label muted">Owner</dt>
            <dd className="mt-3">
              <p className="t-h3">{st.parent.name}</p>
              <p className="t-body mt-1">{st.parent.role}</p>
            </dd>
          </div>
          <div className="col-span-12 md:col-span-4 lg:col-span-3">
            <dt className="t-label muted">Holding</dt>
            <dd className="mt-3">
              <p className="t-h3">{st.holding.name}</p>
              <p className="t-body mt-1">{st.holding.role}</p>
            </dd>
          </div>
          <div className="col-span-12 md:col-span-4 lg:col-span-4">
            <dt className="t-label muted">{st.companiesLabel}</dt>
            <dd className="mt-3">
              <ul className="space-y-1">
                {c.companies.items.map((co) => (
                  <li key={co.id} className="text-[17px]">
                    {co.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <div className="mt-24 md:mt-32 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="t-label muted">{o.group.label}</p>
          <a href={c.brand.parentUrl} rel="noopener" className="btn self-start" data-magnetic>
            {o.group.link}
          </a>
        </div>
      </div>
    </section>
  );
}
