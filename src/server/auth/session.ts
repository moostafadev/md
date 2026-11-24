import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  ADMIN_BASE_PATH,
  LOGIN_PATH,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
} from "./constants";
import { signSessionToken, verifySessionToken } from "./token";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: ADMIN_BASE_PATH,
};

export async function createSession() {
  const token = await signSessionToken();
  const store = await cookies();

  store.set(SESSION_COOKIE, token, {
    ...COOKIE_OPTIONS,
    maxAge: SESSION_MAX_AGE,
  });
}

export async function destroySession() {
  const store = await cookies();

  store.set(SESSION_COOKIE, "", { ...COOKIE_OPTIONS, maxAge: 0 });
}

export async function isAuthenticated() {
  const store = await cookies();

  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export async function requireSession() {
  if (!(await isAuthenticated())) redirect(LOGIN_PATH);
}
