import { Suspense } from "react";
import type { Metadata } from "next";

import { ServicesPage } from "@/features/admin/services";
import { AdminLoading, getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: getAdminNavItem("services").label,
};

export default function AdminServices() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <ServicesPage />
    </Suspense>
  );
}
