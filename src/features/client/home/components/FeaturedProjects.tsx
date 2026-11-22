import { ButtonLink } from "@/components/custom/button";
import { getT } from "@/shared/i18n/dictionaries";
import { ProjectCard, getProjects } from "@/features/client/projects";

import { SECTION_TONE_CLASSES } from "../constants";
import type { HomePageProps } from "../types";

export function FeaturedProjects({ locale }: HomePageProps) {
  const t = getT(locale);
  const projects = getProjects(locale);

  return (
    <section
      aria-labelledby="featured-heading"
      className={SECTION_TONE_CLASSES.tinted}
    >
      <div className="container flex flex-col gap-8 py-12 md:gap-10 md:py-16">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-semibold text-primary">
              {t.home.featuredEyebrow}
            </p>
            <h2
              id="featured-heading"
              className="text-3xl font-bold md:text-4xl"
            >
              {t.home.featuredTitle}
            </h2>
            <p className="leading-7 text-muted-foreground">
              {t.home.featuredDescription}
            </p>
          </div>

          <ButtonLink
            href="/projects"
            color="MAIN"
            variant="link"
            size="md"
            className="w-fit"
          >
            {t.home.viewProjects}
          </ButtonLink>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.number}
              project={project}
              conceptLabel={t.projects.conceptLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
