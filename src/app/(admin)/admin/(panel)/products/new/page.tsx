import { Suspense } from "react";
import type { Metadata } from "next";

import { ProductCreatePage } from "@/features/admin/products";
import { AdminLoading, getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: `${getAdminNavItem("products").label} | إضافة`,
};

export default function AdminNewProduct() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <ProductCreatePage />
    </Suspense>
  );
}
