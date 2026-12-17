import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { DEFAULT_PORTFOLIO_CONTENT } from "@/data/portfolio";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isSupabaseAdminConfigured, savePortfolioContent } from "@/lib/supabase";

export const runtime = "nodejs";

export async function POST() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Supabase belum dikonfigurasi. Tambahkan NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY terlebih dahulu.",
      },
      { status: 503 }
    );
  }

  try {
    const saved = await savePortfolioContent(DEFAULT_PORTFOLIO_CONTENT);
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/projects/[slug]", "page");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/api/bin-ideas");

    return NextResponse.json({
      ok: true,
      content: saved.content,
      updatedAt: saved.updatedAt,
      source: "supabase",
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal melakukan seed data default.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
