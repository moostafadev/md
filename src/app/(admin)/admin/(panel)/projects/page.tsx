import { Suspense } from "react";
import type { Metadata } from "next";

import { ProjectsPage } from "@/features/admin/projects";
import { AdminLoading, getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: getAdminNavItem("projects").label,
};

export default function AdminProjects() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <ProjectsPage />
    </Suspense>
  );
}
