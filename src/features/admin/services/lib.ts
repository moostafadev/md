import type { AdminService } from "@/server/services/types";
import { validateImageFile } from "@/shared/images/validate";
import type { ImageProblem } from "@/shared/images/validate";

import { SERVICE_TEXT_FIELDS } from "./constants";
import type {
  OptimisticAction,
  ServiceFormValues,
  TextLimits,
  TextRuleMessages,
} from "./types";

function formatLength(message: string, limits: TextLimits) {
  return message
    .replace("{min}", String(limits.min))
    .replace("{max}", String(limits.max));
}

export function getTextRules(limits: TextLimits, messages: TextRuleMessages) {
  const length = formatLength(messages.length, limits);

  return {
    required: messages.required,
    minLength: { value: limits.min, message: length },
    maxLength: { value: limits.max, message: length },
  };
}

export function getOptionalTextRules(limits: TextLimits, message: string) {
  const length = formatLength(message, limits);

  return {
    minLength: { value: limits.min, message: length },
    maxLength: { value: limits.max, message: length },
  };
}

export function getImageRules(messages: Record<ImageProblem, string>) {
  return {
    validate: (value: unknown) => {
      const file = value instanceof FileList ? value[0] : undefined;

      if (!file) return true;

      const problem = validateImageFile(file);

      return problem ? messages[problem] : true;
    },
  };
}

export function toServiceFormData(
  values: ServiceFormValues,
  removeImage: boolean,
) {
  const data = new FormData();

  for (const field of SERVICE_TEXT_FIELDS) data.set(field, values[field]);

  data.set("active", String(values.active));
  data.set("removeImage", String(removeImage));

  const file = values.image?.[0];

  if (file) data.set("image", file);

  return data;
}

export function applyOptimisticChange(
  services: AdminService[],
  change: OptimisticAction,
): AdminService[] {
  if (change.type === "toggle") {
    return services.map((service) =>
      service.id === change.id
        ? { ...service, active: change.active }
        : service,
    );
  }

  const next = [...services];
  const [moved] = next.splice(change.from, 1);

  if (!moved) return services;

  next.splice(change.to, 0, moved);

  return next;
}
