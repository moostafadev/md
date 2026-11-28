import type { Metadata } from "next";

import ar from "./translations/ar";
import en from "./translations/en";
import { getPath } from "./path";
import { defaultLocale, type Locale } from "./config";

const dictionaries = { ar, en };

type PageMetadata = {
  title?: string;
  description?: string;
  path?: string;
  paths?: Record<Locale, string>;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string;
};

export function getMetadata(locale: Locale, page?: PageMetadata): Metadata {
  const metadata = dictionaries[locale].metadata;
  const title = page?.title ?? metadata.title;
  const description = page?.description ?? metadata.description;
  const path = page?.path ?? "";
  const url = getPath(locale, path);
  const images = page?.image ? [page.image] : undefined;
  const ogLocale = locale === "ar" ? "ar_EG" : "en_US";

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  const openGraph: Metadata["openGraph"] =
    page?.type === "article"
      ? {
          type: "article",
          title,
          description,
          locale: ogLocale,
          alternateLocale: locale === "ar" ? ["en_US"] : ["ar_EG"],
          url,
          images,
          publishedTime: page.publishedTime,
          modifiedTime: page.modifiedTime,
        }
      : {
          type: "website",
          title,
          description,
          locale: ogLocale,
          alternateLocale: locale === "ar" ? ["en_US"] : ["ar_EG"],
          url,
          images,
        };

  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,

    title: page?.title
      ? title
      : {
          default: title,
          template: metadata.template,
        },

    description,

    keywords: page?.keywords,

    alternates: {
      canonical: url,
      languages: {
        ar: getPath("ar", page?.paths?.ar ?? path),
        en: getPath("en", page?.paths?.en ?? path),
        "x-default": getPath(
          defaultLocale,
          page?.paths?.[defaultLocale] ?? path,
        ),
      },
    },

    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },

    openGraph,

    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      images,
    },
  };
}
