import { ANALYTICS_TIME_ZONE, ID_PATTERN } from "@/server/analytics/constants";
import type {
  AnalyticsRange,
  DeviceType,
  RankedItem,
} from "@/server/analytics/types";

import { ADMIN_HOME_PATH } from "../shell/constants";
import {
  DEFAULT_RANGE,
  DEVICE_LABELS,
  HOME_RANGE_PARAM,
  HOME_VISITOR_PARAM,
  LOCALE_LABELS,
  PAGE_LABELS,
  RANGES,
} from "./constants";
import { HOME_CONTENT } from "./content";
import type {
  Change,
  HomeQuery,
  HomeSearchParams,
  PageInfo,
  RankListItem,
} from "./types";

const numberFormatter = new Intl.NumberFormat("ar-EG");

const decimalFormatter = new Intl.NumberFormat("ar-EG", {
  maximumFractionDigits: 1,
});

const percentFormatter = new Intl.NumberFormat("ar-EG", {
  style: "percent",
  maximumFractionDigits: 0,
  signDisplay: "exceptZero",
});

const dateTimeFormatter = new Intl.DateTimeFormat("ar-EG", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: ANALYTICS_TIME_ZONE,
});

const dayFormatter = new Intl.DateTimeFormat("ar-EG", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

const relativeFormatter = new Intl.RelativeTimeFormat("ar", {
  numeric: "auto",
});

const regionNames = new Intl.DisplayNames(["ar"], { type: "region" });

const RELATIVE_UNITS: [number, Intl.RelativeTimeFormatUnit][] = [
  [60, "second"],
  [60, "minute"],
  [24, "hour"],
  [30, "day"],
  [12, "month"],
  [Number.POSITIVE_INFINITY, "year"],
];

export const formatNumber = (value: number) => numberFormatter.format(value);

export const formatDecimal = (value: number) => decimalFormatter.format(value);

export const formatDateTime = (value: string) =>
  dateTimeFormatter.format(new Date(value));

export function formatRelative(value: string) {
  let delta = (new Date(value).getTime() - Date.now()) / 1000;

  for (const [size, unit] of RELATIVE_UNITS) {
    if (Math.abs(delta) < size) {
      return relativeFormatter.format(Math.round(delta), unit);
    }

    delta /= size;
  }

  return formatDateTime(value);
}

export function formatBucketLabel(key: string, hourly: boolean) {
  if (hourly) return `${key.slice(11, 13)}:00`;

  const [year, month, day] = key.split("-").map(Number);

  return dayFormatter.format(
    new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, day ?? 1)),
  );
}

export function getChange(current: number, previous: number): Change {
  const content = HOME_CONTENT.stats;

  if (previous === 0) {
    return current === 0
      ? { label: content.noChange, tone: "flat" }
      : { label: content.new, tone: "new" };
  }

  const ratio = (current - previous) / previous;

  if (Math.abs(ratio) < 0.005) return { label: content.noChange, tone: "flat" };

  return {
    label: percentFormatter.format(ratio),
    tone: ratio > 0 ? "up" : "down",
  };
}

export function getCountryName(code: string | null) {
  if (!code) return HOME_CONTENT.countries.unknown;

  try {
    return regionNames.of(code) ?? code;
  } catch {
    return code;
  }
}

export function getCountryFlag(code: string | null) {
  if (!code || !/^[A-Z]{2}$/.test(code)) return "🌐";

  return code.replace(/./g, (char) =>
    String.fromCodePoint(127397 + char.charCodeAt(0)),
  );
}

export function getPageInfo(path: string): PageInfo {
  const [, locale = "", ...segments] = path.split("/");
  const subPath = segments.length > 0 ? `/${segments.join("/")}` : "";
  const known = PAGE_LABELS[subPath];

  if (known) return { label: known, locale };

  if (segments[0] === "blog" && segments[1]) {
    const slug = segments.slice(1).join("/").replace(/-/g, " ");

    return { label: `${HOME_CONTENT.pages.post}: ${slug}`, locale };
  }

  return { label: subPath || path, locale };
}

export const getLocaleLabel = (locale: string) =>
  LOCALE_LABELS[locale] ?? locale.toUpperCase();

export const getDeviceLabel = (device: DeviceType) => DEVICE_LABELS[device];

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export function parseHomeQuery(params: HomeSearchParams): HomeQuery {
  const rawRange = Number.parseInt(first(params[HOME_RANGE_PARAM]) ?? "", 10);
  const rawVisitor = first(params[HOME_VISITOR_PARAM]);

  return {
    range: RANGES.find((range) => range === rawRange) ?? DEFAULT_RANGE,
    visitorId: rawVisitor && ID_PATTERN.test(rawVisitor) ? rawVisitor : null,
  };
}

export function getHomeHref(
  range: AnalyticsRange,
  visitorId: string | null = null,
  hash = "",
) {
  const search = new URLSearchParams();

  if (range !== DEFAULT_RANGE) search.set(HOME_RANGE_PARAM, String(range));
  if (visitorId) search.set(HOME_VISITOR_PARAM, visitorId);

  const query = search.toString();
  const base = query ? `${ADMIN_HOME_PATH}?${query}` : ADMIN_HOME_PATH;

  return hash ? `${base}#${hash}` : base;
}

export function toPageItems(items: RankedItem[]): RankListItem[] {
  return items.map((item) => {
    const info = getPageInfo(item.key);

    return { ...item, label: info.label, hint: getLocaleLabel(info.locale) };
  });
}

export function toCountryItems(items: RankedItem[]): RankListItem[] {
  return items.map((item) => ({
    ...item,
    label: getCountryName(item.key || null),
    icon: getCountryFlag(item.key || null),
  }));
}

export function toDeviceItems(items: RankedItem[]): RankListItem[] {
  return items.map((item) => ({
    ...item,
    label: getDeviceLabel(
      item.key === "mobile" || item.key === "tablet" ? item.key : "desktop",
    ),
  }));
}

export function toBrowserItems(items: RankedItem[]): RankListItem[] {
  return items.map((item) => ({
    ...item,
    label: item.key || HOME_CONTENT.browsers.other,
  }));
}

export function toReferrerItems(items: RankedItem[]): RankListItem[] {
  return items.map((item) => ({
    ...item,
    label: item.key || HOME_CONTENT.referrers.direct,
  }));
}
