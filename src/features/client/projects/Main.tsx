import { Card } from "@/components/custom/card";
import { Reveal, getStaggerDelay } from "@/components/custom/reveal";
import { PageHeading } from "@/features/client/PageHeading";
import { getPublicProjects } from "@/server/projects/queries";
import { getT } from "@/shared/i18n/dictionaries";

import { ProjectCard } from "./components/ProjectCard";
import { ProjectsJsonLd } from "./components/ProjectsJsonLd";
import { getProjectsLabels } from "./content";
import type { ProjectsPageProps } from "./types";

export async function ProjectsPage({ locale }: ProjectsPageProps) {
  const t = getT(locale);
  const labels = getProjectsLabels(locale);
  const projects = await getPublicProjects(locale);

  return (
    <main className="container flex flex-1 flex-col gap-4 py-6 md:gap-6 md:py-8">
      <PageHeading
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        description={t.projects.description}
      />

      {projects.length > 0 ? (
        <>
          <ProjectsJsonLd locale={locale} projects={projects} />

          <section
            aria-label={t.projects.title}
            className="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3"
          >
            {projects.map((project, index) => (
              <Reveal
                key={project.id}
                immediate={index < 3}
                delay={getStaggerDelay(index)}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  labels={labels}
                  priority={index === 0}
                />
              </Reveal>
            ))}
          </section>
        </>
      ) : (
        <Card className="flex flex-col items-start gap-3 p-4 md:p-5">
          <h2 className="text-xl font-semibold">{labels.emptyTitle}</h2>
          <p className="max-w-2xl leading-8 text-muted-foreground">
            {labels.emptyDescription}
          </p>
        </Card>
      )}
    </main>
  );
}
