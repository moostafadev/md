import { FeaturedProjects, Hero, Products, Services } from "./components";
import type { HomePageProps } from "./types";

export function HomePage({ locale }: HomePageProps) {
  return (
    <main className="flex flex-1 flex-col">
      <Hero locale={locale} />
      <Services locale={locale} />
      <Products locale={locale} />
      <FeaturedProjects locale={locale} />
    </main>
  );
}
