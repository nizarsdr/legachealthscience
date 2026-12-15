import type { Content } from "@/content";
import { Section, Block } from "@/components/ui/Section";

/** Companies: the operating companies of the group, side by side. */
export function Companies({ c }: { c: Content }) {
  const s = c.companies;
  return (
    <Section id="companies" label={s.label} title={s.title} intro={s.intro} figure="pair" style={{ background: "var(--bg-alt)" }}>
      <Block>
        <ul className="grid grid-cols-1 gap-[var(--gutter)] md:grid-cols-2">
          {s.items.map((co) => (
            <li key={co.id} data-fade>
              <article className="company-card flex h-full flex-col bg-[var(--bg)] p-6 md:p-10">
                <p className="t-label muted">{co.sector}</p>
                <h3 className="t-h2 mt-6">{co.name}</h3>
                <p className="t-body mt-4 max-w-[44ch]">{co.description}</p>
                <p className="t-body mt-6">{co.location}</p>
                {co.url && (
                  <a href={co.url} rel="noopener" className="link-wipe t-label mt-auto self-start pt-10" aria-label={`${s.visit}: ${co.name}`}>
                    {s.visit}
                  </a>
                )}
              </article>
            </li>
          ))}
        </ul>
      </Block>
    </Section>
  );
}
