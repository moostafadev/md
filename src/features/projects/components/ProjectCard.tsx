import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import type { ProjectCardData } from "../types";

type ProjectCardProps = {
  project: ProjectCardData;
  conceptLabel: string;
};

export function ProjectCard({ project, conceptLabel }: ProjectCardProps) {
  return (
    <Card as="article" shadow className="flex h-full flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className={`flex aspect-[16/10] items-end justify-between p-5 ${project.accent}`}
      >
        <span className="text-sm font-medium">{project.category}</span>
        <span className="text-4xl font-bold opacity-40">{project.number}</span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <Tag variant="outline" size="sm" className="px-2.5">
          {conceptLabel}
        </Tag>
        <h2 className="text-xl font-semibold">{project.title}</h2>
        <p className="text-sm leading-7 text-muted-foreground">
          {project.description}
        </p>
      </div>
    </Card>
  );
}
