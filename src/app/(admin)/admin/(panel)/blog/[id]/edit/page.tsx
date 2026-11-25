import { Suspense } from "react";
import type { Metadata } from "next";

import { BLOG_CONTENT, PostEditPage } from "@/features/admin/blog";
import { AdminLoading } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: BLOG_CONTENT.form.editTitle,
};

type Props = {
  params: Promise<{ id: string }>;
};

async function AdminPostEditContent({ params }: Props) {
  const { id } = await params;

  return <PostEditPage id={id} />;
}

export default function AdminPostEdit({ params }: Props) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminPostEditContent params={params} />
    </Suspense>
  );
}
