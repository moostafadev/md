import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    titleAr: "نظام إدارة العيادات",
    titleEn: "Clinic Management System",
    descriptionAr:
      "نظام يساعد العيادات على إدارة المرضى والمواعيد والملفات الطبية وتنظيم العمل اليومي بسهولة.",
    descriptionEn:
      "A system that helps clinics manage patients, appointments, medical records, and daily operations with ease.",
    seoTitleAr: "نظام إدارة العيادات وتنظيم المواعيد",
    seoTitleEn: "Clinic Management System",
    seoDescriptionAr:
      "نظام متكامل لإدارة العيادات وتنظيم بيانات المرضى والمواعيد والملفات الطبية وتسهيل العمليات اليومية.",
    seoDescriptionEn:
      "A complete clinic management system for organizing patient records, appointments, medical files, and daily operations.",
    keywordsAr:
      "نظام إدارة العيادات, برنامج إدارة عيادة, إدارة المرضى, إدارة المواعيد, نظام طبي",
    keywordsEn:
      "clinic management system, clinic software, patient management, appointment management, medical software",
  },
  {
    titleAr: "نظام إدارة المراكز الطبية",
    titleEn: "Medical Center Management System",
    descriptionAr:
      "منصة موحدة تجمع أقسام المركز الطبي وأعماله في مكان واحد، لتنظيم الإدارة وتسهيل العمليات.",
    descriptionEn:
      "A unified platform that brings medical center departments and operations together in one place.",
    seoTitleAr: "نظام إدارة المراكز الطبية المتكامل",
    seoTitleEn: "Medical Center Management System",
    seoDescriptionAr:
      "نظام لإدارة المراكز الطبية يجمع الأقسام والموظفين والمرضى والعمليات الإدارية في منصة واحدة.",
    seoDescriptionEn:
      "An integrated medical center management system for organizing departments, staff, patients, and administrative operations.",
    keywordsAr:
      "نظام إدارة المراكز الطبية, برنامج إدارة مركز طبي, إدارة الأقسام الطبية, إدارة المراكز الصحية",
    keywordsEn:
      "medical center management system, medical center software, healthcare management, department management",
  },
  {
    titleAr: "نظام إدارة المستشفيات",
    titleEn: "Hospital Management System",
    descriptionAr:
      "نظام لإدارة العمل داخل المستشفى، وتنظيم الأقسام والعمليات المختلفة بشكل متكامل وواضح.",
    descriptionEn:
      "A system for managing hospital operations and organizing different departments through an integrated platform.",
    seoTitleAr: "نظام إدارة المستشفيات المتكامل",
    seoTitleEn: "Hospital Management System",
    seoDescriptionAr:
      "نظام متكامل لإدارة المستشفيات وتنظيم الأقسام والعمليات الإدارية والتشغيلية داخل المستشفى.",
    seoDescriptionEn:
      "An integrated hospital management system for organizing hospital departments and administrative and operational workflows.",
    keywordsAr:
      "نظام إدارة المستشفيات, برنامج إدارة مستشفى, إدارة أقسام المستشفى, أنظمة المستشفيات",
    keywordsEn:
      "hospital management system, hospital software, hospital administration, hospital department management",
  },
];

async function main() {
  let created = 0;
  let updated = 0;

  for (const [order, product] of products.entries()) {
    const existing = await prisma.product.findFirst({
      where: {
        OR: [{ titleAr: product.titleAr }, { titleEn: product.titleEn }],
      },
      select: { id: true },
    });

    const data = {
      ...product,
      order,
      active: true,
      comingSoon: true,
    };

    if (existing) {
      await prisma.product.update({
        where: { id: existing.id },
        data,
      });

      updated += 1;
    } else {
      await prisma.product.create({
        data,
      });

      created += 1;
    }
  }

  console.log(
    `Products synchronized successfully. Created: ${created}, Updated: ${updated}`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
