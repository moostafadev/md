import { cookies } from "next/headers";

import {
  DEFAULT_PUBLIC_PATH,
  LAST_PAGE_COOKIE,
  LAST_PAGE_PATTERN,
} from "./constants";

export async function getLastPublicPath() {
  const store = await cookies();
  const value = store.get(LAST_PAGE_COOKIE)?.value;

  return value && LAST_PAGE_PATTERN.test(value) ? value : DEFAULT_PUBLIC_PATH;
}
