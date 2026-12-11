"use client";

import { useState } from "react";
import type { Content } from "@/content";

type F = Content["contact"]["form"];

/**
 * Minimal contact form posting to Formspree.
 * Floating labels and an animated focus line (CSS: .field).
 */
export function ContactForm({ f }: { f: F }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    // PLACEHOLDER guard: no live Formspree form configured yet
    if (f.endpoint.includes("XXXXXXXX")) {
      setState("error");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(f.endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      setState(res.ok ? "ok" : "error");
      if (res.ok) form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2" noValidate={false}>
      <div className="grid gap-x-[var(--gutter)] sm:grid-cols-2">
        <Field name="name" label={f.name} autoComplete="name" required />
        <Field name="email" label={f.email} type="email" autoComplete="email" required />
      </div>
      <Field name="organisation" label={f.organisation} autoComplete="organization" />
      <div className="field">
        <select id="f-interest" name="interest" required defaultValue="" className="peer">
          <option value="" disabled hidden />
          {f.interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
        <label htmlFor="f-interest">{f.interest}</label>
        <span className="field-line" aria-hidden />
        <span className="pointer-events-none absolute right-0 top-1/2 t-mono muted" aria-hidden>↓</span>
      </div>
      <div className="field">
        <textarea id="f-message" name="message" rows={4} placeholder=" " required />
        <label htmlFor="f-message">{f.message}</label>
        <span className="field-line" aria-hidden />
      </div>
      <p className="pt-6 t-mono muted">
        {f.privacyNote}{" "}
        <button type="button" data-legal="privacy" className="link-wipe" style={{ color: "var(--fg)" }}>
          {f.privacyLink}
        </button>
        .
      </p>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn" data-magnetic disabled={state === "sending"}>
          {state === "sending" ? f.sending : f.submit} <span aria-hidden>→</span>
        </button>
        <p className="t-mono muted" role="status" aria-live="polite">
          {state === "ok" ? f.success : state === "error" ? f.error : ""}
        </p>
      </div>
    </form>
  );
}

function Field({ name, label, type = "text", ...rest }: { name: string; label: string; type?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `f-${name}`;
  return (
    <div className="field">
      <input id={id} name={name} type={type} placeholder=" " {...rest} />
      <label htmlFor={id}>{label}</label>
      <span className="field-line" aria-hidden />
    </div>
  );
}
