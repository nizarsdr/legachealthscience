import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale } from "@/content";

/** Redirect locale-less paths ("/") to the preferred or default locale. */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;
  const accept = req.headers.get("accept-language")?.toLowerCase() ?? "";
  const preferred = locales.find((l) => accept.startsWith(l)) ?? defaultLocale;
  return NextResponse.redirect(new URL(`/${preferred}${pathname === "/" ? "" : pathname}`, req.url));
}

export const config = {
  matcher: ["/((?!_next|api|brand|favicon|og|robots.txt|sitemap.xml|.*\\..*).*)"],
};
