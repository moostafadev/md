import type { Metadata } from "next";

import { PROJECTS_CONTENT, ProjectCreatePage } from "@/features/admin/projects";

export const metadata: Metadata = {
  title: PROJECTS_CONTENT.form.createTitle,
};

export default function AdminProjectNew() {
  return <ProjectCreatePage />;
}
