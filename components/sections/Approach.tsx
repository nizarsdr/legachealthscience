import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";

/** 02 Approach: manifesto, three principles, one slow ticker of focus areas. */
export function Approach({ c }: { c: Content }) {
  const a = c.approach;
  return (
    <section id="approach" aria-labelledby="approach-title" className="section">
      <div className="wrap">
        <SectionHead label={a.label} />
        <div className="grid12 mt-16 md:mt-24">
          <h2 id="approach-title" data-reveal data-reveal-hover className="t-h1 col-span-12 lg:col-start-2 lg:col-span-10">
            {a.manifesto}
          </h2>
        </div>
        <ul className="grid12 mt-20 md:mt-32 gap-y-12">
          {a.principles.map((p, i) => (
            <li key={p.title} data-fade className={`col-span-12 md:col-span-4 ${i === 0 ? "lg:col-start-2 lg:col-span-3" : "lg:col-span-3 lg:col-start-auto"} ${i === 1 ? "lg:col-start-6" : ""} ${i === 2 ? "lg:col-start-10" : ""}`}>
              <h3 className="t-h3">{p.title}</h3>
              <p className="t-body mt-4 max-w-[34ch]">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-24 md:mt-36 overflow-hidden" aria-label="Focus areas">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex shrink-0" aria-hidden={dup === 1}>
              {a.marquee.map((m) => (
                <li key={m} className="whitespace-nowrap t-h2 px-8 muted" style={{ fontWeight: 200 }}>
                  {m}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
