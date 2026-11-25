import type { Metadata } from "next";

import { BLOG_CONTENT, TermCreatePage } from "@/features/admin/blog";

export const metadata: Metadata = {
  title: BLOG_CONTENT.taxonomy.CATEGORY.createTitle,
};

export default function AdminBlogCategoryNew() {
  return <TermCreatePage kind="CATEGORY" />;
}
