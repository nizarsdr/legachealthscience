import type { Content } from "@/content";
import { SectionIntro, Block, Rows } from "@/components/ui/Section";

/**
 * Ownership & governance: who stands behind the group. Always navy.
 * The structure reads top-down as three rows: owner, holding, companies.
 */
export function Ownership({ c }: { c: Content }) {
  const o = c.ownership;
  const st = o.structure;
  const name = (n: string) => <p className="text-[18px] leading-snug tracking-[-0.01em] text-[var(--fg)]">{n}</p>;
  return (
    <section id="ownership" aria-labelledby="ownership-title" className="section theme-navy" style={{ background: "var(--bg)" }}>
      <div className="wrap">
        <SectionIntro
          id="ownership-title"
          label={o.label}
          title={o.headline.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
          intro={o.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        />
        <Block label={st.label}>
          <Rows
            titleSpan={3}
            items={[
              { key: "owner", title: <span className="t-label muted">{st.owner}</span>, body: <>{name(st.parent.name)}<p className="mt-1">{st.parent.role}</p></> },
              { key: "holding", title: <span className="t-label muted">{st.holdingLabel}</span>, body: <>{name(st.holding.name)}<p className="mt-1">{st.holding.role}</p></> },
              {
                key: "companies",
                title: <span className="t-label muted">{st.companiesLabel}</span>,
                body: (
                  <ul className="space-y-1">
                    {c.companies.items.map((co) => (
                      <li key={co.id}>{name(co.name)}</li>
                    ))}
                  </ul>
                ),
              },
            ]}
          />
        </Block>
        <Block>
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <p data-fade className="t-h3 max-w-[30ch]">{o.statement}</p>
            <a href={c.brand.parentUrl} rel="noopener" className="btn self-start md:self-auto shrink-0" data-magnetic>
              {o.group.label}: {o.group.link}
            </a>
          </div>
        </Block>
      </div>
    </section>
  );
}
