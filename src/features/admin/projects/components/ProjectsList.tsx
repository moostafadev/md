"use client";

import { useOptimistic, useTransition } from "react";

import { useToast } from "@/providers/toast";

import { moveProjectAction, toggleProjectAction } from "../actions";
import { applyOptimisticChange } from "../lib";
import type {
  OptimisticAction,
  ProjectActionResult,
  ProjectsListProps,
} from "../types";
import { ProjectItem } from "./ProjectItem";

export function ProjectsList({ projects }: ProjectsListProps) {
  const { toast } = useToast();
  const [items, applyChange] = useOptimistic(projects, applyOptimisticChange);
  const [pending, startTransition] = useTransition();

  const run = (
    change: OptimisticAction,
    request: () => Promise<ProjectActionResult>,
  ) => {
    startTransition(async () => {
      applyChange(change);

      const result = await request();

      if (!result.ok) toast.error(result.message);
    });
  };

  return (
    <ul className="flex flex-col gap-3 md:gap-4">
      {items.map((project, index) => (
        <li key={project.id}>
          <ProjectItem
            project={project}
            index={index}
            total={items.length}
            disabled={pending}
            onMove={(to) =>
              run({ type: "move", from: index, to }, () =>
                moveProjectAction(project.id, to),
              )
            }
            onToggle={(active) =>
              run({ type: "toggle", id: project.id, active }, () =>
                toggleProjectAction(project.id, active),
              )
            }
          />
        </li>
      ))}
    </ul>
  );
}
