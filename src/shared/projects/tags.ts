const SEPARATOR = /[,،\n]/;

type TagLimits = {
  count: number;
  tagMax: number;
};

export function normalizeTags(value: string, limits: TagLimits): string[] {
  const seen = new Set<string>();
  const tags: string[] = [];

  for (const item of value.split(SEPARATOR)) {
    const tag = item.trim().slice(0, limits.tagMax);
    const key = tag.toLowerCase();

    if (!tag || seen.has(key)) continue;

    seen.add(key);
    tags.push(tag);

    if (tags.length >= limits.count) break;
  }

  return tags;
}
