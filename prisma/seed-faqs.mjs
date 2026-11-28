import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const faqs = [
  {
    questionAr: "ما الخدمات التي تقدمها؟",
    questionEn: "What services do you offer?",
    answerAr:
      "أقدم خدمات تطوير مواقع الشركات والمواقع التعريفية، والمتاجر الإلكترونية، وأنظمة SaaS، وتطبيقات الويب المخصصة. أركز على بناء حلول سريعة وقابلة للتطوير باستخدام أحدث التقنيات.",
    answerEn:
      "I build business and promotional websites, e-commerce stores, SaaS platforms, and custom web applications. My focus is on creating fast, scalable solutions using modern technologies.",
    categoryAr: "الخدمات",
    categoryEn: "Services",
  },
  {
    questionAr: "كم تكلفة إنشاء موقع أو نظام إلكتروني؟",
    questionEn: "How much does it cost to build a website or web application?",
    answerAr:
      "تختلف التكلفة حسب حجم المشروع والخصائص المطلوبة والتصميم والتكاملات. بعد مناقشة فكرتك وتحديد المتطلبات، يمكنني تقديم عرض سعر مناسب وشفاف.",
    answerEn:
      "The cost depends on the project's scope, required features, design, and integrations. After discussing your idea and requirements, I can provide a clear and suitable quotation.",
    categoryAr: "الأسعار",
    categoryEn: "Pricing",
  },
  {
    questionAr: "كم يستغرق تنفيذ المشروع؟",
    questionEn: "How long does it take to complete a project?",
    answerAr:
      "يعتمد وقت التنفيذ على حجم المشروع وتعقيده وعدد الخصائص المطلوبة. أبدأ بتحديد نطاق العمل وتقسيمه إلى مراحل واضحة مع الاتفاق على جدول زمني قبل البدء.",
    answerEn:
      "The timeline depends on the project's size, complexity, and required features. I define the scope and divide the work into clear milestones with an agreed timeline before starting.",
    categoryAr: "تنفيذ المشاريع",
    categoryEn: "Project Timeline",
  },
  {
    questionAr: "هل يمكنك تطوير مشروع مخصص من الصفر؟",
    questionEn: "Can you build a custom project from scratch?",
    answerAr:
      "نعم، يمكنني تطوير مشروعك من البداية، بداية من تخطيط البنية التقنية وتصميم واجهة المستخدم، وصولًا إلى تطوير الواجهة الأمامية والخلفية وقواعد البيانات ورفع المشروع.",
    answerEn:
      "Yes. I can build your project from the ground up, including technical architecture, UI implementation, frontend and backend development, database integration, and deployment.",
    categoryAr: "التطوير",
    categoryEn: "Development",
  },
  {
    questionAr: "هل تقدم خدمات الصيانة والدعم الفني بعد التسليم؟",
    questionEn:
      "Do you provide maintenance and technical support after delivery?",
    answerAr:
      "نعم، يمكنني تقديم خدمات الصيانة والدعم الفني والتحديثات بعد إطلاق المشروع. يتم تحديد نطاق الدعم ومدته حسب احتياجات المشروع والاتفاق بيننا.",
    answerEn:
      "Yes. I can provide maintenance, technical support, and updates after launch. The support scope and duration can be agreed upon based on your project's needs.",
    categoryAr: "الدعم الفني",
    categoryEn: "Support",
  },
  {
    questionAr: "هل المواقع التي تطورها متوافقة مع الهواتف والأجهزة المختلفة؟",
    questionEn: "Are your websites responsive across different devices?",
    answerAr:
      "بالتأكيد. أحرص على أن تكون جميع الواجهات متجاوبة مع الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر، مع الاهتمام بتجربة المستخدم وسهولة الاستخدام.",
    answerEn:
      "Absolutely. I ensure that interfaces work smoothly across mobile phones, tablets, and desktops, with a strong focus on usability and user experience.",
    categoryAr: "التطوير",
    categoryEn: "Development",
  },
  {
    questionAr: "هل تهتم بتحسين محركات البحث وسرعة الموقع؟",
    questionEn: "Do you optimize websites for SEO and performance?",
    answerAr:
      "نعم، أهتم بتحسين الأداء وسرعة التحميل وتهيئة البيانات الوصفية لمحركات البحث، مع مراعاة بنية الصفحات وإمكانية الوصول ومؤشرات Core Web Vitals.",
    answerEn:
      "Yes. I focus on loading performance, SEO metadata, page structure, accessibility, and Core Web Vitals to deliver a better user experience and search visibility.",
    categoryAr: "الأداء وSEO",
    categoryEn: "Performance & SEO",
  },
  {
    questionAr: "هل يمكنني مشاهدة أعمالك ومشاريعك السابقة؟",
    questionEn: "Can I see your previous work and projects?",
    answerAr:
      "بالتأكيد! يمكنك زيارة قسم المشاريع في موقعي للاطلاع على نماذج من أعمالي والتقنيات المستخدمة فيها، كما يمكنك التواصل معي لمناقشة مشاريع مشابهة لاحتياجاتك.",
    answerEn:
      "Of course! You can visit the Projects section of my portfolio to explore my work and the technologies used. You can also contact me to discuss projects similar to your needs.",
    categoryAr: "معرض الأعمال",
    categoryEn: "Portfolio",
  },
  {
    questionAr: "هل أنت متاح للعمل مع الشركات أو بنظام العمل الحر؟",
    questionEn:
      "Are you available for full-time, part-time, or freelance opportunities?",
    answerAr:
      "أنا منفتح على فرص التعاون مع الشركات والعملاء، سواء بنظام العمل الحر أو العمل بدوام كامل أو جزئي، ويمكننا مناقشة طبيعة العمل والتوقعات والتفاصيل.",
    answerEn:
      "I'm open to working with companies and clients through freelance, full-time, or part-time opportunities. We can discuss the role, expectations, and working arrangements.",
    categoryAr: "التوظيف",
    categoryEn: "Hiring",
  },
  {
    questionAr: "ما التقنيات التي تستخدمها وما المهارات التي تمتلكها؟",
    questionEn: "What technologies and skills do you work with?",
    answerAr:
      "أعمل بشكل أساسي باستخدام Next.js وReact وTypeScript وJavaScript وTailwind CSS. ولدي خبرة في Prisma وMongoDB وواجهات REST API، بالإضافة إلى بناء واجهات قابلة لإعادة الاستخدام وتحسين أداء التطبيقات.",
    answerEn:
      "I primarily work with Next.js, React, TypeScript, JavaScript, and Tailwind CSS. I also work with Prisma, MongoDB, and REST APIs, with a focus on reusable components and application performance.",
    categoryAr: "المهارات التقنية",
    categoryEn: "Technical Skills",
  },
];

async function main() {
  let created = 0;
  let skipped = 0;

  const lastFaq = await prisma.faq.findFirst({
    orderBy: { order: "desc" },
    select: { order: true },
  });

  let order = (lastFaq?.order ?? -1) + 1;

  for (const faq of faqs) {
    const existing = await prisma.faq.findFirst({
      where: {
        questionAr: faq.questionAr,
      },
      select: { id: true },
    });

    if (existing) {
      skipped++;
      continue;
    }

    await prisma.faq.create({
      data: {
        ...faq,
        order: order++,
        active: true,
      },
    });

    created++;
  }

  console.log(`Created: ${created} FAQs`);
  console.log(`Skipped: ${skipped} FAQs`);
}

main()
  .catch((error) => {
    console.error("FAQ seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
