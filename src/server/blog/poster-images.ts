import { deleteImage, uploadImage } from "@/server/cloudinary/upload";
import type { UploadedImage } from "@/server/cloudinary/upload";

import { BLOG_POSTER_FOLDER } from "./constants";
import type { PosterImageFiles } from "./types";

export type PosterUploads = {
  ar: UploadedImage | null;
  en: UploadedImage | null;
};

type PosterImageIds = {
  posterImageIdAr: string | null;
  posterImageIdEn: string | null;
};

export const clearedPosterImageData = {
  posterImageUrlAr: null,
  posterImageIdAr: null,
  posterImageUrlEn: null,
  posterImageIdEn: null,
};

function onlyIds(ids: (string | null)[]) {
  return ids.filter((id): id is string => Boolean(id));
}

export async function uploadPosterImages(
  files?: PosterImageFiles,
): Promise<PosterUploads> {
  const results = await Promise.allSettled([
    files?.ar ? uploadImage(files.ar, BLOG_POSTER_FOLDER) : null,
    files?.en ? uploadImage(files.en, BLOG_POSTER_FOLDER) : null,
  ]);

  const failed = results.find((result) => result.status === "rejected");

  if (failed) {
    await Promise.all(
      results.map((result) =>
        result.status === "fulfilled" && result.value
          ? deleteImage(result.value.publicId)
          : null,
      ),
    );

    throw failed.reason;
  }

  const [ar, en] = results.map((result) =>
    result.status === "fulfilled" ? result.value : null,
  );

  return { ar, en };
}

export function toPosterImageData(uploads: PosterUploads) {
  return {
    ...(uploads.ar
      ? {
          posterImageUrlAr: uploads.ar.url,
          posterImageIdAr: uploads.ar.publicId,
        }
      : {}),
    ...(uploads.en
      ? {
          posterImageUrlEn: uploads.en.url,
          posterImageIdEn: uploads.en.publicId,
        }
      : {}),
  };
}

export async function deletePosterUploads(uploads: PosterUploads) {
  await Promise.all(
    onlyIds([uploads.ar?.publicId ?? null, uploads.en?.publicId ?? null]).map(
      (publicId) => deleteImage(publicId),
    ),
  );
}

export function getPosterImageIds(record: PosterImageIds) {
  return onlyIds([record.posterImageIdAr, record.posterImageIdEn]);
}

export function getReplacedPosterIds(
  record: PosterImageIds,
  uploads: PosterUploads,
  clearAll: boolean,
) {
  return onlyIds([
    clearAll || uploads.ar ? record.posterImageIdAr : null,
    clearAll || uploads.en ? record.posterImageIdEn : null,
  ]);
}
