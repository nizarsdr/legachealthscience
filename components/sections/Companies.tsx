import type { Content } from "@/content";
import { Section, Block } from "@/components/ui/Section";

/**
 * Companies, drawn as the group's tree: owner → holding → operating companies.
 *
 * Centred tree at every size; the holding's line splits over the two companies.
 * md+: the company nodes are full cards. Phones: compact nodes side by side,
 * with what each company does listed below the tree.
 * Every connector carries `data-tree-line` and a `data-tree-order`; the
 * MotionController draws them in order when the tree scrolls into view.
 */
const LINE = "bg-[var(--rule-strong)]";

export function Companies({ c }: { c: Content }) {
  const s = c.companies;
  const t = s.tree;
  return (
    <Section id="companies" label={s.label} title={s.title} intro={s.intro} figure="pair" style={{ background: "var(--bg-alt)" }}>
      <Block>
        <div data-tree role="group" aria-label={t.label}>
          <Node order={0} role={t.owner.role} name={t.owner.name} detail={t.owner.detail} />
          <Stem order={1} />
          <Node order={2} role={t.holding.role} name={t.holding.name} detail={t.holding.detail} strong />
          <Stem order={3} />

          <ul className="relative grid grid-cols-2 gap-[var(--gutter)]">
            {/* the bar the two branches hang from, centre of card 1 to centre of card 2 */}
            <span
              aria-hidden
              data-tree-line="x"
              data-tree-order="4"
              className={`absolute top-0 h-px ${LINE}`}
              style={{ left: "calc((100% - var(--gutter)) / 4)", right: "calc((100% - var(--gutter)) / 4)" }}
            />
            {s.items.map((co) => (
              <li key={co.id} className="relative pt-8 md:pt-12">
                <span aria-hidden data-tree-line="y" data-tree-order="5" className={`absolute left-1/2 top-0 h-8 w-px md:h-12 ${LINE}`} />
                <article data-tree-order="6" className="flex h-full flex-col justify-center bg-[var(--bg)] p-4 text-center md:justify-start tree-co md:p-10 md:text-left">
                  <p className="t-label muted">{co.sector}</p>
                  <h3 className="tree-co-name mt-3 md:mt-6">{co.name}</h3>
                  <p className="t-body mt-4 hidden max-w-[44ch] md:block">{co.description}</p>
                  <p className="mt-2 text-[14px] text-[var(--fg-muted)] md:mt-6 md:text-[16px] md:text-[var(--fg)]">{co.location}</p>
                  {co.url && (
                    <a href={co.url} rel="noopener" className="link-wipe t-label mt-auto hidden self-start pt-10 md:inline-block" aria-label={`${s.visit}: ${co.name}`}>
                      {s.visit}
                    </a>
                  )}
                </article>
              </li>
            ))}
          </ul>

          {/* phones: the tree stays compact; what each company does follows below it */}
          <ul className="mt-10 border-b border-[var(--rule)] md:hidden">
            {s.items.map((co) => (
              <li key={co.id} data-fade className="border-t border-[var(--rule)] py-5">
                <p className="text-[18px] leading-snug tracking-[-0.01em]">{co.name}</p>
                <p className="t-body mt-2">{co.description}</p>
                {co.url && (
                  <a href={co.url} rel="noopener" className="link-wipe t-label mt-4 inline-block" aria-label={`${s.visit}: ${co.name}`}>
                    {s.visit}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Block>
    </Section>
  );
}

function Node({ order, role, name, detail, strong = false }: { order: number; role: string; name: string; detail: string; strong?: boolean }) {
  return (
    <div
      data-tree-order={order}
      className={`relative mx-auto w-full max-w-[340px] border px-5 py-4 text-center md:w-fit md:min-w-[320px] md:max-w-none md:px-8 md:py-5 ${
        strong ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]" : "border-[var(--rule-strong)] bg-[var(--bg)]"
      }`}
    >
      <p className={`t-label ${strong ? "opacity-70" : "muted"}`}>{role}</p>
      <p className="mt-2 text-[20px] leading-tight tracking-[-0.01em] md:text-[22px]">{name}</p>
      <p className={`mt-1 text-[14px] ${strong ? "opacity-70" : "muted"}`}>{detail}</p>
    </div>
  );
}

function Stem({ order }: { order: number }) {
  return <div aria-hidden data-tree-line="y" data-tree-order={order} className={`mx-auto h-8 w-px md:h-12 ${LINE}`} />;
}
