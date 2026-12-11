import { connection } from "next/server";

import { PageHeading } from "@/features/client/PageHeading";
import { getContentOverview } from "@/server/analytics/overview";
import {
  getDashboardAnalytics,
  getVisitorJourney,
} from "@/server/analytics/queries";

import { ContentOverview } from "./components/ContentOverview";
import { RangeFilter } from "./components/RangeFilter";
import { RankList } from "./components/RankList";
import { RecentVisitors } from "./components/RecentVisitors";
import { StatCards } from "./components/StatCards";
import { ViewsChart } from "./components/ViewsChart";
import { VisitorJourney } from "./components/VisitorJourney";
import { HOME_CONTENT } from "./content";
import {
  parseHomeQuery,
  toBrowserItems,
  toCountryItems,
  toDeviceItems,
  toPageItems,
  toReferrerItems,
} from "./lib";
import type { AdminHomePageProps } from "./types";

export async function AdminHomePage({ searchParams }: AdminHomePageProps) {
  await connection();

  const content = HOME_CONTENT;
  const query = parseHomeQuery(await searchParams);

  const [analytics, overview, journey] = await Promise.all([
    getDashboardAnalytics(query.range),
    getContentOverview(),
    query.visitorId ? getVisitorJourney(query.visitorId) : null,
  ]);

  return (
    <main className="flex w-full min-w-0 flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />

      <RangeFilter active={query.range} visitorId={query.visitorId} />

      <StatCards totals={analytics.totals} />

      {query.visitorId ? (
        <VisitorJourney journey={journey} range={query.range} />
      ) : null}

      <ViewsChart points={analytics.timeline} hourly={analytics.hourly} />

      <div className="grid min-w-0 gap-3 md:gap-4 lg:grid-cols-2">
        <RankList
          title={content.pages.title}
          items={toPageItems(analytics.pages)}
          emptyText={content.pages.empty}
        />
        <RankList
          title={content.countries.title}
          items={toCountryItems(analytics.countries)}
          emptyText={content.countries.empty}
        />
      </div>

      <div className="grid min-w-0 gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3">
        <RankList
          title={content.devices.title}
          items={toDeviceItems(analytics.devices)}
          emptyText={content.devices.empty}
        />
        <RankList
          title={content.browsers.title}
          items={toBrowserItems(analytics.browsers)}
          emptyText={content.browsers.empty}
        />
        <RankList
          title={content.referrers.title}
          items={toReferrerItems(analytics.referrers)}
          emptyText={content.referrers.empty}
        />
      </div>

      <RecentVisitors
        visitors={analytics.recentVisitors}
        range={query.range}
        activeId={query.visitorId}
      />

      <ContentOverview overview={overview} />
    </main>
  );
}
