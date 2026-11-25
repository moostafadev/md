export const BLOG_TOOLS_CONTENT = {
  shortcuts: {
    paragraphPlaceholder:
      "اكتب الفقرة، أو اكتب / لاختيار بلوك، أو الصق نص Markdown...",
    slashTitle: "اختر نوع البلوك",
    slashClose: "إغلاق",
  },

  templates: {
    button: "قوالب جاهزة",
    added: "تمت إضافة القالب. املأ الفقرات وما لا تحتاجه سيُحذف عند الحفظ.",
    items: {
      tutorial: {
        label: "دليل تعليمي",
        description: "مقدمة، متطلبات، خطوات بالكود، نتيجة، أسئلة شائعة.",
      },
      comparison: {
        label: "مقارنة",
        description: "نظرة سريعة، جدول مقارنة، متى تختار كل خيار.",
      },
      tips: {
        label: "قائمة نصائح",
        description: "مقدمة، ثلاث نصائح، تنبيه، خلاصة.",
      },
    },
  },

  markdown: {
    button: "استيراد Markdown",
    label: "الصق نص Markdown",
    placeholder: "# عنوان\n\nفقرة تحتوي على **نص عريض**\n\n- عنصر\n- عنصر",
    submit: "تحويل وإضافة",
    cancel: "إلغاء",
    empty: "لا يوجد محتوى صالح للتحويل",
    imported: "تمت إضافة {count} بلوك",
    imagesPending:
      "{count} صور تحتاج رفعًا يدويًا لأن الروابط الخارجية غير مدعومة",
  },

  draft: {
    found: "وجدنا مسودة محفوظة تلقائيًا بتاريخ {date}.",
    restore: "استرجاع المسودة",
    discard: "تجاهل",
    saved: "آخر حفظ تلقائي: {date}",
    restored: "تم استرجاع المسودة",
  },

  copy: {
    arToEn: "نسخ المحتوى العربي إلى الإنجليزي",
    enToAr: "نسخ المحتوى الإنجليزي إلى العربي",
    done: "تم نسخ المحتوى",
    confirmTitle: "استبدال المحتوى",
    confirmMessage:
      "المحتوى الموجود في اللغة الأخرى سيُستبدل بالكامل بنسخة من هذا المحتوى. هل تريد المتابعة؟",
    confirm: "استبدال",
    cancel: "إلغاء",
  },

  autoFill: {
    button: "توليد الملخص وSEO من المحتوى",
    hint: "يملأ الحقول الفارغة فقط (الملخص، عنوان SEO، وصف SEO، الكلمات المفتاحية) باللغتين.",
    done: "تم تعبئة {count} حقل",
    nothing: "كل الحقول ممتلئة أو لا يوجد محتوى كافٍ للتوليد",
  },
} as const;
