import { JsonLd } from "@/components/custom/json-ld";
import { getT } from "@/shared/i18n/dictionaries";
import { getPath } from "@/shared/i18n/path";
import { absoluteUrl } from "@/shared/seo/url";

import type { HomePageProps } from "../types";

export function HomeJsonLd({ locale }: HomePageProps) {
  const t = getT(locale);
  const url = absoluteUrl(getPath(locale));
  const personId = `${url}#person`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: t.common.copyrightName,
        description: t.metadata.description,
        inLanguage: locale,
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        url,
        name: t.common.copyrightName,
        jobTitle: t.about.role,
        description: t.about.summary,
      },
    ],
  };

  return <JsonLd data={data} />;
}
