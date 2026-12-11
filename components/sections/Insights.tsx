import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";

/** Insights: a plain list of notes. Category, title, date. */
export function Insights({ c }: { c: Content }) {
  const s = c.insights;
  return (
    <section id="insights" aria-labelledby="insights-title" className="section">
      <div className="wrap">
        <SectionHead label={s.label} />
        <div className="grid12 mt-16 md:mt-24">
          <h2 id="insights-title" data-reveal className="t-h1 col-span-12 lg:col-start-2 lg:col-span-8">{s.title}</h2>
        </div>
        <ul className="grid12 mt-16 md:mt-24">
          {s.items.map((a) => (
            <li key={a.title} data-fade className="col-span-12 lg:col-start-2 lg:col-span-10">
              <a href="#" className="group grid grid-cols-12 items-baseline gap-x-[var(--gutter)] gap-y-1 py-5">
                <span className="col-span-12 md:col-span-3 t-label muted">{a.category}</span>
                <span className="col-span-12 md:col-span-7 t-h3">
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 group-hover:bg-[length:100%_1px] [transition-timing-function:var(--ease-swiss)]">
                    {a.title}
                  </span>
                </span>
                <time dateTime={a.date} className="col-span-12 md:col-span-2 md:text-right t-body muted">
                  {new Date(a.date).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })}
                </time>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
