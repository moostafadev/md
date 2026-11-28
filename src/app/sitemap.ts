import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/server/db/prisma";
import { BLOG_TAG } from "@/server/blog/constants";
import { publishedWhere } from "@/server/blog/shared";
import { locales } from "@/shared/i18n/config";
import { absoluteUrl } from "@/shared/seo/url";

const staticPaths = [
  "",
  "/about",
  "/blog",
  "/contact",
  "/projects",
  "/privacy",
  "/terms",
  "/cookies",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";

  cacheLife("hours");
  cacheTag(BLOG_TAG);

  const posts = await prisma.post.findMany({
    where: publishedWhere(),
    select: {
      slugAr: true,
      slugEn: true,
      publishedAt: true,
      updatedAt: true,
    },
  });

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: absoluteUrl(`/${locale}${path}`),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path === "/blog" ? 0.8 : 0.7,
      });
    }
  }

  for (const post of posts) {
    entries.push({
      url: absoluteUrl(`/ar/blog/${post.slugAr}`),
      lastModified: post.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    });

    entries.push({
      url: absoluteUrl(`/en/blog/${post.slugEn}`),
      lastModified: post.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  return entries;
}
