import { Suspense } from "react";
import type { Metadata } from "next";

import { BLOG_CONTENT, PostsPage } from "@/features/admin/blog";
import { AdminLoading } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: BLOG_CONTENT.list.title,
};

export default function AdminBlog() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <PostsPage />
    </Suspense>
  );
}
