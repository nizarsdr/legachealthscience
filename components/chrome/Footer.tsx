import type { Content, Locale } from "@/content";
import { LangSwitch } from "./Nav";

/**
 * Footer: legal links (open as modals; wired in stage 4), disclaimer,
 * group credit and an oversized wordmark that fills the width.
 */
export function Footer({ c, locale }: { c: Content; locale: Locale }) {
  return (
    <footer className="relative border-t border-[var(--rule)] bg-[var(--bg)] pt-16 overflow-hidden">
      <div className="wrap">
        <div className="grid12 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <p className="t-label mb-4">LegaC {c.brand.descriptor}</p>
            <p className="t-body max-w-[34ch]">{c.footer.cities}</p>
            <p className="t-mono muted mt-2">{c.brand.hqCoords}</p>
          </div>
          <nav aria-label="Legal" className="col-span-6 md:col-span-2">
            <ul className="space-y-2">
              {c.footer.legal.map((l) => (
                <li key={l.id}>
                  <button type="button" data-legal={l.id} className="link-wipe text-[14px]">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-6 md:col-span-2">
            <p className="t-label muted mb-3">{c.ownership.group.label}</p>
            <a href={c.brand.parentUrl} className="link-wipe text-[14px]" rel="noopener">
              {c.ownership.group.link} ↗
            </a>
            <div className="mt-6">
              <LangSwitch c={c} locale={locale} />
            </div>
          </div>
          <p className="col-span-12 md:col-span-4 text-[12px] leading-relaxed muted">{c.footer.disclaimer}</p>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-[var(--rule)] py-5 md:flex-row md:justify-between t-mono muted">
          <span>{c.footer.copyright}</span>
          <span>Wholly owned by {c.footer.parentCredit}</span>
        </div>
      </div>

      {/* Oversized wordmark: SVG keeps it exactly edge-to-edge at every width */}
      <div className="wrap" aria-hidden>
        {/* viewBox fitted to the measured ink bounds of "LegaC" at 1000px (Inter Tight 300);
            the descender of the g is cropped by the page edge on purpose. */}
        <svg viewBox="78 -752 2589 860" className="block w-full" fill="currentColor">
          <text
            x="0"
            y="0"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 1000, letterSpacing: "-0.04em" }}
          >
            LegaC
          </text>
        </svg>
      </div>
    </footer>
  );
}
