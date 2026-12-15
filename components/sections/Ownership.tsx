import type { Content } from "@/content";
import { Section, Block, Rows } from "@/components/ui/Section";

/**
 * Ownership & governance: who stands behind the group. Always navy.
 * The structure reads top-down (owner, holding, companies) and the owner row
 * carries its commercial-register entry, so the backing can be verified.
 */
export function Ownership({ c }: { c: Content }) {
  const o = c.ownership;
  const st = o.structure;
  const reg = o.register;
  const name = (n: string) => <p className="text-[18px] leading-snug tracking-[-0.01em] text-[var(--fg)]">{n}</p>;
  const tag = (t: string) => <span className="t-label muted">{t}</span>;
  return (
    <Section
      id="ownership"
      label={o.label}
      figure="lineage"
      className="theme-navy"
      style={{ background: "var(--bg)" }}
      title={o.headline.map((l) => (
        <span key={l} className="block">
          {l}
        </span>
      ))}
      intro={o.body.map((p) => (
        <p key={p}>{p}</p>
      ))}
    >
      <Block label={st.label}>
        <Rows
          titleSpan={3}
          items={[
            {
              key: "owner",
              title: tag(st.owner),
              body: (
                <>
                  {name(st.parent.name)}
                  <p className="mt-1">{st.parent.role}</p>
                  <p className="mt-3">
                    {reg.label}: <span className="tnum text-[var(--fg)]">{reg.uid}</span>
                    <span className="mx-2" aria-hidden>·</span>
                    <a href={reg.url} rel="noopener" className="link-wipe text-[var(--fg)]">
                      Zefix
                    </a>
                  </p>
                </>
              ),
            },
            {
              key: "holding",
              title: tag(st.holdingLabel),
              body: (
                <>
                  {name(st.holding.name)}
                  <p className="mt-1">{st.holding.role}</p>
                </>
              ),
            },
            {
              key: "companies",
              title: tag(st.companiesLabel),
              body: (
                <ul className="space-y-1">
                  {c.companies.items.map((co) => (
                    <li key={co.id}>
                      {name(co.name)}
                      <p className="mt-0.5">{co.sector} · {co.location}</p>
                    </li>
                  ))}
                </ul>
              ),
            },
          ]}
        />
      </Block>
      <Block>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="t-body max-w-[46ch]">{reg.note}</p>
          <a href={c.brand.parentUrl} rel="noopener" className="btn self-start md:self-auto shrink-0" data-magnetic>
            {o.group.link}
          </a>
        </div>
      </Block>
    </Section>
  );
}
