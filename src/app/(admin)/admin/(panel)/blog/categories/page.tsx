import { Suspense } from "react";
import type { Metadata } from "next";

import { BLOG_CONTENT, TaxonomyPage } from "@/features/admin/blog";
import { AdminLoading } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: BLOG_CONTENT.taxonomy.CATEGORY.title,
};

export default function AdminBlogCategories() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <TaxonomyPage kind="CATEGORY" />
    </Suspense>
  );
}
