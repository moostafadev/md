import type { PublicPost, PublicPostCard } from "@/server/blog/types";
import type { TocItem } from "@/shared/blog/toc";
import type { Locale } from "@/shared/i18n/config";

export type BlogPageProps = {
  locale: Locale;
};

export type BlogPostPageProps = {
  locale: Locale;
  slug: string;
};

export type PostCardProps = {
  post: PublicPostCard;
  locale: Locale;
  headingAs?: "h2" | "h3";
  priority?: boolean;
};

export type PostMetaProps = {
  locale: Locale;
  publishedAt: string;
  readingMinutes: number;
};

export type PostTocProps = {
  items: TocItem[];
  title: string;
};

export type RelatedPostsProps = {
  locale: Locale;
  postId: string;
};

export type PostJsonLdProps = {
  locale: Locale;
  post: PublicPost;
};
