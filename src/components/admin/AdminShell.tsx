"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Database,
  ExternalLink,
  FolderKanban,
  Layers,
  LayoutGrid,
  Loader2,
  LogOut,
  Mail,
  Menu,
  Moon,
  RotateCcw,
  Save,
  Sun,
  Trash2,
  UserCircle2,
  X,
} from "lucide-react";
import type {
  ContactMessage,
  EmailProviderType,
  PortfolioContent,
  ThemeMode,
} from "@/types/os";
import { adminBtnClass } from "./AdminPrimitives";
import ProfileEditor from "./ProfileEditor";

function AdminPanelFallback() {
  return (
    <div className="rounded-[14px] border border-current/10 p-5 space-y-3 animate-pulse">
      <div className="h-5 w-44 rounded-md bg-current/10" />
      <div className="h-24 w-full rounded-[10px] bg-current/[0.06]" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="h-20 rounded-[10px] bg-current/[0.06]" />
        <div className="h-20 rounded-[10px] bg-current/[0.06]" />
      </div>
    </div>
  );
}

const InboxPanel = dynamic(() => import("./InboxPanel"), {
  loading: AdminPanelFallback,
});
const ProjectsEditor = dynamic(() => import("./ProjectsEditor"), {
  loading: AdminPanelFallback,
});
const CareerServicesEditor = dynamic(() => import("./CareerServicesEditor"), {
  loading: AdminPanelFallback,
});
const StackSocialsEditor = dynamic(() => import("./StackSocialsEditor"), {
  loading: AdminPanelFallback,
});
const DesktopLayoutEditor = dynamic(() => import("./DesktopLayoutEditor"), {
  loading: AdminPanelFallback,
});
const TrashEditor = dynamic(() => import("./TrashEditor"), {
  loading: AdminPanelFallback,
});
const SetupBackupPanel = dynamic(() => import("./SetupBackupPanel"), {
  loading: AdminPanelFallback,
});

type AdminSectionId =
  | "profile"
  | "inbox"
  | "projects"
  | "career"
  | "stack"
  | "desktop"
  | "trash"
  | "setup";

interface AdminShellProps {
  initialContent: PortfolioContent;
  initialSource: "supabase" | "default";
  initialUpdatedAt: string | null;
  initialMessages: ContactMessage[];
  initialMessagesTableReady: boolean;
  initialMessagesError?: string;
  initialEmailProvider: EmailProviderType;
  supabasePublicConfigured: boolean;
  supabaseAdminConfigured: boolean;
  supabaseError?: string;
}

interface ToastState {
  id: number;
  type: "success" | "error";
  message: string;
  closing?: boolean;
}

export default function AdminShell({
  initialContent,
  initialSource,
  initialUpdatedAt,
  initialMessages,
  initialMessagesTableReady,
  initialMessagesError,
  initialEmailProvider,
  supabasePublicConfigured,
  supabaseAdminConfigured,
  supabaseError,
}: AdminShellProps) {
  const router = useRouter();
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [section, setSection] = useState<AdminSectionId>("profile");
  const [content, setContent] = useState<PortfolioContent>(initialContent);
  const [savedSnapshot, setSavedSnapshot] = useState<string>(() =>
    JSON.stringify(initialContent)
  );
  const [source, setSource] = useState<"supabase" | "default">(initialSource);
  const [updatedAt, setUpdatedAt] = useState<string | null>(initialUpdatedAt);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [messagesTableReady, setMessagesTableReady] = useState<boolean>(
    initialMessagesTableReady
  );
  const [messagesError, setMessagesError] = useState<string | undefined>(
    initialMessagesError
  );
  const [emailProvider, setEmailProvider] =
    useState<EmailProviderType>(initialEmailProvider);
  const [saving, setSaving] = useState(false);
  const [focusDesktopProjectId, setFocusDesktopProjectId] = useState<
    string | null
  >(null);
  const [mobileNavPhase, setMobileNavPhase] = useState<"closed" | "open" | "closing">("closed");
  const drawerTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const toastExitTimerRef = useRef<number | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const mobileNavOpen = mobileNavPhase === "open";
  const mobileNavMounted = mobileNavPhase !== "closed";

  const openMobileNav = useCallback(() => {
    if (drawerTimerRef.current) {
      window.clearTimeout(drawerTimerRef.current);
      drawerTimerRef.current = null;
    }
    setMobileNavPhase("open");
  }, []);

  const closeMobileNav = useCallback(() => {
    if (drawerTimerRef.current) {
      window.clearTimeout(drawerTimerRef.current);
      drawerTimerRef.current = null;
    }
    setMobileNavPhase((curr) => {
      if (curr === "closed") return curr;
      drawerTimerRef.current = window.setTimeout(() => {
        setMobileNavPhase("closed");
        drawerTimerRef.current = null;
      }, 170);
      return "closing";
    });
  }, []);

  useEffect(() => {
    return () => {
      if (drawerTimerRef.current) window.clearTimeout(drawerTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (toastExitTimerRef.current)
        window.clearTimeout(toastExitTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMobileNav();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileNavOpen, closeMobileNav]);

  const unreadMessagesCount = messages.filter((m) => !m.is_read).length;
  const isDirty = JSON.stringify(content) !== savedSnapshot;
  const isDark = theme === "dark";

  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isDirty]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    if (toastExitTimerRef.current) {
      window.clearTimeout(toastExitTimerRef.current);
      toastExitTimerRef.current = null;
    }
    setToast((curr) => (curr ? { ...curr, closing: true } : null));
    toastExitTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastExitTimerRef.current = null;
    }, 150);
  }, []);

  const notify = useCallback(
    (type: "success" | "error", message: string) => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
      }
      if (toastExitTimerRef.current) {
        window.clearTimeout(toastExitTimerRef.current);
        toastExitTimerRef.current = null;
      }
      const id = Date.now();
      setToast({ id, type, message, closing: false });
      toastTimerRef.current = window.setTimeout(() => {
        setToast((curr) =>
          curr?.id === id ? { ...curr, closing: true } : curr
        );
        toastExitTimerRef.current = window.setTimeout(() => {
          setToast((curr) => (curr?.id === id ? null : curr));
          toastExitTimerRef.current = null;
        }, 150);
      }, 4000);
    },
    []
  );

  const handleSave = useCallback(async () => {
    if (saving) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        content?: PortfolioContent;
        updatedAt?: string;
        error?: string;
      };

      if (!res.ok || !json.ok || !json.content) {
        notify("error", json.error || "Gagal menyimpan perubahan.");
        return;
      }

      setContent(json.content);
      setSavedSnapshot(JSON.stringify(json.content));
      setSource("supabase");
      setUpdatedAt(json.updatedAt ?? new Date().toISOString());
      notify("success", "Perubahan tersimpan dan langsung live di portfolio!");
    } catch {
      notify("error", "Kesalahan jaringan saat menyimpan perubahan.");
    } finally {
      setSaving(false);
    }
  }, [content, notify, saving]);

  // Ctrl+S / Cmd+S shortcut to save
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        void handleSave();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSave]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const handleDiscardDraft = useCallback(() => {
    try {
      const restored = JSON.parse(savedSnapshot) as PortfolioContent;
      setContent(restored);
      notify("success", "Draft perubahan dibatalkan dan dikembalikan ke versi tersimpan.");
    } catch {
      notify("error", "Gagal mengembalikan draft tersimpan.");
    }
  }, [savedSnapshot, notify]);

  const navGroups: {
    groupLabel: string;
    items: {
      id: AdminSectionId;
      label: string;
      subtitle: string;
      icon: React.ReactNode;
      badge?: string | number;
      badgeHighlight?: boolean;
      swatch: string;
    }[];
  }[] = [
    {
      groupLabel: "Utama",
      items: [
        {
          id: "profile",
          label: "Profil & CV",
          subtitle: "Foto portrait, bio, dokumen Resume.pdf, dan integrasi",
          icon: <UserCircle2 size={14} />,
          swatch: "bg-[#007AFF]",
        },
        {
          id: "projects",
          label: "Projects",
          subtitle: "Kelola case study, galeri multi-foto, dan pin Desktop",
          icon: <FolderKanban size={14} />,
          badge: content.projects.length,
          swatch: "bg-[#5856D6]",
        },
        {
          id: "desktop",
          label: "Layout Desktop",
          subtitle: "Seret pin untuk mengatur posisi icon di layar utama Desktop",
          icon: <LayoutGrid size={14} />,
          badge: content.desktopItems.length,
          swatch: "bg-[#0EA5E9]",
        },
      ],
    },
    {
      groupLabel: "Portofolio & Pesan",
      items: [
        {
          id: "inbox",
          label: "Inbox Pesan",
          subtitle: "Pesan masuk dari formulir Mail Me",
          icon: <Mail size={14} />,
          badge:
            unreadMessagesCount > 0
              ? unreadMessagesCount
              : messages.length > 0
                ? messages.length
                : !messagesTableReady
                  ? "!"
                  : undefined,
          badgeHighlight: unreadMessagesCount > 0,
          swatch: "bg-[#FF2D55]",
        },
        {
          id: "career",
          label: "Layanan & Karir",
          subtitle: "Services, riwayat pengalaman kerja, dan pendidikan",
          icon: <Briefcase size={14} />,
          badge:
            content.profile.services.length +
            content.profile.experience.length +
            content.profile.education.length,
          swatch: "bg-[#34C759]",
        },
        {
          id: "stack",
          label: "Tech Stack & Sosial",
          subtitle: "Daftar tools keahlian dan tautan profil sosial media",
          icon: <Layers size={14} />,
          badge: content.stackTools.length + content.socialChannels.length,
          swatch: "bg-[#FF9500]",
        },
        {
          id: "trash",
          label: "Bin of Ideas",
          subtitle: "Direktori referensi website & inspirasi desain",
          icon: <Trash2 size={14} />,
          badge: content.trashIdeas.length,
          swatch: "bg-[#FF3B30]",
        },
      ],
    },
    {
      groupLabel: "Sistem",
      items: [
        {
          id: "setup",
          label: "Setup & Backup",
          subtitle: "Status Supabase, ekspor/impor JSON, dan skema SQL",
          icon: <Database size={14} />,
          badge: supabaseAdminConfigured ? undefined : "!",
          swatch: "bg-[#636366]",
        },
      ],
    },
  ];

  const allNavItems = navGroups.flatMap((g) => g.items);
  const activeNav = allNavItems.find((n) => n.id === section) ?? allNavItems[0];

  const selectSection = useCallback(
    (nextId: AdminSectionId) => {
      if (nextId !== "desktop") {
        setFocusDesktopProjectId(null);
      }
      setSection(nextId);
      closeMobileNav();
      window.scrollTo({ top: 0 });
    },
    [closeMobileNav]
  );

  const renderSidebarNav = () => (
    <div className="flex flex-col h-full">
      {/* Owner Card */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-full overflow-hidden ring-2 flex-shrink-0 ${
            isDark
              ? "ring-white/15 bg-gradient-to-b from-[#2A2F3D] to-[#181B23]"
              : "ring-slate-900/10 bg-gradient-to-b from-[#E6E9F0] to-[#CBD1DC]"
          }`}
        >
          <img
            src={content.profile.portrait}
            alt={content.profile.name}
            className="w-full h-full object-cover object-[50%_24%]"
          />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-bold tracking-[-0.015em] truncate">
            {content.profile.name}
          </p>
          <p
            className={`text-[11px] truncate ${
              isDark ? "text-slate-400" : "text-[#636366]"
            }`}
          >
            Backoffice CMS
          </p>
        </div>
      </div>

      {/* Grouped Navigation Items */}
      <nav
        aria-label="Menu Backoffice"
        className="flex-1 px-2.5 pb-3 space-y-3.5 overflow-y-auto os-scroll"
      >
        {navGroups.map((group) => (
          <div key={group.groupLabel} className="space-y-0.5">
            <p
              className={`px-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] ${
                isDark ? "text-slate-500" : "text-[#8E8E93]"
              }`}
            >
              {group.groupLabel}
            </p>
            {group.items.map((item) => {
              const active = item.id === section;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => selectSection(item.id)}
                  className={`os-focus w-full min-h-[36px] px-2.5 py-1.5 rounded-[10px] flex items-center justify-between gap-2 text-[13px] transition-[background-color,color,transform] duration-150 active:scale-[0.98] cursor-pointer ${
                    active
                      ? "bg-[#007AFF] text-white font-semibold shadow-[0_1px_3px_rgba(0,122,255,0.3)]"
                      : isDark
                        ? "text-slate-200 hover:bg-white/[0.07]"
                        : "text-[#1D1D1F] hover:bg-slate-900/[0.05]"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className={`w-[22px] h-[22px] rounded-[6px] flex items-center justify-center text-white flex-shrink-0 ${
                        active ? "bg-white/22" : item.swatch
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-full tabular-nums ${
                        item.badge === "!"
                          ? "bg-amber-500 text-white"
                          : item.badgeHighlight && !active
                            ? "bg-[#FF3B30] text-white"
                            : active
                              ? "bg-white/22 text-white"
                              : isDark
                                ? "bg-white/10 text-slate-300"
                                : "bg-slate-900/[0.06] text-[#52525B]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom Footer Actions */}
      <div
        className={`p-3 border-t space-y-1.5 ${
          isDark ? "border-white/[0.08]" : "border-slate-900/[0.07]"
        }`}
      >
        <Link
          href="/"
          target="_blank"
          className={`${adminBtnClass("secondary", theme, true)} w-full`}
        >
          <span>Lihat Portfolio Live</span>
          <ExternalLink size={12} aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className={`${adminBtnClass("ghost", theme, true)} w-full`}
        >
          <LogOut size={13} aria-hidden="true" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-200 ${
        isDark
          ? "bg-[#121318] text-[#F5F5F7]"
          : "bg-[#F2F2F7] text-[#1D1D1F]"
      }`}
    >
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside
          className={`hidden md:flex md:flex-col w-[240px] lg:w-[252px] flex-shrink-0 border-r sticky top-0 h-screen ${
            isDark
              ? "bg-[#181920] border-white/[0.08]"
              : "bg-[#EBEBF0]/85 border-black/[0.08]"
          }`}
        >
          {renderSidebarNav()}
        </aside>

        {/* Mobile Drawer Sidebar with smooth enter & exit */}
        {mobileNavMounted && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              aria-hidden="true"
              className={`fixed inset-0 bg-slate-950/50 backdrop-blur-xs ${
                mobileNavPhase === "closing"
                  ? "mobile-backdrop-exit pointer-events-none"
                  : "mobile-backdrop-enter"
              }`}
              onClick={closeMobileNav}
            />
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="Navigasi Backoffice"
              className={`relative z-10 w-[264px] max-w-[82vw] h-full border-r ${
                mobileNavPhase === "closing"
                  ? "mobile-drawer-exit pointer-events-none"
                  : "mobile-drawer-enter"
              } ${
                isDark
                  ? "bg-[#181920] border-white/10 shadow-[0_24px_56px_-12px_rgba(2,6,23,0.68),0_8px_20px_-6px_rgba(2,6,23,0.45)]"
                  : "bg-[#F5F5F7] border-slate-900/10 shadow-[0_24px_52px_-12px_rgba(15,23,42,0.22),0_8px_18px_-6px_rgba(15,23,42,0.1)]"
              }`}
            >
              <button
                type="button"
                aria-label="Tutup menu"
                onClick={closeMobileNav}
                className={`os-focus absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-lg transition-[background-color,transform] duration-150 active:scale-[0.95] cursor-pointer ${
                  isDark ? "hover:bg-white/10" : "hover:bg-slate-900/10"
                }`}
              >
                <X size={16} aria-hidden="true" />
              </button>
              {renderSidebarNav()}
            </aside>
          </div>
        )}

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Sticky macOS System Settings Top Bar */}
          <header
            className={`sticky top-0 z-30 min-h-[60px] px-4 sm:px-6 lg:px-8 py-2 border-b backdrop-blur-2xl flex items-center justify-between gap-3 ${
              isDark
                ? "bg-[#121318]/88 border-white/[0.08]"
                : "bg-[#F5F5F7]/88 border-slate-900/[0.07]"
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                aria-label="Buka navigasi"
                onClick={openMobileNav}
                className={`os-focus md:hidden w-9 h-9 flex items-center justify-center rounded-lg transition-[background-color,transform] duration-150 active:scale-[0.95] cursor-pointer flex-shrink-0 ${
                  isDark ? "hover:bg-white/10" : "hover:bg-slate-900/10"
                }`}
              >
                <Menu size={18} aria-hidden="true" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-[15.5px] font-bold tracking-[-0.02em] truncate">
                    {activeNav.label}
                  </h1>
                  <span
                    className={`hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-semibold flex-shrink-0 ${
                      isDirty
                        ? isDark
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-amber-100 text-amber-800"
                        : isDark
                          ? "bg-emerald-500/16 text-emerald-300"
                          : "bg-emerald-100/80 text-emerald-800"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isDirty ? "bg-amber-500" : "bg-[#34C759]"
                      }`}
                    />
                    {isDirty ? "Belum disimpan" : "Tersimpan"}
                  </span>
                </div>
                <p
                  className={`hidden sm:block text-[11.5px] truncate ${
                    isDark ? "text-slate-400" : "text-[#636366]"
                  }`}
                >
                  {activeNav.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                aria-label={isDark ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
                className={adminBtnClass("ghost", theme, true)}
              >
                {isDark ? (
                  <Sun size={15} aria-hidden="true" />
                ) : (
                  <Moon size={15} aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className={`${adminBtnClass("primary", theme)} relative`}
                title="Simpan semua perubahan (Ctrl+S)"
              >
                {saving ? (
                  <>
                    <Loader2 size={14} aria-hidden="true" className="animate-spin" />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <>
                    {isDirty && (
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-amber-300 sm:hidden flex-shrink-0"
                      />
                    )}
                    <Save size={14} aria-hidden="true" />
                    <span className="sm:hidden">Simpan</span>
                    <span className="hidden sm:inline">Simpan Perubahan</span>
                  </>
                )}
              </button>
            </div>
          </header>

          {/* Content Container */}
          <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 pb-24 space-y-5">
            {/* Inline Supabase Setup Banner when env vars aren't connected yet */}
            {!supabaseAdminConfigured && section !== "setup" && (
              <div
                className={`rounded-[13px] border p-3.5 flex items-center justify-between gap-3 flex-wrap ${
                  isDark
                    ? "bg-amber-500/12 border-amber-400/30 text-amber-200"
                    : "bg-amber-50 border-amber-200 text-amber-950"
                }`}
              >
                <div className="flex items-center gap-2.5 text-[12.5px]">
                  <AlertTriangle
                    size={16}
                    className="text-amber-500 flex-shrink-0"
                  />
                  <span>
                    <strong>Supabase belum terhubung.</strong> Anda tetap bisa
                    mengedit draft &amp; export JSON, lalu hubungkan Supabase
                    agar tombol Simpan langsung live.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSection("setup")}
                  className={adminBtnClass("secondary", theme, true)}
                >
                  Lihat Panduan Setup
                </button>
              </div>
            )}

            {section === "profile" && (
              <ProfileEditor
                profile={content.profile}
                onChange={(profile) =>
                  setContent((prev) => ({ ...prev, profile }))
                }
                theme={theme}
                supabaseReady={supabaseAdminConfigured}
                onNotify={notify}
              />
            )}

            {section === "inbox" && (
              <InboxPanel
                messages={messages}
                tableReady={messagesTableReady}
                inboxError={messagesError}
                emailProvider={emailProvider}
                theme={theme}
                onMessagesChange={(next, meta) => {
                  setMessages(next);
                  if (meta?.tableReady !== undefined) {
                    setMessagesTableReady(meta.tableReady);
                  }
                  if (meta && "error" in meta) {
                    setMessagesError(meta.error);
                  }
                  if (meta?.emailProvider) {
                    setEmailProvider(meta.emailProvider);
                  }
                }}
                onOpenSetup={() => setSection("setup")}
                onNotify={notify}
              />
            )}

            {section === "projects" && (
              <ProjectsEditor
                projects={content.projects}
                desktopItems={content.desktopItems}
                onChange={(projects, desktopItems) =>
                  setContent((prev) => ({
                    ...prev,
                    projects,
                    ...(desktopItems !== undefined ? { desktopItems } : {}),
                  }))
                }
                onOpenDesktopLayout={(projectId) => {
                  setFocusDesktopProjectId(projectId);
                  setSection("desktop");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                theme={theme}
                supabaseReady={supabaseAdminConfigured}
                onNotify={notify}
              />
            )}

            {section === "career" && (
              <CareerServicesEditor
                profile={content.profile}
                onChange={(profile) =>
                  setContent((prev) => ({ ...prev, profile }))
                }
                theme={theme}
              />
            )}

            {section === "stack" && (
              <StackSocialsEditor
                stackTools={content.stackTools}
                socialChannels={content.socialChannels}
                onChangeStack={(stackTools) =>
                  setContent((prev) => ({ ...prev, stackTools }))
                }
                onChangeSocials={(socialChannels) =>
                  setContent((prev) => {
                    const findHref = (id: string, fallback: string) =>
                      socialChannels.find(
                        (c) =>
                          c.id.toLowerCase() === id ||
                          c.icon.toLowerCase() === id
                      )?.href || fallback;

                    return {
                      ...prev,
                      socialChannels,
                      profile: {
                        ...prev.profile,
                        socials: {
                          linkedin: findHref(
                            "linkedin",
                            prev.profile.socials.linkedin
                          ),
                          dribbble: findHref(
                            "dribbble",
                            prev.profile.socials.dribbble
                          ),
                          instagram: findHref(
                            "instagram",
                            prev.profile.socials.instagram
                          ),
                          framer: findHref(
                            "framer",
                            prev.profile.socials.framer
                          ),
                        },
                      },
                    };
                  })
                }
                theme={theme}
              />
            )}

            {section === "desktop" && (
              <DesktopLayoutEditor
                key={focusDesktopProjectId ?? "desktop-default"}
                desktopItems={content.desktopItems}
                projects={content.projects}
                portrait={content.profile.portrait}
                initialProjectId={focusDesktopProjectId}
                onChange={(desktopItems) =>
                  setContent((prev) => ({ ...prev, desktopItems }))
                }
                theme={theme}
                onNotify={notify}
              />
            )}

            {section === "trash" && (
              <TrashEditor
                trashIdeas={content.trashIdeas}
                onChange={(trashIdeas) =>
                  setContent((prev) => ({ ...prev, trashIdeas }))
                }
                theme={theme}
                supabaseReady={supabaseAdminConfigured}
                onNotify={notify}
              />
            )}

            {section === "setup" && (
              <SetupBackupPanel
                content={content}
                source={source}
                updatedAt={updatedAt}
                supabasePublicConfigured={supabasePublicConfigured}
                supabaseAdminConfigured={supabaseAdminConfigured}
                supabaseError={supabaseError}
                messagesTableReady={messagesTableReady}
                emailProvider={emailProvider}
                theme={theme}
                onImportDraft={(parsed) => setContent(parsed)}
                onSeedComplete={(saved, ts) => {
                  setContent(saved);
                  setSavedSnapshot(JSON.stringify(saved));
                  setSource("supabase");
                  setUpdatedAt(ts);
                }}
                onNotify={notify}
              />
            )}
          </main>
        </div>
      </div>

      {/* Floating Unsaved Changes Action Bar */}
      {isDirty && (
        <div
          role="region"
          aria-label="Perubahan belum disimpan"
          className={`fixed bottom-4 left-4 right-4 md:left-[calc(252px+1.5rem)] md:right-6 z-40 mx-auto max-w-xl rounded-[14px] px-3.5 py-2.5 border backdrop-blur-2xl flex items-center justify-between gap-3 admin-toast-enter ${
            isDark
              ? "bg-[#1C1E26]/95 border-amber-400/30 text-slate-100 shadow-[0_14px_34px_-8px_rgba(2,6,23,0.75)]"
              : "bg-white/95 border-slate-900/12 text-[#1D1D1F] shadow-[0_1px_2px_rgba(15,23,42,0.06),0_14px_34px_-8px_rgba(15,23,42,0.18)]"
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0"
            />
            <span className="text-[12.5px] font-semibold truncate">
              Ada perubahan belum disimpan
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              disabled={saving}
              onClick={handleDiscardDraft}
              className={adminBtnClass("ghost", theme, true)}
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span>Batalkan</span>
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className={adminBtnClass("primary", theme, true)}
            >
              {saving ? (
                <Loader2 size={12} aria-hidden="true" className="animate-spin" />
              ) : (
                <Save size={12} aria-hidden="true" />
              )}
              <span>Simpan</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating macOS Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed ${isDirty ? "bottom-20" : "bottom-5"} right-4 left-4 sm:left-auto sm:right-5 z-50 sm:max-w-sm rounded-[14px] pl-3.5 pr-2 py-2.5 border backdrop-blur-2xl flex items-center justify-between gap-2.5 text-[12.5px] font-medium ${
            toast.closing
              ? "admin-toast-exit pointer-events-none"
              : "admin-toast-enter"
          } ${
            toast.type === "success"
              ? isDark
                ? "bg-[#1C2320]/95 border-emerald-500/35 text-emerald-200 shadow-[0_12px_32px_-8px_rgba(2,6,23,0.75)]"
                : "bg-white/95 border-emerald-500/30 text-emerald-900 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_12px_28px_-8px_rgba(15,23,42,0.18)]"
              : isDark
                ? "bg-[#2A1C20]/95 border-rose-500/35 text-rose-200 shadow-[0_12px_32px_-8px_rgba(2,6,23,0.75)]"
                : "bg-white/95 border-rose-500/30 text-rose-900 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_12px_28px_-8px_rgba(15,23,42,0.18)]"
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {toast.type === "success" ? (
              <CheckCircle2
                size={16}
                aria-hidden="true"
                className="text-[#34C759] flex-shrink-0"
              />
            ) : (
              <AlertTriangle
                size={16}
                aria-hidden="true"
                className="text-rose-500 flex-shrink-0"
              />
            )}
            <span className="leading-snug text-pretty">{toast.message}</span>
          </div>
          <button
            type="button"
            aria-label="Tutup notifikasi"
            onClick={dismissToast}
            className={`os-focus w-7 h-7 rounded-[8px] flex items-center justify-center flex-shrink-0 opacity-70 hover:opacity-100 cursor-pointer transition-[background-color,opacity,transform] duration-150 active:scale-[0.92] ${
              isDark ? "hover:bg-white/10" : "hover:bg-slate-900/8"
            }`}
          >
            <X size={13} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
