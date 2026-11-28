"use server";

import { revalidatePath, updateTag } from "next/cache";

import { requireSession } from "@/server/auth/session";
import { isObjectId } from "@/server/db/object-id";
import { PRODUCTS_TAG } from "@/server/products/constants";
import {
  createProduct,
  deleteProduct,
  moveProduct,
  setProductActive,
  updateProduct,
} from "@/server/products/mutations";
import type { ProductImageChange } from "@/server/products/types";
import { validateImageFile } from "@/shared/images/validate";
import { PRODUCT_LIMITS } from "@/shared/products/constants";
import { productSchema } from "@/shared/products/schema";
import type { ProductInput } from "@/shared/products/schema";

import { PRODUCT_TEXT_FIELDS, PRODUCTS_PATH } from "./constants";
import { PRODUCTS_CONTENT } from "./content";
import type { ProductActionResult } from "./types";

type ParsedProductForm =
  | { ok: true; input: ProductInput; change: ProductImageChange }
  | { ok: false; message: string };

const errors = PRODUCTS_CONTENT.errors;

const success: ProductActionResult = { ok: true };

const failure = (message: string): ProductActionResult => ({
  ok: false,
  message,
});

function refreshProducts() {
  updateTag(PRODUCTS_TAG);
  revalidatePath(PRODUCTS_PATH);
}

async function execute(
  task: () => Promise<boolean>,
): Promise<ProductActionResult> {
  try {
    const found = await task();

    if (!found) return failure(errors.notFound);
  } catch {
    return failure(errors.saveFailed);
  }

  refreshProducts();

  return success;
}

function readTextFields(formData: FormData) {
  return Object.fromEntries(
    PRODUCT_TEXT_FIELDS.map((field) => [field, formData.get(field) ?? ""]),
  );
}

function readKeepIds(formData: FormData) {
  try {
    const value: unknown = JSON.parse(
      String(formData.get("keepImages") ?? "[]"),
    );

    return Array.isArray(value)
      ? value.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

function readFiles(formData: FormData) {
  return formData
    .getAll("images")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);
}

function parseProductForm(formData: FormData): ParsedProductForm {
  const parsed = productSchema.safeParse({
    ...readTextFields(formData),
    active: formData.get("active") === "true",
    comingSoon: formData.get("comingSoon") === "true",
  });

  if (!parsed.success) return { ok: false, message: errors.invalid };

  const keepIds = readKeepIds(formData);
  const files = readFiles(formData);

  if (keepIds.length + files.length > PRODUCT_LIMITS.images.max) {
    return {
      ok: false,
      message: errors.imagesLimit.replace(
        "{max}",
        String(PRODUCT_LIMITS.images.max),
      ),
    };
  }

  for (const file of files) {
    const problem = validateImageFile(file);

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
    change: {
      keepIds,
      files,
      main: String(formData.get("mainImage") ?? ""),
    },
  };
}

export async function createProductAction(
  formData: FormData,
): Promise<ProductActionResult> {
  await requireSession();

  const form = parseProductForm(formData);

  if (!form.ok) return failure(form.message);

  return execute(() => createProduct(form.input, form.change));
}

export async function updateProductAction(
  id: string,
  formData: FormData,
): Promise<ProductActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  const form = parseProductForm(formData);

  if (!form.ok) return failure(form.message);

  return execute(() => updateProduct(id, form.input, form.change));
}

export async function deleteProductAction(
  id: string,
): Promise<ProductActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  return execute(() => deleteProduct(id));
}

export async function toggleProductAction(
  id: string,
  active: boolean,
): Promise<ProductActionResult> {
  await requireSession();

  if (!isObjectId(id) || typeof active !== "boolean") {
    return failure(errors.notFound);
  }

  return execute(() => setProductActive(id, active));
}

export async function moveProductAction(
  id: string,
  toIndex: number,
): Promise<ProductActionResult> {
  await requireSession();

  if (!isObjectId(id) || !Number.isInteger(toIndex) || toIndex < 0) {
    return failure(errors.notFound);
  }

  return execute(() => moveProduct(id, toIndex));
}
