import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  ANALYTICS_EXCLUDE_COOKIE,
  ANALYTICS_SESSION_COOKIE,
  ANALYTICS_SESSION_MAX_AGE,
  VISITOR_COOKIE,
  VISITOR_MAX_AGE,
} from "@/server/analytics/constants";
import { resolveGeo } from "@/server/analytics/geo";
import { recordPageView } from "@/server/analytics/mutations";
import {
  getReferrerHost,
  normalizePath,
  resolveId,
} from "@/server/analytics/request";
import { isBotUserAgent, parseUserAgent } from "@/server/analytics/user-agent";
import { pageViewSchema } from "@/shared/analytics/schema";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

export async function POST(request: NextRequest) {
  const fetchSite = request.headers.get("sec-fetch-site");

  if (fetchSite && fetchSite !== "same-origin") {
    return new NextResponse(null, { status: 403 });
  }

  if (request.cookies.has(ANALYTICS_EXCLUDE_COOKIE)) {
    return new NextResponse(null, { status: 204 });
  }

  const userAgent = request.headers.get("user-agent") ?? "";

  if (!userAgent || isBotUserAgent(userAgent)) {
    return new NextResponse(null, { status: 204 });
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = pageViewSchema.safeParse(body);

  if (!parsed.success) return new NextResponse(null, { status: 400 });

  const visitorId = resolveId(request.cookies.get(VISITOR_COOKIE)?.value);
  const sessionId = resolveId(
    request.cookies.get(ANALYTICS_SESSION_COOKIE)?.value,
  );

  const path = normalizePath(parsed.data.path);
  const locale = path.split("/")[1] || "ar";
  const host =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    request.nextUrl.host;

  try {
    const geo = await resolveGeo(request.headers);

    await recordPageView({
      visitorId,
      sessionId,
      path,
      locale,
      referrer: getReferrerHost(parsed.data.referrer, host),
      ...parseUserAgent(userAgent),
      ...geo,
    });
  } catch {
    return new NextResponse(null, { status: 500 });
  }

  const response = new NextResponse(null, { status: 204 });

  response.cookies.set(VISITOR_COOKIE, visitorId, {
    ...COOKIE_OPTIONS,
    maxAge: VISITOR_MAX_AGE,
  });

  response.cookies.set(ANALYTICS_SESSION_COOKIE, sessionId, {
    ...COOKIE_OPTIONS,
    maxAge: ANALYTICS_SESSION_MAX_AGE,
  });

  return response;
}
