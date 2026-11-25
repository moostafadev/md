export type IdeaItem = {
  id: string;
  title: string;
  content: string;
  url: string;
  score: number | null;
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
