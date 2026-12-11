import { prisma } from "@/server/db/prisma";

import { DUPLICATE_WINDOW_MS } from "./constants";
import type { PageViewInput } from "./types";

export async function recordPageView(input: PageViewInput) {
  const duplicate = await prisma.pageView.findFirst({
    where: {
      visitorId: input.visitorId,
      path: input.path,
      createdAt: { gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) },
    },
    select: { id: true },
  });

  if (duplicate) return false;

  await prisma.pageView.create({ data: input });

  return true;
}
