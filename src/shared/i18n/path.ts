import { isLocale, type Locale } from "./config";

export function getPath(locale: Locale, path = "") {
  const normalizedPath = path.replace(/^\/+|\/+$/g, "");

  return normalizedPath ? `/${locale}/${normalizedPath}` : `/${locale}`;
}

export function stripLocale(pathname: string) {
  const [, first, ...rest] = pathname.split("/");

  if (!isLocale(first)) return pathname || "/";

  return `/${rest.join("/")}`;
}
