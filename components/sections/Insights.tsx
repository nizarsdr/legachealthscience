import type { Content } from "@/content";
import { SectionHead } from "@/components/ui/SectionHead";

/** 07 Insights: placeholder article cards with generated, instrument-like plates. */
export function Insights({ c }: { c: Content }) {
  const s = c.insights;
  return (
    <section id="insights" aria-labelledby="insights-title" className="section">
      <div className="wrap">
        <SectionHead index={s.index} label={s.label} />
        <div className="grid12 mt-16 md:mt-24">
          <h2 id="insights-title" data-reveal className="t-h1 col-span-12 lg:col-start-2 lg:col-span-8">{s.title}</h2>
        </div>
        <ul className="mt-16 md:mt-24 grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 gap-x-[var(--gutter)]">
          {s.items.map((a, i) => (
            <li key={a.title} data-fade>
              <a href="#" className="group block">
                <div className="relative aspect-[4/5] overflow-hidden border border-[var(--rule)] bg-[var(--bg-alt)]">
                  <Plate seed={i} />
                </div>
                <div className="mt-5 flex justify-between t-mono muted">
                  <span className="t-label">{a.category}</span>
                  <time dateTime={a.date}>{a.date.split("-").reverse().join(".")}</time>
                </div>
                <h3 className="t-h3 mt-3">
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 group-hover:bg-[length:100%_1px] [transition-timing-function:var(--ease-swiss)]">
                    {a.title}
                  </span>
                </h3>
                <p className="t-mono muted mt-3">
                  {a.read} {s.readTime}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Deterministic abstract plate: concentric rings, a lattice or a trace. */
function Plate({ seed }: { seed: number }) {
  const cls =
    "absolute inset-0 h-full w-full text-[var(--fg)] transition-transform duration-[1400ms] [transition-timing-function:var(--ease-swiss)] group-hover:scale-[1.04]";
  if (seed % 4 === 0)
    return (
      <svg viewBox="0 0 100 125" className={cls} fill="none" stroke="currentColor" strokeWidth=".25" aria-hidden>
        {Array.from({ length: 18 }, (_, k) => (
          <circle key={k} cx="50" cy="62" r={3 + k * 3.2} strokeOpacity={0.15 + (k % 3) * 0.12} />
        ))}
      </svg>
    );
  if (seed % 4 === 1)
    return (
      <svg viewBox="0 0 100 125" className={cls} fill="currentColor" aria-hidden>
        {Array.from({ length: 13 * 16 }, (_, k) => {
          const x = (k % 13) * 8 + 2;
          const y = Math.floor(k / 13) * 8 + 2;
          const d = Math.hypot(x - 50, y - 62);
          return <circle key={k} cx={x} cy={y} r={Math.max(0.2, 1.4 - d / 45)} opacity=".55" />;
        })}
      </svg>
    );
  if (seed % 4 === 2)
    return (
      <svg viewBox="0 0 100 125" className={cls} fill="none" stroke="currentColor" strokeWidth=".3" aria-hidden>
        {Array.from({ length: 22 }, (_, k) => (
          <path
            key={k}
            d={`M0 ${20 + k * 4} ${Array.from({ length: 20 }, (_, j) => `L${j * 5.3} ${20 + k * 4 + Math.sin(j * 0.7 + k * 0.4) * (k * 0.25)}`).join(" ")}`}
            strokeOpacity=".45"
          />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 100 125" className={cls} fill="none" stroke="currentColor" strokeWidth=".25" aria-hidden>
      {Array.from({ length: 7 }, (_, r) =>
        Array.from({ length: 6 }, (_, q) => {
          const x = 10 + q * 16 + (r % 2) * 8;
          const y = 14 + r * 15;
          return <polygon key={`${r}-${q}`} points={hex(x, y, 7)} strokeOpacity=".5" />;
        }),
      )}
    </svg>
  );
}
const hex = (x: number, y: number, s: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(x + s * Math.cos(a)).toFixed(2)},${(y + s * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
