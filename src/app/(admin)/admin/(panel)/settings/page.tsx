import type { Metadata } from "next";

import { AdminPlaceholderPage } from "@/features/admin/placeholder";
import { getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: getAdminNavItem("settings").label,
};

export default function AdminSettings() {
  return <AdminPlaceholderPage section="settings" />;
}
