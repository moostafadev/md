import { cacheLife, cacheTag } from "next/cache";

import { isObjectId } from "@/server/db/object-id";
import { prisma } from "@/server/db/prisma";
import type { Locale } from "@/shared/i18n/config";

import { PROJECTS_TAG } from "./constants";
import { toAdminProject, toPublicProject } from "./mappers";
import type { AdminProject, PublicProject } from "./types";

export async function getPublicProjects(
  locale: Locale,
): Promise<PublicProject[]> {
  "use cache";

  cacheLife("days");
  cacheTag(PROJECTS_TAG);

  const records = await prisma.project.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });

  return records.map((record) => toPublicProject(record, locale));
}

export async function getAdminProjects(): Promise<AdminProject[]> {
  const records = await prisma.project.findMany({
    orderBy: { order: "asc" },
  });

  return records.map(toAdminProject);
}

export async function getAdminProject(
  id: string,
): Promise<AdminProject | null> {
  if (!isObjectId(id)) return null;

  const record = await prisma.project.findUnique({ where: { id } });

  return record ? toAdminProject(record) : null;
}
