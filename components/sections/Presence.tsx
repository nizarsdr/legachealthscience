import type { Content } from "@/content";
import { SectionIntro, Block, Rows } from "@/components/ui/Section";
import { Clock } from "@/components/ui/Clock";
import { WorldMap } from "./WorldMap";
import { OfficeButton } from "./OfficeButton";

/**
 * Global presence: the interactive dot-matrix map, then the office list
 * (each city opens the same panel as its pin) with local time.
 */
export function Presence({ c }: { c: Content }) {
  const p = c.presence;
  return (
    <section id="presence" aria-labelledby="presence-title" data-bg-shift className="section theme-navy" style={{ background: "var(--bg)" }}>
      <div className="wrap">
        <SectionIntro id="presence-title" label={p.label} title={p.title} intro={p.intro} />
        <div className="mt-12 md:mt-16">
          <WorldMap c={c} />
        </div>
        <Block label={p.officesLabel} className="!mt-12 md:!mt-16">
          <Rows
            items={p.offices.map((o) => ({
              key: o.id,
              title: <OfficeButton id={o.id} label={o.city} hint={p.map.open} />,
              body: `${o.role} · ${o.country}`,
              aside: (
                <>
                  <span className="sr-only">{p.localTime}: </span>
                  <Clock tz={o.tz} className="text-[13px]" />
                </>
              ),
            }))}
          />
        </Block>
      </div>
    </section>
  );
}
