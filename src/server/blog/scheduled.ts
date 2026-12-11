import { prisma } from "@/server/db/prisma";

export async function publishDueScheduledPosts() {
  const { count } = await prisma.post.updateMany({
    where: {
      status: "SCHEDULED",
      publishedAt: { lte: new Date() },
    },
    data: { status: "PUBLISHED" },
  });

  return count;
}
