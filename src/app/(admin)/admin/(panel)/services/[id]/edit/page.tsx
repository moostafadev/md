import { Suspense } from "react";
import type { Metadata } from "next";

import {
  SERVICES_CONTENT,
  ServiceEditPage,
} from "@/features/admin/services";
import { AdminLoading } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: SERVICES_CONTENT.form.editTitle,
};

type Props = {
  params: Promise<{ id: string }>;
};

async function AdminServiceEditContent({ params }: Props) {
  const { id } = await params;

  return <ServiceEditPage id={id} />;
}

export default function AdminServiceEdit({ params }: Props) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminServiceEditContent params={params} />
    </Suspense>
  );
}
