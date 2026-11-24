import { notFound } from "next/navigation";

import { PageHeading } from "@/features/client/PageHeading";
import { getAdminProject } from "@/server/projects/queries";

import { ProjectForm } from "./components/ProjectForm";
import { PROJECTS_CONTENT } from "./content";
import type { ProjectEditPageProps } from "./types";

export async function ProjectEditPage({ id }: ProjectEditPageProps) {
  const project = await getAdminProject(id);

  if (!project) notFound();

  const content = PROJECTS_CONTENT.form;

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.editEyebrow}
        title={content.editTitle}
        description={content.editDescription}
      />

      <ProjectForm key={project.id} project={project} />
    </main>
  );
}
