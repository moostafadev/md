export function absoluteUrl(path: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return siteUrl ? new URL(path, siteUrl).toString() : path;
}
