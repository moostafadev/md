import { deleteImage, uploadImage } from "@/server/cloudinary/upload";
import { NEW_IMAGE_PREFIX } from "@/shared/projects/constants";

import { PROJECTS_IMAGE_FOLDER } from "./constants";
import type { ProjectImageRecord } from "./types";

export async function deleteImages(publicIds: string[]) {
  await Promise.all(publicIds.map((publicId) => deleteImage(publicId)));
}

export async function uploadImages(
  files: File[],
): Promise<ProjectImageRecord[]> {
  const results = await Promise.allSettled(
    files.map((file) => uploadImage(file, PROJECTS_IMAGE_FOLDER)),
  );

  const uploaded = results.flatMap((result) =>
    result.status === "fulfilled"
      ? [
          {
            url: result.value.url,
            publicId: result.value.publicId,
            isMain: false,
          },
        ]
      : [],
  );

  if (uploaded.length !== files.length) {
    await deleteImages(uploaded.map((image) => image.publicId));

    throw new Error("Image upload failed");
  }

  return uploaded;
}

export function buildImages(
  kept: ProjectImageRecord[],
  uploaded: ProjectImageRecord[],
  main: string,
): ProjectImageRecord[] {
  const all = [...kept, ...uploaded];

  if (all.length === 0) return [];

  const mainId = main.startsWith(NEW_IMAGE_PREFIX)
    ? uploaded[Number(main.slice(NEW_IMAGE_PREFIX.length))]?.publicId
    : main;

  const target = all.find((image) => image.publicId === mainId) ?? all[0];

  return [
    { ...target, isMain: true },
    ...all
      .filter((image) => image !== target)
      .map((image) => ({ ...image, isMain: false })),
  ];
}
