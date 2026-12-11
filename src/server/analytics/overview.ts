import { publishedWhere } from "@/server/blog/shared";
import { prisma } from "@/server/db/prisma";

import type { ContentOverview } from "./types";

export async function getContentOverview(): Promise<ContentOverview> {
  const [services, products, projects, posts, newTickets, totalTickets] =
    await Promise.all([
      prisma.service.count({ where: { active: true } }),
      prisma.product.count({ where: { active: true } }),
      prisma.project.count({ where: { active: true } }),
      prisma.post.count({ where: publishedWhere() }),
      prisma.ticket.count({ where: { status: "NEW" } }),
      prisma.ticket.count(),
    ]);

  return { services, products, projects, posts, newTickets, totalTickets };
}
