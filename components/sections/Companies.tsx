import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";

/**
 * 03 Companies.
 * Stage 1: horizontally scrollable row (native scroll, keyboard reachable).
 * Stage 3: pinned GSAP horizontal scroll, 3D tilt and border wipe.
 */
export function Companies({ c }: { c: Content }) {
  const s = c.companies;
  return (
    <section id="companies" aria-labelledby="companies-title" className="section bg-[var(--bg-alt)]" style={{ background: "var(--bg-alt)" }}>
      <div className="wrap">
        <SectionHead index={s.index} label={s.label} aside={`${String(s.items.length).padStart(2, "0")} companies`} />
        <div className="grid12 mt-16 md:mt-24 gap-y-6 items-end">
          <h2 id="companies-title" className="t-h2 col-span-12 md:col-span-7 lg:col-start-2 lg:col-span-6">
            {s.title}
          </h2>
          <p className="t-mono muted col-span-12 md:col-span-5 lg:col-span-4 lg:col-start-9 md:text-right">{s.note}</p>
        </div>
      </div>

      <div className="mt-16 overflow-x-auto pb-6" tabIndex={0} aria-label="Portfolio companies (scrolls horizontally)">
        <ul className="flex w-max gap-[var(--gutter)] px-[var(--margin)]">
          {s.items.map((co, i) => (
            <li key={co.id} className="w-[82vw] sm:w-[56vw] lg:w-[34vw] xl:w-[28vw] shrink-0">
              <article className="relative flex h-full min-h-[440px] flex-col border border-[var(--rule)] bg-[var(--bg)] p-6 md:p-8">
                <div className="flex flex-col gap-1">
                  <span className="t-label truncate">{co.sector}</span>
                  <span className="t-mono muted truncate">{co.jurisdiction}</span>
                </div>
                <span className="t-display tnum mt-10 block" style={{ fontWeight: 200 }} aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mt-auto pt-10">
                  <h3 className="t-h3">{co.name}</h3>
                  <p className="t-body mt-3 max-w-[38ch]">{co.description}</p>
                  <a href={co.url} className="link-wipe t-label mt-8 inline-flex gap-2">
                    {s.visit} <span aria-hidden>→</span>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
