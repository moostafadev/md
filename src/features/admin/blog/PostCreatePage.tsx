import { PageHeading } from "@/features/client/PageHeading";
import { getBlogTrendIdea } from "@/server/blog/ai-settings";

import { PostForm } from "./components/PostForm";
import { BLOG_CONTENT } from "./content";
import { getPostFormOptions } from "./data";

export async function PostCreatePage({ ideaId }: { ideaId?: string }) {
  const content = BLOG_CONTENT.form;
  const [options, idea] = await Promise.all([
    getPostFormOptions(),
    ideaId ? getBlogTrendIdea(ideaId) : null,
  ]);
  const initialPrompt = idea
    ? {
        topic: idea.titleAr,
        notes: idea.summaryAr,
      }
    : undefined;

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={BLOG_CONTENT.tabs.label}
        title={content.createTitle}
        description={content.createDescription}
      />
      <PostForm options={options} initialPrompt={initialPrompt} />
    </main>
  );
}
