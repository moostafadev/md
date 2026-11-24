import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const services = [
  {
    titleAr: "مواقع ترويجية",
    titleEn: "Promotional websites",
    descriptionAr:
      "مواقع تعرّف بمؤسستك أو شركتك أو مكتبك، مثل مكاتب المحاماة والمحاسبة وغيرها، وتعرض خدماتك بوضوح.",
    descriptionEn:
      "Websites that introduce your organization, company, or office, such as law and accounting firms, and present your services clearly.",
  },
  {
    titleAr: "متاجر إلكترونية",
    titleEn: "Online stores",
    descriptionAr:
      "متاجر مخصصة لفكرتك ونشاطك، تسهّل على عملائك اكتشاف المنتجات وإتمام الطلب.",
    descriptionEn:
      "Stores tailored to your idea and business that make it easy for customers to discover products and order.",
  },
  {
    titleAr: "أنظمة SaaS للربح",
    titleEn: "SaaS systems for profit",
    descriptionAr:
      "أنظمة بنظام الاشتراك تُبنى لتحويل فكرتك إلى منتج رقمي يحقق دخلًا.",
    descriptionEn:
      "Subscription-based systems built to turn your idea into a digital product that earns revenue.",
  },
  {
    titleAr: "أنظمة إلكترونية",
    titleEn: "Custom web systems",
    descriptionAr:
      "أنظمة مخصصة للمؤسسات أو لأي احتياج آخر تريد إدارته إلكترونيًا.",
    descriptionEn:
      "Custom systems for organizations or any need you want to manage online.",
  },
];

async function main() {
  const count = await prisma.service.count();

  if (count > 0) {
    console.log("Services already exist, skipping seed");
    return;
  }

  for (const [order, service] of services.entries()) {
    await prisma.service.create({ data: { ...service, order, active: true } });
  }

  console.log(`Created ${services.length} services`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
