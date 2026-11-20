import { PageHeading } from "@/components/custom/PageHeading";
import { getT } from "@/shared/i18n/dictionaries";

import type { BlogPageProps } from "./types";

export function BlogPage({ locale }: BlogPageProps) {
  const t = getT(locale);
  const topics = [
    t.blog.topicOne,
    t.blog.topicTwo,
    t.blog.topicThree,
  ];

  return (
    <main className="container flex flex-1 flex-col gap-10 py-12 md:gap-14 md:py-20">
      <PageHeading
        eyebrow={t.blog.eyebrow}
        title={t.blog.title}
        description={t.blog.description}
      />

      <section className="surface flex flex-col gap-8 p-6 md:p-10">
        <div className="flex flex-col gap-3">
          <span className="w-fit border border-border px-2.5 py-1 text-xs font-medium text-primary">
            {t.blog.status}
          </span>
          <h2 className="text-2xl font-semibold">{t.blog.comingSoon}</h2>
          <p className="max-w-2xl leading-8 text-muted-foreground">
            {t.blog.statusDescription}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold">{t.blog.topicsTitle}</h3>
          <ul className="grid gap-3 sm:grid-cols-3">
            {topics.map((topic, index) => (
              <li
                key={topic}
                className="flex items-center gap-3 border border-border p-4 text-sm"
              >
                <span className="text-xs font-semibold text-primary">
                  0{index + 1}
                </span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
