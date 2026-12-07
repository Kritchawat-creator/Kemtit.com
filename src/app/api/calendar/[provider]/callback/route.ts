import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ provider: string }> };

/**
 * Calendar OAuth needs a signed-in user and a database to keep provider tokens.
 * Both were removed with the old backend, so every request returns to Settings with
 * the existing "not-configured" status until a new backend is connected.
 */
export async function GET(request: NextRequest, _context: RouteContext) {
  const url = new URL("/settings", request.url);
  url.searchParams.set("calendar", "not-configured");
  return NextResponse.redirect(url);
}
