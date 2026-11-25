import { Suspense } from "react";
import type { Metadata } from "next";

import { BLOG_CONTENT, TaxonomyPage } from "@/features/admin/blog";
import { AdminLoading } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: BLOG_CONTENT.taxonomy.TAG.title,
};

export default function AdminBlogTags() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <TaxonomyPage kind="TAG" />
    </Suspense>
  );
}
