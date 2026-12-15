import { NextResponse, type NextRequest } from "next/server";

/**
 * English only. The page lives at app/[locale] with locale "en", but is served
 * at "/": "/" is rewritten to "/en", and old "/en" links redirect to "/".
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/en/opengraph-image") return; // the generated social image keeps its own path
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.redirect(new URL(pathname.slice(3) || "/", req.url), 308);
  }
  if (pathname === "/de" || pathname === "/fr" || pathname.startsWith("/de/") || pathname.startsWith("/fr/")) {
    return NextResponse.redirect(new URL("/", req.url), 308);
  }
  return NextResponse.rewrite(new URL(`/en${pathname === "/" ? "" : pathname}`, req.url));
}

export const config = {
  matcher: ["/((?!_next|api|brand|favicon|og|robots.txt|sitemap.xml|.*\\..*).*)"],
};
