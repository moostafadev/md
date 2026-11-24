import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/server/db/prisma";
import { isObjectId } from "@/server/db/object-id";
import type { Locale } from "@/shared/i18n/config";

import { SERVICES_TAG } from "./constants";
import { toAdminService, toPublicService } from "./mappers";
import type { AdminService, PublicService } from "./types";

export async function getPublicServices(
  locale: Locale,
): Promise<PublicService[]> {
  "use cache";

  cacheLife("days");
  cacheTag(SERVICES_TAG);

  const records = await prisma.service.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });

  return records.map((record) => toPublicService(record, locale));
}

export async function getAdminServices(): Promise<AdminService[]> {
  const records = await prisma.service.findMany({
    orderBy: { order: "asc" },
  });

  return records.map(toAdminService);
}

export async function getAdminService(
  id: string,
): Promise<AdminService | null> {
  if (!isObjectId(id)) return null;

  const record = await prisma.service.findUnique({ where: { id } });

  return record ? toAdminService(record) : null;
}
