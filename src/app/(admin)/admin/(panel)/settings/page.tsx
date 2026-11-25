import { Suspense } from "react";
import type { Metadata } from "next";

import { IdeasPage } from "@/features/admin/blog/ideas/IdeasPage";
import { AdminLoading, getAdminNavItem } from "@/features/admin/shell";

export const maxDuration = 120;

export const metadata: Metadata = {
  title: getAdminNavItem("settings").label,
};

export default function AdminSettings() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <IdeasPage />
    </Suspense>
  );
}
