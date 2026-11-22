import { notFound } from "next/navigation";

import { getT } from "@/shared/i18n/dictionaries";
import { isLocale } from "@/shared/i18n/config";
import { getMetadata } from "@/shared/i18n/metadata";
import { AboutPage } from "@/features/client/about";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const t = getT(locale);

  return getMetadata(locale, {
    title: t.about.title,
    description: t.about.description,
    path: "/about",
  });
}

export default async function About({ params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return <AboutPage locale={locale} />;
}
