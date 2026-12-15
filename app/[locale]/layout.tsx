import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/jetbrains-mono";
import "../globals.css";
import { getContent, isLocale, locales, type Locale } from "@/content";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = getContent(locale);
  const url = c.meta.siteUrl;
  return {
    metadataBase: new URL(url),
    title: c.meta.title,
    description: c.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      type: "website",
      url: `/${locale}`,
      siteName: "LegaC Health Sciences",
      title: c.meta.title,
      description: c.meta.description,
      locale,
    },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#141c2b" },
  ],
};

/**
 * Runs before first paint: sets theme, flags JS / reduced motion, and skips the
 * preloader on repeat visits. A 5s failsafe reveals content if JS stalls.
 */
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('lhs-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t;var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm)d.classList.add('rm');if(rm||localStorage.getItem('lhs-intro'))d.classList.add('no-intro')}catch(e){}setTimeout(function(){if(!window.__lhsReady)d.classList.add('lhs-failsafe')},5000)})();`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = getContent(locale as Locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: c.brand.legalName,
    alternateName: "LegaC Health Sciences",
    url: c.meta.siteUrl,
    logo: `${c.meta.siteUrl}/brand/legac-health-sciences-navy.svg`,
    foundingDate: c.brand.established,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.contact.address[1],
      postalCode: "6300",
      addressLocality: "Zug",
      addressCountry: "CH",
    },
    parentOrganization: { "@type": "Organization", name: c.brand.parent, url: c.brand.parentUrl },
  };

  return (
    <html lang={c.lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
