import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getPortfolioContentWithMeta,
  isSupabaseAdminConfigured,
  savePortfolioContent,
} from "@/lib/supabase";

export const runtime = "nodejs";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await getPortfolioContentWithMeta();
  return NextResponse.json({
    ...result,
    supabaseAdminConfigured: isSupabaseAdminConfigured(),
  });
}

export async function PUT(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Supabase belum dikonfigurasi. Tambahkan NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local lalu restart server.",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Payload JSON tidak valid." },
      { status: 400 }
    );
  }

  try {
    const saved = await savePortfolioContent(body);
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
      err instanceof Error ? err.message : "Gagal menyimpan ke Supabase.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
