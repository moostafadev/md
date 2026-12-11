import { connection } from "next/server";

import { PageHeading } from "@/features/client/PageHeading";
import { getContentOverview } from "@/server/analytics/overview";
import { getDashboardContent } from "@/server/analytics/content-stats";
import {
  getDashboardAnalytics,
  getVisitorJourney,
} from "@/server/analytics/queries";

import { ContentOverview } from "./components/ContentOverview";
import { ContentPipeline } from "./components/ContentPipeline";
import { ConversionCard } from "./components/ConversionCard";
import { ExportButton } from "./components/ExportButton";
import { RangeFilter } from "./components/RangeFilter";
import { RankList } from "./components/RankList";
import { RecentTickets } from "./components/RecentTickets";
import { RecentVisitors } from "./components/RecentVisitors";
import { SplitCard } from "./components/SplitCard";
import { StatCards } from "./components/StatCards";
import { TopFaqs } from "./components/TopFaqs";
import { TopReadPosts } from "./components/TopReadPosts";
import { TrafficHeatmap } from "./components/TrafficHeatmap";
import { ViewsChart } from "./components/ViewsChart";
import { VisitorJourney } from "./components/VisitorJourney";
import { HOME_CONTENT } from "./content";
import {
  parseHomeQuery,
  toAudienceSegments,
  toBrowserItems,
  toCountryItems,
  toDeviceItems,
  toLocaleSegments,
  toPageItems,
  toReferrerItems,
  toTicketClientSegments,
  toTicketInterestSegments,
} from "./lib";
import type { AdminHomePageProps } from "./types";

export async function AdminHomePage({ searchParams }: AdminHomePageProps) {
  await connection();

  const content = HOME_CONTENT;
  const query = parseHomeQuery(await searchParams);

  const [analytics, overview, dashboard, journey] = await Promise.all([
    getDashboardAnalytics(query.range),
    getContentOverview(),
    getDashboardContent(query.range),
    query.visitorId ? getVisitorJourney(query.visitorId) : null,
  ]);

  return (
    <main className="flex w-full min-w-0 flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />

      <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <RangeFilter active={query.range} visitorId={query.visitorId} />
        </div>

        <ExportButton range={query.range} />
      </div>

      <StatCards totals={analytics.totals} />

      {query.visitorId ? (
        <VisitorJourney journey={journey} range={query.range} />
      ) : null}

      <ViewsChart points={analytics.timeline} hourly={analytics.hourly} />

      <div className="grid min-w-0 gap-3 md:gap-4 lg:grid-cols-2">
        <SplitCard
          title={content.audience.title}
          description={content.audience.description}
          segments={toAudienceSegments(analytics.audience)}
          unit={content.units.visitors}
          emptyText={content.audience.empty}
        />
        <SplitCard
          title={content.locales.title}
          description={content.locales.description}
          segments={toLocaleSegments(analytics.locales)}
          unit={content.units.views}
          emptyText={content.locales.empty}
        />
      </div>

      <TrafficHeatmap heatmap={analytics.heatmap} />

      <div className="grid min-w-0 gap-3 md:gap-4 lg:grid-cols-2">
        <RankList
          title={content.pages.title}
          items={toPageItems(analytics.pages)}
          emptyText={content.pages.empty}
        />
        <RankList
          title={content.entryPages.title}
          items={toPageItems(analytics.entryPages)}
          emptyText={content.entryPages.empty}
          unit={content.units.sessions}
        />
      </div>

      <div className="grid min-w-0 gap-3 md:grid-cols-2 md:gap-4 2xl:grid-cols-4">
        <RankList
          title={content.countries.title}
          items={toCountryItems(analytics.countries)}
          emptyText={content.countries.empty}
        />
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

      <div className="grid min-w-0 gap-3 md:gap-4 lg:grid-cols-2">
        <TopReadPosts posts={dashboard.topPosts} />
        <TopFaqs faqs={dashboard.topFaqs} />
      </div>

      <ContentPipeline pipeline={dashboard.pipeline} />

      <section className="flex min-w-0 flex-col gap-3 md:gap-4">
        <h2 className="text-lg font-semibold sm:text-xl">
          {content.tickets.title}
        </h2>

        <div className="grid min-w-0 gap-3 md:gap-4 lg:grid-cols-3">
          <ConversionCard
            tickets={dashboard.tickets}
            visitors={analytics.totals.visitors}
            previousVisitors={analytics.totals.previousVisitors}
          />
          <SplitCard
            title={content.tickets.clients.title}
            description={content.tickets.clients.description}
            segments={toTicketClientSegments(dashboard.tickets)}
            unit={content.units.tickets}
            emptyText={content.tickets.clients.empty}
          />
          <SplitCard
            title={content.tickets.interests.title}
            description={content.tickets.interests.description}
            segments={toTicketInterestSegments(dashboard.tickets)}
            unit={content.units.tickets}
            emptyText={content.tickets.interests.empty}
          />
        </div>

        <RecentTickets tickets={dashboard.recentTickets} />
      </section>

      <ContentOverview overview={overview} />
    </main>
  );
}
