import type { TrendQuery } from "./types";

export const MAX_RESULTS_PER_QUERY = 8;
export const MAX_CANDIDATES = 24;
export const MAX_IDEAS = 5;

const SOCIAL_DOMAINS = ["linkedin.com", "x.com", "twitter.com", "facebook.com"];

const COMMUNITY_DOMAINS = [
  "dev.to",
  "news.ycombinator.com",
  "reddit.com",
  "medium.com",
  "hashnode.com",
];

const JOB_DOMAINS = [
  "indeed.com",
  "glassdoor.com",
  "wuzzuf.net",
  "bayt.com",
  "ziprecruiter.com",
  "naukrigulf.com",
  "monster.com",
  "jooble.org",
  "remoteok.com",
  "weworkremotely.com",
  "upwork.com",
  "freelancer.com",
];

const BASE_QUERIES: TrendQuery[] = [
  {
    text: "new web development techniques, AI coding tools, frameworks and developer trends worth writing about",
    includeDomains: SOCIAL_DOMAINS,
  },
  {
    text: "جديد تطوير المواقع والذكاء الاصطناعي وأدوات المبرمجين وأهم الترندات التقنية",
    includeDomains: SOCIAL_DOMAINS,
  },
  {
    text: "web development and AI engineering trends: new releases, tutorials, lessons learned and developer discussions",
    excludeDomains: JOB_DOMAINS,
  },
  {
    text: "أحدث ترندات تطوير الويب والذكاء الاصطناعي ونقاشات المطورين العرب",
    excludeDomains: JOB_DOMAINS,
  },
  {
    text: "trending web development and AI discussions among developers this week",
    includeDomains: COMMUNITY_DOMAINS,
  },
];

export const JOB_PATTERN =
  /\bhiring\b|\bvacanc(?:y|ies)\b|\bjob (?:opening|opportunit)|\bapply now\b|\brecruit|\/jobs?(?:\/|$|\?)|نوظف|وظيف|وظائف|فرص(?:ة)? عمل|(?<!\p{L})مطلوب/iu;

export function buildQueries(focus?: string): TrendQuery[] {
  const suffix = focus ? ` ${focus}` : "";

  return BASE_QUERIES.map((query) => ({
    ...query,
    text: `${query.text}${suffix}`,
  }));
}
