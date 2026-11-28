import { createHash } from "node:crypto";

import { prisma } from "@/server/db/prisma";

import { TICKETS_RATE_MAX, TICKETS_RATE_WINDOW_MS } from "./constants";

export function hashIp(ip: string) {
  return createHash("sha256").update(ip).digest("hex").slice(0, 32);
}

export async function isTicketRateLimited(ipHash: string) {
  const since = new Date(Date.now() - TICKETS_RATE_WINDOW_MS);

  const count = await prisma.ticket.count({
    where: { ipHash, createdAt: { gte: since } },
  });

  return count >= TICKETS_RATE_MAX;
}
