import { Suspense } from "react";
import type { Metadata } from "next";

import { ProductEditPage } from "@/features/admin/products";
import { AdminLoading, getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: `${getAdminNavItem("products").label} | تعديل`,
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function AdminEditProduct({ params }: Props) {
  const { id } = await params;

  return (
    <Suspense fallback={<AdminLoading />}>
      <ProductEditPage id={id} />
    </Suspense>
  );
}
