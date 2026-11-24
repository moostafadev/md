export const LAST_PAGE_COOKIE = "md_last_page";

export const DEFAULT_PUBLIC_PATH = "/ar";

export const LAST_PAGE_PATTERN = /^\/(ar|en)(\/[A-Za-z0-9_-]+)*\/?$/;

export const LAST_PAGE_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
};
