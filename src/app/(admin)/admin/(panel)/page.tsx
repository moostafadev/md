import type { Metadata } from "next";

import { AdminHomePage } from "@/features/admin/home";
import { getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: getAdminNavItem("home").label,
};

export default function AdminHome() {
  return <AdminHomePage />;
}
