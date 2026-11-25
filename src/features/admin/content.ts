export const ADMIN_CONTENT = {
  brand: "لوحة التحكم",

  login: {
    title: "تسجيل الدخول",
    description: "سجّل دخولك للوصول إلى لوحة التحكم.",
    email: "البريد الإلكتروني",
    emailPlaceholder: "admin@example.com",
    password: "كلمة المرور",
    passwordPlaceholder: "كلمة المرور",
    required: "هذا الحقل مطلوب",
    submit: "تسجيل الدخول",
    errors: {
      invalid: "بيانات الدخول غير صحيحة",
      locked: "محاولات كثيرة. حاول مرة أخرى بعد {minutes} دقيقة",
    },
  },

  shell: {
    sidebarLabel: "قائمة لوحة التحكم",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    homeLink: "لوحة التحكم",
    visitSite: "الصفحة الرئيسية",
    logout: "تسجيل الخروج",
    breadcrumb: {
      create: "إضافة",
      edit: "تعديل",
      categories: "التصنيفات",
      tags: "الوسوم",
    },
  },

  home: {
    eyebrow: "لوحة التحكم",
    title: "مرحبًا بك في لوحة التحكم",
    description:
      "أدِر خدمات الموقع ومنتجاته وأعماله، وتابع طلبات التواصل من مكان واحد.",
    openSection: "فتح القسم",
  },

  placeholder: {
    eyebrow: "لوحة التحكم",
    badge: "قريبًا",
    title: "هذا القسم قيد الإنشاء",
    description: "سنبني هذا القسم في الخطوة القادمة.",
  },
} as const;
