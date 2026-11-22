import { notFound } from "next/navigation";

import { ContactPage } from "@/features/client/contact";
import { isLocale } from "@/shared/i18n/config";
import { getT } from "@/shared/i18n/dictionaries";
import { getMetadata } from "@/shared/i18n/metadata";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const t = getT(locale);

  return getMetadata(locale, {
    title: t.contact.title,
    description: t.contact.description,
    path: "/contact",
  });
}

export default async function Contact({ params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return <ContactPage locale={locale} />;
}
