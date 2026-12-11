"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import type { Content, Locale } from "@/content";

/**
 * Fixed minimal navigation.
 * Desktop: wordmark left; section links, language switcher, theme toggle right.
 * Mobile: wordmark + "Menu" → full-screen navy overlay with large staggered links.
 * Active section is tracked with IntersectionObserver and marked in steel blue.
 */
export function Nav({ c, locale }: { c: Content; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [overNavy, setOverNavy] = useState(false);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as "light" | "dark") || "light");
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Active item: whichever section crosses the middle of the viewport.
    // Sections without a nav item (hero, presence) clear the highlight.
    const sections = [...document.querySelectorAll<HTMLElement>("main > section[id]")];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => io.observe(el));

    // Bar theme: navy while a navy section sits under the bar.
    const under = new Set<Element>();
    let navyIo: IntersectionObserver | null = null;
    const watchNavy = () => {
      navyIo?.disconnect();
      under.clear();
      navyIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => (e.isIntersecting ? under.add(e.target) : under.delete(e.target)));
          setOverNavy(under.size > 0);
        },
        { rootMargin: `0px 0px -${Math.max(0, innerHeight - 64)}px 0px` },
      );
      document.querySelectorAll(".theme-navy:not(#mobile-menu)").forEach((el) => navyIo!.observe(el));
    };
    watchNavy();
    window.addEventListener("resize", watchNavy);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", watchNavy);
      io.disconnect();
      navyIo?.disconnect();
    };
  }, [c.nav.items]);

  // Lock scroll (native + Lenis) and close on Escape while the overlay is open
  useEffect(() => {
    const lenis = (window as Window & { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("lhs-theme", next);
    setTheme(next);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-[var(--fg)] transition-[background-color,border-color,color] duration-700 ${overNavy && !open ? "theme-navy" : ""} ${
          scrolled && !open ? "border-b border-[var(--rule)] bg-[var(--bg)]/90 backdrop-blur-md" : "border-b border-transparent"
        }`}
        style={{ height: "var(--nav-h)" }}
      >
        <div className="wrap flex h-full items-center justify-between">
          <a href="#top" aria-label={`LegaC ${c.brand.descriptor}, back to top`} className={open ? "text-white relative z-[60]" : ""}>
            <Logo descriptor={c.brand.descriptor} compact />
          </a>

          {/* Desktop */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-10">
            <ul className="flex items-center gap-8">
              {c.nav.items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="link-wipe t-label transition-colors duration-500"
                    aria-current={active === item.id ? "true" : undefined}
                    style={active === item.id ? { color: "var(--signal-ink)" } : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <span className="h-4 w-px bg-[var(--rule)]" aria-hidden />
            <LangSwitch c={c} locale={locale} />
            <button
              type="button"
              onClick={toggleTheme}
              className="t-mono flex items-center gap-2 muted hover:text-[var(--fg)] transition-colors"
            >
              <span
                className="inline-block h-[9px] w-[9px] rounded-full border border-current"
                style={{ background: theme === "dark" ? "currentColor" : "transparent" }}
                aria-hidden
              />
              {theme === "dark" ? c.nav.theme.dark : c.nav.theme.light}
              <span className="sr-only">: {c.nav.theme.label}</span>
            </button>
          </nav>

          {/* Mobile trigger */}
          <button
            type="button"
            className={`lg:hidden t-label relative z-[60] flex items-center gap-3 ${open ? "text-white" : ""}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? c.nav.close : c.nav.menu}
            <span className="relative block h-[7px] w-5" aria-hidden>
              <span
                className="absolute left-0 right-0 top-0 h-px bg-current transition-transform duration-700"
                style={{ transform: open ? "translateY(3px) rotate(45deg)" : "none" }}
              />
              <span
                className="absolute left-0 right-0 bottom-0 h-px bg-current transition-transform duration-700"
                style={{ transform: open ? "translateY(-3px) rotate(-45deg)" : "none" }}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        className="theme-navy fixed inset-0 z-40 flex flex-col bg-[var(--bg)] text-[var(--fg)] lg:hidden"
        style={{
          clipPath: open ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          transition: "clip-path 1s var(--ease-swiss)",
          visibility: open ? "visible" : "hidden",
        }}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center pt-[var(--nav-h)]">
          <ol>
            {c.nav.items.map((item, i) => (
              <li key={item.id} className="border-b border-[var(--rule)] overflow-hidden">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="flex items-baseline gap-5 py-4"
                  style={{
                    transform: open ? "translateY(0)" : "translateY(100%)",
                    transition: `transform 1s var(--ease-swiss) ${open ? 0.25 + i * 0.06 : 0}s`,
                  }}
                >
                  <span className="t-mono muted w-6">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t-h2">{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="wrap flex items-center justify-between py-6 border-t border-[var(--rule)]">
          <LangSwitch c={c} locale={locale} tabbable={open} />
          <button type="button" onClick={toggleTheme} tabIndex={open ? 0 : -1} className="t-mono muted">
            {theme === "dark" ? c.nav.theme.dark : c.nav.theme.light}
            <span className="sr-only">: {c.nav.theme.label}</span>
          </button>
        </div>
      </div>
    </>
  );
}

export function LangSwitch({ c, locale, tabbable = true }: { c: Content; locale: Locale; tabbable?: boolean }) {
  return (
    <ul className="flex items-center gap-3 t-mono" aria-label="Language">
      {c.locales.map((l) => (
        <li key={l.code}>
          <Link
            href={`/${l.code}`}
            hrefLang={l.code}
            tabIndex={tabbable ? 0 : -1}
            aria-current={l.code === locale ? "page" : undefined}
            className={l.code === locale ? "" : "muted hover:text-[var(--fg)] transition-colors"}
            style={l.code === locale ? { color: "var(--signal-ink)" } : undefined}
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
