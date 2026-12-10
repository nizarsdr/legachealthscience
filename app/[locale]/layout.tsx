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
    icons: { icon: "/favicon.svg" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#141c2b" },
  ],
};

/** Sets data-theme before first paint so there is no flash of the wrong theme. */
const themeScript = `(function(){try{var t=localStorage.getItem('lhs-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();`;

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
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
