import { JOB_PATTERN } from "./trend-config";
import type { TrendCandidate, TrendSource } from "./types";

const CONTENT_SAMPLE = 200;

export function isJobPost(candidate: TrendCandidate) {
  return JOB_PATTERN.test(
    `${candidate.title} ${candidate.url} ${candidate.content.slice(0, CONTENT_SAMPLE)}`,
  );
}

export function normalizeUrl(value: string) {
  try {
    const url = new URL(value);

    return `${url.hostname}${url.pathname}`.toLowerCase().replace(/\/+$/, "");
  } catch {
    return value;
  }
}

export function interleave<T>(lists: T[][]) {
  const longest = Math.max(0, ...lists.map((list) => list.length));
  const result: T[] = [];

  for (let index = 0; index < longest; index += 1) {
    for (const list of lists) {
      const item = list[index];

      if (item) result.push(item);
    }
  }

  return result;
}

export function toTrendSource(candidate: TrendCandidate): TrendSource {
  return {
    title: candidate.title,
    uri: candidate.url,
    score: candidate.score,
  };
}
