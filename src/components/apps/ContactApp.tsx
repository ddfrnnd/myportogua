"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Send,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { ThemeMode } from "@/types/os";
import { WindowTabBar, windowButtonClass } from "@/components/os/WindowUI";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface ContactAppProps {
  theme: ThemeMode;
}

type ContactTab = "compose" | "socials";
const SCOPES = [
  "Web Design",
  "Mobile App",
  "Android App",
  "Design System",
  "Collaboration",
];

export default function ContactApp({ theme }: ContactAppProps) {
  const { profile, socialChannels } = usePortfolio();
  const [tab, setTab] = useState<ContactTab>("compose");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("Web Design");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const isDark = theme === "dark";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setSubmitError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setSubmitError("Please enter a valid email address.");
      return;
    }
    if (cleanMessage.length < 5) {
      setSubmitError("Please write a short project brief (at least 5 characters).");
      return;
    }

    setSending(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          scope,
          message: cleanMessage,
          website,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setSubmitError(
          json.error || "Failed to send message. Please try again."
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Network error while sending your message. Please check your connection and try again."
      );
    } finally {
      setSending(false);
    }
  };

  const handleCopyLinkedIn = async () => {
    try {
      await navigator.clipboard.writeText(profile.socials.linkedin);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      {/* Pill Tabs */}
      <WindowTabBar
        tabs={[
          { id: "compose", label: "New Message" },
          { id: "socials", label: "Direct Channels" },
        ]}
        activeTab={tab}
        onSelect={setTab}
        theme={theme}
        layoutGroupId="contact"
      />

      {/* Inset Rounded Mail Viewport (concentric with 20px window) */}
      <div className="flex-1 min-h-0 px-2.5 pb-2.5 flex flex-col">
        <div
          className={`flex-1 min-h-0 rounded-[10px] overflow-y-auto overscroll-y-contain touch-pan-y os-scroll border p-4 @3xl:p-6 ${
            isDark
              ? "bg-[#15161B] border-white/[0.08]"
              : "bg-[#F5F5F7] border-black/[0.06]"
          }`}
        >
          {tab === "socials" ? (
            <div className="max-w-4xl mx-auto w-full space-y-3">
              <p
                className={`text-[12.5px] ${
                  isDark ? "text-slate-300" : "text-[#48484A]"
                }`}
              >
                Reach out directly on any platform below — usually replies within 24 hours (WIB).
              </p>
              <div className="grid grid-cols-1 @2xl:grid-cols-2 gap-2.5 @4xl:gap-3">
                {socialChannels.map((ch) => (
                  <a
                    key={ch.id}
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`os-focus p-3.5 rounded-[10px] border flex items-center justify-between gap-3 transition-[border-color,transform] duration-150 active:scale-[0.99] ${
                      isDark
                        ? "bg-[#1C1D24] border-white/[0.08] hover:border-white/20"
                        : "bg-white border-black/[0.06] hover:border-black/20"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <BrandLogo
                        icon={ch.icon}
                        name={ch.label}
                        size={34}
                        theme={theme}
                        accent={ch.accent}
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold">{ch.label}</p>
                        <p
                          className={`text-[11.5px] truncate ${
                            isDark ? "text-slate-400" : "text-[#636366]"
                          }`}
                        >
                          {ch.handle}
                        </p>
                      </div>
                    </div>
                    <span className="text-[12px] font-semibold text-[#007AFF]">
                      Open
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ) : submitted ? (
            <div className="h-full min-h-[240px] flex flex-col items-center justify-center text-center space-y-3 max-w-sm mx-auto">
              <div className="w-12 h-12 rounded-2xl bg-[#34C759]/15 text-[#34C759] flex items-center justify-center">
                <CheckCircle2 size={26} />
              </div>
              <h3 className="text-[17px] font-bold tracking-[-0.02em]">
                Message sent!
              </h3>
              <p
                className={`text-[13px] leading-relaxed ${
                  isDark ? "text-slate-300" : "text-[#48484A]"
                }`}
              >
                Thanks, <span className="font-semibold">{name}</span>. Your{" "}
                <span className="font-semibold">{scope}</span> inquiry has been
                delivered to <span className="font-semibold">{profile.shortName}</span>.
                Usually replies within 24 hours (WIB).
              </p>
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSubmitError(null);
                    setMessage("");
                  }}
                  className={windowButtonClass("secondary", theme)}
                >
                  Write Another
                </button>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={windowButtonClass("primary", theme)}
                >
                  Message on LinkedIn
                </a>
              </div>
            </div>
          ) : (
            <form
              id="contact-mail-form"
              onSubmit={handleSubmit}
              className="max-w-3xl mx-auto w-full space-y-3.5"
            >
              {/* Hidden honeypot field against automated spam */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className={`rounded-[10px] border px-3 py-2.5 flex items-start gap-2 text-[12px] leading-snug ${
                    isDark
                      ? "bg-rose-500/12 border-rose-500/30 text-rose-200"
                      : "bg-rose-50 border-rose-200 text-rose-800"
                  }`}
                >
                  <AlertCircle
                    size={15}
                    className="text-rose-500 flex-shrink-0 mt-0.5"
                  />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 @lg:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label
                    htmlFor="contact-name"
                    className={`block text-[11.5px] font-semibold ${
                      isDark ? "text-slate-300" : "text-[#3A3A3C]"
                    }`}
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    disabled={sending}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Pratama"
                    className={`os-focus w-full px-3 py-2 rounded-[8px] text-[16px] lg:text-[13px] border outline-none transition-colors ${
                      isDark
                        ? "bg-[#1C1D24] border-white/10 text-white placeholder:text-slate-500 focus:border-[#007AFF]"
                        : "bg-white border-black/10 text-[#1D1D1F] placeholder:text-slate-400 focus:border-[#007AFF]"
                    }`}
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="contact-email"
                    className={`block text-[11.5px] font-semibold ${
                      isDark ? "text-slate-300" : "text-[#3A3A3C]"
                    }`}
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    disabled={sending}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@studio.com"
                    className={`os-focus w-full px-3 py-2 rounded-[8px] text-[16px] lg:text-[13px] border outline-none transition-colors ${
                      isDark
                        ? "bg-[#1C1D24] border-white/10 text-white placeholder:text-slate-500 focus:border-[#007AFF]"
                        : "bg-white border-black/10 text-[#1D1D1F] placeholder:text-slate-400 focus:border-[#007AFF]"
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span
                  className={`block text-[11.5px] font-semibold ${
                    isDark ? "text-slate-300" : "text-[#3A3A3C]"
                  }`}
                >
                  Project Topic
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SCOPES.map((item) => {
                    const active = scope === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setScope(item)}
                        className={`os-focus px-3 min-h-[34px] py-1 rounded-full text-[12px] lg:text-[11.5px] font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] cursor-pointer ${
                          active
                            ? "bg-[#007AFF] text-white"
                            : isDark
                              ? "bg-[#22242C] text-slate-300 hover:bg-white/12"
                              : "bg-white text-[#3A3A3C] ring-1 ring-black/8 hover:bg-[#EAEAEF]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="contact-message"
                  className={`block text-[11.5px] font-semibold ${
                    isDark ? "text-slate-300" : "text-[#3A3A3C]"
                  }`}
                >
                  Project Brief
                </label>
                <textarea
                  id="contact-message"
                  required
                  disabled={sending}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you're building, timeline, and goals..."
                  className={`os-focus w-full px-3 py-2 rounded-[8px] text-[16px] lg:text-[13px] border outline-none resize-none transition-colors ${
                    isDark
                      ? "bg-[#1C1D24] border-white/10 text-white placeholder:text-slate-500 focus:border-[#007AFF]"
                      : "bg-white border-black/10 text-[#1D1D1F] placeholder:text-slate-400 focus:border-[#007AFF]"
                  }`}
                />
              </div>
            </form>
          )}
        </div>

        {/* Bottom-Right Action Bar */}
        <div className="pt-2.5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={handleCopyLinkedIn}
            className={windowButtonClass("secondary", theme)}
          >
            {copiedLink ? (
              <>
                <Check size={14} className="text-[#34C759]" />
                <span>Copied LinkedIn</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>Copy LinkedIn</span>
              </>
            )}
          </button>
          {tab === "compose" && !submitted ? (
            <button
              type="submit"
              form="contact-mail-form"
              disabled={sending}
              className={`${windowButtonClass("primary", theme)} disabled:opacity-60 disabled:cursor-not-allowed`}
            >
              {sending ? (
                <>
                  <Loader2 size={13} className="animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send size={13} />
                  <span>Send Message</span>
                </>
              )}
            </button>
          ) : (
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={windowButtonClass("primary", theme)}
            >
              Open LinkedIn
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
