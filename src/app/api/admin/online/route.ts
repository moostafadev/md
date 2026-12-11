import { NextResponse } from "next/server";

import { getOnlineCount } from "@/server/analytics/online";
import { isAuthenticated } from "@/server/auth/session";

const HEADERS = { "Cache-Control": "no-store" };

export async function GET() {
  if (!(await isAuthenticated())) {
    return new NextResponse(null, { status: 401, headers: HEADERS });
  }

  try {
    const online = await getOnlineCount();

    return NextResponse.json({ online }, { headers: HEADERS });
  } catch {
    return new NextResponse(null, { status: 500, headers: HEADERS });
  }
}
