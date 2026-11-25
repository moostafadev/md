export const DRAFT_KEY_PREFIX = "md-blog-draft";

export const AUTOSAVE_DELAY = 800;

export const getDraftKey = (id?: string) =>
  `${DRAFT_KEY_PREFIX}:${id ?? "new"}`;
