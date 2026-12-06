import type { ReactNode } from "react";

import type {
  PublicCategoryCount,
  PublicPost,
  PublicPostCard,
  PublicPostsPage,
} from "@/server/blog/types";
import type { TocItem } from "@/shared/blog/toc";
import type { Locale } from "@/shared/i18n/config";

import type { BlogPageLabels } from "./content";

export type BlogPageProps = {
  locale: Locale;
};

export type BlogPostPageProps = {
  locale: Locale;
  slug: string;
};

export type PostCardSize = "default" | "wide" | "wideTablet";

export type PostCardProps = {
  post: PublicPostCard;
  locale: Locale;
  headingAs?: "h2" | "h3";
  priority?: boolean;
  size?: PostCardSize;
  rank?: number;
};

export type PostListItemProps = {
  post: PublicPostCard;
  locale: Locale;
  headingAs?: "h2" | "h3";
};

export type HoverScopeProps = {
  as?: "div" | "article";
  className?: string;
  children: ReactNode;
};

export type CardMediaProps = {
  children: ReactNode;
};

export type CardFooterProps = {
  post: PublicPostCard;
  locale: Locale;
  className?: string;
};

export type CoverBadgeProps = {
  children: ReactNode;
};

export type RankBadgeProps = {
  rank: number;
};

export type FeaturedPostCardProps = {
  post: PublicPostCard;
  locale: Locale;
  labels: BlogPageLabels;
};

export type LatestPostsListProps = {
  posts: PublicPostCard[];
  locale: Locale;
  labels: BlogPageLabels;
};

export type BlogHeroProps = {
  featured: PublicPostCard;
  latest: PublicPostCard[];
  locale: Locale;
  labels: BlogPageLabels;
};

export type BentoSlot = {
  grid: string;
  size: PostCardSize;
};

export type BentoBlock = {
  key: string;
  full: boolean;
  layout: number;
  posts: PublicPostCard[];
};

export type BentoGridProps = {
  posts: PublicPostCard[];
  locale: Locale;
  headingAs?: "h2" | "h3";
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

export type BlogJsonLdProps = {
  locale: Locale;
  posts: PublicPostCard[];
};

export type ReadTrackerProps = {
  postId: string;
};

export type LoadPostsResult =
  | { ok: true; posts: PublicPostCard[]; hasMore: boolean }
  | { ok: false };

export type BlogSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export type PostsFeedProps = {
  locale: Locale;
  categorySlug: string | null;
  initial: PublicPostsPage;
  labels: BlogPageLabels;
};

export type MostReadSectionProps = {
  locale: Locale;
  labels: BlogPageLabels;
};

export type CategorySectionsProps = {
  locale: Locale;
  categories: PublicCategoryCount[];
  labels: BlogPageLabels;
};

export type SectionNavItem = {
  id: string;
  label: string;
};

export type SectionNavProps = {
  items: SectionNavItem[];
  label: string;
};
