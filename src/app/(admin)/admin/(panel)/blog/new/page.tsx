import { Suspense } from "react";
import type { Metadata } from "next";

import { BLOG_CONTENT, PostCreatePage } from "@/features/admin/blog";
import { AdminLoading } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: BLOG_CONTENT.form.createTitle,
};

export default function AdminPostNew() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <PostCreatePage />
    </Suspense>
  );
}
