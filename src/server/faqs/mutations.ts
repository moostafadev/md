import { prisma } from "@/server/db/prisma";
import type { FaqInput } from "@/shared/faqs/schema";

export async function createFaq(input: FaqInput) {
  const last = await prisma.faq.findFirst({
    orderBy: { order: "desc" },
    select: { order: true },
  });

  await prisma.faq.create({
    data: { ...input, order: (last?.order ?? -1) + 1 },
  });

  return true;
}

export async function updateFaq(id: string, input: FaqInput) {
  const { count } = await prisma.faq.updateMany({
    where: { id },
    data: input,
  });

  return count > 0;
}

export async function deleteFaq(id: string) {
  const { count } = await prisma.faq.deleteMany({ where: { id } });

  return count > 0;
}

export async function setFaqActive(id: string, active: boolean) {
  const { count } = await prisma.faq.updateMany({
    where: { id },
    data: { active },
  });

  return count > 0;
}

export async function incrementFaqClicks(id: string) {
  await prisma.faq.updateMany({
    where: { id },
    data: { clicks: { increment: 1 } },
  });
}

export async function moveFaq(id: string, toIndex: number) {
  const records = await prisma.faq.findMany({
    orderBy: { order: "asc" },
    select: { id: true, order: true },
  });

  const from = records.findIndex((record) => record.id === id);

  if (from < 0) return false;

  const next = [...records];
  const [moved] = next.splice(from, 1);

  next.splice(Math.max(0, Math.min(toIndex, next.length)), 0, moved);

  await Promise.all(
    next.flatMap((record, index) =>
      record.order === index
        ? []
        : [
            prisma.faq.update({
              where: { id: record.id },
              data: { order: index },
            }),
          ],
    ),
  );

  return true;
}
