import { prisma } from "@/server/db/prisma";

import { publishedWhere } from "./shared";

export async function recordPostRead(postId: string, seconds: number) {
  const post = await prisma.post.findFirst({
    where: { AND: [publishedWhere(), { id: postId }] },
    select: { id: true },
  });

  if (!post) return false;

  const increment = {
    seconds: { increment: seconds },
    sessions: { increment: 1 },
  };

  try {
    await prisma.postReadStat.upsert({
      where: { postId },
      create: { postId, seconds, sessions: 1 },
      update: increment,
    });
  } catch {
    await prisma.postReadStat.update({ where: { postId }, data: increment });
  }

  return true;
}
