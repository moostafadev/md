import { Gauge, Layers, MessagesSquare, Puzzle } from "lucide-react";

export const FRONTEND_START = new Date(2023, 3, 1);
export const FULLSTACK_START = new Date(2025, 4, 1);

export const FADE_UP =
  "motion-safe:animate-[hero-fade-up_0.6s_cubic-bezier(0.22,1,0.36,1)_both]";

export const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export const PRINCIPLES = [
  { key: "One", Icon: Layers },
  { key: "Two", Icon: Puzzle },
  { key: "Three", Icon: Gauge },
  { key: "Four", Icon: MessagesSquare },
] as const;

export const EXPERIENCE_KEYS = [
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
] as const;

export const SKILL_GROUPS = [
  {
    key: "Languages",
    items: ["JavaScript", "TypeScript", "HTML5", "CSS3", "Sass"],
  },
  {
    key: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Responsive Design",
      "Component-Based Architecture",
      "Reusable Components",
      "React Query",
    ],
  },
  {
    key: "Backend",
    items: [
      "Server Actions",
      "Route Handlers",
      "Server-Side Development",
      "Application Logic",
      "Database Integration",
    ],
  },
  {
    key: "Data",
    items: ["MongoDB", "Prisma ORM"],
  },
  {
    key: "Styling",
    items: ["Tailwind CSS", "Shadcn UI"],
  },
  {
    key: "Tools",
    items: ["Git", "GitHub", "Strapi"],
  },
] as const;

export const ALL_SKILLS: string[] = SKILL_GROUPS.flatMap((group) => [
  ...group.items,
]);

export const PROFILE_CODE = {
  name: "Mostafa Ahmed",
  role: "Full-stack Developer (Next.js)",
  stack: ["Next.js", "React", "TypeScript"],
  since: 2023,
  focus: "Clean · Fast · Scalable",
} as const;

export const WINDOW_DOTS = ["bg-danger", "bg-warning", "bg-success"] as const;

export const TECH_CHIPS = [
  {
    label: "Next.js",
    dotClassName: "bg-foreground",
    className: "-top-4 inset-e-2 sm:-top-4 sm:inset-e-4",
    delay: 0,
  },
  {
    label: "TypeScript",
    dotClassName: "bg-primary",
    className: "-bottom-4 inset-s-2 sm:-bottom-4 sm:inset-s-6",
    delay: 900,
  },
  {
    label: "Prisma",
    dotClassName: "bg-success",
    className: "-bottom-4 inset-e-2 sm:-bottom-4 sm:inset-e-8",
    delay: 1800,
  },
] as const;
