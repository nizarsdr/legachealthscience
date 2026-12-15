import type { Content } from "@/content";
import { Section, Block } from "@/components/ui/Section";

/**
 * Companies, drawn as the group's tree: owner → holding → operating companies.
 *
 * md+: centred tree; the holding's line splits over the two company cards.
 * Phones: one trunk down the left, the cards branch off it to the right.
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

          <ul className="relative grid grid-cols-1 gap-[var(--gutter)] pl-12 md:grid-cols-2 md:pl-0">
            {/* md+: the bar the two branches hang from, centre of card 1 to centre of card 2 */}
            <span
              aria-hidden
              data-tree-line="x"
              data-tree-order="4"
              className={`absolute top-0 hidden h-px md:block ${LINE}`}
              style={{ left: "calc((100% - var(--gutter)) / 4)", right: "calc((100% - var(--gutter)) / 4)" }}
            />
            {s.items.map((co, i) => {
              const last = i === s.items.length - 1;
              return (
                <li key={co.id} className="relative md:pt-12">
                  {/* md+: drop from the bar */}
                  <span aria-hidden data-tree-line="y" data-tree-order="5" className={`absolute left-1/2 top-0 hidden h-12 w-px md:block ${LINE}`} />
                  {/* phones: trunk segment and elbow */}
                  <span
                    aria-hidden
                    data-tree-line="y"
                    data-tree-order="5"
                    className={`absolute -left-6 top-0 w-px md:hidden ${LINE}`}
                    style={{ height: last ? "44px" : undefined, bottom: last ? undefined : "calc(-1 * var(--gutter))" }}
                  />
                  <span aria-hidden data-tree-line="x-left" data-tree-order="6" className={`absolute -left-6 top-[44px] h-px w-6 md:hidden ${LINE}`} />

                  <article data-tree-order="7" className="company-card flex h-full flex-col bg-[var(--bg)] p-6 md:p-10">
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
              );
            })}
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
      className={`relative border px-5 py-4 md:mx-auto md:w-fit md:min-w-[320px] md:px-8 md:py-5 md:text-center ${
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
  return <div aria-hidden data-tree-line="y" data-tree-order={order} className={`ml-6 h-10 w-px md:mx-auto md:h-12 ${LINE}`} />;
}
