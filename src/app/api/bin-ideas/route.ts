import { NextResponse } from "next/server";
import { getPortfolioContent } from "@/lib/supabase";

// Cached on Edge CDN; invalidated automatically when /admin saves or seeds content
export const revalidate = 3600;

export async function GET() {
  const content = await getPortfolioContent();
  return NextResponse.json(
    { trashIdeas: content.trashIdeas },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
