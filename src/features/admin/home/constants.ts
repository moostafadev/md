import { Monitor, Smartphone, Tablet } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { COLOR } from "@/constants/types";
import type { AnalyticsRange, DeviceType } from "@/server/analytics/types";

import type { ChangeTone } from "./types";

export const HOME_RANGE_PARAM = "range";

export const HOME_VISITOR_PARAM = "visitor";

export const JOURNEY_ANCHOR = "visitor-journey";

export const DEFAULT_RANGE: AnalyticsRange = 7;

export const RANGES: AnalyticsRange[] = [1, 7, 30, 90];

export const RANGE_LABELS: Record<AnalyticsRange, string> = {
  1: "آخر 24 ساعة",
  7: "آخر 7 أيام",
  30: "آخر 30 يومًا",
  90: "آخر 90 يومًا",
};

export const PAGE_LABELS: Record<string, string> = {
  "": "الصفحة الرئيسية",
  "/about": "من نحن",
  "/blog": "المدونة",
  "/contact": "تواصل معنا",
  "/projects": "الأعمال",
  "/privacy": "سياسة الخصوصية",
  "/terms": "الشروط والأحكام",
  "/cookies": "سياسة ملفات الارتباط",
};

export const LOCALE_LABELS: Record<string, string> = {
  ar: "AR",
  en: "EN",
};

export const DEVICE_LABELS: Record<DeviceType, string> = {
  mobile: "جوال",
  tablet: "جهاز لوحي",
  desktop: "كمبيوتر",
};

export const DEVICE_ICONS: Record<DeviceType, LucideIcon> = {
  mobile: Smartphone,
  tablet: Tablet,
  desktop: Monitor,
};

export const CHANGE_COLORS: Record<ChangeTone, COLOR> = {
  up: "SUCCESS",
  down: "DANGER",
  flat: "NEUTRAL",
  new: "INFO",
};
