import { prisma } from "@/server/db/prisma";
import type { ProjectInput } from "@/shared/projects/schema";

import { buildImages, deleteImages, uploadImages } from "./images";
import type { ProjectImageChange } from "./types";

export async function createProject(
  input: ProjectInput,
  change: ProjectImageChange,
) {
  const uploaded = await uploadImages(change.files);

  try {
    const last = await prisma.project.findFirst({
      orderBy: { order: "desc" },
      select: { order: true },
    });

    await prisma.project.create({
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

export async function updateProject(
  id: string,
  input: ProjectInput,
  change: ProjectImageChange,
) {
  const existing = await prisma.project.findUnique({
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
    await prisma.project.update({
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

export async function deleteProject(id: string) {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: { images: true },
  });

  if (!existing) return false;

  await prisma.project.delete({ where: { id } });
  await deleteImages(existing.images.map((image) => image.publicId));

  return true;
}

export async function setProjectActive(id: string, active: boolean) {
  await prisma.project.update({ where: { id }, data: { active } });

  return true;
}

export async function moveProject(id: string, toIndex: number) {
  const records = await prisma.project.findMany({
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
            prisma.project.update({
              where: { id: record.id },
              data: { order: index },
            }),
          ],
    ),
  );

  return true;
}
