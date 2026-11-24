import type { Metadata } from "next";

import { AdminPlaceholderPage } from "@/features/admin/placeholder";
import { getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: getAdminNavItem("blog").label,
};

export default function AdminBlog() {
  return <AdminPlaceholderPage section="blog" />;
}
