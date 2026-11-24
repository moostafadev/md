"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { ADMIN_BASE_PATH } from "@/server/auth/constants";
import { verifyCredentials } from "@/server/auth/credentials";
import {
  clearFailures,
  getLockRemainingMs,
  getLoginPolicies,
  registerFailure,
} from "@/server/auth/rate-limit";
import { getClientIp } from "@/server/auth/request";
import { createSession } from "@/server/auth/session";

import { ADMIN_CONTENT } from "../content";
import type { LoginResult } from "./types";

const loginSchema = z.object({
  email: z.string().trim().min(1).max(254),
  password: z.string().min(1).max(128),
});

export async function loginAction(input: unknown): Promise<LoginResult> {
  const errors = ADMIN_CONTENT.login.errors;
  const parsed = loginSchema.safeParse(input);

  if (!parsed.success) return { message: errors.invalid };

  const policies = getLoginPolicies(await getClientIp());
  const lockRemaining = await getLockRemainingMs(policies);

  if (lockRemaining > 0) {
    const minutes = Math.ceil(lockRemaining / 60000);

    return { message: errors.locked.replace("{minutes}", String(minutes)) };
  }

  const valid = await verifyCredentials(
    parsed.data.email,
    parsed.data.password,
  );

  if (!valid) {
    await registerFailure(policies);

    return { message: errors.invalid };
  }

  await clearFailures(policies);
  await createSession();

  redirect(ADMIN_BASE_PATH);
}
