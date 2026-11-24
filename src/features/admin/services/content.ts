export const SERVICES_CONTENT = {
  list: {
    eyebrow: "إدارة الخدمات",
    title: "الخدمات",
    description: "أضف الخدمات المعروضة في الموقع وعدّلها ورتّبها.",
    add: "إضافة خدمة",
    emptyTitle: "لا توجد خدمات بعد",
    emptyDescription:
      "ابدأ بإضافة أول خدمة لتظهر في الصفحة الرئيسية ونموذج التواصل.",
  },

  item: {
    active: "ظاهرة",
    hidden: "مخفية",
    visibility: "إظهار في الموقع",
    edit: "تعديل",
    delete: "حذف",
  },

  form: {
    createEyebrow: "خدمة جديدة",
    createTitle: "إضافة خدمة",
    createDescription:
      "أدخل بيانات الخدمة بالعربي والإنجليزي لتظهر في الموقع باللغتين.",
    editEyebrow: "تعديل الخدمة",
    editTitle: "تعديل خدمة",
    editDescription: "عدّل بيانات الخدمة وصورتها وحالة ظهورها في الموقع.",
    arabicSection: "المحتوى العربي",
    englishSection: "English content",
    titleAr: "العنوان",
    titleArPlaceholder: "مثال: متاجر إلكترونية",
    descriptionAr: "الوصف",
    descriptionArPlaceholder: "اكتب وصفًا واضحًا للخدمة...",
    titleEn: "Title",
    titleEnPlaceholder: "e.g. Online stores",
    descriptionEn: "Description",
    descriptionEnPlaceholder: "Write a clear description of the service...",
    image: "صورة الخدمة",
    imageHint: "اختياري. JPG أو PNG أو WebP بحد أقصى 4 ميجابايت.",
    imageChoose: "اختر صورة",
    imageRemove: "إزالة الصورة",
    active: "إظهار الخدمة في الموقع",
    submitCreate: "إضافة الخدمة",
    submitEdit: "حفظ التعديلات",
    cancel: "إلغاء",
    required: "هذا الحقل مطلوب",
    titleLength: "يجب أن يكون العنوان بين {min} و{max} حرفًا",
    descriptionLength: "يجب أن يكون الوصف بين {min} و{max} حرفًا",
  },

  delete: {
    title: "حذف الخدمة",
    message:
      "هل أنت متأكد من حذف «{title}»؟ سيتم حذف الصورة أيضًا ولا يمكن التراجع عن هذا الإجراء.",
    confirm: "حذف",
    cancel: "إلغاء",
  },

  toast: {
    created: "تمت إضافة الخدمة بنجاح",
    updated: "تم حفظ التعديلات بنجاح",
    deleted: "تم حذف الخدمة",
  },

  errors: {
    invalid: "تأكد من صحة البيانات المدخلة",
    imageType: "نوع الصورة غير مدعوم. استخدم JPG أو PNG أو WebP",
    imageSize: "حجم الصورة أكبر من 4 ميجابايت",
    notFound: "الخدمة غير موجودة",
    saveFailed: "تعذر تنفيذ العملية، حاول مرة أخرى",
  },
} as const;
