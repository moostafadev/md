import { PanelHeading } from "@/components/custom/panel-heading";
import { getAuthorStyle, getBlogTrendIdeas } from "@/server/blog/ai-settings";

import { TREND_IDEAS_CONTENT } from "./content";
import { IdeasWorkspace } from "./components/IdeasWorkspace";
import { toIdeaItem } from "./lib";

export async function IdeasPanel() {
  const [ideas, authorStyle] = await Promise.all([
    getBlogTrendIdeas(),
    getAuthorStyle(),
  ]);

  return (
    <section className="flex flex-col gap-4 md:gap-6">
      <PanelHeading
        title={TREND_IDEAS_CONTENT.title}
        description={TREND_IDEAS_CONTENT.description}
      />

      <IdeasWorkspace
        initialIdeas={ideas.map(toIdeaItem)}
        initialStyle={authorStyle}
      />
    </section>
  );
}
