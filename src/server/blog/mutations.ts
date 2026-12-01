import type { Prisma } from "@prisma/client";

import { deleteImage, uploadImage } from "@/server/cloudinary/upload";
import { prisma } from "@/server/db/prisma";
import type { Block } from "@/shared/blog/blocks";
import type { PostStatus } from "@/shared/blog/constants";
import type { PostInput } from "@/shared/blog/schema";
import { getReadingMinutes } from "@/shared/blog/reading-time";

import { BLOG_IMAGE_FOLDER } from "./constants";
import { collectImageIds, deleteImages } from "./images";
import { toBlocks } from "./mappers";
import {
  clearedPosterImageData,
  deletePosterUploads,
  getPosterImageIds,
  getReplacedPosterIds,
  toPosterImageData,
  uploadPosterImages,
} from "./poster-images";
import type {
  MutationResult,
  PosterImageFiles,
  PostImageChange,
} from "./types";

function toJson(blocks: Block[]) {
  return blocks as unknown as Prisma.InputJsonValue;
}

function resolvePublishedAt(
  status: PostStatus,
  requested: Date | null,
  existing: Date | null,
) {
  if (status === "SCHEDULED") return requested;

  if (status === "PUBLISHED") {
    const now = new Date();

    return existing && existing <= now ? existing : now;
  }

  return existing;
}

function toPostData(input: PostInput, publishedAt: Date | null) {
  const { contentAr, contentEn, ...rest } = input;

  return {
    ...rest,
    publishedAt,
    contentAr: toJson(contentAr),
    contentEn: toJson(contentEn),
    readingAr: getReadingMinutes(contentAr),
    readingEn: getReadingMinutes(contentEn),
  };
}

async function isSlugTaken(input: PostInput, excludeId?: string) {
  const found = await prisma.post.findFirst({
    where: {
      OR: [{ slugAr: input.slugAr }, { slugEn: input.slugEn }],
      ...(excludeId ? { NOT: { id: excludeId } } : {}),
    },
    select: { id: true },
  });

  return Boolean(found);
}

export async function createPost(
  input: PostInput,
  file?: File,
  posters?: PosterImageFiles,
): Promise<MutationResult> {
  if (await isSlugTaken(input)) return "slugTaken";

  const uploaded = file ? await uploadImage(file, BLOG_IMAGE_FOLDER) : null;

  const posterUploads = await uploadPosterImages(
    file ? undefined : posters,
  ).catch(async (error) => {
    if (uploaded) await deleteImage(uploaded.publicId);

    throw error;
  });

  try {
    await prisma.post.create({
      data: {
        ...toPostData(
          input,
          resolvePublishedAt(input.status, input.publishedAt, null),
        ),
        coverUrl: uploaded?.url ?? null,
        coverId: uploaded?.publicId ?? null,
        coverWidth: uploaded?.width ?? null,
        coverHeight: uploaded?.height ?? null,
        ...toPosterImageData(posterUploads),
      },
    });
  } catch (error) {
    if (uploaded) await deleteImage(uploaded.publicId);

    await deletePosterUploads(posterUploads);

    throw error;
  }

  return "ok";
}

export async function updatePost(
  id: string,
  input: PostInput,
  change: PostImageChange,
): Promise<MutationResult> {
  const existing = await prisma.post.findUnique({
    where: { id },
    select: {
      coverId: true,
      publishedAt: true,
      contentAr: true,
      contentEn: true,
      posterImageIdAr: true,
      posterImageIdEn: true,
    },
  });

  if (!existing) return "notFound";

  if (await isSlugTaken(input, id)) return "slugTaken";

  const uploaded = change.file
    ? await uploadImage(change.file, BLOG_IMAGE_FOLDER)
    : null;

  const posterUploads = await uploadPosterImages(
    change.file ? undefined : change.posters,
  ).catch(async (error) => {
    if (uploaded) await deleteImage(uploaded.publicId);

    throw error;
  });

  const coverData = uploaded
    ? {
        coverUrl: uploaded.url,
        coverId: uploaded.publicId,
        coverWidth: uploaded.width,
        coverHeight: uploaded.height,
      }
    : change.remove
      ? { coverUrl: null, coverId: null, coverWidth: null, coverHeight: null }
      : {};

  const posterData = uploaded
    ? clearedPosterImageData
    : toPosterImageData(posterUploads);

  try {
    await prisma.post.update({
      where: { id },
      data: {
        ...toPostData(
          input,
          resolvePublishedAt(
            input.status,
            input.publishedAt,
            existing.publishedAt,
          ),
        ),
        ...coverData,
        ...posterData,
      },
    });
  } catch (error) {
    if (uploaded) await deleteImage(uploaded.publicId);

    await deletePosterUploads(posterUploads);

    throw error;
  }

  if (existing.coverId && (uploaded || change.remove)) {
    await deleteImage(existing.coverId);
  }

  await deleteImages(
    getReplacedPosterIds(existing, posterUploads, Boolean(uploaded)),
  );

  const kept = new Set([
    ...collectImageIds(input.contentAr),
    ...collectImageIds(input.contentEn),
  ]);

  const removed = [
    ...collectImageIds(toBlocks(existing.contentAr)),
    ...collectImageIds(toBlocks(existing.contentEn)),
  ].filter((publicId) => !kept.has(publicId));

  await deleteImages(removed);

  return "ok";
}

export async function deletePost(id: string): Promise<MutationResult> {
  const existing = await prisma.post.findUnique({
    where: { id },
    select: {
      coverId: true,
      contentAr: true,
      contentEn: true,
      posterImageIdAr: true,
      posterImageIdEn: true,
    },
  });

  if (!existing) return "notFound";

  await prisma.post.delete({ where: { id } });

  await deleteImages([
    ...(existing.coverId ? [existing.coverId] : []),
    ...getPosterImageIds(existing),
    ...collectImageIds(toBlocks(existing.contentAr)),
    ...collectImageIds(toBlocks(existing.contentEn)),
  ]);

  return "ok";
}

export async function setPostPublished(
  id: string,
  published: boolean,
): Promise<MutationResult> {
  const existing = await prisma.post.findUnique({
    where: { id },
    select: { publishedAt: true },
  });

  if (!existing) return "notFound";

  await prisma.post.update({
    where: { id },
    data: published
      ? {
          status: "PUBLISHED",
          publishedAt: resolvePublishedAt(
            "PUBLISHED",
            null,
            existing.publishedAt,
          ),
        }
      : { status: "DRAFT" },
  });

  return "ok";
}

export async function setPostFeatured(
  id: string,
  featured: boolean,
): Promise<MutationResult> {
  const existing = await prisma.post.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existing) return "notFound";

  await prisma.post.update({ where: { id }, data: { featured } });

  return "ok";
}
