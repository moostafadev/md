export const TREND_IDEAS_CONTENT = {
  eyebrow: "مساعد كتابة المدونة",
  title: "أفكار المقالات",
  description:
    "يعرض نتائج Tavily بعد اختيار الأكثر صلة بموضوعات تطوير البرمجيات عبر OpenRouter.",
  research: "ابحث عن أفكار جديدة",
  researching: "جارٍ البحث في الويب...",
  researchFailed: "تعذر البحث عن أفكار المقالات. حاول مرة أخرى.",
  researchCached: "تم استخدام نتائج البحث المحفوظة لهذا الموضوع اليوم.",
  researchSuccess: "تم عرض {count} نتيجة.",
  researchNote:
    "يظل البحث ضمن البرمجة والتقنية والذكاء الاصطناعي وNext.js. يختار OpenRouter النتائج الأكثر صلة دون تعديلها، وعند تعذر الفلترة تُعرض كل نتائج Tavily.",
  searchFocus: "موضوع أو تفاصيل تريد البحث بناءً عليها (اختياري)",
  searchFocusPlaceholder:
    "مثال: ميزات Next.js الجديدة أو أدوات الذكاء الاصطناعي للمطورين",
  searchFocusHint:
    "اتركه فارغًا للبحث العام. سيظل البحث دائمًا ضمن البرمجة والتقنية والذكاء الاصطناعي وNext.js.",
  searchFocusInvalid: "يجب ألا يتجاوز موضوع البحث 200 حرف.",
  emptyTitle: "لا توجد نتائج بعد",
  emptyDescription: "ابدأ بحثًا جديدًا لعرض نتائج Tavily.",
  ideas: "نتائج Tavily",
  score: "درجة الصلة",
  generate: "استخدام النتيجة وتوليد المقال",
  summary: "الزاوية المقترحة",
  lastUpdated: "وقت البحث",
  authorStyle: {
    title: "أسلوبك في الكتابة",
    description:
      "صف نبرتك ولهجتك وطريقة الشرح. ستُستخدم هذه الإعدادات في توليد المقالات.",
    style: "وصف الأسلوب",
    stylePlaceholder:
      "مثال: أسلوب واضح وعملي، لهجة مصرية خفيفة في الشرح، مع أمثلة من واقع تطوير الويب...",
    samples: "نماذج من كتاباتك (حتى 3)",
    samplePlaceholder: "الصق فقرة من كتابتك هنا",
    addSample: "إضافة نموذج",
    removeSample: "حذف النموذج",
    save: "حفظ أسلوبي",
    saving: "جارٍ الحفظ...",
    saved: "تم حفظ أسلوبك",
    saveFailed: "تعذر حفظ إعدادات أسلوب الكتابة.",
    sampleLimit: "يمكن إضافة 3 نماذج كحد أقصى.",
  },
  time: {
    ar: "ar-EG",
  },
} as const;
