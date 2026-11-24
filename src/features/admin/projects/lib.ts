import type { AdminProject } from "@/server/projects/types";
import { NEW_IMAGE_PREFIX } from "@/shared/projects/constants";
import { isHttpUrl } from "@/shared/projects/url";

import { PROJECT_TEXT_FIELDS } from "./constants";
import type {
  OptimisticAction,
  ProjectFormValues,
  ProjectImageDraft,
} from "./types";

export function getUrlRules(message: string) {
  return {
    validate: (value: unknown) => {
      const text = typeof value === "string" ? value.trim() : "";

      return text.length === 0 || isHttpUrl(text) || message;
    },
  };
}

export function toImageDrafts(images: AdminProject["images"]) {
  const drafts: ProjectImageDraft[] = images.map((image) => ({
    key: image.publicId,
    previewUrl: image.url,
    publicId: image.publicId,
  }));

  const main = images.find((image) => image.isMain) ?? images[0];

  return { drafts, mainKey: main?.publicId ?? "" };
}

export function toProjectFormData(
  values: ProjectFormValues,
  images: ProjectImageDraft[],
  mainKey: string,
) {
  const data = new FormData();

  for (const field of PROJECT_TEXT_FIELDS) data.set(field, values[field]);

  data.set("active", String(values.active));

  const files = images.flatMap((image) => (image.file ? [image.file] : []));
  const keepIds = images.flatMap((image) =>
    image.publicId ? [image.publicId] : [],
  );

  data.set("keepImages", JSON.stringify(keepIds));

  for (const file of files) data.append("images", file);

  const main = images.find((image) => image.key === mainKey) ?? images[0];

  if (main) {
    data.set(
      "mainImage",
      main.publicId ??
        `${NEW_IMAGE_PREFIX}${main.file ? files.indexOf(main.file) : 0}`,
    );
  }

  return data;
}

export function applyOptimisticChange(
  projects: AdminProject[],
  change: OptimisticAction,
): AdminProject[] {
  if (change.type === "toggle") {
    return projects.map((project) =>
      project.id === change.id
        ? { ...project, active: change.active }
        : project,
    );
  }

  const next = [...projects];
  const [moved] = next.splice(change.from, 1);

  if (!moved) return projects;

  next.splice(change.to, 0, moved);

  return next;
}
