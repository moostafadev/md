import { timingSafeEqual } from "node:crypto";

import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

import { BLOG_TAG } from "@/server/blog/constants";
import { publishDueScheduledPosts } from "@/server/blog/scheduled";

const HEADERS = { "Cache-Control": "no-store" };

function isAuthorized(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();

  if (!secret) return false;

  const received = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);

  return (
    received.length === expected.length && timingSafeEqual(received, expected)
  );
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return new NextResponse(null, { status: 401, headers: HEADERS });
  }

  try {
    const published = await publishDueScheduledPosts();

    if (published > 0) revalidateTag(BLOG_TAG, "max");

    return NextResponse.json({ ok: true, published }, { headers: HEADERS });
  } catch (error) {
    console.error("Scheduled posts publishing failed", error);

    return new NextResponse(null, { status: 500, headers: HEADERS });
  }
}

export async function POST(request: Request) {
  return GET(request);
}
