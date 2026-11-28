import { getPublicPostsPage } from "@/server/blog/listing";

import { BLOG_PAGE_SIZE } from "../constants";
import { getCategorySectionId } from "../lib";
import type { CategorySectionsProps } from "../types";
import { BlogSection } from "./BlogSection";
import { PostsFeed } from "./PostsFeed";

export async function CategorySections({
  locale,
  categories,
  labels,
}: CategorySectionsProps) {
  const pages = await Promise.all(
    categories.map((category) =>
      getPublicPostsPage(locale, {
        categorySlug: category.slug,
        offset: 0,
        limit: BLOG_PAGE_SIZE,
      }),
    ),
  );

  return (
    <>
      {categories.map((category, index) => (
        <BlogSection
          key={category.id}
          id={getCategorySectionId(category.id)}
          eyebrow={labels.categoryEyebrow}
          title={category.title}
          description={`${category.count} ${labels.postsCount}`}
        >
          <PostsFeed
            locale={locale}
            categorySlug={category.slug}
            initial={pages[index]}
            labels={labels}
          />
        </BlogSection>
      ))}
    </>
  );
}
