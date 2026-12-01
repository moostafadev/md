import { searchTrendSources } from "./tavily";
import { generateTrendIdeas } from "./trend-ideas";
import { toTrendSource } from "./trend-lib";
import type { TrendCandidate, TrendIdea } from "./types";

function toFallbackIdeas(candidates: TrendCandidate[]): TrendIdea[] {
  return candidates.map((candidate) => ({
    titleAr: candidate.title,
    titleEn: candidate.title,
    summaryAr: candidate.content,
    summaryEn: "",
    sources: [toTrendSource(candidate)],
  }));
}

export async function researchTrends(
  searchFocus?: string,
): Promise<TrendIdea[]> {
  const candidates = await searchTrendSources(searchFocus);

  try {
    return await generateTrendIdeas(candidates, searchFocus);
  } catch (error) {
    console.warn(
      "Trend idea generation failed; returning filtered search results",
      error,
    );

    return toFallbackIdeas(candidates);
  }
}
