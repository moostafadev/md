export interface PaginationLabels {
  navigation: string;
  previous: string;
  next: string;
  status: string;
}

export interface PaginationProps {
  page: number;
  totalPages: number;
  getHref: (page: number) => string;
  labels: PaginationLabels;
}
