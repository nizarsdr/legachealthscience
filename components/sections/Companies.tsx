import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { CompaniesTrack } from "./CompaniesTrack";

/**
 * Companies: portfolio.
 * Desktop: the section pins and the card track slides sideways with scroll
 * (CompaniesTrack). Touch / small screens / reduced motion: native horizontal
 * swipe with scroll-snap.
 */
export function Companies({ c }: { c: Content }) {
  const s = c.companies;
  return (
    <section id="companies" aria-labelledby="companies-title" className="section companies overflow-hidden" style={{ background: "var(--bg-alt)" }}>
      <div data-pin className="companies-pin">
        <div className="wrap">
          <SectionHead label={s.label} />
          <div className="grid12 mt-12 md:mt-16">
            <h2 id="companies-title" data-reveal className="t-h2 col-span-12 md:col-span-8 lg:col-start-2 lg:col-span-6">
              {s.title}
            </h2>
          </div>
        </div>

        <div data-viewport className="companies-viewport mt-12 md:mt-16" aria-label="Portfolio companies">
          <ul data-track className="companies-track flex w-max gap-[var(--gutter)] px-[var(--margin)]">
            {s.items.map((co) => (
              <li key={co.id} data-card-wrap className="companies-card-wrap shrink-0">
                <article data-card className="company-card relative flex h-full flex-col bg-[var(--bg)] p-6 md:p-8">
                  <span className="t-label muted truncate">{co.sector}</span>
                  <div className="mt-auto pt-8">
                    <h3 className="t-h3">{co.name}</h3>
                    <p className="t-body mt-3 max-w-[38ch]">{co.description}</p>
                    <a href={co.url} className="link-wipe t-label mt-8 inline-flex gap-2" aria-label={`${s.visit}: ${co.name}`}>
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
