export const AI_CONTENT = {
  title: "مساعد الذكاء الاصطناعي",
  hint: "بحث المقالات عبر Tavily، وكتابتها بـ OpenAI؛ عند تعذره نستخدم Gemini ثم OpenRouter. المهام الأخف تبدأ بـ Gemini.",
  tabsLabel: "أدوات الذكاء الاصطناعي",
  applied: "تم تطبيق النتيجة",

  tabs: {
    generate: "توليد مقال",
    translate: "ترجمة",
    seo: "SEO والملخص",
    suggest: "اقتراحات",
    images: "أماكن الصور",
  },

  generate: {
    topic: "فكرة المقال أو عنوانه",
    topicPlaceholder:
      "مثال: الفرق بين Server Actions وRoute Handlers في Next.js",
    notes: "ملاحظات إضافية (اختياري)",
    notesPlaceholder: "نقاط تريد تغطيتها، الجمهور المستهدف، أو أي تفاصيل مهمة",
    notesWordCount: "{count} / 2000 كلمة كحد أقصى",
    length: "الطول",
    lengths: {
      short: "حوالي 1000 كلمة",
      medium: "حوالي 1500 كلمة",
      long: "حوالي 2500 كلمة",
    },
    researchNote:
      "يستخدم OpenAI نتائج Tavily كمراجع لصياغة المقال باللغتين. قد تُحتسب تكلفة استخدام OpenAI.",
    submit: "ولّد المقال باللغتين",
    pending: "جارٍ البحث وكتابة المقال، قد يستغرق عدة دقائق...",
    replaceWarning:
      "تنبيه: التطبيق سيستبدل العنوان والمحتوى الحاليين باللغتين.",
    apply: "تطبيق على المقال",
  },

  translate: {
    arToEn: "ترجم المحتوى العربي إلى الإنجليزية",
    enToAr: "ترجم المحتوى الإنجليزي إلى العربي",
    needContent: "اكتب المحتوى في اللغة الحالية أولًا.",
    pending: "جارٍ الترجمة...",
    replaceWarning: "تنبيه: التطبيق سيستبدل محتوى اللغة الأخرى بالكامل.",
    apply: "تطبيق الترجمة",
  },

  seo: {
    submit: "ولّد الملخص وبيانات SEO",
    needContent: "اكتب المحتوى أولًا.",
    pending: "جارٍ التوليد...",
    warning: "التطبيق سيستبدل الحقول الظاهرة هنا بالقيم المقترحة.",
    apply: "تطبيق الحقول",
    empty: "—",
    fields: {
      excerptAr: "الملخص بالعربي",
      excerptEn: "Excerpt",
      seoTitleAr: "عنوان SEO بالعربي",
      seoTitleEn: "SEO title",
      seoDescriptionAr: "وصف SEO بالعربي",
      seoDescriptionEn: "SEO description",
      keywordsAr: "الكلمات المفتاحية بالعربي",
      keywordsEn: "Keywords",
    },
  },

  suggest: {
    submit: "اقترح عناوين وتصنيفًا ووسومًا",
    needContent: "اكتب عنوانًا أو محتوى أولًا.",
    pending: "جارٍ التوليد...",
    titles: "عناوين مقترحة",
    useTitle: "استخدم هذا العنوان",
    category: "التصنيف المقترح",
    tags: "الوسوم المقترحة",
    none: "لا يوجد",
    apply: "تطبيق التصنيف والوسوم",
    close: "إغلاق",
  },

  images: {
    submit: "اقترح أماكن الصور",
    needContent: "اكتب المحتوى في اللغة الحالية أولًا.",
    pending: "جارٍ التحليل...",
    after: "بعد البلوك رقم {index}",
    warning:
      "تُضاف كبلوكات صور فارغة فيها alt وتعليق جاهزين، وترفع الصورة بنفسك. أي بلوك صورة بدون رفع يُحذف عند الحفظ.",
    apply: "إضافة أماكن الصور",
    empty: "لا توجد اقتراحات مناسبة لهذا المحتوى.",
  },

  preview: {
    contentAr: "العربي",
    contentEn: "English",
    tabsLabel: "لغة المعاينة",
    seoTitle: "عنوان SEO",
    seoDescription: "وصف SEO",
    keywords: "الكلمات المفتاحية",
    category: "التصنيف",
    tags: "الوسوم",
    none: "لا يوجد",
    reject: "تجاهل",
  },

  rewrite: {
    label: "إعادة صياغة بالذكاء الاصطناعي",
    pending: "جارٍ إعادة الصياغة...",
    suggestion: "الاقتراح",
    accept: "استبدال الفقرة",
    reject: "تجاهل",
    modes: {
      shorten: "تقصير",
      expand: "توسيع",
      formal: "نبرة رسمية",
      friendly: "نبرة ودّية",
      fix: "تدقيق لغوي",
    },
  },

  errors: {
    config:
      "مفتاح أحد مزودي الذكاء الاصطناعي غير مكتمل أو غير صالح. تحقق من إعدادات OpenAI وGemini وOpenRouter في ملف .env",
    permission:
      "مفتاح مزود الذكاء الاصطناعي لا يملك صلاحية الوصول إلى النموذج. تحقق من صلاحيات OpenAI أو AI Studio أو OpenRouter",
    model:
      "النموذج المحدد غير موجود أو غير متاح. تحقق من أسماء النماذج المضبوطة لـ OpenAI وGemini وOpenRouter",
    rate:
      "تجاوز أحد مزودي الذكاء الاصطناعي حد الاستخدام أو الرصيد. تحقق من رصيد OpenAI وحصص Gemini وOpenRouter.",
    blocked: "تم رفض هذا الطلب. غيّر الصياغة وحاول مرة أخرى",
    truncated: "النتيجة طويلة جدًا. جرّب طولًا أقصر",
    invalid: "لم يرجع النموذج نتيجة صالحة. حاول مرة أخرى",
    request: "رفض النموذج صيغة الطلب. تحقق من إعدادات النموذج وحاول مرة أخرى",
    timeout: "استغرق الطلب وقتًا أطول من المتوقع. حاول مرة أخرى",
    noSources: "لم يُرجع البحث مصادر موثوقة هذه المرة. حاول التحديث مجددًا",
    trendConfig:
      "مفتاح البحث غير موجود. أضف SERPER_API_KEY أو TAVILY_API_KEY إلى متغيرات البيئة.",
    trendSearchRate:
      "انتهت حصة البحث. انتظر تجددها أو راجع حدود الاستخدام لدى Serper أو Tavily.",
    trendUnavailable:
      "خدمة البحث أو نموذج الأفكار غير متاح حاليًا. حاول لاحقًا.",
    inProgress: "بدأ طلب بحث آخر في الوقت نفسه. انتظر لحظات ثم أعد المحاولة.",
    unavailable: "خدمات الذكاء الاصطناعي غير متاحة مؤقتًا. حاول مرة أخرى بعد قليل",
    failed: "تعذر الاتصال بمزود الذكاء الاصطناعي. حاول مرة أخرى",
    input: "تأكد من صحة البيانات المدخلة",
  },
} as const;
