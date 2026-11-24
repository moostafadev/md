import { headers } from "next/headers";

export async function getClientIp() {
  const store = await headers();
  const forwarded = store.get("x-forwarded-for")?.split(",")[0]?.trim();

  return forwarded || store.get("x-real-ip") || "unknown";
}
