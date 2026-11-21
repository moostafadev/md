import { PageHeading } from "@/components/custom/PageHeading";
import { getT } from "@/shared/i18n/dictionaries";

import { ProjectCard } from "./components/ProjectCard";
import { getProjects } from "./data";
import type { ProjectsPageProps } from "./types";

export function ProjectsPage({ locale }: ProjectsPageProps) {
  const t = getT(locale);
  const projects = getProjects(locale);

  return (
    <main className="container flex flex-1 flex-col gap-10 py-12 md:gap-14 md:py-20">
      <PageHeading
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        description={t.projects.description}
        breadcrumbs={[{ label: t.common.projects }]}
      />

      <section
        aria-label={t.projects.title}
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      >
        {projects.map((project) => (
          <ProjectCard
            key={project.number}
            project={project}
            conceptLabel={t.projects.conceptLabel}
          />
        ))}
      </section>
    </main>
  );
}
