import { notFound } from "next/navigation";

import { ProjectsPage } from "@/features/client/projects";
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
    title: t.projects.title,
    description: t.projects.description,
    path: "/projects",
  });
}

export default async function Projects({ params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return <ProjectsPage locale={locale} />;
}
