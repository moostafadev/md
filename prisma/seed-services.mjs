import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const services = [
  {
    titleAr: "مواقع تعكس هويتك",
    titleEn: "Websites That Reflect Your Identity",
    descriptionAr:
      "مواقع تعريفية وشخصية وتجارية لعرض الأعمال والخدمات، وبناء حضور رقمي يساعد على الوصول إلى العملاء.",
    descriptionEn:
      "Websites for individuals and businesses to showcase their work and services, and build a strong digital presence that helps reach more customers.",
    seoTitleAr: "تصميم وتطوير مواقع ويب احترافية",
    seoTitleEn: "Professional Website Design & Development",
    seoDescriptionAr:
      "نصمم ونطور مواقع ويب تعريفية وشخصية وتجارية تعكس هويتك، وتعرض خدماتك باحترافية، وتساعدك على الوصول إلى المزيد من العملاء.",
    seoDescriptionEn:
      "Professional website design and development for individuals and businesses. Build your online presence and reach more customers.",
    keywordsAr:
      "تصميم مواقع, تطوير مواقع ويب, إنشاء موقع إلكتروني, مواقع شركات, مواقع شخصية, تصميم مواقع احترافية, تطوير الويب",
    keywordsEn:
      "website design, web development, business websites, personal websites, professional websites, website development services, web design",
  },
  {
    titleAr: "متاجر إلكترونية متكاملة",
    titleEn: "Complete E-commerce Stores",
    descriptionAr:
      "إنشاء متاجر إلكترونية متكاملة لإدارة المنتجات والطلبات والمبيعات، مع تجربة تسوق سهلة وسلسة للعملاء.",
    descriptionEn:
      "Building complete e-commerce stores to manage products, orders, and sales while providing customers with a smooth and seamless shopping experience.",
    seoTitleAr: "تصميم وتطوير متاجر إلكترونية متكاملة",
    seoTitleEn: "E-commerce Website Design & Development",
    seoDescriptionAr:
      "أنشئ متجرك الإلكتروني مع حلول متكاملة لإدارة المنتجات والطلبات والمبيعات، وتجربة تسوق سهلة تساعد على تنمية أعمالك.",
    seoDescriptionEn:
      "Build a complete online store with product, order, and sales management, delivering a smooth shopping experience for your customers.",
    keywordsAr:
      "تصميم متجر إلكتروني, إنشاء متجر إلكتروني, تطوير متاجر إلكترونية, التجارة الإلكترونية, برمجة متجر إلكتروني, إدارة المنتجات والطلبات",
    keywordsEn:
      "ecommerce website development, online store design, ecommerce development, online shopping, product management, order management, ecommerce solutions",
  },
  {
    titleAr: "منصات SaaS",
    titleEn: "SaaS Platforms",
    descriptionAr:
      "تطوير منتجات رقمية قابلة للتوسع، تقدم خدمات للأفراد والشركات بنظام الاشتراكات، سواء بنموذج B2C أو B2B.",
    descriptionEn:
      "Developing scalable digital products that provide subscription-based services to individuals and businesses through B2C or B2B models.",
    seoTitleAr: "تطوير منصات SaaS والبرمجيات كخدمة",
    seoTitleEn: "SaaS Platform Development Services",
    seoDescriptionAr:
      "نطور منصات SaaS قابلة للتوسع بنظام الاشتراكات، مع إدارة المستخدمين والخطط والمدفوعات، لتحويل أفكارك إلى منتجات رقمية.",
    seoDescriptionEn:
      "Develop scalable SaaS platforms with subscription plans, user management, and payment integrations to turn your ideas into digital products.",
    keywordsAr:
      "تطوير SaaS, برمجة منصات SaaS, البرمجيات كخدمة, تطوير منتجات رقمية, أنظمة اشتراكات, منصات B2B, منصات B2C",
    keywordsEn:
      "SaaS development, SaaS platform development, software as a service, subscription platforms, B2B software, B2C platforms, scalable software",
  },
  {
    titleAr: "أنظمة مخصصة للمؤسسات",
    titleEn: "Custom Business Management Systems",
    descriptionAr:
      "تطوير أنظمة لإدارة أعمال المؤسسات، مع حسابات متعددة وصلاحيات مختلفة وخصائص مصممة لتناسب احتياجات كل مؤسسة.",
    descriptionEn:
      "Developing business management systems with multiple user accounts, role-based permissions, and features tailored to each organization's needs.",
    seoTitleAr: "تطوير أنظمة إدارية مخصصة للمؤسسات",
    seoTitleEn: "Custom Business Management System Development",
    seoDescriptionAr:
      "نطور أنظمة إدارية مخصصة للمؤسسات والشركات، تشمل إدارة المستخدمين والصلاحيات والعمليات، وفقًا لاحتياجات وطبيعة عملك.",
    seoDescriptionEn:
      "Custom business management systems tailored to your organization, with user accounts, role-based permissions, and workflow management.",
    keywordsAr:
      "أنظمة إدارية, تطوير أنظمة مخصصة, أنظمة إدارة الشركات, برمجة أنظمة المؤسسات, إدارة المستخدمين, أنظمة إدارة الأعمال, صلاحيات المستخدمين",
    keywordsEn:
      "custom management systems, business management software, enterprise software development, custom business systems, user management, role-based access control",
  },
  {
    titleAr: "تطوير وتحسين الأنظمة الحالية",
    titleEn: "Existing Systems Development & Optimization",
    descriptionAr:
      "تطوير المواقع والتطبيقات والأنظمة القائمة، وإضافة وظائف جديدة، وتحسين الأداء وتجربة المستخدم، وتطوير البنية التقنية.",
    descriptionEn:
      "Enhancing existing websites, applications, and systems by adding new features, improving performance and user experience, and upgrading the technical architecture.",
    seoTitleAr: "تطوير وتحسين المواقع والأنظمة الحالية",
    seoTitleEn: "Website & Software Optimization Services",
    seoDescriptionAr:
      "حسّن موقعك أو نظامك الحالي من خلال تطوير وظائف جديدة، ورفع الأداء، وتحسين تجربة المستخدم، وتحديث البنية التقنية.",
    seoDescriptionEn:
      "Improve your existing websites and software with new features, better performance, enhanced user experience, and modern architecture.",
    keywordsAr:
      "تطوير مواقع قائمة, تحسين أداء المواقع, تطوير الأنظمة, تحسين تجربة المستخدم, تحديث الأنظمة, صيانة المواقع, تحسين التطبيقات",
    keywordsEn:
      "website optimization, software development, existing website improvement, performance optimization, user experience improvement, system upgrades, application development",
  },
  {
    titleAr: "من الفكرة وتصميم Figma إلى موقع متكامل",
    titleEn: "From Idea & Figma Design to a Complete Website",
    descriptionAr:
      "تحويل أفكارك وتصاميمك على Figma إلى مواقع ويب متكاملة، بدايةً من تطوير التصميم وتحويله إلى تجربة تفاعلية، وصولًا إلى بناء الوظائف والخصائص المطلوبة، مع الاهتمام بالأداء وسهولة الاستخدام والتوافق مع جميع الأجهزة.",
    descriptionEn:
      "Turning your ideas and Figma designs into complete websites, from bringing designs to life through interactive experiences to building the required features and functionality, with a focus on performance, usability, and responsiveness across all devices.",
    seoTitleAr: "تحويل تصاميم Figma إلى مواقع ويب احترافية",
    seoTitleEn: "Figma to Website Development Services",
    seoDescriptionAr:
      "حوّل تصميم Figma إلى موقع ويب متكامل ومتجاوب، مع تنفيذ دقيق للتصميم وتطوير الوظائف المطلوبة والاهتمام بالأداء وتجربة المستخدم.",
    seoDescriptionEn:
      "Convert your Figma designs into responsive websites with accurate design implementation, custom functionality, and optimized performance.",
    keywordsAr:
      "تحويل Figma إلى موقع, Figma to Code, تحويل تصميم إلى موقع, تطوير واجهات المستخدم, برمجة تصميم Figma, تصميم مواقع متجاوبة, تطوير Frontend",
    keywordsEn:
      "Figma to website, Figma to code, Figma development, frontend development, responsive web design, design to code, website implementation",
  },
];

async function main() {
  const existingServices = await prisma.service.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    select: { id: true },
  });

  for (const [order, service] of services.entries()) {
    const existing = existingServices[order];

    if (existing) {
      await prisma.service.update({
        where: { id: existing.id },
        data: {
          ...service,
          order,
          active: true,
        },
      });
    } else {
      await prisma.service.create({
        data: {
          ...service,
          order,
          active: true,
        },
      });
    }
  }

  const obsoleteServices = existingServices.slice(services.length);

  if (obsoleteServices.length > 0) {
    await prisma.service.updateMany({
      where: {
        id: {
          in: obsoleteServices.map((service) => service.id),
        },
      },
      data: {
        active: false,
      },
    });
  }

  console.log(`Successfully synchronized ${services.length} services`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
