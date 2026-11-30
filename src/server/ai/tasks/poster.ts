import type { ArticleContextInput } from "@/shared/ai/schema";

import { buildSystem } from "../prompts";
import { requestJson } from "../request";
import { toPlainText } from "../text";
import { posterOutputSchema } from "../schemas/poster";
import type { PosterSuggestion } from "../schemas/poster";

const MAX_ARTICLE_CHARS = 12000;

function buildPosterPrompt(input: ArticleContextInput) {
  const contentAr = toPlainText(input.contentAr).slice(0, MAX_ARTICLE_CHARS);
  const contentEn = toPlainText(input.contentEn).slice(0, MAX_ARTICLE_CHARS);

  return `
Create promotional poster copy for a technical blog article.

ARTICLE TITLES

Arabic:
${input.titleAr}

English:
${input.titleEn}

ARABIC ARTICLE CONTENT

${contentAr || "Not provided"}

ENGLISH ARTICLE CONTENT

${contentEn || "Not provided"}

Generate these four fields:

posterTitleAr:
A catchy, compelling Arabic headline. Maximum 100 characters.

posterTitleEn:
A natural, compelling English headline. Maximum 100 characters.

posterTextAr:
A short Arabic description that creates curiosity and encourages reading. Between 10 and 240 characters.

posterTextEn:
A short English description that creates curiosity and encourages reading. Between 10 and 240 characters.

CONTENT REQUIREMENTS

- Use only information supported by the article.
- Focus on the most interesting idea or practical benefit.
- Make the headline attractive and specific.
- Avoid generic headlines and exaggerated clickbait.
- Do not invent statistics, features, results, or promises.
- Write natural Egyptian Arabic that is easy to read.
- Write original, natural English rather than literal translation.
- Keep technical terms in English where appropriate.
- Make each language independently compelling.
- Return all four fields.
- Return valid JSON only.
`;
}

export async function generatePoster(
  input: ArticleContextInput,
): Promise<PosterSuggestion> {
  return requestJson(
    {
      system: buildSystem(),
      prompt: buildPosterPrompt(input),
      temperature: 0.7,
      maxOutputTokens: 1400,
    },
    posterOutputSchema,
    { retryTruncated: true },
  );
}
