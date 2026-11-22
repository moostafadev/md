export type SocialPlatform =
  | "github"
  | "instagram"
  | "x"
  | "telegram"
  | "facebook"
  | "linkedin"
  | "youtube"
  | "tiktok"
  | "other";

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
  label?: string;
}
