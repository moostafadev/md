import { Suspense } from "react";
import type { Metadata } from "next";

import { ProductsPage } from "@/features/admin/products";
import { AdminLoading, getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: getAdminNavItem("products").label,
};

export default function AdminProducts() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <ProductsPage />
    </Suspense>
  );
}
