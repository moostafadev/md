import type { Metadata } from "next";

import ar from "./translations/ar";
import en from "./translations/en";
import { getPath } from "./path";
import type { Locale } from "./config";

const dictionaries = { ar, en };

type PageMetadata = {
  title?: string;
  description?: string;
  path?: string;
};

export function getMetadata(locale: Locale, page?: PageMetadata): Metadata {
  const metadata = dictionaries[locale].metadata;
  const title = page?.title ?? metadata.title;
  const description = page?.description ?? metadata.description;
  const path = page?.path ?? "";

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,

    title: page?.title
      ? title
      : {
          default: title,
          template: metadata.template,
        },

    description,

    alternates: {
      canonical: getPath(locale, path),
      languages: {
        ar: getPath("ar", path),
        en: getPath("en", path),
      },
    },

    openGraph: {
      title,
      description,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
      url: getPath(locale, path),
    },
  };
}
