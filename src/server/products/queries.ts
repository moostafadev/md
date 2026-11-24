import { cacheLife, cacheTag } from "next/cache";

import { isObjectId } from "@/server/db/object-id";
import { prisma } from "@/server/db/prisma";
import type { Locale } from "@/shared/i18n/config";

import { PRODUCTS_TAG } from "./constants";
import { toAdminProduct, toPublicProduct } from "./mappers";
import type { AdminProduct, PublicProduct } from "./types";

export async function getPublicProducts(
  locale: Locale,
): Promise<PublicProduct[]> {
  "use cache";

  cacheLife("days");
  cacheTag(PRODUCTS_TAG);

  const records = await prisma.product.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });

  return records.map((record) => toPublicProduct(record, locale));
}

export async function getAdminProducts(): Promise<AdminProduct[]> {
  const records = await prisma.product.findMany({
    orderBy: { order: "asc" },
  });

  return records.map(toAdminProduct);
}

export async function getAdminProduct(
  id: string,
): Promise<AdminProduct | null> {
  if (!isObjectId(id)) return null;

  const record = await prisma.product.findUnique({ where: { id } });

  return record ? toAdminProduct(record) : null;
}
