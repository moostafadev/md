import { Suspense } from "react";
import type { Metadata } from "next";

import { SettingsPage } from "@/features/admin/settings";
import { AdminLoading, getAdminNavItem } from "@/features/admin/shell";

export const maxDuration = 120;

export const metadata: Metadata = {
  title: getAdminNavItem("settings").label,
};

export default function AdminSettings() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <SettingsPage />
    </Suspense>
  );
}
