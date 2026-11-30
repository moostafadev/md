import { LoadingImage } from "@/components/custom/loading-image";
import type { PostCover, PublicPostPoster } from "@/server/blog/types";
import { PosterCanvas } from "@/shared/blog/poster/PosterCanvas";
import type { Locale } from "@/shared/i18n/config";

type PostCoverImageProps = {
  cover: PostCover | null;
  title: string;
  poster: PublicPostPoster;
  locale: Locale;
  sizes: string;
  priority?: boolean;
};

export function PostCoverImage({
  cover,
  title,
  poster,
  locale,
  sizes,
  priority = false,
}: PostCoverImageProps) {
  if (cover) {
    return (
      <LoadingImage
        src={cover.url}
        alt={title}
        fill
        placeholder="empty"
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    );
  }

  return (
    <>
      <div className="absolute inset-0 dark:hidden">
        <PosterCanvas {...poster} locale={locale} appearance="light" />
      </div>
      <div className="absolute inset-0 hidden dark:block">
        <PosterCanvas {...poster} locale={locale} appearance="dark" />
      </div>
    </>
  );
}
