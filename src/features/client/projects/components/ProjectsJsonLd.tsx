import { JsonLd } from "@/components/custom/json-ld";
import { getT } from "@/shared/i18n/dictionaries";

import type { ProjectsJsonLdProps } from "../types";

export function ProjectsJsonLd({ locale, projects }: ProjectsJsonLdProps) {
  const t = getT(locale);

  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        alternateName: project.seoTitle ?? undefined,
        description: project.seoDescription ?? project.description,
        keywords: project.keywords ?? project.techs.join(", "),
        image: project.images[0],
        url: project.previewUrl ?? undefined,
        sameAs: project.githubUrl ?? undefined,
        inLanguage: locale,
        author: {
          "@type": "Person",
          name: t.common.copyrightName,
        },
      },
    })),
  };

  return <JsonLd data={data} />;
}
