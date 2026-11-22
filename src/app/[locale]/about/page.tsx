import { connection } from "next/server";
import { notFound } from "next/navigation";

import { getT } from "@/shared/i18n/dictionaries";
import { isLocale } from "@/shared/i18n/config";
import { getMetadata } from "@/shared/i18n/metadata";
import { AboutPage } from "@/features/client/about";

export const instant = false;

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

  await connection();

  return <AboutPage locale={locale} />;
}
