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
import { AdminSectionCard, adminBtnClass } from "./AdminPrimitives";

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
        title="Status Koneksi Supabase"
        description="Memantau kesiapan database PostgreSQL dan Storage bucket untuk menyimpan konten secara live."
        theme={theme}
      >
        <div className="space-y-2">
          {statusRows.map((row) => (
            <div
              key={row.label}
              className={`p-3 rounded-[10px] border flex items-center justify-between gap-3 flex-wrap ${
                isDark
                  ? "bg-[#14151B] border-white/[0.07]"
                  : "bg-[#F8F8FA] border-black/[0.06]"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {row.ok ? (
                  <CheckCircle2
                    size={16}
                    className="text-[#34C759] flex-shrink-0"
                  />
                ) : (
                  <XCircle
                    size={16}
                    className="text-amber-500 flex-shrink-0"
                  />
                )}
                <span className="text-[12.5px] font-semibold font-mono truncate">
                  {row.label}
                </span>
              </div>
              <span
                className={`text-[12px] ${
                  isDark ? "text-slate-300" : "text-[#48484A]"
                }`}
              >
                {row.detail}
              </span>
            </div>
          ))}

          {supabaseError && (
            <div className="p-3 rounded-[10px] bg-amber-500/12 border border-amber-500/30 text-[12px] text-amber-700 dark:text-amber-300">
              Pesan Supabase: <code className="font-mono">{supabaseError}</code>
            </div>
          )}
        </div>
      </AdminSectionCard>

      <AdminSectionCard
        title="SQL Setup Tabel & Storage Bucket"
        description="Salin SQL berikut (sama dengan file supabase/schema.sql) dan jalankan sekali di Supabase SQL Editor."
        action={
          <button
            type="button"
            onClick={copySql}
            className={adminBtnClass("secondary", theme, true)}
          >
            {copiedSql ? (
              <>
                <Check size={13} className="text-[#34C759]" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy size={13} />
                <span>Copy SQL</span>
              </>
            )}
          </button>
        }
        theme={theme}
      >
        <pre
          className={`p-3.5 rounded-[10px] border text-[11.5px] font-mono overflow-x-auto os-scroll leading-relaxed ${
            isDark
              ? "bg-[#111217] border-white/[0.08] text-slate-200"
              : "bg-[#F5F5F7] border-black/[0.07] text-[#1D1D1F]"
          }`}
        >
          {SETUP_SQL}
        </pre>
      </AdminSectionCard>

      <AdminSectionCard
        title="Backup JSON & Reset Default"
        description="Ekspor cadangan semua konten Anda kapan saja, atau isi ulang database Supabase dengan data bawaan."
        theme={theme}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className={adminBtnClass("secondary", theme)}
          >
            <Download size={14} />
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
            <Upload size={14} />
            <span>Import JSON ke Draft</span>
          </button>

          {!confirmSeed ? (
            <button
              type="button"
              disabled={!supabaseAdminConfigured}
              onClick={() => setConfirmSeed(true)}
              className={adminBtnClass("danger", theme)}
            >
              <Database size={14} />
              <span>Seed / Reset Default ke Supabase</span>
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
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <RotateCcw size={14} />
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
    </div>
  );
}
