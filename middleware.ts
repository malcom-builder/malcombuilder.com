import { NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./src/i18n/routing";

const intlMiddleware = createMiddleware(routing);

const SPANISH_SPEAKING_COUNTRIES = new Set([
  "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "SV", "GQ",
  "GT", "HN", "MX", "NI", "PA", "PY", "PE", "PR", "ES", "UY", "VE",
]);

function detectRegionLocale(request: Parameters<typeof intlMiddleware>[0]): "es" | "en" {
  const country =
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    "";

  if (country) {
    return SPANISH_SPEAKING_COUNTRIES.has(country.toUpperCase()) ? "es" : "en";
  }

  const acceptLang = (request.headers.get("accept-language") ?? "").toLowerCase();
  if (acceptLang.startsWith("es") || acceptLang.includes(",es")) {
    return "es";
  }

  return "en";
}

export default function middleware(request: Parameters<typeof intlMiddleware>[0]) {
  if (request.nextUrl.pathname === "/") {
    const targetLocale = detectRegionLocale(request);
    const url = request.nextUrl.clone();
    url.pathname = `/${targetLocale}`;
    return NextResponse.redirect(url);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
