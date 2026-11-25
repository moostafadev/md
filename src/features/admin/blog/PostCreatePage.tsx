import { PageHeading } from "@/features/client/PageHeading";

import { PostForm } from "./components/PostForm";
import { BLOG_CONTENT } from "./content";
import { getPostFormOptions } from "./data";

export async function PostCreatePage() {
  const content = BLOG_CONTENT.form;
  const options = await getPostFormOptions();

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.createEyebrow}
        title={content.createTitle}
        description={content.createDescription}
      />
      <PostForm options={options} />
    </main>
  );
}
