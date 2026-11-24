"use server";

import { revalidatePath, updateTag } from "next/cache";

import { requireSession } from "@/server/auth/session";
import { isObjectId } from "@/server/db/object-id";
import { SERVICES_TAG } from "@/server/services/constants";
import {
  createService,
  deleteService,
  moveService,
  setServiceActive,
  updateService,
} from "@/server/services/mutations";
import { validateImageFile } from "@/shared/images/validate";
import { serviceSchema } from "@/shared/services/schema";
import type { ServiceInput } from "@/shared/services/schema";

import { SERVICES_PATH, SERVICE_TEXT_FIELDS } from "./constants";
import { SERVICES_CONTENT } from "./content";
import type { ServiceActionResult } from "./types";

type ParsedServiceForm =
  | { ok: true; input: ServiceInput; image?: File; removeImage: boolean }
  | { ok: false; message: string };

const errors = SERVICES_CONTENT.errors;

const success: ServiceActionResult = { ok: true };

const failure = (message: string): ServiceActionResult => ({
  ok: false,
  message,
});

function refreshServices() {
  updateTag(SERVICES_TAG);
  revalidatePath(SERVICES_PATH);
}

async function execute(
  task: () => Promise<boolean>,
): Promise<ServiceActionResult> {
  try {
    const found = await task();

    if (!found) return failure(errors.notFound);
  } catch {
    return failure(errors.saveFailed);
  }

  refreshServices();

  return success;
}

function readTextFields(formData: FormData) {
  return Object.fromEntries(
    SERVICE_TEXT_FIELDS.map((field) => [field, formData.get(field) ?? ""]),
  );
}

function parseServiceForm(formData: FormData): ParsedServiceForm {
  const parsed = serviceSchema.safeParse({
    ...readTextFields(formData),
    active: formData.get("active") === "true",
  });

  if (!parsed.success) return { ok: false, message: errors.invalid };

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
  };
}

export async function createServiceAction(
  formData: FormData,
): Promise<ServiceActionResult> {
  await requireSession();

  const form = parseServiceForm(formData);

  if (!form.ok) return failure(form.message);

  return execute(() => createService(form.input, form.image));
}

export async function updateServiceAction(
  id: string,
  formData: FormData,
): Promise<ServiceActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  const form = parseServiceForm(formData);

  if (!form.ok) return failure(form.message);

  return execute(() =>
    updateService(id, form.input, {
      file: form.image,
      remove: form.removeImage,
    }),
  );
}

export async function deleteServiceAction(
  id: string,
): Promise<ServiceActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  return execute(() => deleteService(id));
}

export async function toggleServiceAction(
  id: string,
  active: boolean,
): Promise<ServiceActionResult> {
  await requireSession();

  if (!isObjectId(id) || typeof active !== "boolean") {
    return failure(errors.notFound);
  }

  return execute(() => setServiceActive(id, active));
}

export async function moveServiceAction(
  id: string,
  toIndex: number,
): Promise<ServiceActionResult> {
  await requireSession();

  if (!isObjectId(id) || !Number.isInteger(toIndex) || toIndex < 0) {
    return failure(errors.notFound);
  }

  return execute(() => moveService(id, toIndex));
}
