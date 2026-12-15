import type { CSSProperties, ReactNode } from "react";

export type Figure = "helix" | "pair" | "cell" | "globe" | "lineage" | "torus";

/**
 * The page's one layout system. Every section reads the same way:
 *
 *   ─────────────────────────────────────────────────────────── (one hairline)
 *   LABEL         Heading
 *   ⟡ figure      Intro sentence that leads on from the section before
 *   (sticky)      …everything else in the section, on the same column
 *   (cols 1–3)    (cols 4–12)
 *
 * The figure slot is an empty box: the site-wide particle field
 * (components/gl/field.ts) finds the active section's slot and draws its
 * figure there, morphing from the previous one, so the hero's DNA carries on
 * down the page. On small screens the slot sits after the intro instead.
 */
export function Section({
  id,
  label,
  title,
  intro,
  figure,
  className = "",
  style,
  bgShift,
  children,
}: {
  id: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  figure?: Figure;
  className?: string;
  style?: CSSProperties;
  bgShift?: boolean;
  children?: ReactNode;
}) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={`section ${className}`} style={style} data-bg-shift={bgShift || undefined}>
      <div className="wrap">
        <div className="grid12 gap-y-5 border-t border-[var(--rule)] pt-6 md:pt-8">
          <div className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+28px)]">
              <p className="t-label muted lg:pt-3">{label}</p>
              {figure && <div data-figure={figure} aria-hidden className="figure-slot hidden lg:block mt-10 aspect-square w-full max-w-[280px]" />}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 id={titleId} data-reveal className="t-h2 max-w-[22ch]">
              {title}
            </h2>
            {intro && <div data-fade className="t-lead muted mt-6 max-w-[48ch] space-y-4">{intro}</div>}
            {figure && <div data-figure={figure} aria-hidden className="figure-slot lg:hidden -mx-[var(--margin)] mt-6 h-[min(92vw,380px)]" />}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/** A block inside a section's content column, with an optional small label. */
export function Block({ label, children, className = "" }: { label?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`mt-14 md:mt-20 ${className}`}>
      {label && <p className="t-label muted mb-5">{label}</p>}
      {children}
    </div>
  );
}

export type Row = { key: string; title: ReactNode; body?: ReactNode; aside?: ReactNode };

const SPAN: Record<number, string> = {
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
  5: "md:col-span-5",
  6: "md:col-span-6",
  7: "md:col-span-7",
  8: "md:col-span-8",
  9: "md:col-span-9",
};

/** The shared list pattern: title · text · optional aside, divided by hairlines. */
export function Rows({ items, titleSpan = 4 }: { items: Row[]; titleSpan?: 3 | 4 | 5 }) {
  return (
    <ul className="border-b border-[var(--rule)]">
      {items.map((it) => {
        const bodySpan = 12 - titleSpan - (it.aside !== undefined ? 2 : 0);
        return (
          <li
            key={it.key}
            data-fade
            className="grid grid-cols-12 items-baseline gap-x-[var(--gutter)] gap-y-2 border-t border-[var(--rule)] py-5 md:py-6"
          >
            <div className={`${it.aside !== undefined ? "col-span-8" : "col-span-12"} ${SPAN[titleSpan]} text-[18px] leading-snug tracking-[-0.01em]`}>
              {it.title}
            </div>
            {it.body !== undefined && <div className={`order-3 md:order-2 col-span-12 ${SPAN[bodySpan]} t-body`}>{it.body}</div>}
            {/* aside sits beside the title on phones, at the row's end from md up */}
            {it.aside !== undefined && <div className="order-2 md:order-3 col-span-4 md:col-span-2 text-right">{it.aside}</div>}
          </li>
        );
      })}
    </ul>
  );
}
