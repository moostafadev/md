import { notFound } from "next/navigation";

import { LegalPage, getLegalDocument } from "@/features/client/legal";
import { isLocale } from "@/shared/i18n/config";
import { getMetadata } from "@/shared/i18n/metadata";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const document = getLegalDocument(locale, "cookies");

  return getMetadata(locale, {
    title: document.title,
    description: document.description,
    path: "/cookies",
  });
}

export default async function Cookies({ params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return <LegalPage locale={locale} kind="cookies" />;
}
