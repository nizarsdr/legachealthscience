import type { Content } from "@/content";
import { SectionIntro, Block, Rows } from "@/components/ui/Section";

/** Science: what the companies work on, then how the research is held to account. */
export function Science({ c }: { c: Content }) {
  const s = c.science;
  return (
    <section id="science" aria-labelledby="science-title" className="section section--plain">
      <div className="wrap">
        <SectionIntro id="science-title" label={s.label} title={s.title} intro={s.intro} />
        <Block label={s.areasLabel}>
          <Rows items={s.areas.map((a) => ({ key: a.id, title: a.title, body: a.body }))} />
        </Block>
        <Block label={s.principles.label}>
          <Rows items={s.principles.items.map((p) => ({ key: p.title, title: p.title, body: p.body }))} />
        </Block>
      </div>
    </section>
  );
}
