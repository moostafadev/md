export const TAG_SEPARATOR = /[,،\n]/;

export const TAG_SEPARATOR_KEYS: ReadonlySet<string> = new Set([",", "،"]);

export function splitTags(value: string) {
  return value
    .split(TAG_SEPARATOR)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function parseTags(value: unknown) {
  return typeof value === "string" ? splitTags(value) : [];
}

export function serializeTags(tags: string[]) {
  return tags.join(", ");
}

export function mergeTags(
  current: string[],
  incoming: string[],
  maxTags: number,
  maxTagLength: number,
) {
  const next = [...current];
  const seen = new Set(current.map((tag) => tag.toLowerCase()));

  for (const raw of incoming) {
    if (next.length >= maxTags) break;

    const tag = raw.slice(0, maxTagLength);
    const key = tag.toLowerCase();

    if (seen.has(key)) continue;

    seen.add(key);
    next.push(tag);
  }

  return next;
}
