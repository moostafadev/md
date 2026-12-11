import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  ANALYTICS_EXCLUDE_COOKIE,
  ANALYTICS_EXCLUDE_COOKIE_OPTIONS,
} from "@/server/analytics/constants";
import {
  ADMIN_BASE_PATH,
  LOGIN_PATH,
  SESSION_COOKIE,
} from "@/server/auth/constants";
import { verifySessionToken } from "@/server/auth/token";
import {
  LAST_PAGE_COOKIE,
  LAST_PAGE_COOKIE_OPTIONS,
  LAST_PAGE_PATTERN,
} from "@/server/navigation/constants";

function isPrefetch(request: NextRequest) {
  return (
    request.headers.has("next-router-prefetch") ||
    request.headers.get("purpose") === "prefetch" ||
    request.headers.get("sec-purpose")?.includes("prefetch") === true
  );
}

function excludeFromAnalytics(request: NextRequest, response: NextResponse) {
  if (!request.cookies.has(ANALYTICS_EXCLUDE_COOKIE)) {
    response.cookies.set(
      ANALYTICS_EXCLUDE_COOKIE,
      "1",
      ANALYTICS_EXCLUDE_COOKIE_OPTIONS,
    );
  }

  return response;
}

async function handleAdmin(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const authenticated = await verifySessionToken(token);
  const isLogin = pathname === LOGIN_PATH;

  if (isLogin && authenticated) {
    return excludeFromAnalytics(
      request,
      NextResponse.redirect(new URL(ADMIN_BASE_PATH, request.url)),
    );
  }

  if (!isLogin && !authenticated) {
    const response = NextResponse.redirect(new URL(LOGIN_PATH, request.url));

    if (token) {
      response.cookies.set(SESSION_COOKIE, "", {
        path: ADMIN_BASE_PATH,
        maxAge: 0,
      });
    }

    return response;
  }

  const response = NextResponse.next();

  return authenticated ? excludeFromAnalytics(request, response) : response;
}

function trackPublicPage(request: NextRequest) {
  const response = NextResponse.next();
  const { pathname } = request.nextUrl;

  if (
    request.method === "GET" &&
    !isPrefetch(request) &&
    LAST_PAGE_PATTERN.test(pathname)
  ) {
    response.cookies.set(LAST_PAGE_COOKIE, pathname, LAST_PAGE_COOKIE_OPTIONS);
  }

  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname === ADMIN_BASE_PATH ||
    pathname.startsWith(`${ADMIN_BASE_PATH}/`)
  ) {
    return handleAdmin(request);
  }

  return trackPublicPage(request);
}

export const config = {
  matcher: ["/admin/:path*", "/:locale(ar|en)/:path*"],
};
