import type { Content } from "@/content";
import { Section, Block } from "@/components/ui/Section";
import { ContactForm } from "@/components/ui/ContactForm";

/** Contact: who should write, the form, and the office address. */
export function Contact({ c }: { c: Content }) {
  const s = c.contact;
  return (
    <Section id="contact" label={s.label} title={s.headline} intro={s.intro} figure="helix" className="section--plain">
      <Block>
        <div className="grid grid-cols-12 gap-x-[var(--gutter)] gap-y-14">
          <div className="col-span-12 md:col-span-7">
            <ContactForm f={s.form} />
          </div>
          <div data-fade className="col-span-12 md:col-span-4 md:col-start-9 space-y-8">
            <address className="not-italic text-[16px] leading-relaxed">
              {s.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <a href={`mailto:${s.email}`} className="link-wipe mt-4 inline-block">
                {s.email}
              </a>
            </address>
            <p className="t-body">{s.notice}</p>
          </div>
        </div>
      </Block>
    </Section>
  );
}
