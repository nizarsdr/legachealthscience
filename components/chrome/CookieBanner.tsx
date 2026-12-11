"use client";

import { useEffect, useState } from "react";
import type { Content } from "@/content";
import { onReady } from "@/lib/motion";

const KEY = "lhs-consent";

/**
 * Minimal consent notice, bottom-left. Accept and Decline carry equal weight
 * (no dark patterns). The choice is stored locally and exposed as
 * window.__lhsConsent for an analytics loader to read (none is bundled).
 */
export function CookieBanner({ c }: { c: Content["cookies"] }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch {}
    (window as Window & { __lhsConsent?: string | null }).__lhsConsent = stored;
    if (stored) return;
    return onReady(() => setTimeout(() => setShow(true), 900));
  }, []);

  const choose = (v: "accepted" | "declined") => {
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    (window as Window & { __lhsConsent?: string | null }).__lhsConsent = v;
    window.dispatchEvent(new CustomEvent("lhs:consent", { detail: v }));
    setShow(false);
  };

  if (!show) return null;
  return (
    <section
      aria-label={c.label}
      className="cookie-banner fixed bottom-4 left-4 right-4 z-[80] border border-[var(--rule)] bg-[var(--bg)] p-5 sm:right-auto sm:w-[380px]"
    >
      <p className="text-[14px] leading-relaxed">
        {c.text}{" "}
        <button type="button" data-legal="privacy" className="link-wipe muted">
          {c.more}
        </button>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => choose("declined")} className="btn h-11 justify-center">
          {c.decline}
        </button>
        <button type="button" onClick={() => choose("accepted")} className="btn h-11 justify-center">
          {c.accept}
        </button>
      </div>
    </section>
  );
}
