"use server";

import { BLOG_IMAGE_FOLDER } from "@/server/blog/constants";
import {
  createPost,
  deletePost,
  setPostFeatured,
  setPostPublished,
  updatePost,
} from "@/server/blog/mutations";
import { requireSession } from "@/server/auth/session";
import { uploadImage } from "@/server/cloudinary/upload";
import { isObjectId } from "@/server/db/object-id";
import { POSTER_TEMPLATES } from "@/shared/blog/poster";
import type { PosterTemplateKey } from "@/shared/blog/poster";
import type { PosterImageFiles } from "@/server/blog/types";
import { postSchema } from "@/shared/blog/schema";
import type { PostInput } from "@/shared/blog/schema";
import { validateImageFile } from "@/shared/images/validate";

import {
  POSTER_IMAGE_FIELDS,
  POSTER_IMAGE_MAX_BYTES,
  POST_TEXT_FIELDS,
} from "./constants";
import { BLOG_CONTENT } from "./content";
import { execute, failure } from "./execute";
import type { BlogImageResult, PostActionResult } from "./types";

type ParsedPostForm =
  | {
      ok: true;
      input: PostInput;
      image?: File;
      removeImage: boolean;
      posterTemplate: PosterTemplateKey;
      posters: PosterImageFiles;
    }
  | { ok: false; message: string };

const errors = BLOG_CONTENT.errors;

function run(task: Parameters<typeof execute>[0]): Promise<PostActionResult> {
  return execute(task, errors);
}

function readJson(formData: FormData, key: string): unknown {
  try {
    return JSON.parse(String(formData.get(key) ?? "[]"));
  } catch {
    return [];
  }
}

function readTextFields(formData: FormData) {
  return Object.fromEntries(
    POST_TEXT_FIELDS.map((field) => [field, formData.get(field) ?? ""]),
  );
}

function readPosterTemplate(formData: FormData): PosterTemplateKey {
  const raw = formData.get("posterTemplate");

  if (
    typeof raw === "string" &&
    (POSTER_TEMPLATES as readonly string[]).includes(raw)
  ) {
    return raw as PosterTemplateKey;
  }

  return "MINIMAL";
}

function readPosterImage(formData: FormData, key: string): File | undefined {
  const entry = formData.get(key);

  if (
    entry instanceof File &&
    entry.type === "image/png" &&
    entry.size > 0 &&
    entry.size <= POSTER_IMAGE_MAX_BYTES
  ) {
    return entry;
  }

  return undefined;
}

function readPosterImages(formData: FormData): PosterImageFiles {
  return {
    ar: readPosterImage(formData, POSTER_IMAGE_FIELDS.ar),
    en: readPosterImage(formData, POSTER_IMAGE_FIELDS.en),
  };
}

function getIssueMessage(path: PropertyKey | undefined) {
  const key = String(path ?? "");

  if (key === "contentAr" || key === "contentEn") return errors.content;
  if (key === "slugAr" || key === "slugEn") return errors.slug;
  if (key === "publishedAt") return errors.schedule;
  if (key === "titleAr" || key === "titleEn") return errors.title;
  if (key === "excerptAr" || key === "excerptEn") return errors.excerpt;
  if (key === "posterTitleAr" || key === "posterTitleEn")
    return errors.posterTitle;
  if (key === "posterTextAr" || key === "posterTextEn")
    return errors.posterText;
  if (key === "posterThemeColor") return errors.posterThemeColor;

  return errors.invalid;
}

function parsePostForm(formData: FormData): ParsedPostForm {
  const parsed = postSchema.safeParse({
    ...readTextFields(formData),
    publishedAt: formData.get("publishedAt") ?? "",
    contentAr: readJson(formData, "contentAr"),
    contentEn: readJson(formData, "contentEn"),
    tagIds: readJson(formData, "tagIds"),
    featured: formData.get("featured") === "true",
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: getIssueMessage(parsed.error.issues[0]?.path[0]),
    };
  }

  const entry = formData.get("image");
  const image = entry instanceof File && entry.size > 0 ? entry : undefined;

  if (image) {
    const problem = validateImageFile(image);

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
    image,
    removeImage: formData.get("removeImage") === "true",
    posterTemplate: readPosterTemplate(formData),
    posters: readPosterImages(formData),
  };
}

export async function createPostAction(
  formData: FormData,
): Promise<PostActionResult> {
  await requireSession();

  const form = parsePostForm(formData);

  if (!form.ok) return failure(form.message);

  return run(() =>
    createPost(
      { ...form.input, posterTemplate: form.posterTemplate },
      form.image,
      form.posters,
    ),
  );
}

export async function updatePostAction(
  id: string,
  formData: FormData,
): Promise<PostActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  const form = parsePostForm(formData);

  if (!form.ok) return failure(form.message);

  return run(() =>
    updatePost(
      id,
      { ...form.input, posterTemplate: form.posterTemplate },
      { file: form.image, remove: form.removeImage, posters: form.posters },
    ),
  );
}

export async function deletePostAction(id: string): Promise<PostActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  return run(() => deletePost(id));
}

export async function setPostPublishedAction(
  id: string,
  published: boolean,
): Promise<PostActionResult> {
  await requireSession();

  if (!isObjectId(id) || typeof published !== "boolean") {
    return failure(errors.notFound);
  }

  return run(() => setPostPublished(id, published));
}

export async function setPostFeaturedAction(
  id: string,
  featured: boolean,
): Promise<PostActionResult> {
  await requireSession();

  if (!isObjectId(id) || typeof featured !== "boolean") {
    return failure(errors.notFound);
  }

  return run(() => setPostFeatured(id, featured));
}

export async function uploadBlogImageAction(
  formData: FormData,
): Promise<BlogImageResult> {
  await requireSession();

  const entry = formData.get("image");

  if (!(entry instanceof File) || entry.size === 0) {
    return { ok: false, message: errors.imageType };
  }

  const problem = validateImageFile(entry);

  if (problem) {
    return {
      ok: false,
      message: problem === "type" ? errors.imageType : errors.imageSize,
    };
  }

  try {
    const uploaded = await uploadImage(entry, BLOG_IMAGE_FOLDER);

    return { ok: true, image: { ...uploaded, alt: "" } };
  } catch {
    return { ok: false, message: errors.saveFailed };
  }
}
