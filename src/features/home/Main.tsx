import { FeaturedProjects, Hero } from "./components";
import type { HomePageProps } from "./types";

export function HomePage({ locale }: HomePageProps) {
  return (
    <main className="flex flex-1 flex-col">
      <Hero locale={locale} />
      <FeaturedProjects locale={locale} />
    </main>
  );
}
