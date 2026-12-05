"use client";

import { useRef } from "react";
import { Code, ExternalLink } from "lucide-react";

import { getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { useTouchReveal } from "../hooks/useTouchReveal";
import type { ProjectCardProps } from "../types";
import { ProjectCover } from "./ProjectCover";

export function ProjectCard({
  project,
  labels,
  headingAs: Heading = "h2",
  priority = false,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const autoReveal = useTouchReveal(cardRef);
  const hasLinks = Boolean(project.githubUrl || project.previewUrl);

  return (
    <div ref={cardRef} className="h-full">
      <Card
        as="article"
        shadow
        className="flex h-full flex-col overflow-hidden"
      >
        <ProjectCover
          images={project.images}
          title={project.title}
          labels={labels}
          priority={priority}
          autoReveal={autoReveal}
        />

        <div className="flex flex-1 flex-col gap-3 p-5">
          <Heading className="text-xl font-semibold">{project.title}</Heading>

          <p className="text-sm leading-7 text-muted-foreground">
            {project.description}
          </p>

          <ul dir="ltr" className="flex flex-wrap gap-1.5">
            {project.techs.map((tech) => (
              <li key={tech}>
                <Tag variant="soft" color="NEUTRAL" size="xs">
                  {tech}
                </Tag>
              </li>
            ))}
          </ul>

          {hasLinks && (
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {project.previewUrl && (
                <a
                  href={project.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={getButtonClassName({
                    color: "MAIN",
                    variant: "soft",
                    size: "sm",
                  })}
                >
                  <ExternalLink aria-hidden="true" className="size-4" />
                  {labels.preview}
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={getButtonClassName({
                    color: "NEUTRAL",
                    variant: "outline",
                    size: "sm",
                  })}
                >
                  <Code aria-hidden="true" className="size-4" />
                  {labels.github}
                </a>
              )}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
