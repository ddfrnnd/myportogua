"use client";

import React, { useCallback, useEffect, useState } from "react";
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
import InboxPanel from "./InboxPanel";
import ProfileEditor from "./ProfileEditor";
import ProjectsEditor from "./ProjectsEditor";
import CareerServicesEditor from "./CareerServicesEditor";
import StackSocialsEditor from "./StackSocialsEditor";
import DesktopLayoutEditor from "./DesktopLayoutEditor";
import TrashEditor from "./TrashEditor";
import SetupBackupPanel from "./SetupBackupPanel";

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
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const unreadMessagesCount = messages.filter((m) => !m.is_read).length;
  const isDirty = JSON.stringify(content) !== savedSnapshot;
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const notify = useCallback((type: "success" | "error", message: string) => {
    const id = Date.now();
    setToast({ id, type, message });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 4200);
  }, []);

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

  const navItems: {
    id: AdminSectionId;
    label: string;
    icon: React.ReactNode;
    badge?: string | number;
    badgeHighlight?: boolean;
    swatch: string;
  }[] = [
    {
      id: "profile",
      label: "Profil & Bio",
      icon: <UserCircle2 size={15} />,
      swatch: "bg-[#007AFF]",
    },
    {
      id: "inbox",
      label: "Inbox Pesan",
      icon: <Mail size={15} />,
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
      id: "projects",
      label: "Projects",
      icon: <FolderKanban size={15} />,
      badge: content.projects.length,
      swatch: "bg-[#5856D6]",
    },
    {
      id: "career",
      label: "Layanan & Karir",
      icon: <Briefcase size={15} />,
      badge:
        content.profile.services.length + content.profile.experience.length,
      swatch: "bg-[#34C759]",
    },
    {
      id: "stack",
      label: "Tech Stack & Sosial",
      icon: <Layers size={15} />,
      badge: content.stackTools.length,
      swatch: "bg-[#FF9500]",
    },
    {
      id: "desktop",
      label: "Layout Desktop",
      icon: <LayoutGrid size={15} />,
      badge: content.desktopItems.length,
      swatch: "bg-[#0EA5E9]",
    },
    {
      id: "trash",
      label: "Bin of Ideas",
      icon: <Trash2 size={15} />,
      badge: content.trashIdeas.length,
      swatch: "bg-[#FF3B30]",
    },
    {
      id: "setup",
      label: "Setup & Backup",
      icon: <Database size={15} />,
      badge: supabaseAdminConfigured ? undefined : "!",
      swatch: "bg-[#636366]",
    },
  ];

  const activeNav = navItems.find((n) => n.id === section) ?? navItems[0];

  const renderSidebarNav = () => (
    <div className="flex flex-col h-full">
      {/* Owner Card */}
      <div className="p-4 flex items-center gap-3">
        <div
          className={`w-11 h-11 rounded-full overflow-hidden ring-2 flex-shrink-0 ${
            isDark
              ? "ring-white/15 bg-gradient-to-b from-[#2A2F3D] to-[#181B23]"
              : "ring-black/10 bg-gradient-to-b from-[#E6E9F0] to-[#CBD1DC]"
          }`}
        >
          <img
            src={content.profile.portrait}
            alt={content.profile.name}
            className="w-full h-full object-cover object-[50%_24%]"
          />
        </div>
        <div className="min-w-0">
          <p className="text-[13.5px] font-bold tracking-[-0.015em] truncate">
            {content.profile.name}
          </p>
          <p
            className={`text-[11px] truncate ${
              isDark ? "text-slate-400" : "text-[#636366]"
            }`}
          >
            Portfolio Admin
          </p>
        </div>
      </div>

      {/* Navigation Items */}
      <nav aria-label="Menu Backoffice" className="flex-1 px-2.5 space-y-1 overflow-y-auto os-scroll">
        {navItems.map((item) => {
          const active = item.id === section;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSection(item.id);
                setMobileNavOpen(false);
              }}
              className={`os-focus w-full px-2.5 py-2 rounded-[10px] flex items-center justify-between gap-2 text-[13px] transition-colors cursor-pointer ${
                active
                  ? "bg-[#007AFF] text-white font-semibold shadow-sm"
                  : isDark
                    ? "text-slate-200 hover:bg-white/[0.07]"
                    : "text-[#1D1D1F] hover:bg-black/[0.05]"
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-6 h-6 rounded-[7px] flex items-center justify-center text-white flex-shrink-0 ${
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
                            : "bg-black/[0.07] text-[#52525B]"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Footer Actions */}
      <div
        className={`p-3 border-t space-y-2 ${
          isDark ? "border-white/[0.08]" : "border-black/[0.07]"
        }`}
      >
        <Link
          href="/"
          target="_blank"
          className={`${adminBtnClass("secondary", theme, true)} w-full`}
        >
          <span>Lihat Desktop Live</span>
          <ExternalLink size={12} />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className={`${adminBtnClass("ghost", theme, true)} w-full`}
        >
          <LogOut size={13} />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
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

        {/* Mobile Drawer Sidebar */}
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              onClick={() => setMobileNavOpen(false)}
            />
            <aside
              className={`relative z-10 w-[264px] max-w-[82vw] h-full border-r shadow-2xl ${
                isDark
                  ? "bg-[#181920] border-white/10"
                  : "bg-[#F5F5F7] border-black/10"
              }`}
            >
              <button
                type="button"
                aria-label="Tutup menu"
                onClick={() => setMobileNavOpen(false)}
                className="absolute top-3.5 right-3 p-1.5 rounded-lg hover:bg-black/10 cursor-pointer"
              >
                <X size={16} />
              </button>
              {renderSidebarNav()}
            </aside>
          </div>
        )}

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Sticky macOS System Settings Top Bar */}
          <header
            className={`sticky top-0 z-30 h-14 px-4 md:px-6 border-b backdrop-blur-2xl flex items-center justify-between gap-3 ${
              isDark
                ? "bg-[#121318]/85 border-white/[0.08]"
                : "bg-[#F2F2F7]/85 border-black/[0.08]"
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                aria-label="Buka navigasi"
                onClick={() => setMobileNavOpen(true)}
                className="md:hidden p-1.5 rounded-lg hover:bg-black/10 cursor-pointer"
              >
                <Menu size={18} />
              </button>
              <h1 className="text-[16px] font-bold tracking-[-0.02em] truncate">
                {activeNav.label}
              </h1>
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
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

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                aria-label="Ganti tema tampilan"
                className={adminBtnClass("ghost", theme, true)}
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className={adminBtnClass("primary", theme)}
                title="Simpan semua perubahan (Ctrl+S)"
              >
                {saving ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <>
                    <Save size={14} />
                    <span>Simpan Perubahan</span>
                  </>
                )}
              </button>
            </div>
          </header>

          {/* Content Container */}
          <main className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-6 py-5 space-y-4">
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
                onChange={(projects) =>
                  setContent((prev) => ({ ...prev, projects }))
                }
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
                desktopItems={content.desktopItems}
                projects={content.projects}
                portrait={content.profile.portrait}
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

      {/* Floating macOS Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 max-w-sm rounded-[14px] px-4 py-3 border backdrop-blur-2xl shadow-2xl flex items-center gap-2.5 text-[12.5px] font-medium ${
            toast.type === "success"
              ? isDark
                ? "bg-[#1C2320]/95 border-emerald-500/35 text-emerald-200"
                : "bg-white/95 border-emerald-500/30 text-emerald-900"
              : isDark
                ? "bg-[#2A1C20]/95 border-rose-500/35 text-rose-200"
                : "bg-white/95 border-rose-500/30 text-rose-900"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2
              size={16}
              className="text-[#34C759] flex-shrink-0"
            />
          ) : (
            <AlertTriangle
              size={16}
              className="text-rose-500 flex-shrink-0"
            />
          )}
          <span className="leading-snug">{toast.message}</span>
        </div>
      )}
    </div>
  );
}
