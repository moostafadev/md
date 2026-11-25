import { Suspense } from "react";
import type { Metadata } from "next";

import { BLOG_CONTENT, TermEditPage } from "@/features/admin/blog";
import { AdminLoading } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: BLOG_CONTENT.taxonomy.CATEGORY.editTitle,
};

type Props = {
  params: Promise<{ id: string }>;
};

async function AdminBlogCategoryEditContent({ params }: Props) {
  const { id } = await params;

  return <TermEditPage kind="CATEGORY" id={id} />;
}

export default function AdminBlogCategoryEdit({ params }: Props) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminBlogCategoryEditContent params={params} />
    </Suspense>
  );
}
