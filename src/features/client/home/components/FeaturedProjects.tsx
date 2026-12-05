import { ButtonLink } from "@/components/custom/button";
import { Reveal, getStaggerDelay } from "@/components/custom/reveal";
import { ProjectCard, getProjectsLabels } from "@/features/client/projects";
import { getPublicProjects } from "@/server/projects/queries";
import { getT } from "@/shared/i18n/dictionaries";

import { FEATURED_PROJECTS_COUNT, SECTION_TONE_CLASSES } from "../constants";
import type { HomePageProps } from "../types";
import { SectionHeader } from "./SectionHeader";

export async function FeaturedProjects({ locale }: HomePageProps) {
  const t = getT(locale);
  const labels = getProjectsLabels(locale);
  const projects = (await getPublicProjects(locale)).slice(
    0,
    FEATURED_PROJECTS_COUNT,
  );

  if (projects.length === 0) return null;

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className={SECTION_TONE_CLASSES.tinted}
    >
      <div className="container flex flex-col gap-8 py-12 md:gap-10 md:py-16">
        <SectionHeader
          id="featured-heading"
          eyebrow={t.home.featuredEyebrow}
          title={t.home.featuredTitle}
          description={t.home.featuredDescription}
          action={
            <ButtonLink
              href="/projects"
              color="MAIN"
              variant="link"
              size="md"
              className="w-fit"
            >
              {t.home.viewProjects}
            </ButtonLink>
          }
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={getStaggerDelay(index)}
              className="h-full"
            >
              <ProjectCard project={project} labels={labels} headingAs="h3" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
