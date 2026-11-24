export const SERVICE_LIMITS = {
  title: { min: 2, max: 80 },
  description: { min: 10, max: 500 },
  seoTitle: { min: 10, max: 70 },
  seoDescription: { min: 50, max: 160 },
  keywords: { max: 400, count: 10, tagMax: 30 },
} as const;
