import type { SelectOption } from "@/components/custom/select";
import type { ImageAsset } from "@/shared/blog/blocks";
import type { TermKind } from "@/shared/blog/constants";
import type { PostStatus } from "@/shared/blog/constants";
import type { PosterTemplateKey } from "@/shared/blog/poster";
import type {
  AdminPost,
  AdminPostSummary,
  AdminTerm,
} from "@/server/blog/types";

export type PostFormValues = {
  titleAr: string;
  titleEn: string;
  slugAr: string;
  slugEn: string;
  excerptAr: string;
  excerptEn: string;
  categoryId: string;
  tagIds: string[];
  status: PostStatus;
  publishedAt: string;
  featured: boolean;
  seoTitleAr: string;
  seoTitleEn: string;
  seoDescriptionAr: string;
  seoDescriptionEn: string;
  keywordsAr: string;
  keywordsEn: string;
  posterTitleAr: string;
  posterTitleEn: string;
  posterTextAr: string;
  posterTextEn: string;
  posterTemplate: PosterTemplateKey;
  posterThemeColor: string;
  cover?: FileList;
};

export type PostActionResult = { ok: true } | { ok: false; message: string };

export type BlogImageResult =
  | { ok: true; image: ImageAsset }
  | { ok: false; message: string };

export type OptimisticAction =
  | { type: "publish"; id: string; published: boolean }
  | { type: "feature"; id: string; featured: boolean };

export type PostFormOptions = {
  categories: SelectOption[];
  tags: SelectOption[];
};

export type PostFormProps = {
  post?: AdminPost;
  options: PostFormOptions;
  initialPrompt?: {
    topic: string;
    notes: string;
  };
};

export type PostsListProps = {
  posts: AdminPostSummary[];
};

export type PostItemProps = {
  post: AdminPostSummary;
  disabled: boolean;
  onPublish: (published: boolean) => void;
  onFeature: (featured: boolean) => void;
};

export type DeletePostDialogProps = {
  id: string;
  title: string;
};

export type PostEditPageProps = {
  id: string;
};

export type TermFormValues = {
  titleAr: string;
  titleEn: string;
  slug: string;
  active: boolean;
};

export type TermActionResult = PostActionResult;

export type TaxonomyPageProps = {
  kind: TermKind;
};

export type TermFormProps = {
  kind: TermKind;
  term?: AdminTerm;
};

export type TermItemProps = {
  term: AdminTerm;
};

export type DeleteTermDialogProps = {
  id: string;
  kind: TermKind;
  title: string;
};
