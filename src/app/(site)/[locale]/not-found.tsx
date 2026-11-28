import Link from "next/link";

import { isLocale, type Locale } from "@/shared/i18n/config";

type Props = {
  params?: Promise<{ locale: string }>;
};

export default async function LocaleNotFound({ params }: Props) {
  const resolved = params ? await params : { locale: "ar" };
  const locale: Locale = isLocale(resolved.locale) ? resolved.locale : "ar";
  const arabic = locale === "ar";

  return (
    <main
      lang={locale}
      dir={arabic ? "rtl" : "ltr"}
      className="container flex min-h-[70vh] items-center justify-center text-center"
    >
      <div className="flex max-w-lg flex-col items-center gap-5">
        <p className="text-6xl font-bold text-primary">404</p>
        <h1 className="text-2xl font-bold">
          {arabic ? "الصفحة غير موجودة" : "Page not found"}
        </h1>
        <p className="text-muted-foreground">
          {arabic
            ? "الصفحة التي طلبتها غير موجودة."
            : "The page you requested does not exist."}
        </p>
        <Link href={`/${locale}`} className="text-primary underline">
          {arabic ? "العودة إلى الرئيسية" : "Go to homepage"}
        </Link>
      </div>
    </main>
  );
}
