"use client";

import React, { useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Database,
  Download,
  Loader2,
  RotateCcw,
  Upload,
  XCircle,
} from "lucide-react";
import type {
  EmailProviderType,
  PortfolioContent,
  ThemeMode,
} from "@/types/os";
import {
  AdminDisclosure,
  AdminSectionCard,
  adminBtnClass,
} from "./AdminPrimitives";

interface SetupBackupPanelProps {
  content: PortfolioContent;
  source: "supabase" | "default";
  updatedAt: string | null;
  supabasePublicConfigured: boolean;
  supabaseAdminConfigured: boolean;
  supabaseError?: string;
  messagesTableReady: boolean;
  emailProvider: EmailProviderType;
  theme: ThemeMode;
  onImportDraft: (parsed: PortfolioContent) => void;
  onSeedComplete: (saved: PortfolioContent, updatedAt: string) => void;
  onNotify: (type: "success" | "error", msg: string) => void;
}

const SETUP_SQL = `-- Jalankan di Supabase Dashboard -> SQL Editor -> New Query
create table if not exists public.portfolio_content (
  id text primary key default 'main',
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create or replace function public.touch_portfolio_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_portfolio_content_updated_at on public.portfolio_content;
create trigger trg_portfolio_content_updated_at
before update on public.portfolio_content
for each row execute function public.touch_portfolio_updated_at();

alter table public.portfolio_content enable row level security;
grant select on table public.portfolio_content to anon, authenticated;

drop policy if exists "Allow public read of portfolio content" on public.portfolio_content;
create policy "Allow public read of portfolio content"
  on public.portfolio_content for select to anon, authenticated using (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media', 'portfolio-media', true, 10485760,
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif', 'application/pdf']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read portfolio media" on storage.objects;
create policy "Public read portfolio media"
  on storage.objects for select to public
  using (bucket_id = 'portfolio-media');

-- Tabel Inbox untuk form Mail Me (/api/contact -> /admin Inbox)
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null check (char_length(trim(email)) between 3 and 160),
  scope text not null default 'General Inquiry' check (char_length(trim(scope)) between 1 and 80),
  message text not null check (char_length(trim(message)) between 1 and 4000),
  is_read boolean not null default false,
  email_status text not null default 'skipped' check (email_status in ('sent', 'skipped', 'failed')),
  email_error text,
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_messages_created_at
  on public.contact_messages (created_at desc);

create index if not exists idx_contact_messages_unread
  on public.contact_messages (created_at desc)
  where is_read = false;

alter table public.contact_messages enable row level security;
revoke all on table public.contact_messages from anon, authenticated;`;

export default function SetupBackupPanel({
  content,
  source,
  updatedAt,
  supabasePublicConfigured,
  supabaseAdminConfigured,
  supabaseError,
  messagesTableReady,
  emailProvider,
  theme,
  onImportDraft,
  onSeedComplete,
  onNotify,
}: SetupBackupPanelProps) {
  const [copiedSql, setCopiedSql] = useState(false);
  const [confirmSeed, setConfirmSeed] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const importRef = useRef<HTMLInputElement>(null);
  const isDark = theme === "dark";

  const copySql = async () => {
    try {
      await navigator.clipboard.writeText(SETUP_SQL);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      onNotify("error", "Gagal menyalin SQL ke clipboard.");
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      const json = (await res.json()) as {
        ok?: boolean;
        content?: PortfolioContent;
        updatedAt?: string;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.content) {
        onNotify("error", json.error || "Gagal seed data default.");
        return;
      }
      onSeedComplete(json.content, json.updatedAt ?? new Date().toISOString());
      setConfirmSeed(false);
      onNotify("success", "Data default berhasil di-seed ke Supabase.");
    } catch {
      onNotify("error", "Kesalahan jaringan saat seed Supabase.");
    } finally {
      setSeeding(false);
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dedeos-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify("success", "Backup JSON berhasil diunduh.");
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as PortfolioContent;
      if (!parsed || typeof parsed !== "object" || !parsed.profile) {
        onNotify("error", "Format JSON backup tidak valid.");
        return;
      }
      onImportDraft(parsed);
      onNotify(
        "success",
        "Draft JSON berhasil dimuat. Klik Simpan Perubahan untuk publish ke Supabase."
      );
    } catch {
      onNotify("error", "Gagal membaca file JSON.");
    } finally {
      if (importRef.current) importRef.current.value = "";
    }
  };

  const statusRows = [
    {
      label: "NEXT_PUBLIC_SUPABASE_URL & ANON_KEY",
      ok: supabasePublicConfigured,
      detail: supabasePublicConfigured ? "Terpasang" : "Belum diatur di .env.local / Vercel",
    },
    {
      label: "SUPABASE_SERVICE_ROLE_KEY (Write & Upload)",
      ok: supabaseAdminConfigured,
      detail: supabaseAdminConfigured ? "Siap simpan & upload gambar" : "Diperlukan untuk simpan perubahan",
    },
    {
      label: "Sumber Data Aktif Saat Ini",
      ok: source === "supabase",
      detail:
        source === "supabase"
          ? `Supabase Live${updatedAt ? ` · Update ${new Date(updatedAt).toLocaleString("id-ID")}` : ""}`
          : "Default static seed (belum ada baris di Supabase)",
    },
    {
      label: "Tabel Inbox (public.contact_messages)",
      ok: messagesTableReady,
      detail: messagesTableReady
        ? "Siap menyimpan pesan dari Mail Me"
        : "Belum dibuat — jalankan SQL di bawah",
    },
    {
      label: "Notifikasi Email (Resend / SMTP)",
      ok: emailProvider !== "none",
      detail:
        emailProvider === "resend"
          ? "Resend aktif (RESEND_API_KEY)"
          : emailProvider === "smtp"
            ? "SMTP aktif (SMTP_HOST/USER/PASS)"
            : "Belum diatur di .env.local (opsional — pesan tetap masuk Inbox)",
    },
  ];

  return (
    <div className="space-y-4">
      <AdminSectionCard
        title="Status Koneksi & Layanan"
        description="Kesiapan database PostgreSQL, Storage bucket, Inbox, dan notifikasi email."
        theme={theme}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {statusRows.map((row) => (
            <div
              key={row.label}
              className={`p-3 rounded-[11px] border flex items-start gap-2.5 ${
                isDark
                  ? "bg-[#14151B] border-white/[0.07]"
                  : "bg-[#F7F7FA] border-slate-900/[0.06]"
              }`}
            >
              {row.ok ? (
                <CheckCircle2
                  size={16}
                  aria-hidden="true"
                  className="text-[#34C759] flex-shrink-0 mt-0.5"
                />
              ) : (
                <XCircle
                  size={16}
                  aria-hidden="true"
                  className="text-amber-500 flex-shrink-0 mt-0.5"
                />
              )}
              <div className="min-w-0 space-y-0.5">
                <p className="text-[12px] font-semibold font-mono truncate">
                  {row.label}
                </p>
                <p
                  className={`text-[11.5px] tabular-nums leading-snug ${
                    isDark ? "text-slate-400" : "text-[#636366]"
                  }`}
                >
                  {row.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {supabaseError && (
          <div
            className={`p-3 rounded-[10px] border text-[12px] ${
              isDark
                ? "bg-amber-500/12 border-amber-500/30 text-amber-300"
                : "bg-amber-50 border-amber-200 text-amber-800"
            }`}
          >
            Pesan Supabase: <code className="font-mono">{supabaseError}</code>
          </div>
        )}
      </AdminSectionCard>

      <AdminSectionCard
        title="Backup JSON & Reset Default"
        description="Ekspor cadangan konten kapan saja, impor draft JSON, atau reset database ke data bawaan."
        theme={theme}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className={adminBtnClass("secondary", theme)}
          >
            <Download size={14} aria-hidden="true" />
            <span>Export JSON Backup</span>
          </button>

          <input
            ref={importRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => handleImportFile(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className={adminBtnClass("secondary", theme)}
          >
            <Upload size={14} aria-hidden="true" />
            <span>Import JSON ke Draft</span>
          </button>

          {!confirmSeed ? (
            <button
              type="button"
              disabled={!supabaseAdminConfigured}
              onClick={() => setConfirmSeed(true)}
              className={adminBtnClass("danger", theme)}
            >
              <Database size={14} aria-hidden="true" />
              <span>Seed / Reset Default</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                disabled={seeding}
                onClick={handleSeed}
                className={adminBtnClass("danger", theme)}
              >
                {seeding ? (
                  <Loader2 size={14} aria-hidden="true" className="animate-spin" />
                ) : (
                  <RotateCcw size={14} aria-hidden="true" />
                )}
                <span>Konfirmasi Timpa dengan Default</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmSeed(false)}
                className={adminBtnClass("ghost", theme)}
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </AdminSectionCard>

      <AdminDisclosure
        title="SQL Setup Tabel & Storage Bucket (Supabase)"
        summary={
          supabaseAdminConfigured && messagesTableReady
            ? "Database & tabel sudah aktif — buka hanya jika ingin menyalin ulang skema SQL."
            : "Perlu dijalankan sekali di Supabase SQL Editor untuk mengaktifkan tabel & storage."
        }
        defaultOpen={!supabaseAdminConfigured || !messagesTableReady}
        theme={theme}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span
              className={`text-[12px] ${
                isDark ? "text-slate-400" : "text-[#636366]"
              }`}
            >
              Salin dan jalankan di Supabase Dashboard → SQL Editor → New Query.
            </span>
            <button
              type="button"
              onClick={copySql}
              className={adminBtnClass("secondary", theme, true)}
            >
              {copiedSql ? (
                <>
                  <Check size={13} aria-hidden="true" className="text-[#34C759]" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy size={13} aria-hidden="true" />
                  <span>Copy SQL</span>
                </>
              )}
            </button>
          </div>
          <pre
            className={`p-3.5 rounded-[10px] border text-[11.5px] font-mono overflow-x-auto os-scroll leading-relaxed ${
              isDark
                ? "bg-[#111217] border-white/[0.08] text-slate-200"
                : "bg-[#F5F5F7] border-slate-900/[0.07] text-[#1D1D1F]"
            }`}
          >
            {SETUP_SQL}
          </pre>
        </div>
      </AdminDisclosure>
    </div>
  );
}
