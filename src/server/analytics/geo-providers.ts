import type { GeoInfo } from "./types";

export type GeoProvider = {
  name: string;
  buildUrl: (ip: string | null) => string;
  parse: (data: unknown) => GeoInfo | null;
};

export function normalizeCountry(value: unknown) {
  if (typeof value !== "string") return null;

  const code = value.trim().toUpperCase();

  if (!/^[A-Z]{2}$/.test(code) || code === "XX" || code === "T1") {
    return null;
  }

  return code;
}

function normalizeCity(value: unknown) {
  if (typeof value !== "string") return null;

  const city = value.trim();

  return city ? city.slice(0, 80) : null;
}

function asRecord(data: unknown) {
  return data && typeof data === "object"
    ? (data as Record<string, unknown>)
    : null;
}

function withIp(base: string, ip: string | null) {
  return ip ? `${base}/${encodeURIComponent(ip)}` : base;
}

function toGeo(country: unknown, city: unknown): GeoInfo | null {
  const code = normalizeCountry(country);

  return code ? { country: code, city: normalizeCity(city) } : null;
}

export const GEO_PROVIDERS: GeoProvider[] = [
  {
    name: "ipwho.is",
    buildUrl: (ip) => withIp("https://ipwho.is", ip),
    parse: (data) => {
      const record = asRecord(data);

      if (!record || record.success === false) return null;

      return toGeo(record.country_code, record.city);
    },
  },
  {
    name: "country.is",
    buildUrl: (ip) => withIp("https://api.country.is", ip),
    parse: (data) => toGeo(asRecord(data)?.country, null),
  },
  {
    name: "freeipapi.com",
    buildUrl: (ip) => withIp("https://free.freeipapi.com/api/json", ip),
    parse: (data) => {
      const record = asRecord(data);

      return record ? toGeo(record.countryCode, record.cityName) : null;
    },
  },
];
