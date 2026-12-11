export const VISITOR_COOKIE = "md_vid";

export const ANALYTICS_SESSION_COOKIE = "md_sid";

export const ANALYTICS_EXCLUDE_COOKIE = "md_no_track";

export const VISITOR_MAX_AGE = 60 * 60 * 24 * 365;

export const ANALYTICS_SESSION_MAX_AGE = 60 * 30;

export const ANALYTICS_EXCLUDE_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: VISITOR_MAX_AGE,
};

export const PAGE_VIEW_COLLECTION = "PageView";

export const DUPLICATE_WINDOW_MS = 10_000;

export const ONLINE_WINDOW_MS = 5 * 60 * 1000;

export const ANALYTICS_TIME_ZONE = "Africa/Cairo";

export const TOP_ITEMS_LIMIT = 8;

export const RECENT_VISITORS_LIMIT = 12;

export const VISITOR_JOURNEY_LIMIT = 50;

export const HEATMAP_DAYS = 7;

export const HEATMAP_HOURS = 24;

export const GEO_LOOKUP_TIMEOUT_MS = 2500;

export const GEO_CACHE_LIMIT = 2000;

export const GEO_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

export const GEO_FAILURE_TTL_MS = 60 * 1000;

export const GEO_LOCAL_CACHE_KEY = "local";

export const ID_PATTERN = /^[a-f0-9-]{36}$/i;

export const BOT_PATTERN =
  /bot|crawl|spider|slurp|facebookexternalhit|embedly|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python|axios|node-fetch|go-http|java\//i;
