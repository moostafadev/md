import { getSiteUrl } from "./site-url";

export function absoluteUrl(path: string) {
  return new URL(path, getSiteUrl()).toString();
}
