import { getContent, type Locale } from "@/content";
import { Nav } from "@/components/chrome/Nav";
import { Footer } from "@/components/chrome/Footer";
import { Grain } from "@/components/chrome/Grain";
import { Preloader } from "@/components/chrome/Preloader";
import { SmoothScroll } from "@/components/chrome/SmoothScroll";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { Cursor } from "@/components/chrome/Cursor";
import { MotionController } from "@/components/chrome/MotionController";
import { LegalModals } from "@/components/chrome/LegalModals";
import { CookieBanner } from "@/components/chrome/CookieBanner";
import { Hero } from "@/components/sections/Hero";
import { Approach } from "@/components/sections/Approach";
import { Companies } from "@/components/sections/Companies";
import { Science } from "@/components/sections/Science";
import { Presence } from "@/components/sections/Presence";
import { Ownership } from "@/components/sections/Ownership";
import { Insights } from "@/components/sections/Insights";
import { Contact } from "@/components/sections/Contact";

export default async function Page({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const c = getContent(locale);
  return (
    <>
      <a href="#main" className="sr-only-focusable fixed left-4 top-4 z-[100] bg-[var(--bg)] px-4 py-3 t-label">
        {c.nav.skip}
      </a>
      <SmoothScroll />
      <Preloader label={`LegaC ${c.brand.descriptor} · ${c.brand.hqCoords}`} />
      <ScrollProgress />
      <Nav c={c} locale={locale} />
      <main id="main">
        <Hero c={c} />
        <Approach c={c} />
        <Companies c={c} />
        <Science c={c} />
        <Presence c={c} />
        <Ownership c={c} />
        <Insights c={c} />
        <Contact c={c} />
      </main>
      <Footer c={c} locale={locale} />
      <LegalModals legal={c.legal} />
      <CookieBanner c={c.cookies} />
      <MotionController />
      <Grain />
      <Cursor />
    </>
  );
}
