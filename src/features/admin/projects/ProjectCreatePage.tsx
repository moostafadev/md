import { PageHeading } from "@/features/client/PageHeading";

import { ProjectForm } from "./components/ProjectForm";
import { PROJECTS_CONTENT } from "./content";

export function ProjectCreatePage() {
  const content = PROJECTS_CONTENT.form;

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.createEyebrow}
        title={content.createTitle}
        description={content.createDescription}
      />

      <ProjectForm />
    </main>
  );
}
