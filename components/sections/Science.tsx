import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";

/** Science: six focus areas as plain text, then the research principles. */
export function Science({ c }: { c: Content }) {
  const s = c.science;
  return (
    <section id="science" aria-labelledby="science-title" className="section">
      <div className="wrap">
        <SectionHead label={s.label} />
        <div className="grid12 mt-16 md:mt-24 gap-y-6">
          <h2 id="science-title" data-reveal className="t-h1 col-span-12 lg:col-start-2 lg:col-span-6">
            {s.title}
          </h2>
          <p data-fade className="t-lead muted col-span-12 md:col-span-8 lg:col-span-4 lg:col-start-9 self-end">{s.intro}</p>
        </div>

        <ul className="grid12 mt-20 md:mt-28 gap-y-12 md:gap-y-16">
          {s.areas.map((a) => (
            <li key={a.id} data-fade className="col-span-12 sm:col-span-6 lg:col-span-4">
              <h3 className="t-h3">{a.title}</h3>
              <p className="t-body mt-3 max-w-[36ch]">{a.body}</p>
            </li>
          ))}
        </ul>

        <div className="grid12 mt-24 md:mt-36 gap-y-8">
          <h3 className="t-label muted col-span-12 lg:col-span-3">{s.principles.label}</h3>
          <dl className="col-span-12 lg:col-span-8 lg:col-start-5 grid gap-y-8">
            {s.principles.items.map((p) => (
              <div key={p.title} data-fade className="grid grid-cols-12 gap-x-[var(--gutter)] gap-y-2">
                <dt className="col-span-12 sm:col-span-4 text-[17px]">{p.title}</dt>
                <dd className="col-span-12 sm:col-span-8 t-body">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
