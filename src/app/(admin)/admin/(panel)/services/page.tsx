import type { Metadata } from "next";

import { AdminPlaceholderPage } from "@/features/admin/placeholder";
import { getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: getAdminNavItem("services").label,
};

export default function AdminServices() {
  return <AdminPlaceholderPage section="services" />;
}
