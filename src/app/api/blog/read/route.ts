import { NextResponse } from "next/server";

import { recordPostRead } from "@/server/blog/stats";
import { readEventSchema } from "@/shared/blog/read-tracking";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = readEventSchema.safeParse(body);

  if (!parsed.success) return new NextResponse(null, { status: 400 });

  try {
    const recorded = await recordPostRead(
      parsed.data.postId,
      parsed.data.seconds,
    );

    return new NextResponse(null, { status: recorded ? 204 : 404 });
  } catch {
    return new NextResponse(null, { status: 500 });
  }
}
