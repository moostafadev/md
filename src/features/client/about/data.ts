import { getT } from "@/shared/i18n/dictionaries";
import type { Locale } from "@/shared/i18n/config";

import {
  EXPERIENCE_KEYS,
  FRONTEND_START,
  FULLSTACK_START,
  PRINCIPLES,
  SKILL_GROUPS,
} from "./constants";
import type {
  ExperienceData,
  PrincipleItem,
  SkillGroup,
  StatItem,
} from "./types";

type ExperienceSnapshot = {
  total: number;
  frontend: number;
  fullstack: number;
};

function elapsedMonths(start: Date, end = new Date()) {
  return Math.max(
    0,
    (end.getFullYear() - start.getFullYear()) * 12 +
      end.getMonth() -
      start.getMonth(),
  );
}

function getExperienceSnapshot(): ExperienceSnapshot {
  const now = new Date();
  const frontendEnd = new Date(
    Math.min(now.getTime(), FULLSTACK_START.getTime()),
  );

  const toHalfYears = (months: number) => Math.floor(months / 6) / 2;

  return {
    total: toHalfYears(elapsedMonths(FRONTEND_START, now)),
    frontend: toHalfYears(elapsedMonths(FRONTEND_START, frontendEnd)),
    fullstack: toHalfYears(elapsedMonths(FULLSTACK_START, now)),
  };
}

export function formatDuration(years: number, locale: Locale) {
  if (locale === "ar") {
    if (years === 0.5) return "أكثر من نصف سنة";
    if (years === 1) return "أكثر من سنة";
    if (years === 1.5) return "أكثر من سنة ونصف";
    if (years === 2) return "أكثر من سنتين";
    if (years % 1 === 0.5) return `أكثر من ${Math.floor(years)} سنوات ونصف`;
    return `أكثر من ${years} سنوات`;
  }

  const value = years.toFixed(years % 1 ? 1 : 0);
  return `Over ${value} ${years === 1 ? "year" : "years"}`;
}

export function getExperienceSummary(locale: Locale) {
  const snapshot = getExperienceSnapshot();
  const total = formatDuration(snapshot.total, locale);
  const frontend = formatDuration(snapshot.frontend, locale);
  const fullstack = formatDuration(snapshot.fullstack, locale);

  if (locale === "ar") {
    return `أعمل كمطوّر مستقل منذ ${total}، منها ${frontend} في تطوير Frontend و${fullstack} في تطوير Full-stack. أهتم بالواجهات المتجاوبة والمكونات القابلة لإعادة الاستخدام، وبميزات Next.js المتكاملة عبر Server Actions وRoute Handlers، مع تركيز على بنية نظيفة وأداء عالٍ.`;
  }

  return `I've been working as a freelance developer for ${total.toLowerCase()}, including ${frontend.toLowerCase()} in Frontend development and ${fullstack.toLowerCase()} in Full-stack development. I focus on responsive interfaces, reusable components, and Next.js full-stack features powered by Server Actions and Route Handlers, with clean architecture and performance in mind.`;
}

export function getStats(locale: Locale): StatItem[] {
  const t = getT(locale);
  const snapshot = getExperienceSnapshot();

  return [
    {
      value: `${snapshot.total.toFixed(snapshot.total % 1 ? 1 : 0)}+`,
      label: t.about.statExperience,
    },
    { value: "20+", label: t.about.statSkills },
    { value: "6+", label: t.about.statAreas },
  ];
}

export function getPrinciples(locale: Locale): PrincipleItem[] {
  const t = getT(locale);
  const translations = [
    [t.about.principleOneTitle, t.about.principleOneDescription],
    [t.about.principleTwoTitle, t.about.principleTwoDescription],
    [t.about.principleThreeTitle, t.about.principleThreeDescription],
    [t.about.principleFourTitle, t.about.principleFourDescription],
  ] as const;

  return PRINCIPLES.map((item, index) => ({
    number: `0${index + 1}`,
    title: translations[index][0],
    description: translations[index][1],
    Icon: item.Icon,
  }));
}

export function getSkillGroups(locale: Locale): SkillGroup[] {
  const t = getT(locale);
  const titles = [
    t.about.skillLanguagesTitle,
    t.about.skillFrontendTitle,
    t.about.skillBackendTitle,
    t.about.skillDataTitle,
    t.about.skillStylingTitle,
    t.about.skillToolsTitle,
  ];

  return SKILL_GROUPS.map((group, index) => ({
    number: `0${index + 1}`,
    title: titles[index],
    items: group.items,
  }));
}

export function getExperience(locale: Locale): ExperienceData {
  const t = getT(locale);
  const snapshot = getExperienceSnapshot();
  const items = {
    One: t.about.experienceItemOne,
    Two: t.about.experienceItemTwo,
    Three: t.about.experienceItemThree,
    Four: t.about.experienceItemFour,
    Five: t.about.experienceItemFive,
    Six: t.about.experienceItemSix,
  };

  return {
    role: t.about.experienceRole,
    type: t.about.experienceType,
    period: `${locale === "ar" ? "أبريل 2023" : "April 2023"} - ${t.about.experiencePresent}`,
    frontendPeriod:
      locale === "ar"
        ? `Frontend - أبريل 2023 إلى أبريل 2025 (${formatDuration(snapshot.frontend, locale)})`
        : `Frontend - April 2023 to April 2025 (${formatDuration(snapshot.frontend, locale)})`,
    fullstackPeriod:
      locale === "ar"
        ? `Full-stack - مايو 2025 إلى الآن (${formatDuration(snapshot.fullstack, locale)})`
        : `Full-stack - May 2025 to Present (${formatDuration(snapshot.fullstack, locale)})`,
    items: EXPERIENCE_KEYS.map((key) => items[key]),
    frontendItems: [items.One, items.Two],
    fullstackItems: [items.Three, items.Four, items.Five, items.Six],
  };
}
