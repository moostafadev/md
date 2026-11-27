export type IdeaSource = {
  title: string;
  url: string;
  score: number | null;
};

export type IdeaItem = {
  id: string;
  title: string;
  content: string;
  sources: IdeaSource[];
  createdAt: string;
};

export type IdeaRefreshResult = {
  ideas: IdeaItem[];
  createdAt: string;
  count: number;
  cached: boolean;
};

export type AuthorStyleValues = {
  style: string;
  samples: string[];
};
