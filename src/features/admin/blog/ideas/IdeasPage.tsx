import { PageHeading } from "@/features/client/PageHeading";
import { getAuthorStyle, getBlogTrendIdeas } from "@/server/blog/ai-settings";

import { TREND_IDEAS_CONTENT } from "./content";
import { IdeasWorkspace } from "./components/IdeasWorkspace";
import { toIdeaItem } from "./lib";

export async function IdeasPage() {
  const [ideas, authorStyle] = await Promise.all([
    getBlogTrendIdeas(),
    getAuthorStyle(),
  ]);

  return (
    <main className="flex flex-1 flex-col gap-4 md:gap-6">
      <PageHeading
        eyebrow={TREND_IDEAS_CONTENT.eyebrow}
        title={TREND_IDEAS_CONTENT.title}
        description={TREND_IDEAS_CONTENT.description}
      />
      <IdeasWorkspace
        initialIdeas={ideas.map(toIdeaItem)}
        initialStyle={authorStyle}
      />
    </main>
  );
}
