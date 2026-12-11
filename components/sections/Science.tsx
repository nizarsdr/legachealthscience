import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { ScienceGrid } from "./ScienceGrid";

/**
 * 04 Science: six focus areas in a hairline grid + research principles.
 * Cards expand on click (ScienceGrid); line illustrations draw on scroll.
 */
export function Science({ c }: { c: Content }) {
  const s = c.science;
  return (
    <section id="science" aria-labelledby="science-title" className="section">
      <div className="wrap">
        <SectionHead index={s.index} label={s.label} />
        <div className="grid12 mt-16 md:mt-24 gap-y-6">
          <h2 id="science-title" data-reveal className="t-h1 col-span-12 lg:col-start-2 lg:col-span-6">
            {s.title}
          </h2>
          <p data-fade className="t-lead muted col-span-12 md:col-span-8 lg:col-span-4 lg:col-start-9 self-end">{s.intro}</p>
        </div>

        <ScienceGrid s={s} />

        <div className="grid12 mt-20 md:mt-32 gap-y-8">
          <h3 className="t-label col-span-12 lg:col-start-2 lg:col-span-3">{s.principles.label}</h3>
          <dl className="col-span-12 lg:col-span-7 lg:col-start-6">
            {s.principles.items.map((p, i) => (
              <div key={p.title} data-fade className="grid grid-cols-12 gap-x-[var(--gutter)] border-t border-[var(--rule)] py-6">
                <dt className="col-span-12 sm:col-span-4 flex gap-4">
                  <span className="t-mono muted pt-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[17px]">{p.title}</span>
                </dt>
                <dd className="col-span-12 sm:col-span-8 t-body mt-2 sm:mt-0">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
