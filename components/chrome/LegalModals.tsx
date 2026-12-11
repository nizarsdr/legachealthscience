"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content";

type Id = "imprint" | "privacy" | "terms" | "disclaimer";
type Lenis = { stop(): void; start(): void };

/**
 * Legal pages as clean modals (native <dialog>: focus containment, Escape,
 * inert background). Opened by any element with data-legal="<id>"; the opener
 * receives focus back on close. Smooth scroll is paused while open.
 */
export function LegalModals({ legal }: { legal: Content["legal"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [id, setId] = useState<Id | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-legal]");
      if (!el) return;
      e.preventDefault();
      opener.current = el;
      setId(el.dataset.legal as Id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const d = dialog.current!;
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
    if (id && !d.open) {
      d.showModal();
      lenis?.stop();
      d.querySelector<HTMLElement>("[data-close]")?.focus();
    }
  }, [id]);

  const close = () => dialog.current?.close();
  const onClose = () => {
    (window as Window & { __lenis?: Lenis }).__lenis?.start();
    setId(null);
    opener.current?.focus();
  };

  const page = id ? legal[id] : null;

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && close()}
      aria-labelledby="legal-title"
      className="legal-dialog"
    >
      {page && (
        <div className="flex max-h-[min(86vh,900px)] flex-col">
          <header className="flex items-center justify-between border-b border-[var(--rule)] px-6 py-5 md:px-10">
            <h2 id="legal-title" className="t-label">
              {page.title}
            </h2>
            <button type="button" data-close onClick={close} className="link-wipe t-label">
              {legal.close} ✕
            </button>
          </header>
          <div className="overflow-y-auto px-6 py-8 md:px-10 md:py-10" data-lenis-prevent>
            <p className="t-h2">{page.title}</p>
            {"rows" in page ? (
              <dl className="mt-10">
                {page.rows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-1 gap-1 border-t border-[var(--rule)] py-4 sm:grid-cols-3">
                    <dt className="t-label muted">{k}</dt>
                    <dd className="sm:col-span-2 text-[15px]">{v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="mt-10 space-y-5">
                {page.body.map((p) => (
                  <p key={p} className="text-[15px] leading-relaxed muted max-w-[62ch]">
                    {p}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
