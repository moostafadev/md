import type { AdminTicket } from "@/server/tickets/types";

export type ReadPostStat = {
  postId: string;
  title: string;
  seconds: number;
  sessions: number;
  averageSeconds: number;
};

export type FaqClickStat = {
  id: string;
  question: string;
  clicks: number;
  active: boolean;
};

export type FaqClicks = {
  items: FaqClickStat[];
  total: number;
};

export type PipelinePost = {
  id: string;
  title: string;
  date: string | null;
};

export type PipelineSummary = {
  scheduledCount: number;
  draftCount: number;
  scheduled: PipelinePost[];
  drafts: PipelinePost[];
};

export type TicketStats = {
  total: number;
  previousTotal: number;
  customers: number;
  companies: number;
  services: number;
  products: number;
};

export type DashboardContent = {
  topPosts: ReadPostStat[];
  topFaqs: FaqClicks;
  pipeline: PipelineSummary;
  recentTickets: AdminTicket[];
  tickets: TicketStats;
};
