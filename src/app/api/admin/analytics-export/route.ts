import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { DEFAULT_RANGE, RANGES } from "@/features/admin/home/constants";
import {
  buildAnalyticsCsv,
  getExportFileName,
} from "@/features/admin/home/export";
import { getDashboardContent } from "@/server/analytics/content-stats";
import { getDashboardAnalytics } from "@/server/analytics/queries";
import { isAuthenticated } from "@/server/auth/session";

export async function GET(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return new NextResponse(null, {
      status: 401,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const rawRange = Number.parseInt(
    request.nextUrl.searchParams.get("range") ?? "",
    10,
  );

  const range = RANGES.find((value) => value === rawRange) ?? DEFAULT_RANGE;

  try {
    const [analytics, content] = await Promise.all([
      getDashboardAnalytics(range),
      getDashboardContent(range),
    ]);

    const now = new Date();
    const csv = buildAnalyticsCsv(range, analytics, content, now);

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${getExportFileName(range, now)}"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse(null, {
      status: 500,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
