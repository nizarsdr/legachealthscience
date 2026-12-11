import type { Content } from "@/content";
import { SectionIntro } from "@/components/ui/Section";
import { CompaniesTrack } from "./CompaniesTrack";

/**
 * Companies: portfolio.
 * Desktop: the section pins and the card track slides sideways with scroll
 * (CompaniesTrack). Touch / small screens / reduced motion: native horizontal
 * swipe with scroll-snap. The track starts on the content column.
 */
export function Companies({ c }: { c: Content }) {
  const s = c.companies;
  return (
    <section id="companies" aria-labelledby="companies-title" className="section companies overflow-hidden" style={{ background: "var(--bg-alt)" }}>
      <div data-pin className="companies-pin">
        <div className="wrap">
          <SectionIntro id="companies-title" label={s.label} title={s.title} intro={s.intro} />
        </div>

        <div data-viewport className="companies-viewport mt-12 md:mt-16" aria-label="Portfolio companies">
          <ul data-track className="companies-track flex w-max gap-[var(--gutter)]">
            {s.items.map((co) => (
              <li key={co.id} data-card-wrap className="companies-card-wrap shrink-0">
                <article data-card className="company-card flex h-full flex-col bg-[var(--bg)] p-6 md:p-8">
                  <p className="t-label muted">{co.sector}</p>
                  <h3 className="t-h3 mt-4">{co.name}</h3>
                  <p className="t-body mt-3 max-w-[40ch]">{co.description}</p>
                  <div className="mt-auto flex items-baseline justify-between gap-4 pt-10">
                    <span className="t-body">{co.jurisdiction}</span>
                    <a href={co.url} className="link-wipe t-label shrink-0" aria-label={`${s.visit}: ${co.name}`}>
                      {s.visit}
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <CompaniesTrack />
    </section>
  );
}
