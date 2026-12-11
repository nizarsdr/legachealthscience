import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { ContactForm } from "@/components/ui/ContactForm";

/** 08 Contact: large headline, review notice, Formspree form, address. */
export function Contact({ c }: { c: Content }) {
  const s = c.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="wrap">
        <SectionHead index={s.index} label={s.label} />
        <h2 id="contact-title" data-reveal data-reveal-hover className="t-display mt-16 md:mt-24">
          {s.headline}
        </h2>
        <div className="grid12 mt-16 md:mt-24 gap-y-14">
          <div data-fade className="col-span-12 md:col-span-5 lg:col-span-4 space-y-6">
            <p className="t-lead">{s.intro}</p>
            <p className="t-body border-l border-[var(--rule-strong)] pl-4">{s.notice}</p>
            <address className="not-italic pt-8 border-t border-[var(--rule)] text-[15px] leading-relaxed">
              {s.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <a href={`mailto:${s.email}`} className="link-wipe mt-4 inline-block">
                {s.email}
              </a>
              <span className="t-mono muted mt-4 block">{c.brand.hqCoords}</span>
            </address>
          </div>
          <div className="col-span-12 md:col-span-7 lg:col-span-6 lg:col-start-7">
            <ContactForm f={s.form} />
          </div>
        </div>
      </div>
    </section>
  );
}
