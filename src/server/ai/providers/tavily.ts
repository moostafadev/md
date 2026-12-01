import { z } from "zod";

import { AiError } from "../errors";
import {
  MAX_CANDIDATES,
  MAX_RESULTS_PER_QUERY,
  buildQueries,
} from "./trend-config";
import { interleave, isJobPost, normalizeUrl } from "./trend-lib";
import type { TrendCandidate, TrendQuery } from "./types";

const ENDPOINT = "https://api.tavily.com/search";
const TIMEOUT_MS = 25_000;

const responseSchema = z.object({
  results: z.array(
    z.object({
      title: z.string().optional(),
      url: z.string().url(),
      content: z.string().optional(),
      score: z.number().optional(),
    }),
  ),
});

function getApiKey() {
  const apiKey = process.env.TAVILY_API_KEY?.trim();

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
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: query.text,
        topic: "general",
        search_depth: "basic",
        time_range: "week",
        max_results: MAX_RESULTS_PER_QUERY,
        include_answer: false,
        include_raw_content: false,
        ...(query.includeDomains
          ? { include_domains: query.includeDomains }
          : {}),
        ...(query.excludeDomains
          ? { exclude_domains: query.excludeDomains }
          : {}),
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

    if (
      response.status === 429 ||
      response.status === 432 ||
      response.status === 433
    ) {
      throw new AiError("trendSearchRate");
    }

    console.error("Tavily search failed", {
      status: response.status,
      body: (await response.text().catch(() => "")).slice(0, 500),
    });

    throw new AiError("trendUnavailable");
  }

  const parsed = responseSchema.safeParse(
    await response.json().catch(() => null),
  );

  if (!parsed.success) return [];

  return parsed.data.results.map((result) => ({
    title: result.title?.trim() ?? "",
    url: result.url,
    content: result.content?.trim() ?? "",
    score: result.score ?? null,
  }));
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

export type ArticleResearchSource = {
  title: string;
  url: string;
  content: string;
  score: number | null;
};

export async function searchArticleSources(
  topic: string,
  locale: "ar" | "en",
  resultCount: number,
): Promise<ArticleResearchSource[]> {
  const apiKey = getApiKey();
  let response: Response;

  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query:
          locale === "ar"
            ? `${topic} مصادر رسمية وشروحات تقنية`
            : `${topic} official documentation technical guides best practices`,
        topic: "general",
        search_depth: "advanced",
        max_results: Math.min(MAX_RESULTS_PER_QUERY, Math.max(1, resultCount)),
        include_answer: false,
        include_raw_content: false,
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

    if ([429, 432, 433].includes(response.status)) {
      throw new AiError("trendSearchRate");
    }

    console.error("Tavily article research failed", {
      status: response.status,
      body: (await response.text().catch(() => "")).slice(0, 500),
    });

    throw new AiError("trendUnavailable");
  }

  const parsed = responseSchema.safeParse(
    await response.json().catch(() => null),
  );

  if (!parsed.success) throw new AiError("noSources");

  const seen = new Set<string>();
  const sources = parsed.data.results.flatMap((result) => {
    const title = result.title?.trim().slice(0, 180) ?? "";
    const content = result.content?.trim().slice(0, 1800) ?? "";

    let url: URL;

    try {
      url = new URL(result.url);
    } catch {
      return [];
    }

    if (
      !["http:", "https:"].includes(url.protocol) ||
      url.username ||
      url.password ||
      !title ||
      !content ||
      isJobPost({
        title,
        url: url.toString(),
        content,
        score: result.score ?? null,
      })
    ) {
      return [];
    }

    const key = normalizeUrl(url.toString());

    if (seen.has(key)) return [];

    seen.add(key);

    return [
      {
        title,
        url: url.toString(),
        content,
        score: result.score ?? null,
      },
    ];
  });

  if (sources.length === 0) throw new AiError("noSources");

  return sources.slice(0, Math.min(MAX_RESULTS_PER_QUERY, resultCount));
}
