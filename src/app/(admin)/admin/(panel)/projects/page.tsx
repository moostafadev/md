import type { Metadata } from "next";

import { AdminPlaceholderPage } from "@/features/admin/placeholder";
import { getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: getAdminNavItem("projects").label,
};

export default function AdminProjects() {
  return <AdminPlaceholderPage section="projects" />;
}
