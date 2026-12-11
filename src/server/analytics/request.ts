import { randomUUID } from "node:crypto";

import { ID_PATTERN } from "./constants";

export function resolveId(value: string | undefined) {
  return value && ID_PATTERN.test(value) ? value : randomUUID();
}

export function normalizePath(path: string) {
  let decoded = path;

  try {
    decoded = decodeURIComponent(path);
  } catch {
    decoded = path;
  }

  const trimmed = decoded.length > 1 ? decoded.replace(/\/+$/, "") : decoded;

  return trimmed || "/";
}

function cleanHost(host: string) {
  return (
    host
      .split(":")[0]
      ?.replace(/^www\./, "")
      .toLowerCase() ?? ""
  );
}

export function getReferrerHost(referrer: string, currentHost: string) {
  if (!referrer) return null;

  try {
    const host = cleanHost(new URL(referrer).hostname);

    return host && host !== cleanHost(currentHost) ? host : null;
  } catch {
    return null;
  }
}
