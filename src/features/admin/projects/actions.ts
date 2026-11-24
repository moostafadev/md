"use server";

import { revalidatePath, updateTag } from "next/cache";

import { requireSession } from "@/server/auth/session";
import { isObjectId } from "@/server/db/object-id";
import { PROJECTS_TAG } from "@/server/projects/constants";
import {
  createProject,
  deleteProject,
  moveProject,
  setProjectActive,
  updateProject,
} from "@/server/projects/mutations";
import type { ProjectImageChange } from "@/server/projects/types";
import { validateImageFile } from "@/shared/images/validate";
import { PROJECT_LIMITS } from "@/shared/projects/constants";
import { projectSchema } from "@/shared/projects/schema";
import type { ProjectInput } from "@/shared/projects/schema";

import { PROJECTS_PATH, PROJECT_TEXT_FIELDS } from "./constants";
import { PROJECTS_CONTENT } from "./content";
import type { ProjectActionResult } from "./types";

type ParsedProjectForm =
  | { ok: true; input: ProjectInput; change: ProjectImageChange }
  | { ok: false; message: string };

const errors = PROJECTS_CONTENT.errors;

const success: ProjectActionResult = { ok: true };

const failure = (message: string): ProjectActionResult => ({
  ok: false,
  message,
});

function refreshProjects() {
  updateTag(PROJECTS_TAG);
  revalidatePath(PROJECTS_PATH);
}

async function execute(
  task: () => Promise<boolean>,
): Promise<ProjectActionResult> {
  try {
    const found = await task();

    if (!found) return failure(errors.notFound);
  } catch {
    return failure(errors.saveFailed);
  }

  refreshProjects();

  return success;
}

function readTextFields(formData: FormData) {
  return Object.fromEntries(
    PROJECT_TEXT_FIELDS.map((field) => [field, formData.get(field) ?? ""]),
  );
}

function readKeepIds(formData: FormData) {
  try {
    const value: unknown = JSON.parse(
      String(formData.get("keepImages") ?? "[]"),
    );

    return Array.isArray(value)
      ? value.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

function readFiles(formData: FormData) {
  return formData
    .getAll("images")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);
}

function parseProjectForm(formData: FormData): ParsedProjectForm {
  const parsed = projectSchema.safeParse({
    ...readTextFields(formData),
    active: formData.get("active") === "true",
  });

  if (!parsed.success) return { ok: false, message: errors.invalid };

  const keepIds = readKeepIds(formData);
  const files = readFiles(formData);

  if (keepIds.length + files.length > PROJECT_LIMITS.images.max) {
    return {
      ok: false,
      message: errors.imagesLimit.replace(
        "{max}",
        String(PROJECT_LIMITS.images.max),
      ),
    };
  }

  for (const file of files) {
    const problem = validateImageFile(file);

    if (problem) {
      return {
        ok: false,
        message: problem === "type" ? errors.imageType : errors.imageSize,
      };
    }
  }

  return {
    ok: true,
    input: parsed.data,
    change: {
      keepIds,
      files,
      main: String(formData.get("mainImage") ?? ""),
    },
  };
}

export async function createProjectAction(
  formData: FormData,
): Promise<ProjectActionResult> {
  await requireSession();

  const form = parseProjectForm(formData);

  if (!form.ok) return failure(form.message);

  return execute(() => createProject(form.input, form.change));
}

export async function updateProjectAction(
  id: string,
  formData: FormData,
): Promise<ProjectActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  const form = parseProjectForm(formData);

  if (!form.ok) return failure(form.message);

  return execute(() => updateProject(id, form.input, form.change));
}

export async function deleteProjectAction(
  id: string,
): Promise<ProjectActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  return execute(() => deleteProject(id));
}

export async function toggleProjectAction(
  id: string,
  active: boolean,
): Promise<ProjectActionResult> {
  await requireSession();

  if (!isObjectId(id) || typeof active !== "boolean") {
    return failure(errors.notFound);
  }

  return execute(() => setProjectActive(id, active));
}

export async function moveProjectAction(
  id: string,
  toIndex: number,
): Promise<ProjectActionResult> {
  await requireSession();

  if (!isObjectId(id) || !Number.isInteger(toIndex) || toIndex < 0) {
    return failure(errors.notFound);
  }

  return execute(() => moveProject(id, toIndex));
}
