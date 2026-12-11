import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";

/** 02 Approach: manifesto, three principles, focus-area marquee, horizon timeline. */
export function Approach({ c }: { c: Content }) {
  const a = c.approach;
  return (
    <section id="approach" aria-labelledby="approach-title" className="section">
      <div className="wrap">
        <SectionHead index={a.index} label={a.label} />

        <div className="grid12 mt-16 md:mt-24">
          <h2 id="approach-title" data-reveal data-reveal-hover className="t-h1 col-span-12 lg:col-start-2 lg:col-span-10">
            {a.manifesto}
          </h2>
        </div>

        <ol className="grid12 mt-20 md:mt-32 border-t border-[var(--rule)]">
          {a.principles.map((p, i) => (
            <li
              key={p.n}
              data-fade
              className={`col-span-12 md:col-span-4 pt-6 pb-10 md:pr-8 ${
                i > 0 ? "border-t md:border-t-0 md:border-l border-[var(--rule)] md:pl-8" : ""
              }`}
            >
              <span className="t-mono muted">{p.n}</span>
              <h3 className="t-h3 mt-10 md:mt-16">{p.title}</h3>
              <p className="t-body mt-4 max-w-[36ch]">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Marquee: one slow, thin-type ticker */}
      <div className="mt-20 md:mt-32 border-y border-[var(--rule)] overflow-hidden py-6" aria-label="Focus areas">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex shrink-0" aria-hidden={dup === 1}>
              {a.marquee.map((m) => (
                <li key={m} className="flex items-center whitespace-nowrap t-h2 font-extralight" style={{ fontWeight: 200 }}>
                  <span className="px-8">{m}</span>
                  <span className="text-[var(--signal)]" aria-hidden>·</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Horizon timeline */}
      <div className="wrap mt-20 md:mt-32">
        <div className="grid12 items-baseline mb-10">
          <span className="t-label col-span-6 md:col-start-2 md:col-span-5">{a.timeline.label}</span>
          <span className="t-mono muted col-span-6 text-right">{a.timeline.note}</span>
        </div>
        <ol data-timeline className="relative grid grid-cols-1 md:grid-cols-5 md:gap-x-[var(--gutter)]">
          {/* base hairline + the line that draws with scroll */}
          <span className="absolute left-[4px] top-0 bottom-0 w-px bg-[var(--rule)] md:left-0 md:right-0 md:top-[4px] md:bottom-auto md:h-px md:w-auto" aria-hidden />
          <span data-tl-line className="absolute left-[4px] top-0 bottom-0 w-px bg-[var(--fg)] md:left-0 md:right-0 md:top-[4px] md:bottom-auto md:h-px md:w-auto" aria-hidden />
          {a.timeline.items.map((m) => (
            <li key={m.year} className="relative pl-8 pb-10 md:pl-0 md:pt-10 md:pb-0">
              <span data-tl-node className="absolute left-0 top-[6px] h-[9px] w-[9px] border border-[var(--rule-strong)] bg-[var(--bg)] md:top-0" aria-hidden />
              <span className="t-mono tnum muted">{m.year}</span>
              <h3 className="text-[17px] tracking-[-0.01em] mt-2">{m.title}</h3>
              <p className="t-body mt-2 max-w-[30ch]">{m.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
