import type { getBlogTrendIdeas } from "@/server/blog/ai-settings";

import type { IdeaItem } from "./types";

type IdeaRecord = Awaited<ReturnType<typeof getBlogTrendIdeas>>[number];

export function toIdeaItem(idea: IdeaRecord): IdeaItem {
  return {
    id: idea.id,
    title: idea.titleAr,
    content: idea.summaryAr,
    sources: idea.sources.map((source) => ({
      title: source.title,
      url: source.uri,
      score: source.score,
    })),
    createdAt: idea.createdAt.toISOString(),
  };
}
