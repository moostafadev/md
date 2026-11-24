import Link from "next/link";
import { Plus } from "lucide-react";

import { getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { PageHeading } from "@/features/client/PageHeading";
import { getAdminProjects } from "@/server/projects/queries";

import { ProjectsList } from "./components/ProjectsList";
import { PROJECTS_NEW_PATH } from "./constants";
import { PROJECTS_CONTENT } from "./content";

export async function ProjectsPage() {
  const content = PROJECTS_CONTENT.list;
  const projects = await getAdminProjects();

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />

      <div className="flex pb-1.5 pe-1.5">
        <Link
          href={PROJECTS_NEW_PATH}
          className={getButtonClassName({
            color: "MAIN",
            shadow: true,
            className: "w-fit",
          })}
        >
          <Plus aria-hidden="true" className="size-4" />
          {content.add}
        </Link>
      </div>

      {projects.length > 0 ? (
        <ProjectsList projects={projects} />
      ) : (
        <Card className="flex flex-col items-start gap-3 p-3 md:p-4">
          <h2 className="text-xl font-semibold">{content.emptyTitle}</h2>
          <p className="max-w-2xl leading-8 text-muted-foreground">
            {content.emptyDescription}
          </p>
        </Card>
      )}
    </main>
  );
}
