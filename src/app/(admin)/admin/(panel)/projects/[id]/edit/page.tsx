import { Suspense } from "react";
import type { Metadata } from "next";

import { PROJECTS_CONTENT, ProjectEditPage } from "@/features/admin/projects";
import { AdminLoading } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: PROJECTS_CONTENT.form.editTitle,
};

type Props = {
  params: Promise<{ id: string }>;
};

async function AdminProjectEditContent({ params }: Props) {
  const { id } = await params;

  return <ProjectEditPage id={id} />;
}

export default function AdminProjectEdit({ params }: Props) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminProjectEditContent params={params} />
    </Suspense>
  );
}
