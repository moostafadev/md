import { Suspense } from "react";
import type { Metadata } from "next";

import { BLOG_CONTENT, TermEditPage } from "@/features/admin/blog";
import { AdminLoading } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: BLOG_CONTENT.taxonomy.TAG.editTitle,
};

type Props = {
  params: Promise<{ id: string }>;
};

async function AdminBlogTagEditContent({ params }: Props) {
  const { id } = await params;

  return <TermEditPage kind="TAG" id={id} />;
}

export default function AdminBlogTagEdit({ params }: Props) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminBlogTagEditContent params={params} />
    </Suspense>
  );
}
