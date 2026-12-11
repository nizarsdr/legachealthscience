"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content";
import { ScienceGlyph } from "@/components/ui/ScienceGlyph";
import { setupGsap, prefersReducedMotion } from "@/lib/motion";

type S = Content["science"];

/**
 * Six research areas in a hairline grid.
 * - Each card is a disclosure button (aria-expanded) controlling the detail
 *   region beneath it; one open at a time.
 * - Line illustrations draw on scroll-in, and redraw on hover / when opened.
 * - Height animates with grid-template-rows (0fr → 1fr); no JS measuring.
 */
export function ScienceGrid({ s }: { s: S }) {
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const gsap = setupGsap();
    const svgs = [...root.current!.querySelectorAll<SVGSVGElement>("svg")];
    svgs.forEach((svg) => {
      const shapes = svg.querySelectorAll<SVGGeometryElement>("path, circle, ellipse, rect, polygon, line");
      shapes.forEach((sh) => {
        sh.setAttribute("pathLength", "1");
        sh.style.strokeDasharray = "1";
        sh.style.strokeDashoffset = "1";
      });
      gsap.to(shapes, {
        strokeDashoffset: 0,
        duration: 1.6,
        stagger: 0.07,
        ease: "power2.inOut",
        scrollTrigger: { trigger: svg, start: "top 88%", once: true },
      });
    });
  }, []);

  /** replay the drawing of one card's glyph */
  const redraw = (id: string) => {
    if (prefersReducedMotion()) return;
    const gsap = setupGsap();
    const svg = root.current?.querySelector(`[data-glyph="${id}"] svg`);
    if (!svg) return;
    const shapes = svg.querySelectorAll("path, circle, ellipse, rect, polygon, line");
    if (gsap.isTweening(shapes)) return;
    gsap.fromTo(shapes, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, stagger: 0.05, ease: "power2.inOut" });
  };

  return (
    <ul ref={root} className="mt-16 md:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-l border-t border-[var(--rule)]">
      {s.areas.map((a, i) => {
        const isOpen = open === a.id;
        return (
          <li key={a.id} className={`science-card relative flex flex-col border-r border-b border-[var(--rule)] ${isOpen ? "is-open" : ""}`}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`area-${a.id}`}
              onClick={() => {
                setOpen(isOpen ? null : a.id);
                if (!isOpen) redraw(a.id);
              }}
              onPointerEnter={() => redraw(a.id)}
              className="flex min-h-[320px] w-full flex-1 flex-col p-6 text-left md:p-8"
            >
              <span className="flex w-full justify-between t-mono muted">
                <span>4.{i + 1}</span>
                <span className="science-card__toggle" aria-hidden>
                  {isOpen ? "−" : "+"}
                </span>
              </span>
              <span data-glyph={a.id} className="mx-auto my-8 block h-28 w-28 md:h-32 md:w-32">
                <ScienceGlyph id={a.id} className="h-full w-full text-[var(--fg)]" />
              </span>
              <span className="mt-auto block">
                <span className="t-h3 block">{a.title}</span>
                <span className="t-body mt-2 block max-w-[36ch]">{a.body}</span>
              </span>
              <span className="link-wipe t-label mt-6 self-start" aria-hidden>
                {isOpen ? s.collapse : s.expand}
              </span>
            </button>
            <div id={`area-${a.id}`} className="science-card__more px-6 md:px-8" role="region" aria-label={a.title}>
              <div className="min-h-0 overflow-hidden">
                <div className="border-t border-[var(--rule)] pb-8 pt-5">
                  <p className="text-[15px] leading-relaxed">{a.detail}</p>
                  <p className="t-label muted mt-5">{s.topicsLabel}</p>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 t-mono">
                    {a.topics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
