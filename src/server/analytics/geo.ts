import {
  GEO_CACHE_LIMIT,
  GEO_CACHE_TTL_MS,
  GEO_FAILURE_TTL_MS,
  GEO_LOCAL_CACHE_KEY,
  GEO_LOOKUP_TIMEOUT_MS,
} from "./constants";
import { GEO_PROVIDERS, normalizeCountry } from "./geo-providers";
import type { GeoProvider } from "./geo-providers";
import type { GeoInfo } from "./types";

type CacheEntry = {
  geo: GeoInfo | null;
  expiresAt: number;
};

const COUNTRY_HEADERS = [
  "x-vercel-ip-country",
  "cf-ipcountry",
  "cloudfront-viewer-country",
  "x-appengine-country",
  "x-country-code",
  "x-geo-country",
];

const CITY_HEADERS = [
  "x-vercel-ip-city",
  "cf-ipcity",
  "cloudfront-viewer-city",
  "x-appengine-city",
];

const IP_HEADERS = [
  "x-vercel-forwarded-for",
  "cf-connecting-ip",
  "true-client-ip",
  "x-real-ip",
  "x-forwarded-for",
];

const lookupCache = new Map<string, CacheEntry>();

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function readHeader(headers: Headers, names: string[]) {
  for (const name of names) {
    const value = headers.get(name)?.trim();

    if (value) return value;
  }

  return null;
}

function cleanIp(value: string) {
  const raw = value.trim().replace(/^::ffff:/i, "");
  const bracketed = /^\[([^\]]+)\](?::\d+)?$/.exec(raw);

  if (bracketed?.[1]) return bracketed[1];

  const ipv4 = /^(\d{1,3}(?:\.\d{1,3}){3})(?::\d+)?$/.exec(raw);

  return ipv4?.[1] ?? raw;
}

function isPublicIp(ip: string) {
  const value = ip.toLowerCase();

  if (
    !value ||
    value === "::" ||
    value === "::1" ||
    value === "unknown" ||
    value === "localhost" ||
    /^(0|10|127)\./.test(value) ||
    value.startsWith("192.168.") ||
    value.startsWith("169.254.") ||
    /^f[cd]/.test(value) ||
    value.startsWith("fe80")
  ) {
    return false;
  }

  const match = /^(172|100)\.(\d{1,3})\./.exec(value);

  if (match) {
    const first = Number(match[1]);
    const second = Number(match[2]);

    if (first === 172 && second >= 16 && second <= 31) return false;
    if (first === 100 && second >= 64 && second <= 127) return false;
  }

  return true;
}

export function getRequestIp(headers: Headers) {
  const candidates: string[] = [];

  for (const name of IP_HEADERS) {
    const value = headers.get(name);

    if (!value) continue;

    for (const part of value.split(",")) {
      const ip = cleanIp(part);

      if (ip) candidates.push(ip);
    }
  }

  return candidates.find(isPublicIp) ?? candidates[0] ?? null;
}

function readCache(key: string) {
  const entry = lookupCache.get(key);

  if (!entry) return undefined;

  if (entry.expiresAt <= Date.now()) {
    lookupCache.delete(key);

    return undefined;
  }

  return entry;
}

function remember(key: string, geo: GeoInfo | null) {
  if (lookupCache.size >= GEO_CACHE_LIMIT) {
    const oldest = lookupCache.keys().next().value;

    if (oldest !== undefined) lookupCache.delete(oldest);
  }

  lookupCache.set(key, {
    geo,
    expiresAt: Date.now() + (geo ? GEO_CACHE_TTL_MS : GEO_FAILURE_TTL_MS),
  });
}

async function fetchProvider(provider: GeoProvider, ip: string | null) {
  try {
    const response = await fetch(provider.buildUrl(ip), {
      cache: "no-store",
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(GEO_LOOKUP_TIMEOUT_MS),
    });

    if (!response.ok) return null;

    return provider.parse(await response.json());
  } catch {
    return null;
  }
}

async function lookupGeo(ip: string | null): Promise<GeoInfo | null> {
  if (process.env.ANALYTICS_GEO_LOOKUP === "off") return null;

  const target = ip && isPublicIp(ip) ? ip : null;

  if (!target && process.env.NODE_ENV === "production") return null;

  const key = target ?? GEO_LOCAL_CACHE_KEY;
  const cached = readCache(key);

  if (cached) return cached.geo;

  for (const provider of GEO_PROVIDERS) {
    const geo = await fetchProvider(provider, target);

    if (geo) {
      remember(key, geo);

      return geo;
    }
  }

  remember(key, null);

  return null;
}

export async function resolveGeo(headers: Headers): Promise<GeoInfo> {
  const rawCity = readHeader(headers, CITY_HEADERS);
  const headerCity = rawCity ? safeDecode(rawCity) : null;
  const headerCountry = normalizeCountry(readHeader(headers, COUNTRY_HEADERS));

  if (headerCountry) return { country: headerCountry, city: headerCity };

  const looked = await lookupGeo(getRequestIp(headers));

  return {
    country: looked?.country ?? null,
    city: headerCity ?? looked?.city ?? null,
  };
}
