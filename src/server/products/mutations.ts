import { prisma } from "@/server/db/prisma";
import type { ProductInput } from "@/shared/products/schema";

import { buildImages, deleteImages, uploadImages } from "./images";
import type { ProductImageChange } from "./types";

export async function createProduct(
  input: ProductInput,
  change: ProductImageChange,
) {
  const uploaded = await uploadImages(change.files);

  try {
    const last = await prisma.product.findFirst({
      orderBy: { order: "desc" },
      select: { order: true },
    });

    await prisma.product.create({
      data: {
        ...input,
        order: (last?.order ?? -1) + 1,
        images: { set: buildImages([], uploaded, change.main) },
      },
    });
  } catch (error) {
    await deleteImages(uploaded.map((image) => image.publicId));

    throw error;
  }

  return true;
}

export async function updateProduct(
  id: string,
  input: ProductInput,
  change: ProductImageChange,
) {
  const existing = await prisma.product.findUnique({
    where: { id },
    select: { images: true },
  });

  if (!existing) return false;

  const kept = existing.images.filter((image) =>
    change.keepIds.includes(image.publicId),
  );
  const removed = existing.images.filter(
    (image) => !change.keepIds.includes(image.publicId),
  );

  const uploaded = await uploadImages(change.files);

  try {
    await prisma.product.update({
      where: { id },
      data: {
        ...input,
        images: { set: buildImages(kept, uploaded, change.main) },
      },
    });
  } catch (error) {
    await deleteImages(uploaded.map((image) => image.publicId));

    throw error;
  }

  await deleteImages(removed.map((image) => image.publicId));

  return true;
}

export async function deleteProduct(id: string) {
  const existing = await prisma.product.findUnique({
    where: { id },
    select: { images: true },
  });

  if (!existing) return false;

  await prisma.product.delete({ where: { id } });
  await deleteImages(existing.images.map((image) => image.publicId));

  return true;
}

export async function setProductActive(id: string, active: boolean) {
  await prisma.product.update({ where: { id }, data: { active } });

  return true;
}

export async function moveProduct(id: string, toIndex: number) {
  const records = await prisma.product.findMany({
    orderBy: { order: "asc" },
    select: { id: true, order: true },
  });

  const from = records.findIndex((record) => record.id === id);

  if (from < 0) return false;

  const next = [...records];
  const [moved] = next.splice(from, 1);

  next.splice(Math.max(0, Math.min(toIndex, next.length)), 0, moved);

  await Promise.all(
    next.flatMap((record, index) =>
      record.order === index
        ? []
        : [
            prisma.product.update({
              where: { id: record.id },
              data: { order: index },
            }),
          ],
    ),
  );

  return true;
}
