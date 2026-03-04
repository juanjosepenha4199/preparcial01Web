import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["es", "en"];
const COOKIE_NAME = "NEXT_LOCALE";

function getLocale(req: NextRequest) {
  const saved = req.cookies.get(COOKIE_NAME)?.value;
  if (saved && locales.includes(saved)) return saved;
  const accept = req.headers.get("accept-language") ?? "";
  for (const loc of locales) {
    if (accept.toLowerCase().includes(loc)) return loc;
  }
  return "es";
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname.startsWith(`/${l}/`) || pathname === `/${l}`
  );

  if (hasLocale) {
    const lang = pathname.split("/")[1];
    const headers = new Headers(request.headers);
    headers.set("x-next-locale", lang);
    const res = NextResponse.next({ request: { headers } });
    res.cookies.set(COOKIE_NAME, lang, { path: "/" });
    return res;
  }

  const lang = getLocale(request);
  request.nextUrl.pathname = `/${lang}${pathname}`;
  const res = NextResponse.redirect(request.nextUrl);
  res.cookies.set(COOKIE_NAME, lang, { path: "/" });
  return res;
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
