import type { ReactNode } from "react";

import { DialogProvider } from "@/providers/dialog";
import { ToastProvider } from "@/providers/toast";
import { arabicFont, englishFont } from "@/shared/fonts";
import { ThemeInit, ThemeProvider } from "@/shared/theme/components";
import "../globals.css";

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <ThemeInit />
      </head>
      <body
        className={`${arabicFont.variable} ${englishFont.variable} admin-theme`}
      >
        <ThemeProvider>
          <ToastProvider>
            <DialogProvider>{children}</DialogProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
