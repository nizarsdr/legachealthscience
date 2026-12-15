import type { Content } from "@/content";
import { Section, Block, Rows } from "@/components/ui/Section";

/** Approach: how the group works, then the three principles behind it. */
export function Approach({ c }: { c: Content }) {
  const a = c.approach;
  return (
    <Section id="approach" label={a.label} title={a.title} intro={a.intro} figure="helix" className="section--plain">
      <Block>
        <Rows items={a.principles.map((p) => ({ key: p.title, title: p.title, body: p.body }))} />
      </Block>
    </Section>
  );
}
