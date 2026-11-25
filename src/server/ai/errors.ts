export type AiErrorCode =
  | "config"
  | "permission"
  | "model"
  | "rate"
  | "blocked"
  | "truncated"
  | "invalid"
  | "request"
  | "timeout"
  | "noSources"
  | "unavailable"
  | "trendConfig"
  | "trendSearchRate"
  | "trendUnavailable"
  | "inProgress"
  | "failed";

export class AiError extends Error {
  readonly code: AiErrorCode;

  constructor(code: AiErrorCode) {
    super(code);
    this.code = code;
  }
}
