import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { ScienceGlyph } from "@/components/ui/ScienceGlyph";

/**
 * 04 Science: six focus areas in a hairline grid + research principles.
 * Stage 4: hover/click expansion with animated line drawing.
 */
export function Science({ c }: { c: Content }) {
  const s = c.science;
  return (
    <section id="science" aria-labelledby="science-title" className="section">
      <div className="wrap">
        <SectionHead index={s.index} label={s.label} />
        <div className="grid12 mt-16 md:mt-24 gap-y-6">
          <h2 id="science-title" className="t-h1 col-span-12 lg:col-start-2 lg:col-span-6">
            {s.title}
          </h2>
          <p className="t-lead muted col-span-12 md:col-span-8 lg:col-span-4 lg:col-start-9 self-end">{s.intro}</p>
        </div>

        <ul className="mt-16 md:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-l border-t border-[var(--rule)]">
          {s.areas.map((a, i) => (
            <li key={a.id} className="relative border-r border-b border-[var(--rule)] p-6 md:p-8 min-h-[320px] flex flex-col">
              <div className="flex justify-between t-mono muted">
                <span>4.{i + 1}</span>
                <span>{a.id.toUpperCase()}</span>
              </div>
              <ScienceGlyph id={a.id} className="mx-auto my-8 h-28 w-28 md:h-32 md:w-32 text-[var(--fg)]" />
              <div className="mt-auto">
                <h3 className="t-h3">{a.title}</h3>
                <p className="t-body mt-2 max-w-[36ch]">{a.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid12 mt-20 md:mt-32 gap-y-8">
          <h3 className="t-label col-span-12 lg:col-start-2 lg:col-span-3">{s.principles.label}</h3>
          <dl className="col-span-12 lg:col-span-7 lg:col-start-6">
            {s.principles.items.map((p, i) => (
              <div key={p.title} className="grid grid-cols-12 gap-x-[var(--gutter)] border-t border-[var(--rule)] py-6">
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
