export const FAQS_CONTENT = {
  panel: {
    title: "أسئلة الشات",
    description:
      "أضف الأسئلة التي يختار منها الزائر في شات الموقع، واكتب إجابتها بالعربية والإنجليزية، ورتّبها وتحكّم في ظهورها.",
    add: "إضافة سؤال",
    emptyTitle: "لا توجد أسئلة بعد",
    emptyDescription:
      "ابدأ بإضافة أول سؤال ليظهر للزوار في شات الأسئلة الشائعة بالموقع.",
  },

  stats: {
    total: "إجمالي الأسئلة",
    active: "الأسئلة الظاهرة",
    clicks: "إجمالي الاختيارات",
    top: "الأكثر اختيارًا",
    noTop: "لا توجد اختيارات بعد",
  },

  item: {
    active: "ظاهر",
    hidden: "مخفي",
    visibility: "الظهور",
    edit: "تعديل",
    delete: "حذف",
    clicks: "{count} اختيار",
    noCategory: "بدون تصنيف",
  },

  form: {
    addTitle: "إضافة سؤال",
    editTitle: "تعديل السؤال",
    arabicSection: "العربية",
    englishSection: "English",
    questionAr: "السؤال",
    questionArPlaceholder: "مثال: كم تستغرق مدة تنفيذ الموقع؟",
    questionEn: "Question",
    questionEnPlaceholder: "e.g. How long does a website take to build?",
    answerAr: "الإجابة",
    answerArPlaceholder: "اكتب الإجابة التي ستظهر للزائر...",
    answerEn: "Answer",
    answerEnPlaceholder: "Write the answer the visitor will see...",
    categoryAr: "التصنيف (اختياري)",
    categoryArPlaceholder: "مثال: الأسعار",
    categoryEn: "Category (optional)",
    categoryEnPlaceholder: "e.g. Pricing",
    answerHint:
      "يدعم التنسيق البسيط: **غامق** و*مائل* و[نص الرابط](/contact) وسطر جديد.",
    active: "إظهار السؤال في الشات",
    required: "هذا الحقل مطلوب",
    questionLength: "يجب أن يكون السؤال بين {min} و{max} حرفًا.",
    answerLength: "يجب أن تكون الإجابة بين {min} و{max} حرفًا.",
    categoryLength: "يجب أن يكون التصنيف بين {min} و{max} حرفًا.",
    cancel: "إلغاء",
    submitCreate: "إضافة السؤال",
    submitEdit: "حفظ التعديلات",
  },

  delete: {
    title: "حذف السؤال",
    message: "هل أنت متأكد من حذف السؤال «{title}»؟ لا يمكن التراجع عن هذا الإجراء.",
    cancel: "إلغاء",
    confirm: "حذف",
  },

  toast: {
    created: "تمت إضافة السؤال",
    updated: "تم حفظ التعديلات",
    deleted: "تم حذف السؤال",
  },

  errors: {
    invalid: "بيانات السؤال غير صحيحة. راجع الحقول وحاول مرة أخرى.",
    saveFailed: "تعذر حفظ السؤال. حاول مرة أخرى.",
    notFound: "السؤال غير موجود.",
  },
} as const;
