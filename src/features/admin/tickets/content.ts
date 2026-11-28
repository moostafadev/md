export const TICKETS_CONTENT = {
  list: {
    eyebrow: "لوحة التحكم",
    title: "التذاكر",
    description:
      "تابع طلبات التواصل الواردة من الموقع، وغيّر حالة كل طلب وتواصل مع صاحبه مباشرة.",
    emptyTitle: "لا توجد تذاكر بعد",
    emptyDescription:
      "ستظهر هنا طلبات التواصل فور وصولها من صفحة «تواصل معي» في الموقع.",
    emptyFilteredTitle: "لا توجد تذاكر بهذه الحالة",
    emptyFilteredDescription: "اختر حالة أخرى من الأعلى لعرض بقية التذاكر.",
  },

  filter: {
    label: "تصفية التذاكر حسب الحالة",
    all: "الكل",
  },

  pagination: {
    navigation: "التنقل بين صفحات التذاكر",
    previous: "السابق",
    next: "التالي",
    status: "صفحة {page} من {total}",
  },

  table: {
    caption: "جدول التذاكر",
    name: "الاسم",
    type: "النوع",
    phone: "رقم الهاتف",
    status: "الحالة",
    contact: "التواصل",
    actions: "التحكم",
  },

  actions: {
    view: "مشاهدة",
    call: "اتصال",
    whatsapp: "واتساب",
    delete: "حذف",
  },

  statuses: {
    NEW: "جديدة",
    VIEWED: "تمت المشاهدة",
    CONTACTED: "تم التواصل",
    CANCELED: "تم الإلغاء",
  },

  clientTypes: {
    CUSTOMER: "عميل",
    COMPANY: "شركة",
  },

  interests: {
    SERVICE: "خدمة",
    PRODUCT: "منتج",
  },

  languages: {
    ar: "العربية",
    en: "English",
  },

  companySizes: {
    small: "من 1 إلى 10 موظفين",
    medium: "من 11 إلى 50 موظفًا",
    large: "من 51 إلى 200 موظف",
    enterprise: "أكثر من 200 موظف",
  },

  employmentTypes: {
    fullTime: "دوام كامل",
    partTime: "دوام جزئي",
    contract: "عقد مؤقت",
    freelance: "فريلانس",
  },

  workModes: {
    remote: "عن بعد",
    onsite: "من مقر الشركة",
    hybrid: "هجين",
  },

  fields: {
    whatsapp: "رقم الهاتف / واتساب",
    language: "لغة الطلب",
    createdAt: "تاريخ الإرسال",
    interest: "نوع الطلب",
    service: "الخدمة المطلوبة",
    product: "المنتج المطلوب",
    companyName: "اسم الشركة",
    jobTitle: "منصب المرسل",
    companySize: "حجم الشركة",
    offerTitle: "المسمى الوظيفي المعروض",
    employmentType: "نوع التعاقد",
    workMode: "نظام العمل",
    notes: "ملاحظات العميل",
  },

  view: {
    title: "تفاصيل التذكرة",
    status: "حالة التذكرة",
    close: "إغلاق",
  },

  delete: {
    title: "حذف التذكرة",
    message:
      "هل أنت متأكد من حذف تذكرة «{name}» نهائيًا؟ لا يمكن التراجع عن هذا الإجراء.",
    cancel: "إلغاء",
    confirm: "حذف نهائي",
  },

  toast: {
    statusUpdated: "تم تحديث حالة التذكرة",
    deleted: "تم حذف التذكرة",
  },

  errors: {
    saveFailed: "تعذر تنفيذ العملية. حاول مرة أخرى.",
    notFound: "التذكرة غير موجودة.",
  },
} as const;
