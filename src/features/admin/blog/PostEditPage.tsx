import { notFound } from "next/navigation";

import { PageHeading } from "@/features/client/PageHeading";
import { getAdminPost } from "@/server/blog/queries";

import { PostForm } from "./components/PostForm";
import { BLOG_CONTENT } from "./content";
import { getPostFormOptions } from "./data";
import type { PostEditPageProps } from "./types";

export async function PostEditPage({ id }: PostEditPageProps) {
  const [post, options] = await Promise.all([
    getAdminPost(id),
    getPostFormOptions(),
  ]);

  if (!post) notFound();

  const content = BLOG_CONTENT.form;

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={BLOG_CONTENT.tabs.label}
        title={content.editTitle}
        description={content.editDescription}
      />
      <PostForm key={post.id} post={post} options={options} />
    </main>
  );
}
