import { ANALYTICS_TIME_ZONE, ID_PATTERN } from "@/server/analytics/constants";
import type { TicketStats } from "@/server/analytics/content-types";
import type {
  AnalyticsRange,
  AudienceSplit,
  DeviceType,
  RankedItem,
  WeeklyHeatmap,
} from "@/server/analytics/types";
import type { AdminTicket } from "@/server/tickets/types";

import { ADMIN_HOME_PATH, ADMIN_NAV } from "../shell/constants";
import { TICKETS_CONTENT } from "../tickets/content";
import {
  DEFAULT_RANGE,
  DEVICE_LABELS,
  EXPORT_ENDPOINT,
  HOME_RANGE_PARAM,
  HOME_VISITOR_PARAM,
  LOCALE_LABELS,
  LOCALE_NAMES,
  LOCALE_TONES,
  PAGE_LABELS,
  RANGES,
} from "./constants";
import { HOME_CONTENT } from "./content";
import type {
  Change,
  HeatmapPeak,
  HomeQuery,
  HomeSearchParams,
  PageInfo,
  RankListItem,
  SplitSegment,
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

const shareFormatter = new Intl.NumberFormat("ar-EG", {
  style: "percent",
  maximumFractionDigits: 0,
});

const rateFormatter = new Intl.NumberFormat("ar-EG", {
  style: "percent",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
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

const weekdayFormatter = new Intl.DateTimeFormat("ar-EG", {
  weekday: "long",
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

const FIRST_SUNDAY_UTC = Date.UTC(2023, 0, 1);

export const formatNumber = (value: number) => numberFormatter.format(value);

export const formatDecimal = (value: number) => decimalFormatter.format(value);

export const formatShare = (value: number) => shareFormatter.format(value);

export const formatRate = (value: number) => rateFormatter.format(value);

export const formatDateTime = (value: string) =>
  dateTimeFormatter.format(new Date(value));

export const padHour = (hour: number) => String(hour).padStart(2, "0");

export const formatHour = (hour: number) => `${padHour(hour)}:00`;

export const getWeekdayLabel = (day: number) =>
  weekdayFormatter.format(new Date(FIRST_SUNDAY_UTC + day * 86_400_000));

export function formatDuration(totalSeconds: number) {
  const units = HOME_CONTENT.units;
  const seconds = Math.max(0, Math.round(totalSeconds));

  if (seconds < 60) return `${formatNumber(seconds)} ${units.second}`;

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    const rest = seconds % 60;

    return rest > 0
      ? `${formatNumber(minutes)} ${units.minute} ${formatNumber(rest)} ${units.second}`
      : `${formatNumber(minutes)} ${units.minute}`;
  }

  const hours = Math.floor(minutes / 60);
  const restMinutes = minutes % 60;

  return restMinutes > 0
    ? `${formatNumber(hours)} ${units.hour} ${formatNumber(restMinutes)} ${units.minute}`
    : `${formatNumber(hours)} ${units.hour}`;
}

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

export const getConversionRate = (tickets: number, visitors: number) =>
  visitors > 0 ? tickets / visitors : 0;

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

export function getHeatColor(value: number, max: number) {
  if (value <= 0 || max <= 0) return "var(--secondary)";

  const strength = Math.round(15 + (value / max) * 85);

  return `color-mix(in oklab, var(--primary) ${strength}%, var(--secondary))`;
}

export function getPeakCell(heatmap: WeeklyHeatmap): HeatmapPeak | null {
  let peak: HeatmapPeak | null = null;

  for (const [day, hours] of heatmap.entries()) {
    for (const [hour, views] of hours.entries()) {
      if (views > (peak?.views ?? 0)) peak = { day, hour, views };
    }
  }

  return peak;
}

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

export const getExportHref = (range: AnalyticsRange) =>
  `${EXPORT_ENDPOINT}?range=${range}`;

export const getPostEditHref = (id: string) =>
  `${ADMIN_NAV.blog.href}/${id}/edit`;

export const getNewPostHref = () => `${ADMIN_NAV.blog.href}/new`;

export function getTicketSummary(ticket: AdminTicket) {
  const parts =
    ticket.clientType === "COMPANY"
      ? [ticket.companyName, ticket.offerTitle]
      : [
          ticket.interest ? TICKETS_CONTENT.interests[ticket.interest] : null,
          ticket.choiceTitle,
        ];

  const text = parts.filter(Boolean).join(" · ");

  return text || null;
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

export function toLocaleSegments(items: RankedItem[]): SplitSegment[] {
  return items.map((item) => ({
    key: item.key || "unknown",
    label: LOCALE_NAMES[item.key] ?? HOME_CONTENT.locales.unknown,
    hint: item.key ? getLocaleLabel(item.key) : undefined,
    detail: `${formatNumber(item.visitors)} ${HOME_CONTENT.units.visitors}`,
    value: item.views,
    tone: LOCALE_TONES[item.key] ?? "warning",
  }));
}

export function toAudienceSegments(audience: AudienceSplit): SplitSegment[] {
  const content = HOME_CONTENT.audience;

  return [
    {
      key: "new",
      label: content.new,
      value: audience.newVisitors,
      tone: "success",
    },
    {
      key: "returning",
      label: content.returning,
      value: audience.returningVisitors,
      tone: "primary",
    },
  ];
}

export function toTicketClientSegments(stats: TicketStats): SplitSegment[] {
  const labels = TICKETS_CONTENT.clientTypes;

  return [
    {
      key: "customers",
      label: labels.CUSTOMER,
      value: stats.customers,
      tone: "primary",
    },
    {
      key: "companies",
      label: labels.COMPANY,
      value: stats.companies,
      tone: "info",
    },
  ];
}

export function toTicketInterestSegments(stats: TicketStats): SplitSegment[] {
  const labels = TICKETS_CONTENT.interests;

  return [
    {
      key: "services",
      label: labels.SERVICE,
      value: stats.services,
      tone: "success",
    },
    {
      key: "products",
      label: labels.PRODUCT,
      value: stats.products,
      tone: "warning",
    },
  ];
}
