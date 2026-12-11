import type { Content } from "@/content";
import { SectionIntro, Block, Rows } from "@/components/ui/Section";

/** Approach: how the group works, then the three principles behind it. */
export function Approach({ c }: { c: Content }) {
  const a = c.approach;
  return (
    <section id="approach" aria-labelledby="approach-title" className="section section--plain">
      <div className="wrap">
        <SectionIntro id="approach-title" label={a.label} title={a.title} intro={a.intro} />
        <Block>
          <Rows items={a.principles.map((p) => ({ key: p.title, title: p.title, body: p.body }))} />
        </Block>
      </div>
    </section>
  );
}
