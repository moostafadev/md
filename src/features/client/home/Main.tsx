import { Suspense } from "react";

import {
  FeaturedProjects,
  Hero,
  HomeCta,
  HomeJsonLd,
  LatestPosts,
  Products,
  Services,
  WhyMe,
} from "./components";
import type { HomePageProps } from "./types";

export function HomePage({ locale }: HomePageProps) {
  return (
    <main className="flex flex-1 flex-col">
      <HomeJsonLd locale={locale} />

      <Hero locale={locale} />

      <Suspense fallback={null}>
        <Services locale={locale} />
      </Suspense>

      <Suspense fallback={null}>
        <Products locale={locale} />
      </Suspense>

      <Suspense fallback={null}>
        <FeaturedProjects locale={locale} />
      </Suspense>

      <WhyMe locale={locale} />

      <Suspense fallback={null}>
        <LatestPosts locale={locale} />
      </Suspense>

      <HomeCta locale={locale} />
    </main>
  );
}
