import { Suspense } from "react";
import type { Metadata } from "next";

import { BLOG_CONTENT, PostCreatePage } from "@/features/admin/blog";
import { AdminLoading } from "@/features/admin/shell";

export const maxDuration = 300;

export const metadata: Metadata = {
  title: BLOG_CONTENT.form.createTitle,
};

async function AdminPostNewContent({
  searchParams,
}: {
  searchParams: Promise<{ ideaId?: string }>;
}) {
  const { ideaId } = await searchParams;

  return <PostCreatePage ideaId={ideaId} />;
}

export default function AdminPostNew({
  searchParams,
}: {
  searchParams: Promise<{ ideaId?: string }>;
}) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminPostNewContent searchParams={searchParams} />
    </Suspense>
  );
}
