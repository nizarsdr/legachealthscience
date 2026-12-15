import type { Content } from "@/content";
import { Section, Block } from "@/components/ui/Section";

/**
 * Ownership & governance: who stands behind the group. Always navy.
 * The group structure itself is drawn as the tree in Companies; here the
 * owner's commercial-register entry lets the backing be verified.
 */
export function Ownership({ c }: { c: Content }) {
  const o = c.ownership;
  const reg = o.register;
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
      <Block>
        <div className="flex flex-col gap-6 border-t border-[var(--rule)] pt-8 md:flex-row md:items-end md:justify-between">
          <div className="t-body max-w-[52ch]">
            <p>{reg.note}</p>
            <p className="mt-3">
              {reg.label}: <span className="tnum text-[var(--fg)]">{reg.uid}</span>
              <span className="mx-2" aria-hidden>·</span>
              <a href={reg.url} rel="noopener" className="link-wipe text-[var(--fg)]">
                Zefix
              </a>
            </p>
          </div>
          <a href={c.brand.parentUrl} rel="noopener" className="btn self-start md:self-auto shrink-0" data-magnetic>
            {o.group.link}
          </a>
        </div>
      </Block>
    </Section>
  );
}
