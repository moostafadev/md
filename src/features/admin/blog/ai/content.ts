export const AI_CONTENT = {
  title: "مساعد الذكاء الاصطناعي",
  hint: "مدعوم بـ OpenRouter. كل نتيجة تظهر كمعاينة وأنت تقرر تطبيقها أو رفضها.",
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
    submit: "ولّد المقال باللغتين",
    pending: "جارٍ التوليد، قد يستغرق حتى دقيقة ونصف...",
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
      "إعدادات OpenRouter غير مكتملة أو المفتاح غير صالح. تحقق من OPENROUTER_API_KEY في ملف .env",
    permission:
      "مفتاح OpenRouter لا يملك صلاحية الوصول إلى هذا النموذج. تحقق من إعدادات المفتاح وحساب OpenRouter",
    model:
      "النموذج المحدد غير موجود أو غير متاح. تحقق من OPENROUTER_ARTICLE_MODEL أو OPENROUTER_LONG_ARTICLE_MODEL",
    rate: "وصلت إلى حد الاستخدام أو الرصيد المتاح في OpenRouter. تحقق من رصيدك وحدود النموذج ثم حاول مرة أخرى",
    blocked: "تم رفض هذا الطلب. غيّر الصياغة وحاول مرة أخرى",
    truncated: "النتيجة طويلة جدًا. جرّب طولًا أقصر",
    invalid: "لم يرجع النموذج نتيجة صالحة. حاول مرة أخرى",
    request: "رفض النموذج صيغة الطلب. تحقق من إعدادات النموذج وحاول مرة أخرى",
    timeout: "استغرق الطلب وقتًا أطول من المتوقع. حاول مرة أخرى",
    noSources: "لم يُرجع البحث مصادر موثوقة هذه المرة. حاول التحديث مجددًا",
    trendConfig:
      "مفتاح Tavily غير موجود. أضف TAVILY_API_KEY إلى متغيرات البيئة.",
    trendSearchRate:
      "انتهت حصة Tavily المجانية للبحث. انتظر تجدد الحصة أو راجع لوحة استخدام Tavily.",
    trendUnavailable:
      "خدمة البحث أو نموذج الأفكار غير متاح حاليًا. حاول لاحقًا.",
    inProgress: "بدأ طلب بحث آخر في الوقت نفسه. انتظر لحظات ثم أعد المحاولة.",
    unavailable: "خدمة OpenRouter غير متاحة مؤقتًا. حاول مرة أخرى بعد قليل",
    failed: "تعذر الاتصال بـ OpenRouter. حاول مرة أخرى",
    input: "تأكد من صحة البيانات المدخلة",
  },
} as const;
