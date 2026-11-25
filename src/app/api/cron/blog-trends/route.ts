import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      ok: false,
      message:
        "Trend research is triggered manually from the admin ideas page.",
    },
    { status: 410 },
  );
}

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      message:
        "Trend research is triggered manually from the admin ideas page.",
    },
    { status: 410 },
  );
}
