import { notFound } from "next/navigation";

import { BlogPage } from "@/features/client/blog";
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
    title: t.blog.title,
    description: t.blog.description,
    path: "/blog",
  });
}

export default async function Blog({ params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return <BlogPage locale={locale} />;
}
