import type { Metadata } from "next";

import { AdminPlaceholderPage } from "@/features/admin/placeholder";
import { getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: getAdminNavItem("tickets").label,
};

export default function AdminTickets() {
  return <AdminPlaceholderPage section="tickets" />;
}
