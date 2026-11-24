import { SERVICE_LIMITS } from "./constants";

const SEPARATOR = /[,،\n]/;

export function normalizeKeywords(value: string): string | null {
  const seen = new Set<string>();
  const keywords: string[] = [];

  for (const item of value.split(SEPARATOR)) {
    const keyword = item.trim().slice(0, SERVICE_LIMITS.keywords.tagMax);
    const key = keyword.toLowerCase();

    if (!keyword || seen.has(key)) continue;

    seen.add(key);
    keywords.push(keyword);

    if (keywords.length >= SERVICE_LIMITS.keywords.count) break;
  }

  return keywords.length > 0 ? keywords.join(", ") : null;
}
