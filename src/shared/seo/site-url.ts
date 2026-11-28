const LOCAL_URL = "http://localhost:3000";

const withProtocol = (value: string) =>
  /^https?:\/\//.test(value) ? value : `https://${value}`;

export function getSiteUrl() {
  const value =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL;

  return value ? withProtocol(value.trim()).replace(/\/+$/, "") : LOCAL_URL;
}
