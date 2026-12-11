import type { Content } from "@/content";
import { SectionIntro, Block } from "@/components/ui/Section";

/** Insights: a plain list of notes. Title, category, date. */
export function Insights({ c }: { c: Content }) {
  const s = c.insights;
  return (
    <section id="insights" aria-labelledby="insights-title" className="section section--plain">
      <div className="wrap">
        <SectionIntro id="insights-title" label={s.label} title={s.title} intro={s.intro} />
        <Block>
          <ul className="border-b border-[var(--rule)]">
            {s.items.map((a) => (
              <li key={a.title} data-fade className="border-t border-[var(--rule)]">
                <a href="#" className="group grid grid-cols-12 items-baseline gap-x-[var(--gutter)] gap-y-1 py-5 md:py-6">
                  <span className="col-span-12 md:col-span-8 text-[18px] md:text-[20px] leading-snug tracking-[-0.01em]">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 group-hover:bg-[length:100%_1px] [transition-timing-function:var(--ease-swiss)]">
                      {a.title}
                    </span>
                  </span>
                  <span className="col-span-6 md:col-span-2 t-label muted">{a.category}</span>
                  <time dateTime={a.date} className="col-span-6 md:col-span-2 text-right t-body">
                    {new Date(a.date).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" })}
                  </time>
                </a>
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </section>
  );
}
