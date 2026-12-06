import type { BentoSlot, PostCardSize } from "./types";

export const BLOG_PAGE_SIZE = 6;

export const HERO_LATEST_COUNT = 5;

export const HERO_LIST_DELAY = 0.12;

export const LIST_STAGGER_STEP = 0.07;

export const MOST_READ_COUNT = 3;

export const MAX_LOAD_OFFSET = 5000;

export const SECTION_GAP_PX = 16;

export const SCROLL_IDLE_FRAMES = 10;

export const SCROLL_MAX_FRAMES = 180;

export const SECTION_IDS = {
  latest: "latest-posts",
  mostRead: "most-read",
} as const;

export const NAV_STYLES = {
  list: "container relative flex gap-2 overflow-x-auto scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  item: "relative z-10 inline-flex shrink-0 cursor-pointer items-center whitespace-nowrap px-4 py-1.5 text-sm font-medium transition-colors duration-200",
  itemActive: "text-primary-foreground",
  itemIdle: "text-muted-foreground hover:text-foreground",
  indicator:
    "pointer-events-none absolute inset-y-0 left-0 border-2 border-edge bg-primary",
} as const;

export const MOST_READ_STYLES = {
  list: "flex snap-x snap-mandatory gap-4 overflow-x-auto pe-2 pb-2 [scrollbar-width:none] md:grid md:snap-none md:grid-cols-2 md:gap-5 md:overflow-visible md:pe-0 md:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden",
  item: "w-[85%] shrink-0 snap-start md:w-auto md:shrink",
  top: "md:col-span-2 lg:col-span-1",
} as const;

export const CARD_STYLES = {
  root: "group relative flex h-full flex-col overflow-hidden",
  link: "after:absolute after:inset-0",
  footer: "flex items-center justify-between gap-3 border-t border-border pt-3",
  arrow:
    "flex size-8 shrink-0 items-center justify-center border-2 border-edge bg-background text-foreground transition-colors duration-200 group-focus-within:bg-primary group-focus-within:text-primary-foreground group-hover:bg-primary group-hover:text-primary-foreground rtl:-scale-x-100",
} as const;

export const BENTO_BLOCK_SIZE = 6;

export const BENTO_PARTIAL_SLOT: BentoSlot = {
  grid: "lg:col-span-2",
  size: "default",
};

export const BENTO_LAYOUTS: BentoSlot[][] = [
  [
    { grid: "md:col-span-2 lg:col-span-6", size: "wide" },
    { grid: "lg:col-span-2", size: "default" },
    { grid: "lg:col-span-2", size: "default" },
    { grid: "lg:col-span-2", size: "default" },
    { grid: "lg:col-span-3", size: "default" },
    { grid: "md:col-span-2 lg:col-span-3", size: "wideTablet" },
  ],
  [
    { grid: "lg:col-span-3", size: "default" },
    { grid: "lg:col-span-3", size: "default" },
    { grid: "lg:col-span-2", size: "default" },
    { grid: "lg:col-span-2", size: "default" },
    { grid: "md:col-span-2 lg:col-span-2", size: "wideTablet" },
    { grid: "md:col-span-2 lg:col-span-6", size: "wide" },
  ],
];

type CardSizeStyles = {
  card: string;
  cover: string;
  sizes: string;
  body: string;
  title: string;
  excerpt: string;
  footer: string;
};

export const CARD_SIZE_STYLES: Record<PostCardSize, CardSizeStyles> = {
  default: {
    card: "",
    cover: "",
    sizes: "(max-width: 768px) 100vw, 50vw",
    body: "flex-1 gap-3 p-5",
    title: "line-clamp-2 text-xl",
    excerpt: "line-clamp-3 text-sm",
    footer: "mt-auto",
  },
  wide: {
    card: "md:flex-row",
    cover: "md:w-1/2 md:shrink-0 md:border-b-0 md:border-e-2",
    sizes: "(max-width: 768px) 100vw, 50vw",
    body: "flex-1 gap-3 p-5 md:justify-center md:gap-4 md:p-8",
    title: "line-clamp-3 text-xl md:text-3xl",
    excerpt: "line-clamp-3 text-sm md:text-base",
    footer: "mt-1 md:mt-2",
  },
  wideTablet: {
    card: "md:flex-row lg:flex-col",
    cover:
      "md:w-1/2 md:shrink-0 md:border-b-0 md:border-e-2 lg:w-full lg:border-b-2 lg:border-e-0",
    sizes: "(max-width: 768px) 100vw, 50vw",
    body: "flex-1 gap-3 p-5 md:justify-center md:p-8 lg:justify-start lg:p-5",
    title: "line-clamp-2 text-xl md:text-2xl lg:text-xl",
    excerpt: "line-clamp-3 text-sm md:text-base lg:text-sm",
    footer: "mt-1 md:mt-2 lg:mt-auto",
  },
};
