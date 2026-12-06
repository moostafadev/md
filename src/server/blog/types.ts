import type { Block } from "@/shared/blog/blocks";
import type { PostStatus, TermKind } from "@/shared/blog/constants";
import type { PosterTemplateKey } from "@/shared/blog/poster";

export type TermSource = {
  id: string;
  titleAr: string;
  titleEn: string;
  slug: string;
};

export type AdminTerm = TermSource & {
  kind: TermKind;
  active: boolean;
};

export type PublicTerm = {
  id: string;
  title: string;
  slug: string;
};

export type PostCover = {
  url: string;
  width: number;
  height: number;
};

export type AdminPostPoster = {
  title: string;
  text: string;
  date: string;
  template: PosterTemplateKey;
  themeColor: string;
};

export type AdminPost = {
  id: string;
  titleAr: string;
  titleEn: string;
  slugAr: string;
  slugEn: string;
  excerptAr: string;
  excerptEn: string;
  contentAr: Block[];
  contentEn: Block[];
  cover: PostCover | null;
  posterTitleAr: string | null;
  posterTitleEn: string | null;
  posterTextAr: string | null;
  posterTextEn: string | null;
  posterTemplate: PosterTemplateKey;
  posterThemeColor: string;
  categoryId: string | null;
  tagIds: string[];
  status: PostStatus;
  featured: boolean;
  publishedAt: string | null;
  seoTitleAr: string | null;
  seoTitleEn: string | null;
  seoDescriptionAr: string | null;
  seoDescriptionEn: string | null;
  keywordsAr: string | null;
  keywordsEn: string | null;
};

export type AdminPostSummary = {
  id: string;
  titleAr: string;
  titleEn: string;
  status: PostStatus;
  featured: boolean;
  publishedAt: string | null;
  coverUrl: string | null;
  categoryTitle: string | null;
  poster: AdminPostPoster;
};

export type PublicPostPoster = {
  title: string;
  text: string;
  category: string | null;
  date: string;
  template: PosterTemplateKey;
  themeColor: string;
};

export type PublicPostCard = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover: PostCover | null;
  posterVersion: number;
  poster: PublicPostPoster;
  category: PublicTerm | null;
  publishedAt: string;
  readingMinutes: number;
  featured: boolean;
};

export type PublicPost = PublicPostCard & {
  content: Block[];
  tags: PublicTerm[];
  updatedAt: string;
  seoTitle: string | null;
  seoDescription: string | null;
  keywords: string | null;
  slugs: { ar: string; en: string };
  posterImageUrl: string | null;
};

export type PublicPostLookup =
  | { kind: "post"; post: PublicPost }
  | { kind: "redirect"; slug: string };

export type PostFilter = {
  categorySlug?: string;
  tagSlug?: string;
};

export type PosterImageFiles = {
  ar?: File;
  en?: File;
};

export type PostImageChange = {
  file?: File;
  remove: boolean;
  posters?: PosterImageFiles;
};

export type MutationResult = "ok" | "notFound" | "slugTaken";

export type PostsPageQuery = {
  categorySlug: string | null;
  offset: number;
  limit: number;
};

export type PublicPostsPage = {
  posts: PublicPostCard[];
  hasMore: boolean;
};

export type PublicCategoryCount = PublicTerm & {
  count: number;
};

export type PublicBlogHero = {
  featured: PublicPostCard | null;
  latest: PublicPostCard[];
};
