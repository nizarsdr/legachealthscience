import type { Content, Locale } from "@/content";
import { Logo } from "@/components/brand/Logo";
import { LangSwitch } from "./Nav";

/**
 * Footer: always navy, on the same two-column system as the sections.
 * Left: logo and the closing particle figure. Right: one statement, then four
 * short columns (pages, contact, group, legal), the disclaimer and a base row.
 */
export function Footer({ c, locale }: { c: Content; locale: Locale }) {
  const f = c.footer;
  const col = "t-label muted mb-5";
  const link = "link-wipe text-[15px]";
  return (
    <footer className="theme-navy relative bg-[var(--bg)] text-[var(--fg)]">
      <div className="wrap pt-20 md:pt-28">
        <div className="grid12 gap-y-12">
          <div className="col-span-12 lg:col-span-3">
            <a href="#top" aria-label={`LegaC ${c.brand.descriptor}, ${f.top}`} className="inline-block">
              <Logo descriptor={c.brand.descriptor} />
            </a>
            <div data-figure="torus" aria-hidden className="figure-slot hidden lg:block mt-12 aspect-square w-full max-w-[220px]" />
          </div>

          <div className="col-span-12 lg:col-span-9">
            <p className="t-h3 max-w-[38ch]">{f.statement}</p>

            <div className="mt-14 md:mt-20 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-12 md:grid-cols-4">
              <nav aria-label={f.columns.pages}>
                <p className={col}>{f.columns.pages}</p>
                <ul className="space-y-3">
                  {c.nav.items.map((i) => (
                    <li key={i.id}>
                      <a href={`#${i.id}`} className={link}>
                        {i.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <p className={col}>{f.columns.contact}</p>
                <address className="not-italic text-[15px] leading-relaxed">
                  {c.contact.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                  <a href={`mailto:${c.contact.email}`} className={`${link} mt-3 inline-block`}>
                    {c.contact.email}
                  </a>
                </address>
              </div>

              <div>
                <p className={col}>{f.columns.group}</p>
                <ul className="space-y-3 text-[15px]">
                  <li>
                    <a href={c.brand.parentUrl} rel="noopener" className={link}>
                      LegaC Capital AG
                    </a>
                  </li>
                  {c.companies.items.map((co) => (
                    <li key={co.id}>{co.url ? <a href={co.url} rel="noopener" className={link}>{co.name}</a> : co.name}</li>
                  ))}
                  <li className="muted pt-1 text-[13px] tnum">{c.ownership.register.uid}</li>
                </ul>
              </div>

              <nav aria-label={f.columns.legal}>
                <p className={col}>{f.columns.legal}</p>
                <ul className="space-y-3">
                  {f.legal.map((l) => (
                    <li key={l.id}>
                      <button type="button" data-legal={l.id} className={link}>
                        {l.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <p className="mt-16 md:mt-20 max-w-[80ch] text-[12px] leading-relaxed muted">{f.disclaimer}</p>
          </div>
        </div>

        <div className="mt-14 md:mt-16 flex flex-col gap-4 border-t border-[var(--rule)] py-6 text-[13px] md:flex-row md:items-center md:justify-between">
          <span className="muted">{f.copyright}</span>
          <div className="flex items-center gap-8">
            <LangSwitch c={c} locale={locale} />
            <a href="#top" className="link-wipe t-label">
              {f.top}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
