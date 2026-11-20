import { getT } from "@/shared/i18n/dictionaries";
import type { AboutPageProps } from "./types";

export function AboutPage({ locale }: AboutPageProps) {
  const t = getT(locale);

  return (
    <main>
      <h1>{t.about.title}</h1>
      <p>{t.about.description}</p>
    </main>
  );
}
