import { NextRequest, NextResponse } from "next/server";

/**
 * Canonicalize the hostname at the edge. Both www and apex DNS records may
 * resolve to the same deployment, but search engines should see one URL.
 */
export function middleware(request: NextRequest) {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const rawHost = forwardedHost ?? request.headers.get("host") ?? request.nextUrl.host;
  const hostname = rawHost.toLowerCase().split(":")[0];
  if (hostname === "www.mavvix.com") {
    const destination = new URL(request.nextUrl.pathname + request.nextUrl.search, "https://mavvix.com");
    return NextResponse.redirect(destination, 308);
  }
  const response = NextResponse.next();
  if (/^\/(admin|api\/admin)(\/|$)/.test(request.nextUrl.pathname)) {
    response.headers.set("Cache-Control", "private, no-store, max-age=0");
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    response.headers.set("Content-Security-Policy", "frame-ancestors 'none'");
    response.headers.set("Referrer-Policy", "no-referrer");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
