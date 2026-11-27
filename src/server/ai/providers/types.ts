export type TrendQuery = {
  text: string;
  includeDomains?: string[];
  excludeDomains?: string[];
};

export type TrendCandidate = {
  title: string;
  url: string;
  content: string;
  score: number | null;
};

export type TrendSource = {
  title: string;
  uri: string;
  score: number | null;
};

export type TrendIdea = {
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  sources: TrendSource[];
};
