import { NextResponse } from "next/server";

const release = "mavvix-ga4-23-visuals-2026-10-22";

export function GET() {
  return NextResponse.json(
    {
      application: "Mavvix Software",
      release,
      commit: process.env.VERCEL_GIT_COMMIT_SHA
        ?? process.env.GIT_COMMIT_SHA
        ?? process.env.COMMIT_SHA
        ?? null,
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
