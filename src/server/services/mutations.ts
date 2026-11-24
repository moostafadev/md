import { deleteImage, uploadImage } from "@/server/cloudinary/upload";
import { prisma } from "@/server/db/prisma";
import type { ServiceInput } from "@/shared/services/schema";

import { SERVICES_IMAGE_FOLDER } from "./constants";
import type { ServiceImageChange } from "./types";

export async function createService(input: ServiceInput, file?: File) {
  const uploaded = file ? await uploadImage(file, SERVICES_IMAGE_FOLDER) : null;

  try {
    const last = await prisma.service.findFirst({
      orderBy: { order: "desc" },
      select: { order: true },
    });

    await prisma.service.create({
      data: {
        ...input,
        order: (last?.order ?? -1) + 1,
        imageUrl: uploaded?.url ?? null,
        imageId: uploaded?.publicId ?? null,
      },
    });
  } catch (error) {
    if (uploaded) await deleteImage(uploaded.publicId);

    throw error;
  }

  return true;
}

export async function updateService(
  id: string,
  input: ServiceInput,
  change: ServiceImageChange,
) {
  const existing = await prisma.service.findUnique({
    where: { id },
    select: { imageId: true },
  });

  if (!existing) return false;

  const uploaded = change.file
    ? await uploadImage(change.file, SERVICES_IMAGE_FOLDER)
    : null;

  const imageData = uploaded
    ? { imageUrl: uploaded.url, imageId: uploaded.publicId }
    : change.remove
      ? { imageUrl: null, imageId: null }
      : {};

  try {
    await prisma.service.update({
      where: { id },
      data: { ...input, ...imageData },
    });
  } catch (error) {
    if (uploaded) await deleteImage(uploaded.publicId);

    throw error;
  }

  if (existing.imageId && (uploaded || change.remove)) {
    await deleteImage(existing.imageId);
  }

  return true;
}

export async function deleteService(id: string) {
  const existing = await prisma.service.findUnique({
    where: { id },
    select: { imageId: true },
  });

  if (!existing) return false;

  await prisma.service.delete({ where: { id } });

  if (existing.imageId) await deleteImage(existing.imageId);

  return true;
}

export async function setServiceActive(id: string, active: boolean) {
  await prisma.service.update({ where: { id }, data: { active } });

  return true;
}

export async function moveService(id: string, toIndex: number) {
  const records = await prisma.service.findMany({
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
            prisma.service.update({
              where: { id: record.id },
              data: { order: index },
            }),
          ],
    ),
  );

  return true;
}
