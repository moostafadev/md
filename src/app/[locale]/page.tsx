import { notFound } from "next/navigation";

import { isLocale } from "@/shared/i18n/config";
import { HomePage } from "@/features/client/home";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return <HomePage locale={locale} />;
}
