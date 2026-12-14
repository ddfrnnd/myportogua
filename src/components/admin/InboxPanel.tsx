"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCheck,
  Database,
  Inbox,
  Loader2,
  Mail,
  MailCheck,
  MailOpen,
  MailWarning,
  RefreshCw,
  Reply,
  Trash2,
} from "lucide-react";
import type {
  ContactMessage,
  EmailProviderType,
  ThemeMode,
} from "@/types/os";
import { AdminSectionCard, adminBtnClass } from "./AdminPrimitives";

interface InboxPanelProps {
  messages: ContactMessage[];
  tableReady: boolean;
  inboxError?: string;
  emailProvider: EmailProviderType;
  theme: ThemeMode;
  onMessagesChange: (
    next: ContactMessage[],
    meta?: { tableReady?: boolean; error?: string; emailProvider?: EmailProviderType }
  ) => void;
  onOpenSetup: () => void;
  onNotify: (type: "success" | "error", msg: string) => void;
}

type InboxFilter = "all" | "unread";

function formatTimestamp(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function InboxPanel({
  messages,
  tableReady,
  inboxError,
  emailProvider,
  theme,
  onMessagesChange,
  onOpenSetup,
  onNotify,
}: InboxPanelProps) {
  const [filter, setFilter] = useState<InboxFilter>("all");
  const [refreshing, setRefreshing] = useState(false);
  const [markingAll, setMarkingAll] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const isDark = theme === "dark";

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.is_read).length,
    [messages]
  );

  const visibleMessages = useMemo(
    () => (filter === "unread" ? messages.filter((m) => !m.is_read) : messages),
    [filter, messages]
  );

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/messages", { cache: "no-store" });
      const json = (await res.json()) as {
        messages?: ContactMessage[];
        tableReady?: boolean;
        error?: string;
        emailProvider?: EmailProviderType;
      };
      if (!res.ok) {
        onNotify("error", json.error || "Gagal memuat inbox.");
        return;
      }
      onMessagesChange(json.messages ?? [], {
        tableReady: json.tableReady,
        error: json.error,
        emailProvider: json.emailProvider,
      });
      onNotify("success", "Inbox berhasil diperbarui.");
    } catch {
      onNotify("error", "Kesalahan jaringan saat memuat inbox.");
    } finally {
      setRefreshing(false);
    }
  };

  const handleToggleRead = async (msg: ContactMessage) => {
    setBusyId(msg.id);
    try {
      const res = await fetch(`/api/admin/messages/${msg.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_read: !msg.is_read }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        message?: ContactMessage;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.message) {
        onNotify("error", json.error || "Gagal mengubah status baca.");
        return;
      }
      onMessagesChange(
        messages.map((item) => (item.id === msg.id ? json.message! : item))
      );
    } catch {
      onNotify("error", "Kesalahan jaringan saat memperbarui pesan.");
    } finally {
      setBusyId(null);
    }
  };

  const handleMarkAllRead = async () => {
    if (unreadCount === 0) return;
    setMarkingAll(true);
    try {
      const res = await fetch("/api/admin/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "mark_all_read" }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        onNotify("error", json.error || "Gagal menandai semua pesan.");
        return;
      }
      onMessagesChange(messages.map((m) => ({ ...m, is_read: true })));
      onNotify("success", "Semua pesan ditandai sudah dibaca.");
    } catch {
      onNotify("error", "Kesalahan jaringan saat memperbarui pesan.");
    } finally {
      setMarkingAll(false);
    }
  };

  const handleDelete = async (id: number) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        onNotify("error", json.error || "Gagal menghapus pesan.");
        return;
      }
      onMessagesChange(messages.filter((m) => m.id !== id));
      setConfirmDeleteId(null);
      onNotify("success", "Pesan berhasil dihapus.");
    } catch {
      onNotify("error", "Kesalahan jaringan saat menghapus pesan.");
    } finally {
      setBusyId(null);
    }
  };

  const emailProviderLabel =
    emailProvider === "resend"
      ? "Notifikasi Email: Resend Aktif"
      : emailProvider === "smtp"
        ? "Notifikasi Email: SMTP Aktif"
        : "Notifikasi Email Belum Diatur (Simpan DB Aktif)";

  return (
    <div className="space-y-4">
      <AdminSectionCard
        title="Pesan Masuk (Mail Me)"
        description="Semua inquiry dari aplikasi Mail Me tersimpan di Supabase dan otomatis mengirim notifikasi email saat Resend atau SMTP aktif."
        action={
          <div className="flex items-center gap-2 flex-wrap">
            {unreadCount > 0 && (
              <button
                type="button"
                disabled={markingAll}
                onClick={handleMarkAllRead}
                className={adminBtnClass("secondary", theme, true)}
              >
                {markingAll ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <CheckCheck size={13} />
                )}
                <span>Tandai Semua Dibaca</span>
              </button>
            )}
            <button
              type="button"
              disabled={refreshing}
              onClick={handleRefresh}
              className={adminBtnClass("secondary", theme, true)}
            >
              <RefreshCw
                size={13}
                className={refreshing ? "animate-spin" : ""}
              />
              <span>Refresh</span>
            </button>
          </div>
        }
        theme={theme}
      >
        {/* Filter Bar + Email Provider Status */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div
            className={`inline-flex p-1 rounded-[10px] border ${
              isDark
                ? "bg-[#131419] border-white/[0.08]"
                : "bg-[#F2F2F7] border-black/[0.06]"
            }`}
          >
            {(
              [
                { id: "all", label: `Semua (${messages.length})` },
                { id: "unread", label: `Belum Dibaca (${unreadCount})` },
              ] as const
            ).map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`px-3 py-1 rounded-[7px] text-[12px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? isDark
                        ? "bg-[#2A2C35] text-white shadow-xs"
                        : "bg-white text-[#1D1D1F] shadow-xs"
                      : isDark
                        ? "text-slate-400 hover:text-slate-200"
                        : "text-[#636366] hover:text-[#1D1D1F]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium border ${
              emailProvider !== "none"
                ? isDark
                  ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                  : "bg-emerald-50 border-emerald-200 text-emerald-800"
                : isDark
                  ? "bg-amber-500/12 border-amber-500/30 text-amber-300"
                  : "bg-amber-50 border-amber-200 text-amber-800"
            }`}
          >
            {emailProvider !== "none" ? (
              <MailCheck size={13} />
            ) : (
              <MailWarning size={13} />
            )}
            <span>{emailProviderLabel}</span>
          </span>
        </div>

        {/* Missing Table Warning */}
        {!tableReady && (
          <div
            className={`rounded-[12px] border p-4 flex items-center justify-between gap-3 flex-wrap ${
              isDark
                ? "bg-amber-500/12 border-amber-400/30 text-amber-200"
                : "bg-amber-50 border-amber-200 text-amber-950"
            }`}
          >
            <div className="flex items-start gap-2.5 text-[12.5px] min-w-0">
              <AlertTriangle
                size={16}
                className="text-amber-500 flex-shrink-0 mt-0.5"
              />
              <div className="space-y-0.5">
                <p className="font-semibold">
                  Tabel <code className="font-mono">public.contact_messages</code>{" "}
                  belum tersedia di Supabase.
                </p>
                <p className="opacity-85 text-[12px]">
                  {inboxError ||
                    "Salin dan jalankan SQL terbaru di tab Setup & Backup (Supabase SQL Editor) untuk mengaktifkan inbox pesan."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenSetup}
              className={adminBtnClass("secondary", theme, true)}
            >
              <Database size={13} />
              <span>Buka Setup SQL</span>
            </button>
          </div>
        )}

        {/* Generic error if table is ready */}
        {tableReady && inboxError && (
          <div className="p-3 rounded-[10px] bg-rose-500/12 border border-rose-500/30 text-[12px] text-rose-700 dark:text-rose-300">
            {inboxError}
          </div>
        )}

        {/* Message List */}
        {tableReady && visibleMessages.length === 0 ? (
          <div
            className={`rounded-[12px] border py-12 px-4 text-center space-y-2 ${
              isDark
                ? "bg-[#14151B] border-white/[0.07]"
                : "bg-[#F8F8FA] border-black/[0.06]"
            }`}
          >
            <div
              className={`w-11 h-11 rounded-2xl mx-auto flex items-center justify-center ${
                isDark
                  ? "bg-white/[0.07] text-slate-300"
                  : "bg-black/[0.05] text-[#636366]"
              }`}
            >
              <Inbox size={20} />
            </div>
            <p className="text-[13.5px] font-semibold">
              {filter === "unread"
                ? "Semua pesan sudah dibaca"
                : "Belum ada pesan masuk"}
            </p>
            <p
              className={`text-[12px] max-w-sm mx-auto ${
                isDark ? "text-slate-400" : "text-[#636366]"
              }`}
            >
              {filter === "unread"
                ? "Tidak ada pesan yang belum dibaca saat ini."
                : "Pesan yang dikirim pengunjung lewat aplikasi Mail Me akan muncul di sini."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {visibleMessages.map((msg) => {
              const isBusy = busyId === msg.id;
              const isConfirmingDelete = confirmDeleteId === msg.id;
              const replyHref = `mailto:${encodeURIComponent(msg.email)}?subject=${encodeURIComponent(
                `Re: ${msg.scope} — Dede Fernanda Portfolio`
              )}`;

              return (
                <article
                  key={msg.id}
                  className={`rounded-[12px] border p-4 space-y-3 transition-colors ${
                    !msg.is_read
                      ? isDark
                        ? "bg-[#171C28] border-[#0A84FF]/35"
                        : "bg-[#F4F8FF] border-[#007AFF]/25"
                      : isDark
                        ? "bg-[#14151B] border-white/[0.08]"
                        : "bg-[#FBFBFD] border-black/[0.07]"
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${
                          msg.is_read
                            ? isDark
                              ? "bg-white/15"
                              : "bg-black/15"
                            : "bg-[#007AFF]"
                        }`}
                        title={msg.is_read ? "Sudah dibaca" : "Belum dibaca"}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-[13.5px] font-bold tracking-[-0.01em]">
                            {msg.name}
                          </h3>
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                              isDark
                                ? "bg-[#0A84FF]/20 text-[#60A5FA]"
                                : "bg-[#007AFF]/10 text-[#007AFF]"
                            }`}
                          >
                            {msg.scope}
                          </span>
                          {msg.email_status === "sent" ? (
                            <span
                              className={`inline-flex items-center gap-1 text-[10.5px] font-medium px-2 py-0.5 rounded-full ${
                                isDark
                                  ? "bg-emerald-500/15 text-emerald-300"
                                  : "bg-emerald-100/80 text-emerald-800"
                              }`}
                            >
                              <MailCheck size={11} />
                              Email terkirim
                            </span>
                          ) : msg.email_status === "failed" ? (
                            <span
                              title={msg.email_error ?? "Pengiriman email gagal"}
                              className={`inline-flex items-center gap-1 text-[10.5px] font-medium px-2 py-0.5 rounded-full ${
                                isDark
                                  ? "bg-rose-500/15 text-rose-300"
                                  : "bg-rose-100 text-rose-800"
                              }`}
                            >
                              <MailWarning size={11} />
                              Email gagal
                            </span>
                          ) : (
                            <span
                              className={`inline-flex items-center gap-1 text-[10.5px] font-medium px-2 py-0.5 rounded-full ${
                                isDark
                                  ? "bg-white/10 text-slate-300"
                                  : "bg-black/[0.06] text-[#52525B]"
                              }`}
                            >
                              <Database size={10} />
                              Tersimpan di DB
                            </span>
                          )}
                        </div>
                        <a
                          href={replyHref}
                          className={`text-[12px] hover:underline break-all ${
                            isDark ? "text-slate-300" : "text-[#48484A]"
                          }`}
                        >
                          {msg.email}
                        </a>
                      </div>
                    </div>

                    <time
                      dateTime={msg.created_at}
                      className={`text-[11.5px] tabular-nums flex-shrink-0 ${
                        isDark ? "text-slate-400" : "text-[#636366]"
                      }`}
                    >
                      {formatTimestamp(msg.created_at)}
                    </time>
                  </div>

                  {/* Body */}
                  <div
                    className={`rounded-[10px] border px-3.5 py-3 text-[13px] leading-relaxed whitespace-pre-wrap break-words ${
                      isDark
                        ? "bg-[#101116] border-white/[0.06] text-slate-200"
                        : "bg-white border-black/[0.06] text-[#1D1D1F]"
                    }`}
                  >
                    {msg.message}
                  </div>

                  {msg.email_status === "failed" && msg.email_error && (
                    <p className="text-[11.5px] text-rose-600 dark:text-rose-300">
                      Error notifikasi email:{" "}
                      <code className="font-mono">{msg.email_error}</code>
                    </p>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-between gap-2 flex-wrap pt-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <a
                        href={replyHref}
                        className={adminBtnClass("primary", theme, true)}
                      >
                        <Reply size={13} />
                        <span>Balas Email</span>
                      </a>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleToggleRead(msg)}
                        className={adminBtnClass("secondary", theme, true)}
                      >
                        {isBusy ? (
                          <Loader2 size={13} className="animate-spin" />
                        ) : msg.is_read ? (
                          <Mail size={13} />
                        ) : (
                          <MailOpen size={13} />
                        )}
                        <span>
                          {msg.is_read
                            ? "Tandai Belum Dibaca"
                            : "Tandai Sudah Dibaca"}
                        </span>
                      </button>
                    </div>

                    {!isConfirmingDelete ? (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => setConfirmDeleteId(msg.id)}
                        className={adminBtnClass("ghost", theme, true)}
                      >
                        <Trash2 size={13} className="text-rose-500" />
                        <span className="text-rose-600 dark:text-rose-400">
                          Hapus
                        </span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleDelete(msg.id)}
                          className={adminBtnClass("danger", theme, true)}
                        >
                          {isBusy ? (
                            <Loader2 size={12} className="animate-spin" />
                          ) : (
                            <Trash2 size={12} />
                          )}
                          <span>Konfirmasi Hapus</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className={adminBtnClass("ghost", theme, true)}
                        >
                          Batal
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </AdminSectionCard>
    </div>
  );
}
