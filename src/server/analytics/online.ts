import { prisma } from "@/server/db/prisma";

import { ONLINE_WINDOW_MS } from "./constants";

export async function getOnlineCount() {
  const since = new Date(Date.now() - ONLINE_WINDOW_MS);

  const groups = await prisma.pageView.groupBy({
    by: ["visitorId"],
    where: { createdAt: { gte: since } },
  });

  return groups.length;
}
