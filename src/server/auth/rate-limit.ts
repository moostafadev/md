import { createHash } from "node:crypto";

import { prisma } from "@/server/db/prisma";

import {
  LOGIN_MAX_ATTEMPTS_GLOBAL,
  LOGIN_MAX_ATTEMPTS_PER_IP,
  LOGIN_WINDOW_MS,
} from "./constants";

type Policy = {
  key: string;
  max: number;
};

export function getLoginPolicies(ip: string): Policy[] {
  const hashedIp = createHash("sha256").update(ip).digest("hex").slice(0, 32);

  return [
    { key: `ip:${hashedIp}`, max: LOGIN_MAX_ATTEMPTS_PER_IP },
    { key: "global", max: LOGIN_MAX_ATTEMPTS_GLOBAL },
  ];
}

export async function getLockRemainingMs(policies: Policy[]) {
  const records = await prisma.loginAttempt.findMany({
    where: { key: { in: policies.map((policy) => policy.key) } },
  });

  const now = Date.now();

  return records.reduce((remaining, record) => {
    if (!record.lockedUntil) return remaining;

    return Math.max(remaining, record.lockedUntil.getTime() - now);
  }, 0);
}

export async function registerFailure(policies: Policy[]) {
  const now = new Date();

  await Promise.all(
    policies.map(async ({ key, max }) => {
      const existing = await prisma.loginAttempt.findUnique({ where: { key } });

      const expired =
        !existing ||
        now.getTime() - existing.windowStart.getTime() > LOGIN_WINDOW_MS;

      const count = expired ? 1 : existing.count + 1;
      const windowStart = expired ? now : existing.windowStart;
      const lockedUntil =
        count >= max ? new Date(now.getTime() + LOGIN_WINDOW_MS) : null;

      await prisma.loginAttempt.upsert({
        where: { key },
        create: { key, count, windowStart, lockedUntil },
        update: { count, windowStart, lockedUntil },
      });
    }),
  );
}

export async function clearFailures(policies: Policy[]) {
  const [ipPolicy] = policies;

  await prisma.loginAttempt.deleteMany({ where: { key: ipPolicy.key } });
}
