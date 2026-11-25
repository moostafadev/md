import type { Metadata } from "next";

import { BLOG_CONTENT, TermCreatePage } from "@/features/admin/blog";

export const metadata: Metadata = {
  title: BLOG_CONTENT.taxonomy.TAG.createTitle,
};

export default function AdminBlogTagNew() {
  return <TermCreatePage kind="TAG" />;
}
