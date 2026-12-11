import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { CompaniesTrack } from "./CompaniesTrack";

/**
 * 03 Companies: portfolio.
 * Desktop: the section pins and the card track slides sideways with scroll
 * (CompaniesTrack). Touch / small screens / reduced motion: native horizontal
 * swipe with scroll-snap. Cards tilt in 3D on hover; a steel-blue line wipes
 * along the top and bottom borders.
 */
export function Companies({ c }: { c: Content }) {
  const s = c.companies;
  const total = String(s.items.length).padStart(2, "0");
  return (
    <section id="companies" aria-labelledby="companies-title" className="section companies overflow-hidden" style={{ background: "var(--bg-alt)" }}>
      <div data-pin className="companies-pin">
        <div className="wrap">
          <SectionHead index={s.index} label={s.label} aside={`${total} companies`} />
          <div className="grid12 mt-12 md:mt-16 gap-y-6 items-end">
            <h2 id="companies-title" data-reveal className="t-h2 col-span-12 md:col-span-7 lg:col-start-2 lg:col-span-6">
              {s.title}
            </h2>
            <p className="t-mono muted col-span-12 md:col-span-5 lg:col-span-4 lg:col-start-9 md:text-right">{s.note}</p>
          </div>
        </div>

        <div data-viewport className="companies-viewport mt-12 md:mt-16" aria-label="Portfolio companies">
          <ul data-track className="companies-track flex w-max gap-[var(--gutter)] px-[var(--margin)]">
            {s.items.map((co, i) => (
              <li key={co.id} data-card-wrap className="companies-card-wrap shrink-0">
                <article data-card className="company-card relative flex h-full flex-col bg-[var(--bg)] p-6 md:p-8">
                  <span className="company-card__wipe company-card__wipe--top" aria-hidden />
                  <span className="company-card__wipe company-card__wipe--bottom" aria-hidden />
                  <div className="flex flex-col gap-1">
                    <span className="t-label truncate">{co.sector}</span>
                    <span className="t-mono muted truncate">{co.jurisdiction}</span>
                  </div>
                  <span className="company-card__index t-display tnum mt-8 block" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mt-auto pt-8">
                    <h3 className="t-h3">{co.name}</h3>
                    <p className="t-body mt-3 max-w-[38ch]">{co.description}</p>
                    <a href={co.url} className="link-wipe t-label mt-8 inline-flex gap-2" aria-label={`${s.visit}: ${co.name}`}>
                      {s.visit} <span aria-hidden>→</span>
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>

        <div className="wrap mt-10 flex items-center gap-6" aria-hidden>
          <span className="t-mono tnum">
            <span data-counter>01</span> / {total}
          </span>
          <span className="relative h-px flex-1 bg-[var(--rule)]">
            <span data-progress className="absolute inset-0 origin-left scale-x-0 bg-[var(--fg)]" />
          </span>
        </div>
      </div>
      <CompaniesTrack />
    </section>
  );
}
