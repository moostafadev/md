import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";

import { arabicFont, englishFont } from "@/shared/fonts";
import "../../globals.css";

import { isLocale, locales } from "@/shared/i18n/config";
import { getMetadata } from "@/shared/i18n/metadata";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeInit, ThemeProvider } from "@/shared/theme/components";
import { DialogProvider } from "@/providers/dialog";
import { ToastProvider } from "@/providers/toast";
import { FaqChat } from "@/features/client/faq-chat";
import { PageViewTracker } from "@/features/client/analytics";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return getMetadata(locale);
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const isArabic = locale === "ar";

  return (
    <html lang={locale} dir={isArabic ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-title" content="MD" />
        <ThemeInit />
      </head>

      <body className={`${arabicFont.variable} ${englishFont.variable}`}>
        <Suspense fallback={null}>
          <PageViewTracker />
        </Suspense>

        <ThemeProvider>
          <ToastProvider>
            <DialogProvider>
              <div className="flex min-h-screen flex-col pb-(--mobile-nav-height,calc(4.25rem+env(safe-area-inset-bottom))) md:pb-0">
                <Header locale={locale} />

                {children}

                <Footer locale={locale} />
              </div>

              <FaqChat locale={locale} />
            </DialogProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
