import { z } from "zod";

import { AiError } from "../errors";
import {
  MAX_CANDIDATES,
  MAX_RESULTS_PER_QUERY,
  buildQueries,
} from "./trend-config";
import { interleave, isJobPost, normalizeUrl } from "./trend-lib";
import type { TrendCandidate, TrendQuery } from "./types";

const ENDPOINT = "https://google.serper.dev/search";
const TIMEOUT_MS = 25_000;

const responseSchema = z.object({
  organic: z
    .array(
      z.object({
        title: z.string().optional(),
        link: z.string().optional(),
        snippet: z.string().optional(),
      }),
    )
    .optional(),
});

function getApiKey() {
  const apiKey = process.env.SERPER_API_KEY?.trim();

  if (!apiKey) throw new AiError("trendConfig");

  return apiKey;
}

async function searchQuery(
  apiKey: string,
  query: TrendQuery,
): Promise<TrendCandidate[]> {
  let response: Response;

  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "X-API-KEY": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        q: query.text,
        num: MAX_RESULTS_PER_QUERY,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
  } catch {
    throw new AiError("trendUnavailable");
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new AiError("trendConfig");
    }

    if (response.status === 429) {
      throw new AiError("trendSearchRate");
    }

    console.error("Serper search failed", {
      status: response.status,
      body: (await response.text().catch(() => "")).slice(0, 500),
    });

    throw new AiError("trendUnavailable");
  }

  const parsed = responseSchema.safeParse(
    await response.json().catch(() => null),
  );

  if (!parsed.success) return [];

  return (parsed.data.organic ?? []).flatMap((result) => {
    const title = result.title?.trim() ?? "";
    const url = result.link?.trim() ?? "";
    const content = result.snippet?.trim() ?? "";

    if (!title || !url || !content) return [];

    return [{ title, url, content, score: null }];
  });
}

export async function searchTrendSources(focus?: string) {
  const apiKey = getApiKey();

  const settled = await Promise.allSettled(
    buildQueries(focus).map((query) => searchQuery(apiKey, query)),
  );

  const lists = settled.flatMap((result) =>
    result.status === "fulfilled" ? [result.value] : [],
  );

  if (lists.length === 0) {
    const failure = settled.find(
      (result): result is PromiseRejectedResult => result.status === "rejected",
    );

    throw failure?.reason instanceof AiError
      ? failure.reason
      : new AiError("trendUnavailable");
  }

  const seen = new Set<string>();

  const candidates = interleave(lists)
    .filter((candidate) => {
      if (isJobPost(candidate)) return false;

      const key = normalizeUrl(candidate.url);

      if (seen.has(key)) return false;

      seen.add(key);
      return true;
    })
    .slice(0, MAX_CANDIDATES);

  if (candidates.length === 0) throw new AiError("noSources");

  return candidates;
}

