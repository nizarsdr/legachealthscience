import type { Content } from "@/content";
import { Section, Block, Rows } from "@/components/ui/Section";

/** Science: what the companies work on, then how the research is held to account. */
export function Science({ c }: { c: Content }) {
  const s = c.science;
  return (
    <Section id="science" label={s.label} title={s.title} intro={s.intro} figure="cell" className="section--plain">
      <Block label={s.areasLabel}>
        <Rows items={s.areas.map((a) => ({ key: a.id, title: a.title, body: a.body }))} />
      </Block>
      <Block label={s.principles.label}>
        <Rows items={s.principles.items.map((p) => ({ key: p.title, title: p.title, body: p.body }))} />
      </Block>
    </Section>
  );
}
