import { randomUUID } from "node:crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const WORDS_PER_MINUTE = 200;
const DAY = 24 * 60 * 60 * 1000;

const block = (type, data = {}) => ({ id: randomUUID(), type, ...data });

const h = (level, text) => block("heading", { level, text });
const p = (text) => block("paragraph", { text });
const ul = (items) => block("list", { ordered: false, items });
const ol = (items) => block("list", { ordered: true, items });
const quote = (text, cite = "") => block("quote", { text, cite });
const callout = (tone, title, text) => block("callout", { tone, title, text });
const code = (language, filename, source) =>
  block("code", { language, filename, code: source });
const table = (rows) => block("table", { header: true, rows });
const faq = (items) => block("faq", { items });
const cta = (title, text, label, url) =>
  block("cta", { title, text, label, url });
const divider = () => block("divider");

const CATEGORIES = [
  {
    key: "web",
    slug: "web-development",
    titleAr: "تطوير الويب",
    titleEn: "Web development",
  },
  {
    key: "performance",
    slug: "performance",
    titleAr: "الأداء",
    titleEn: "Performance",
  },
];

const TAGS = [
  { key: "nextjs", slug: "nextjs", titleAr: "Next.js", titleEn: "Next.js" },
  {
    key: "typescript",
    slug: "typescript",
    titleAr: "TypeScript",
    titleEn: "TypeScript",
  },
  { key: "prisma", slug: "prisma", titleAr: "Prisma", titleEn: "Prisma" },
  {
    key: "i18n",
    slug: "i18n",
    titleAr: "تعدد اللغات",
    titleEn: "Internationalization",
  },
  { key: "seo", slug: "seo", titleAr: "SEO", titleEn: "SEO" },
  {
    key: "performance",
    slug: "performance",
    titleAr: "الأداء",
    titleEn: "Performance",
  },
];

const POSTS = [
  {
    category: "web",
    tags: ["nextjs", "typescript"],
    featured: true,
    daysAgo: 14,
    keywordsAr: "Server Actions, Route Handlers, Next.js, تطوير الويب",
    keywordsEn: "Server Actions, Route Handlers, Next.js, Full-stack",
    ar: {
      title: "Server Actions أم Route Handlers: متى تستخدم كل واحد؟",
      slug: "server-actions-ام-route-handlers",
      excerpt:
        "دليل عملي للفرق بين Server Actions وRoute Handlers في Next.js، ومتى تختار كل واحد منهم في مشروعك الحقيقي.",
      blocks: [
        p(
          "عند بناء تطبيق Full-stack بـ **Next.js** ستجد نفسك أمام خيارين لتنفيذ منطق الخادم: `Server Actions` و`Route Handlers`. كلاهما يعمل على الخادم، لكن لكل واحد منهما مكانه الأنسب.",
        ),
        h(2, "ما هي Server Actions؟"),
        p(
          "هي دوال غير متزامنة تُنفَّذ على الخادم وتُستدعى مباشرة من مكونات الواجهة، دون أن تكتب endpoint أو تستدعي `fetch` يدويًا. تناسب العمليات المرتبطة بواجهتك مثل إرسال نموذج أو تعديل بيانات.",
        ),
        code(
          "typescript",
          "actions.ts",
          `"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/server/db/prisma";

export async function toggleProjectAction(id: string, active: boolean) {
  await prisma.project.update({ where: { id }, data: { active } });

  revalidatePath("/admin/projects");

  return { ok: true };
}`,
        ),
        h(2, "ما هي Route Handlers؟"),
        p(
          "هي endpoints تقليدية تعتمد على `Request` و`Response` القياسيين. تناسب الحالات التي يستهلكها طرف خارجي مثل Webhooks أو تطبيق موبايل أو خدمة أخرى.",
        ),
        code(
          "typescript",
          "app/api/health/route.ts",
          `export async function GET() {
  return Response.json({ status: "ok" });
}`,
        ),
        h(2, "مقارنة سريعة"),
        table([
          ["المعيار", "Server Actions", "Route Handlers"],
          ["طريقة الاستدعاء", "من المكونات مباشرة", "عبر طلب HTTP"],
          ["الأنسب لـ", "النماذج وتعديل البيانات", "Webhooks وواجهات خارجية"],
          ["الأنواع (Types)", "مشتركة تلقائيًا", "تحتاج تعريفًا يدويًا"],
          ["الاستهلاك الخارجي", "غير مناسب", "مناسب"],
        ]),
        callout(
          "warning",
          "لا تنسَ التحقق من الصلاحيات",
          "Server Action هي endpoint عام في النهاية، لذلك تحقق من الجلسة وصحة المدخلات داخل كل Action ولا تعتمد على الواجهة فقط.",
        ),
        h(2, "كيف تختار؟"),
        ol([
          "هل الطالب مكوّن في تطبيقك؟ استخدم Server Action.",
          "هل الطالب طرف خارجي أو تطبيق آخر؟ استخدم Route Handler.",
          "هل تحتاج تحكمًا كاملًا في الـ headers والـ status؟ استخدم Route Handler.",
          "هل تريد أقل قدر من الكود وأنواعًا مشتركة؟ استخدم Server Action.",
        ]),
        quote(
          "اختر الأداة حسب من يستدعيها، وليس حسب ما تعودت عليه.",
          "قاعدة عملية",
        ),
        divider(),
        faq([
          {
            question: "هل تحل Server Actions محل الـ API بالكامل؟",
            answer:
              "لا. هي ممتازة لتطبيقك نفسه، لكنك ستظل تحتاج Route Handlers لأي جهة خارجية تتواصل مع تطبيقك.",
          },
          {
            question: "هل يمكن استخدام الاثنين في نفس المشروع؟",
            answer:
              "نعم، وهذا هو الشائع. تستخدم Server Actions للواجهة وRoute Handlers للتكاملات الخارجية.",
          },
        ]),
        cta(
          "عندك مشروع Next.js؟",
          "احكِ لي عن فكرتك وسأقترح عليك أنسب بنية لها.",
          "تواصل معي",
          "/contact",
        ),
      ],
    },
    en: {
      title: "Server Actions vs Route Handlers: When to Use Each",
      slug: "server-actions-vs-route-handlers",
      excerpt:
        "A practical guide to the difference between Server Actions and Route Handlers in Next.js, and when to pick each one in a real project.",
      blocks: [
        p(
          "When building a full-stack app with **Next.js**, you have two ways to run server logic: `Server Actions` and `Route Handlers`. Both run on the server, but each has a place where it fits best.",
        ),
        h(2, "What are Server Actions?"),
        p(
          "They are async functions that run on the server and are called directly from your UI components, with no endpoint to write and no manual `fetch`. They fit UI-driven work such as submitting a form or updating data.",
        ),
        code(
          "typescript",
          "actions.ts",
          `"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/server/db/prisma";

export async function toggleProjectAction(id: string, active: boolean) {
  await prisma.project.update({ where: { id }, data: { active } });

  revalidatePath("/admin/projects");

  return { ok: true };
}`,
        ),
        h(2, "What are Route Handlers?"),
        p(
          "They are classic endpoints built on the standard `Request` and `Response` objects. They fit cases consumed by an outside party, such as webhooks, a mobile app, or another service.",
        ),
        code(
          "typescript",
          "app/api/health/route.ts",
          `export async function GET() {
  return Response.json({ status: "ok" });
}`,
        ),
        h(2, "Quick comparison"),
        table([
          ["Criteria", "Server Actions", "Route Handlers"],
          ["Invocation", "Directly from components", "Over HTTP"],
          ["Best for", "Forms and data updates", "Webhooks and external APIs"],
          ["Types", "Shared automatically", "Defined manually"],
          ["External consumers", "Not suitable", "Suitable"],
        ]),
        callout(
          "warning",
          "Do not skip authorization",
          "A Server Action is still a public endpoint. Check the session and validate input inside every action instead of trusting the UI.",
        ),
        h(2, "How to choose"),
        ol([
          "Is the caller a component in your own app? Use a Server Action.",
          "Is the caller an external party or another app? Use a Route Handler.",
          "Do you need full control over headers and status codes? Use a Route Handler.",
          "Do you want less code and shared types? Use a Server Action.",
        ]),
        quote(
          "Pick the tool based on who calls it, not on what you are used to.",
          "A practical rule",
        ),
        divider(),
        faq([
          {
            question: "Do Server Actions fully replace an API?",
            answer:
              "No. They are great for your own app, but you will still need Route Handlers for any external party talking to it.",
          },
          {
            question: "Can I use both in the same project?",
            answer:
              "Yes, and that is the common setup: Server Actions for the UI and Route Handlers for external integrations.",
          },
        ]),
        cta(
          "Have a Next.js project?",
          "Tell me about your idea and I will suggest the best architecture for it.",
          "Get in touch",
          "/contact",
        ),
      ],
    },
  },
  {
    category: "web",
    tags: ["nextjs", "i18n", "seo"],
    featured: false,
    daysAgo: 7,
    keywordsAr: "موقع بلغتين, RTL, تعدد اللغات, Next.js, SEO",
    keywordsEn: "Bilingual website, RTL, i18n, Next.js, SEO",
    ar: {
      title: "كيف تبني موقعًا بلغتين عربي وإنجليزي مع دعم RTL",
      slug: "بناء-موقع-بلغتين-عربي-وانجليزي",
      excerpt:
        "خطوات عملية لبناء موقع Next.js يدعم العربية والإنجليزية، مع اتجاه الصفحة الصحيح وروابط مستقلة لكل لغة وتحسين لمحركات البحث.",
      blocks: [
        p(
          "دعم لغتين لا يعني ترجمة النصوص فقط. الاتجاه (RTL/LTR) والخطوط والروابط وبيانات **SEO** كلها تحتاج تخطيطًا من البداية.",
        ),
        h(2, "اجعل اللغة جزءًا من المسار"),
        p(
          "أفضل ممارسة هي أن يكون لكل لغة مسار مستقل مثل `/ar/about` و`/en/about`. هذا يسهّل على محركات البحث فهم الصفحات ويمنح كل لغة رابطًا ثابتًا.",
        ),
        code(
          "typescript",
          "app/[locale]/layout.tsx",
          `export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>{children}</body>
    </html>
  );
}`,
        ),
        h(2, "استخدم الخصائص المنطقية في CSS"),
        p(
          "بدل `margin-left` و`padding-right` استخدم `margin-inline-start` و`padding-inline-end`. في Tailwind تقابلها الأصناف `ms-*` و`pe-*`، فتنقلب تلقائيًا مع اتجاه الصفحة.",
        ),
        ul([
          "استخدم `ms-*` و`me-*` بدل `ml-*` و`mr-*`.",
          "استخدم `start-*` و`end-*` للتموضع المطلق.",
          "اقلب الأيقونات الاتجاهية مثل الأسهم بـ `rtl:rotate-180`.",
        ]),
        callout(
          "info",
          "الخطوط مهمة",
          "اختر خطًا يدعم العربية بوزن مناسب لكل لغة، وحمّله عبر `next/font` لتجنب القفزات في التخطيط.",
        ),
        h(2, "حسّن الـ SEO لكل لغة"),
        p(
          "أضف canonical لكل صفحة وروابط `hreflang` تربط النسختين ببعضهما. بهذا يعرض جوجل النسخة المناسبة لكل زائر.",
        ),
        code(
          "typescript",
          "metadata.ts",
          `alternates: {
  canonical: getPath(locale, path),
  languages: {
    ar: getPath("ar", path),
    en: getPath("en", path),
  },
},`,
        ),
        divider(),
        faq([
          {
            question: "هل أحتاج مكتبة للترجمة؟",
            answer:
              "ليس بالضرورة. للمشاريع الصغيرة يكفي ملف قاموس لكل لغة مع دالة بسيطة ترجع القاموس المناسب.",
          },
          {
            question: "هل يجب أن يكون الـ slug مترجمًا؟",
            answer:
              "يفضل ذلك. الرابط بلغة الصفحة يحسّن الفهم وتجربة المستخدم، بشرط أن تربط النسختين بـ hreflang.",
          },
        ]),
        cta(
          "تحتاج موقعًا بلغتين؟",
          "أبني لك موقعًا سريعًا وجاهزًا لمحركات البحث بالعربية والإنجليزية.",
          "ابدأ مشروعك",
          "/contact",
        ),
      ],
    },
    en: {
      title: "Building a Bilingual Arabic and English Website with RTL Support",
      slug: "building-bilingual-arabic-english-website",
      excerpt:
        "Practical steps to build a Next.js site supporting Arabic and English, with correct text direction, separate URLs per language, and SEO in mind.",
      blocks: [
        p(
          "Supporting two languages is more than translating text. Direction (RTL/LTR), fonts, URLs, and **SEO** data all need planning from day one.",
        ),
        h(2, "Make the language part of the path"),
        p(
          "The best practice is a separate path per language, such as `/ar/about` and `/en/about`. It helps search engines understand your pages and gives each language a stable URL.",
        ),
        code(
          "typescript",
          "app/[locale]/layout.tsx",
          `export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>{children}</body>
    </html>
  );
}`,
        ),
        h(2, "Use logical properties in CSS"),
        p(
          "Instead of `margin-left` and `padding-right`, use `margin-inline-start` and `padding-inline-end`. In Tailwind they map to `ms-*` and `pe-*`, which flip automatically with the page direction.",
        ),
        ul([
          "Use `ms-*` and `me-*` instead of `ml-*` and `mr-*`.",
          "Use `start-*` and `end-*` for absolute positioning.",
          "Flip directional icons such as arrows with `rtl:rotate-180`.",
        ]),
        callout(
          "info",
          "Fonts matter",
          "Pick a font that supports Arabic with suitable weights for each language, and load it through `next/font` to avoid layout shifts.",
        ),
        h(2, "Optimize SEO per language"),
        p(
          "Add a canonical URL to every page and `hreflang` links connecting both versions. This lets Google show the right version to each visitor.",
        ),
        code(
          "typescript",
          "metadata.ts",
          `alternates: {
  canonical: getPath(locale, path),
  languages: {
    ar: getPath("ar", path),
    en: getPath("en", path),
  },
},`,
        ),
        divider(),
        faq([
          {
            question: "Do I need a translation library?",
            answer:
              "Not necessarily. For small projects, one dictionary file per language and a simple function returning the right dictionary is enough.",
          },
          {
            question: "Should the slug be translated?",
            answer:
              "Preferably. A URL in the page language improves clarity and user experience, as long as you link both versions with hreflang.",
          },
        ]),
        cta(
          "Need a bilingual website?",
          "I build fast, SEO-ready websites in Arabic and English.",
          "Start your project",
          "/contact",
        ),
      ],
    },
  },
  {
    category: "performance",
    tags: ["nextjs", "performance", "prisma"],
    featured: false,
    daysAgo: 2,
    keywordsAr: "أداء Next.js, تحسين السرعة, Core Web Vitals, الكاش",
    keywordsEn: "Next.js performance, Core Web Vitals, caching, speed",
    ar: {
      title: "7 نصائح لتحسين أداء تطبيقات Next.js",
      slug: "نصائح-تحسين-اداء-nextjs",
      excerpt:
        "سبع ممارسات بسيطة وفعالة لرفع سرعة تطبيق Next.js، من الصور والخطوط إلى الكاش واستعلامات قاعدة البيانات.",
      blocks: [
        p(
          "السرعة ليست رفاهية، فهي تؤثر على تجربة الزائر وترتيب موقعك في محركات البحث. هذه سبع نصائح عملية يمكنك تطبيقها اليوم.",
        ),
        h(2, "1. استخدم next/image دائمًا"),
        p(
          "المكون يضغط الصور ويحوّلها لصيغ حديثة ويحمّلها عند الحاجة فقط. حدّد خاصية `sizes` بدقة حتى لا يحمّل المتصفح صورة أكبر من اللازم.",
        ),
        h(2, "2. حمّل الخطوط عبر next/font"),
        p(
          "يستضيف Next.js الخط مع موقعك ويمنع القفزة في التخطيط عند التحميل، ويلغي طلبًا خارجيًا إضافيًا.",
        ),
        h(2, "3. خزّن البيانات العامة مؤقتًا"),
        p(
          "للبيانات التي لا تتغير كثيرًا استخدم `use cache` مع وسم يمكنك إبطاله عند التعديل، فتخدم الصفحة من الكاش وتتحدث فور تغيّر البيانات.",
        ),
        code(
          "typescript",
          "server/projects/queries.ts",
          `export async function getPublicProjects(locale: Locale) {
  "use cache";

  cacheLife("days");
  cacheTag("projects");

  return prisma.project.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });
}`,
        ),
        h(2, "4. اختر الحقول التي تحتاجها فقط"),
        p(
          "في قوائم المقالات لا تحتاج المحتوى الكامل. استخدم `select` في Prisma لجلب الحقول المطلوبة فقط وتقليل حجم البيانات.",
        ),
        code(
          "typescript",
          "server/blog/selects.ts",
          `export const CARD_SELECT = {
  id: true,
  titleAr: true,
  titleEn: true,
  coverUrl: true,
  publishedAt: true,
} satisfies Prisma.PostSelect;`,
        ),
        h(2, "5. فهرس الحقول المستخدمة في الفلترة"),
        p(
          "أي حقل تفلتر أو ترتب به باستمرار أضف له `@@index` في الـ schema، مثل حالة المقال وتاريخ النشر.",
        ),
        h(2, "6. قلّل JavaScript على العميل"),
        p(
          "اجعل المكونات Server Components افتراضيًا، ولا تستخدم `use client` إلا حيث تحتاج تفاعلًا فعليًا. وحمّل المكونات الثقيلة بـ `dynamic`.",
        ),
        h(2, "7. قِس قبل أن تحسّن"),
        p(
          "استخدم Lighthouse وتقرير Core Web Vitals لتعرف أين المشكلة فعلًا، ثم عالجها بدل التخمين.",
        ),
        table([
          ["النصيحة", "المقياس المتأثر"],
          ["next/image وsizes", "LCP"],
          ["next/font", "CLS"],
          ["use cache", "TTFB"],
          ["تقليل JavaScript", "INP"],
        ]),
        callout(
          "success",
          "ابدأ بأكبر تأثير",
          "الصور والكاش غالبًا يعطيان أكبر فرق بأقل جهد، فابدأ بهما قبل أي تحسين آخر.",
        ),
        divider(),
        faq([
          {
            question: "ما أهم مقياس أبدأ به؟",
            answer:
              "ابدأ بـ LCP لأنه يعكس سرعة ظهور المحتوى الرئيسي، وغالبًا يتحسن بتحسين الصور والكاش.",
          },
          {
            question: "هل الكاش يجعل البيانات قديمة؟",
            answer:
              "لا إذا أبطلت الوسم عند كل تعديل، فتتحدث الصفحة مباشرة بعد الحفظ.",
          },
        ]),
        cta(
          "موقعك بطيء؟",
          "أراجع تطبيقك وأحدد لك أهم نقاط التحسين.",
          "تواصل معي",
          "/contact",
        ),
      ],
    },
    en: {
      title: "7 Tips to Improve Next.js Performance",
      slug: "nextjs-performance-tips",
      excerpt:
        "Seven simple, effective practices to speed up a Next.js app, from images and fonts to caching and database queries.",
      blocks: [
        p(
          "Speed is not a luxury. It shapes visitor experience and your search ranking. Here are seven practical tips you can apply today.",
        ),
        h(2, "1. Always use next/image"),
        p(
          "The component compresses images, converts them to modern formats, and loads them only when needed. Set the `sizes` prop accurately so the browser never downloads an image larger than necessary.",
        ),
        h(2, "2. Load fonts with next/font"),
        p(
          "Next.js self-hosts the font with your site, prevents layout shift on load, and removes an extra external request.",
        ),
        h(2, "3. Cache public data"),
        p(
          "For data that rarely changes, use `use cache` with a tag you can invalidate on edits. The page is served from cache and still updates as soon as the data changes.",
        ),
        code(
          "typescript",
          "server/projects/queries.ts",
          `export async function getPublicProjects(locale: Locale) {
  "use cache";

  cacheLife("days");
  cacheTag("projects");

  return prisma.project.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });
}`,
        ),
        h(2, "4. Select only the fields you need"),
        p(
          "A post list does not need the full content. Use Prisma's `select` to fetch only the required fields and cut the payload size.",
        ),
        code(
          "typescript",
          "server/blog/selects.ts",
          `export const CARD_SELECT = {
  id: true,
  titleAr: true,
  titleEn: true,
  coverUrl: true,
  publishedAt: true,
} satisfies Prisma.PostSelect;`,
        ),
        h(2, "5. Index fields you filter by"),
        p(
          "Any field you constantly filter or sort by deserves an `@@index` in the schema, such as a post's status and publish date.",
        ),
        h(2, "6. Ship less JavaScript"),
        p(
          "Keep components as Server Components by default and use `use client` only where real interactivity is needed. Load heavy components with `dynamic`.",
        ),
        h(2, "7. Measure before you optimize"),
        p(
          "Use Lighthouse and the Core Web Vitals report to find the real bottleneck, then fix it instead of guessing.",
        ),
        table([
          ["Tip", "Affected metric"],
          ["next/image and sizes", "LCP"],
          ["next/font", "CLS"],
          ["use cache", "TTFB"],
          ["Less JavaScript", "INP"],
        ]),
        callout(
          "success",
          "Start with the biggest win",
          "Images and caching usually give the biggest difference for the least effort, so start there before anything else.",
        ),
        divider(),
        faq([
          {
            question: "Which metric should I start with?",
            answer:
              "Start with LCP because it reflects how fast the main content appears, and it usually improves with better images and caching.",
          },
          {
            question: "Does caching make data stale?",
            answer:
              "Not if you invalidate the tag on every edit, so the page refreshes right after saving.",
          },
        ]),
        cta(
          "Is your site slow?",
          "I will review your app and pinpoint the most impactful improvements.",
          "Get in touch",
          "/contact",
        ),
      ],
    },
  },
];

function stripInline(value) {
  return value.replace(/[`*~=]/g, "").replace(/\[(.+?)\]\(.+?\)/g, "$1");
}

function getBlockText(item) {
  switch (item.type) {
    case "heading":
    case "paragraph":
      return stripInline(item.text);
    case "quote":
      return stripInline(`${item.text} ${item.cite}`);
    case "callout":
      return stripInline(`${item.title} ${item.text}`);
    case "list":
      return stripInline(item.items.join(" "));
    case "table":
      return stripInline(item.rows.flat().join(" "));
    case "faq":
      return stripInline(
        item.items
          .map((entry) => `${entry.question} ${entry.answer}`)
          .join(" "),
      );
    case "cta":
      return `${item.title} ${item.text}`;
    default:
      return "";
  }
}

function getReadingMinutes(blocks) {
  const text = blocks.map(getBlockText).join(" ").trim();
  const words = text ? text.split(/\s+/).length : 0;

  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

async function ensureTerm(kind, term) {
  const existing = await prisma.blogTerm.findFirst({
    where: { kind, slug: term.slug },
    select: { id: true },
  });

  if (existing) return existing.id;

  const created = await prisma.blogTerm.create({
    data: {
      kind,
      slug: term.slug,
      titleAr: term.titleAr,
      titleEn: term.titleEn,
      active: true,
    },
  });

  return created.id;
}

async function main() {
  const categoryIds = new Map();
  const tagIds = new Map();

  for (const category of CATEGORIES) {
    categoryIds.set(category.key, await ensureTerm("CATEGORY", category));
  }

  for (const tag of TAGS) {
    tagIds.set(tag.key, await ensureTerm("TAG", tag));
  }

  let created = 0;

  for (const post of POSTS) {
    const existing = await prisma.post.findFirst({
      where: { OR: [{ slugAr: post.ar.slug }, { slugEn: post.en.slug }] },
      select: { id: true },
    });

    if (existing) continue;

    await prisma.post.create({
      data: {
        titleAr: post.ar.title,
        titleEn: post.en.title,
        slugAr: post.ar.slug,
        slugEn: post.en.slug,
        excerptAr: post.ar.excerpt,
        excerptEn: post.en.excerpt,
        contentAr: post.ar.blocks,
        contentEn: post.en.blocks,
        readingAr: getReadingMinutes(post.ar.blocks),
        readingEn: getReadingMinutes(post.en.blocks),
        categoryId: categoryIds.get(post.category),
        tagIds: post.tags.map((key) => tagIds.get(key)),
        status: "PUBLISHED",
        featured: post.featured,
        publishedAt: new Date(Date.now() - post.daysAgo * DAY),
        keywordsAr: post.keywordsAr,
        keywordsEn: post.keywordsEn,
      },
    });

    created += 1;
  }

  console.log(
    created > 0
      ? `Created ${created} posts`
      : "Posts already exist, skipping seed",
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
