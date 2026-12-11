import { ImageResponse } from "next/og";
import { getContent, isLocale, locales } from "@/content";

/** Open Graph image (1200×630): navy field, wordmark, descriptor, coordinates. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "LegaC Health Sciences";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OG({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = getContent(isLocale(locale) ? locale : "en");
  const dots = Array.from({ length: 22 * 9 }, (_, i) => i);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#141C2B", color: "#fff", padding: 72, position: "relative" }}>
        <div style={{ position: "absolute", right: 72, top: 72, display: "flex", flexWrap: "wrap", width: 22 * 18, gap: 0 }}>
          {dots.map((i) => (
            <div key={i} style={{ width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 3, height: 3, borderRadius: 3, background: i === 58 ? "#9DB4CF" : "rgba(255,255,255,0.28)" }} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 20, letterSpacing: 4, textTransform: "uppercase", opacity: 0.7 }}>{c.hero.label}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 168, fontWeight: 300, letterSpacing: -7, lineHeight: 1 }}>LegaC</div>
          <div style={{ fontSize: 26, letterSpacing: 9, textTransform: "uppercase", marginTop: 12 }}>{c.brand.descriptor}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, opacity: 0.7, borderTop: "1px solid rgba(157,180,207,0.35)", paddingTop: 22 }}>
          <span>{c.hero.headline.join(" ")}</span>
          <span>Zug · {c.brand.hqCoords}</span>
        </div>
      </div>
    ),
    size,
  );
}
