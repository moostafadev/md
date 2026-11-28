import { prisma } from "@/server/db/prisma";

export async function getChoiceTitle(
  interest: "service" | "product",
  id: string,
) {
  if (interest === "product") {
    const product = await prisma.product.findFirst({
      where: { id, active: true, NOT: { comingSoon: true } },
      select: { titleAr: true },
    });

    return product?.titleAr ?? null;
  }

  const service = await prisma.service.findFirst({
    where: { id, active: true },
    select: { titleAr: true },
  });

  return service?.titleAr ?? null;
}
