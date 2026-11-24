import type { Metadata } from "next";

import { AdminPlaceholderPage } from "@/features/admin/placeholder";
import { getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: getAdminNavItem("products").label,
};

export default function AdminProducts() {
  return <AdminPlaceholderPage section="products" />;
}
