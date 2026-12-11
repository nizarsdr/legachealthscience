"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Content } from "@/content";
import land from "@/lib/land-dots.json";
import { Clock } from "@/components/ui/Clock";
import { prefersReducedMotion } from "@/lib/motion";

type Office = Content["presence"]["offices"][number];
type Company = Content["companies"]["items"][number];

/**
 * Signature map: a flat dot-matrix world that drifts slowly westward and wraps.
 *
 * - Dots: 2D canvas, one path per frame; frames run only while visible.
 * - Pins: real <button>s positioned over the canvas each frame (keyboard and
 *   screen-reader accessible). Arrow keys move between pins; Enter opens.
 * - Hover / focus: drift pauses, a hairline draws from the pin to a detail card.
 * - Click: an office panel with its portfolio companies. Escape closes.
 * - Reduced motion: no drift, no pulse.
 */
const LAT_TOP = 84;
const LAT_BOTTOM = -58;
const SPAN_LAT = LAT_TOP - LAT_BOTTOM;
const START_CENTER = 22; // longitude at the centre on load (Europe ↔ Gulf)
const DRIFT = 0.6; // degrees per second

export function WorldMap({ c }: { c: Content }) {
  const offices = c.presence.offices;
  const m = c.presence.map;
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pinRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const center = useRef(START_CENTER);
  const paused = useRef(false);
  const resumeAt = useRef(0);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [pos, setPos] = useState<Record<string, { x: number; y: number }>>({});
  const [size, setSize] = useState({ w: 0, h: 0 });

  const byOffice = useMemo(() => {
    const map: Record<string, Company[]> = {};
    c.companies.items.forEach((co) => (map[co.office] ||= []).push(co));
    return map;
  }, [c.companies.items]);

  // keyboard order: west → east
  const order = useMemo(() => [...offices].sort((a, b) => a.lon - b.lon), [offices]);

  /** longitude/latitude → fraction of the map box, given the current centre */
  const project = useCallback((lon: number, lat: number) => {
    const rel = ((((lon - center.current + 180) % 360) + 360) % 360) / 360; // 0..1
    return { x: rel, y: (LAT_TOP - lat) / SPAN_LAT };
  }, []);

  useEffect(() => {
    const cv = canvas.current!;
    const box = wrap.current!;
    const ctx = cv.getContext("2d")!;
    const reduced = prefersReducedMotion();
    let w = 0, h = 0, dpr = 1, raf = 0, last = performance.now(), visible = true;
    let color = "rgba(255,255,255,0.3)";

    const readColor = () => {
      const fg = getComputedStyle(box).getPropertyValue("--fg").trim() || "#ffffff";
      color = fg;
    };
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = box.clientWidth;
      h = box.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      setSize({ w, h });
      draw();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const r = Math.max(0.6, (w / 360) * land.step * 0.2);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.34;
      ctx.beginPath();
      for (const [lon, lat] of land.dots as [number, number][]) {
        const p = project(lon, lat);
        const x = p.x * w, y = p.y * h;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.globalAlpha = 1;
      // pins follow the same projection
      const next: Record<string, { x: number; y: number }> = {};
      offices.forEach((o, i) => {
        const p = project(o.lon, o.lat);
        next[o.id] = p;
        const el = pinRefs.current[i];
        if (el) el.style.transform = `translate(${p.x * w}px, ${p.y * h}px) translate(-50%, -50%)`;
      });
      return next;
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!paused.current && now > resumeAt.current) center.current = (center.current + DRIFT * dt) % 360;
      draw();
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduced && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    const ro = new ResizeObserver(resize);
    const mo = new MutationObserver(() => {
      readColor();
      draw();
    });
    readColor();
    resize();
    setPos(draw());
    ro.observe(box);
    io.observe(box);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
    };
  }, [offices, project]);

  // freeze positions for the leader line while a pin is active (drift is paused)
  const activate = (id: string | null) => {
    paused.current = id !== null || open !== null;
    if (id === null) resumeAt.current = performance.now() + 1800;
    if (id) {
      const o = offices.find((x) => x.id === id)!;
      setPos((p) => ({ ...p, [id]: project(o.lon, o.lat) }));
    }
    setActive(id);
  };

  const openOffice = (id: string) => {
    paused.current = true;
    setOpen(id);
  };
  const closePanel = () => {
    const id = open;
    setOpen(null);
    paused.current = false;
    resumeAt.current = performance.now() + 1800;
    if (id) pinRefs.current[offices.findIndex((o) => o.id === id)]?.focus();
  };

  // the office table (and anything else) can open an office via an event
  useEffect(() => {
    const onOffice = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      wrap.current?.scrollIntoView({ block: "center", behavior: prefersReducedMotion() ? "auto" : "smooth" });
      openOffice(id);
    };
    addEventListener("lhs:office", onOffice);
    return () => removeEventListener("lhs:office", onOffice);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closePanel();
    addEventListener("keydown", onKey);
    document.getElementById("office-panel-close")?.focus();
    return () => removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const onPinKey = (e: React.KeyboardEvent, id: string) => {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const idx = order.findIndex((o) => o.id === id);
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = order[(idx + step + order.length) % order.length];
    pinRefs.current[offices.findIndex((o) => o.id === next.id)]?.focus();
  };

  const activeOffice = offices.find((o) => o.id === active) ?? null;
  const openOfficeData = offices.find((o) => o.id === open) ?? null;
  const ap = active ? pos[active] : null;
  const cardRight = ap ? ap.x < 0.55 : true;

  // leader line geometry (px): pin → elbow → card edge
  const CARD_W = 300;
  const CARD_TOP = 24;
  let line = "";
  if (ap && size.w) {
    const px = ap.x * size.w, py = ap.y * size.h;
    const cx = cardRight ? size.w - CARD_W : CARD_W;
    const cy = CARD_TOP + 28;
    line = `M${px} ${py} L${px} ${cy} L${cx} ${cy}`;
  }

  return (
    <div className="relative">
      {/* phones: render the map wider and crop around the drifting centre */}
      <div className="world-map-clip overflow-hidden md:overflow-visible">
      <div
        ref={wrap}
        className="relative w-[180%] -ml-[40%] md:ml-0 md:w-full"
        style={{ aspectRatio: `360 / ${SPAN_LAT}` }}
        onPointerEnter={() => (paused.current = true)}
        onPointerLeave={() => {
          if (!open) {
            paused.current = false;
            resumeAt.current = performance.now() + 1200;
          }
        }}
      >
        <canvas ref={canvas} aria-hidden className="world-map-dots absolute inset-0 h-full w-full" />

        {/* leader line */}
        <svg className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" aria-hidden>
          {line && <path key={active} d={line} className="map-leader" pathLength={1} fill="none" />}
        </svg>

        {/* pins */}
        <div role="group" aria-label={m.label} className="absolute inset-0">
          {offices.map((o, i) => {
            const hq = i === 0;
            return (
              <button
                key={o.id}
                ref={(el) => {
                  pinRefs.current[i] = el;
                }}
                type="button"
                className={`map-pin ${hq ? "map-pin--hq" : ""} ${active === o.id ? "is-active" : ""}`}
                aria-label={`${o.city}, ${o.country}. ${o.role}. ${(byOffice[o.id]?.length ?? 0)} portfolio companies.`}
                aria-haspopup="dialog"
                onPointerEnter={() => activate(o.id)}
                onPointerLeave={() => activate(null)}
                onFocus={() => activate(o.id)}
                onBlur={() => activate(null)}
                onKeyDown={(e) => onPinKey(e, o.id)}
                onClick={() => openOffice(o.id)}
              >
                <span className="map-pin__pulse" aria-hidden />
                <span className="map-pin__dot" aria-hidden />
              </button>
            );
          })}
        </div>

        {/* hover / focus detail card (desktop) */}
        {activeOffice && (
          <div
            key={activeOffice.id}
            className="map-card absolute hidden md:block"
            style={{ top: CARD_TOP, width: CARD_W, [cardRight ? "right" : "left"]: 0 }}
            aria-hidden
          >
            <div className="flex items-baseline justify-between t-mono muted">
              <span>{String(offices.indexOf(activeOffice) + 1).padStart(2, "0")}</span>
              <Clock tz={activeOffice.tz} />
            </div>
            <p className="t-h3 mt-3">{activeOffice.city}</p>
            <p className="t-label muted mt-1">{activeOffice.role} · {activeOffice.country}</p>
            <ul className="mt-4 border-t border-[var(--rule)] pt-3 space-y-1">
              {(byOffice[activeOffice.id] ?? []).map((co) => (
                <li key={co.id} className="text-[14px]">{co.name}</li>
              ))}
              {!byOffice[activeOffice.id] && <li className="t-body text-[13px]">{m.none}</li>}
            </ul>
            <p className="t-mono mt-4" style={{ color: "var(--signal)" }}>{m.open} →</p>
          </div>
        )}
      </div>
      </div>

      {/* office panel */}
      {openOfficeData && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="office-panel-title"
          className="office-panel relative mt-6 flex w-full flex-col border-t border-[var(--rule)] bg-[var(--bg)] pt-6 md:absolute md:inset-y-0 md:right-0 md:z-10 md:mt-0 md:w-[420px] md:border-l md:border-t-0 md:p-8"
        >
          {/* office tabs: every office reachable even where pins cluster */}
          <ul className="mb-6 flex flex-wrap gap-x-4 gap-y-2 border-b border-[var(--rule)] pb-4 t-mono" aria-label="Offices">
            {offices.map((o) => (
              <li key={o.id}>
                <button
                  type="button"
                  onClick={() => setOpen(o.id)}
                  aria-current={o.id === open ? "true" : undefined}
                  className={o.id === open ? "" : "muted hover:text-[var(--fg)] transition-colors"}
                  style={o.id === open ? { color: "var(--signal)" } : undefined}
                >
                  {o.city}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between">
            <span className="t-mono muted">
              {String(offices.indexOf(openOfficeData) + 1).padStart(2, "0")} · <Clock tz={openOfficeData.tz} />
            </span>
            <button id="office-panel-close" type="button" onClick={closePanel} className="link-wipe t-label">
              {m.close} ✕
            </button>
          </div>
          <h3 id="office-panel-title" className="t-h2 mt-6">{openOfficeData.city}</h3>
          <p className="t-label muted mt-2">{openOfficeData.role} · {openOfficeData.country}</p>
          <p className="t-mono muted mt-1">
            {Math.abs(openOfficeData.lat).toFixed(4)}°{openOfficeData.lat >= 0 ? "N" : "S"} · {Math.abs(openOfficeData.lon).toFixed(4)}°{openOfficeData.lon >= 0 ? "E" : "W"}
          </p>
          <p className="t-label mt-10 border-b border-[var(--rule)] pb-3">{m.companies}</p>
          <ul className="flex-1 overflow-auto">
            {(byOffice[openOfficeData.id] ?? []).map((co) => (
              <li key={co.id} className="border-b border-[var(--rule)] py-4">
                <p className="text-[17px]">{co.name}</p>
                <p className="t-mono muted mt-1">{co.sector} · {co.jurisdiction}</p>
                <p className="t-body mt-2">{co.description}</p>
                <a href={co.url} className="link-wipe t-label mt-3 inline-flex gap-2">
                  {c.companies.visit} <span aria-hidden>→</span>
                </a>
              </li>
            ))}
            {!byOffice[openOfficeData.id] && <li className="t-body py-4">{m.none}</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
