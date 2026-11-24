export const PROJECT_LIMITS = {
  title: { min: 2, max: 80 },
  description: { min: 10, max: 800 },
  seoTitle: { min: 10, max: 70 },
  seoDescription: { min: 50, max: 160 },
  keywords: { max: 400, count: 10, tagMax: 30 },
  techs: { max: 500, count: 12, tagMax: 30 },
  url: { max: 300 },
  images: { max: 6 },
} as const;

export const NEW_IMAGE_PREFIX = "new:";
