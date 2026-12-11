import type { DashboardContent } from "@/server/analytics/content-types";
import type {
  AnalyticsRange,
  DashboardAnalytics,
} from "@/server/analytics/types";

import {
  HEATMAP_DAY_ORDER,
  HEATMAP_HOUR_LIST,
  LOCALE_NAMES,
  RANGE_LABELS,
} from "./constants";
import { HOME_CONTENT } from "./content";
import {
  getConversionRate,
  getWeekdayLabel,
  padHour,
  toBrowserItems,
  toCountryItems,
  toDeviceItems,
  toPageItems,
  toReferrerItems,
} from "./lib";
import type { RankListItem } from "./types";

type Cell = string | number | null;

type Row = Cell[];

const BOM = "\uFEFF";

const FORMULA_PREFIX = /^[=+\-@\t\r]/;

function escapeCell(cell: Cell) {
  if (cell === null) return "";

  if (typeof cell === "number")
    return Number.isFinite(cell) ? String(cell) : "";

  const text = FORMULA_PREFIX.test(cell) ? `'${cell}` : cell;

  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function section(title: string, header: string[], rows: Row[]): Row[] {
  return [[title], header, ...rows, []];
}

function rankRows(items: RankListItem[]): Row[] {
  return items.map((item) => [item.label, item.key, item.views, item.visitors]);
}

const toPercent = (value: number) => Number((value * 100).toFixed(2));

export function getExportFileName(range: AnalyticsRange, date: Date) {
  return `${HOME_CONTENT.export.filePrefix}-${range}d-${date
    .toISOString()
    .slice(0, 10)}.csv`;
}

export function buildAnalyticsCsv(
  range: AnalyticsRange,
  analytics: DashboardAnalytics,
  content: DashboardContent,
  generatedAt: Date,
) {
  const text = HOME_CONTENT;
  const labels = text.export;
  const { totals } = analytics;
  const { tickets } = content;

  const rate = getConversionRate(tickets.total, totals.visitors);
  const previousRate = getConversionRate(
    tickets.previousTotal,
    totals.previousVisitors,
  );

  const rankHeader = [
    labels.item,
    labels.key,
    text.stats.views,
    text.stats.visitors,
  ];

  const entryHeader = [
    labels.item,
    labels.key,
    text.stats.sessions,
    text.stats.visitors,
  ];

  const rows: Row[] = [
    [labels.period, RANGE_LABELS[range]],
    [labels.generatedAt, generatedAt.toISOString()],
    [],

    ...section(
      labels.summary,
      [labels.metric, labels.value, labels.previousValue],
      [
        [text.stats.views, totals.views, totals.previousViews],
        [text.stats.visitors, totals.visitors, totals.previousVisitors],
        [text.stats.sessions, totals.sessions, null],
        [text.stats.online, totals.online, null],
        [text.audience.new, analytics.audience.newVisitors, null],
        [text.audience.returning, analytics.audience.returningVisitors, null],
        [labels.ticketsTotal, tickets.total, tickets.previousTotal],
        [labels.conversion, toPercent(rate), toPercent(previousRate)],
      ],
    ),

    ...section(
      labels.timeline,
      [
        labels.date,
        text.stats.views,
        text.stats.visitors,
        labels.previousDate,
        `${text.stats.views} (${text.chart.previous})`,
        `${text.stats.visitors} (${text.chart.previous})`,
      ],
      analytics.timeline.map((point) => [
        point.key,
        point.views,
        point.visitors,
        point.previousKey,
        point.previousViews,
        point.previousVisitors,
      ]),
    ),

    ...section(
      labels.heatmap,
      [labels.day, ...HEATMAP_HOUR_LIST.map(padHour)],
      HEATMAP_DAY_ORDER.map((day) => [
        getWeekdayLabel(day),
        ...HEATMAP_HOUR_LIST.map((hour) => analytics.heatmap[day]?.[hour] ?? 0),
      ]),
    ),

    ...section(
      text.pages.title,
      rankHeader,
      rankRows(toPageItems(analytics.pages)),
    ),

    ...section(
      text.entryPages.title,
      entryHeader,
      rankRows(toPageItems(analytics.entryPages)),
    ),

    ...section(
      text.locales.title,
      rankHeader,
      analytics.locales.map((item) => [
        LOCALE_NAMES[item.key] ?? text.locales.unknown,
        item.key,
        item.views,
        item.visitors,
      ]),
    ),

    ...section(
      text.countries.title,
      rankHeader,
      rankRows(toCountryItems(analytics.countries)),
    ),

    ...section(
      text.devices.title,
      rankHeader,
      rankRows(toDeviceItems(analytics.devices)),
    ),

    ...section(
      text.browsers.title,
      rankHeader,
      rankRows(toBrowserItems(analytics.browsers)),
    ),

    ...section(
      text.referrers.title,
      rankHeader,
      rankRows(toReferrerItems(analytics.referrers)),
    ),

    ...section(
      text.readers.title,
      [
        labels.post,
        labels.seconds,
        labels.averageSeconds,
        text.units.readSessions,
      ],
      content.topPosts.map((post) => [
        post.title,
        post.seconds,
        Math.round(post.averageSeconds),
        post.sessions,
      ]),
    ),

    ...section(
      text.faqs.title,
      [labels.question, labels.clicks],
      content.topFaqs.items.map((faq) => [faq.question, faq.clicks]),
    ),

    ...section(
      text.tickets.clients.title,
      [labels.item, labels.value],
      [
        ["عميل", tickets.customers],
        ["شركة", tickets.companies],
      ],
    ),

    ...section(
      text.tickets.interests.title,
      [labels.item, labels.value],
      [
        ["خدمة", tickets.services],
        ["منتج", tickets.products],
      ],
    ),
  ];

  return (
    BOM + rows.map((row) => row.map(escapeCell).join(",")).join("\r\n") + "\r\n"
  );
}
