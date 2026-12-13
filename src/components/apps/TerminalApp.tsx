"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE, PROJECTS, STACK_TOOLS } from "@/data/portfolio";
import { AppId, ThemeMode } from "@/types/os";
import { GrasioTabBar, macButtonClass } from "@/components/os/GrasioUI";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BrandIconKey } from "@/lib/svgls";

interface TerminalAppProps {
  theme: ThemeMode;
  onOpenApp: (id: AppId, projectId?: string) => void;
  onToggleTheme: () => void;
  onToggleCat: () => void;
}

type TerminalTab = "shell" | "design" | "engineering" | "notes";

interface HistoryEntry {
  id: number;
  command: string;
  output: string[];
  accent?: "info" | "success" | "error";
  stackChips?: { name: string; icon: BrandIconKey; accent: string }[];
}

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "projects",
  "stack",
  "open heal",
  "neofetch",
  "cat",
  "theme",
];

export default function TerminalApp({
  theme,
  onOpenApp,
  onToggleTheme,
  onToggleCat,
}: TerminalAppProps) {
  const [activeTab, setActiveTab] = useState<TerminalTab>("shell");
  const [showExtraTab, setShowExtraTab] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [cmdBuffer, setCmdBuffer] = useState<string[]>([]);
  const [cmdIndex, setCmdIndex] = useState<number>(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isDark = theme === "dark";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, activeTab]);

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts.slice(1).join(" ");

    setCmdBuffer((prev) => [trimmed, ...prev]);
    setCmdIndex(-1);

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    let output: string[] = [];
    let accent: HistoryEntry["accent"] = "info";
    let stackChips: HistoryEntry["stackChips"];

    switch (cmd) {
      case "help":
      case "/doctor":
        output = [
          "DedeOS Skill & Command Reference:",
          "  whoami        — Profile summary & availability",
          "  projects      — List all 5 featured works",
          "  stack         — List 12 design & engineering tools",
          "  edu           — Education & freelance timeline",
          "  contact       — Open Mail composer & socials",
          "  open <target> — Launch app/project (heal, rembugan, dya, maze, alysa, about, resume, gallery, music, mail)",
          "  theme         — Toggle Light / Dark appearance",
          "  cat           — Toggle desktop pixel cat companion",
          "  neofetch      — System specs",
          "  clear         — Clear terminal buffer",
        ];
        break;
      case "whoami":
      case "about":
        output = [
          `${PROFILE.name} (@${PROFILE.shortName})`,
          `Role     : ${PROFILE.role}`,
          `Location : ${PROFILE.location}`,
          `Status   : ${PROFILE.availability}`,
          `Focus    : ${PROFILE.disciplines.join(" · ")}`,
        ];
        accent = "success";
        break;
      case "projects":
      case "ls":
        output = [
          "Projects in ~/portfolio/projects:",
          ...PROJECTS.map(
            (p, idx) =>
              `  0${idx + 1}. ${p.shortName.padEnd(15)} [${p.category}]  ${p.liveUrl ? `→ ${p.liveUrl}` : "(case study)"}`
          ),
          "Tip: run `open heal` or `open rembugan` to open the project window.",
        ];
        break;
      case "stack":
        output = [
          "Design & Web : Figma, Framer, Canva, HTML 5, CSS 3, Notion",
          "Mobile & Dev : Flutter, Dart, Git & GitHub, Unity (C#), Python (AI/OCR), ChatGPT",
        ];
        stackChips = STACK_TOOLS.map((t) => ({
          name: t.name,
          icon: t.icon,
          accent: t.accent,
        }));
        break;
      case "edu":
      case "experience":
        output = [
          "Experience:",
          ...PROFILE.experience.map((e) => `  • ${e.role} (${e.period})`),
          "Education:",
          ...PROFILE.education.map((e) => `  • ${e.degree} — ${e.institution}`),
        ];
        break;
      case "contact":
        output = [
          `LinkedIn  : ${PROFILE.socials.linkedin}`,
          `Dribbble  : ${PROFILE.socials.dribbble}`,
          `Instagram : ${PROFILE.socials.instagram}`,
          "Opening Mail composer...",
        ];
        accent = "success";
        onOpenApp("contact");
        break;
      case "theme":
        onToggleTheme();
        output = [`Appearance switched to ${isDark ? "Light" : "Dark"} mode.`];
        accent = "success";
        break;
      case "cat":
        onToggleCat();
        output = ["Toggled desktop pixel cat companion."];
        accent = "success";
        break;
      case "neofetch":
        output = [
          "  ____  ____   ___  ____    ",
          " |  _ \\|  _ \\ / _ \\/ ___|   user@ddfrnnd-os",
          " | | | | | | | | | \\___ \\   ---------------",
          " | |_| | |_| | |_| |___) |  OS      : DedeOS 2.6 (macOS Edition)",
          " |____/|____/ \\___/|____/   Host    : Brebes, Indonesia",
          "                            Design  : Figma + Framer",
          "                            Mobile  : Flutter + Dart",
          "                            Status  : Open for freelance & product work",
        ];
        accent = "success";
        break;
      case "open": {
        const target = arg;
        const projMatch = PROJECTS.find(
          (p) =>
            p.id === target ||
            (p.shortName.toLowerCase().startsWith(target) && target.length > 1)
        );
        if (projMatch) {
          onOpenApp("projects", projMatch.id);
          output = [`Opening ${projMatch.title}...`];
          accent = "success";
        } else if (
          [
            "about",
            "projects",
            "resume",
            "gallery",
            "music",
            "contact",
            "trash",
          ].includes(target)
        ) {
          onOpenApp(target as AppId);
          output = [`Launching ${target}.app...`];
          accent = "success";
        } else if (target === "mail") {
          onOpenApp("contact");
          output = ["Launching Mail.app..."];
          accent = "success";
        } else {
          output = [
            `Unknown target '${target || ""}'. Try: open heal, open rembugan, open about, open resume`,
          ];
          accent = "error";
        }
        break;
      }
      default:
        output = [
          `zsh: command not found: ${cmd}. Type \`help\` for available commands.`,
        ];
        accent = "error";
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        command: trimmed,
        output,
        accent,
        stackChips,
      },
    ]);
  };

  const tabs: { id: TerminalTab; label: string }[] = [
    { id: "shell", label: "Interactive Shell" },
    { id: "design", label: "Product Design" },
    { id: "engineering", label: "Flutter & AI Dev" },
    ...(showExtraTab
      ? [{ id: "notes" as TerminalTab, label: "Workflow" }]
      : []),
  ];

  const designTools = STACK_TOOLS.filter((t) => t.category === "design");
  const devTools = STACK_TOOLS.filter((t) => t.category === "engineering");

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      {/* Exact Grasio Pill Tab Bar + Circular '+' Button */}
      <GrasioTabBar
        tabs={tabs}
        activeTab={activeTab}
        onSelect={setActiveTab}
        theme={theme}
        layoutGroupId="terminal"
        addLabel="Open Workflow tab"
        onAddClick={() => {
          setShowExtraTab(true);
          setActiveTab("notes");
        }}
      />

      {/* Inset Rounded Terminal Surface (Grasio exact light/dark terminal styling) */}
      <div className="flex-1 min-h-0 px-3 pb-3 flex flex-col">
        <div
          className={`flex-1 min-h-0 rounded-[12px] overflow-hidden flex flex-col border ${
            isDark
              ? "bg-[#222B3B] border-white/[0.07] text-[#E5E7EB]"
              : "bg-[#F8F8F9] border-black/[0.06] text-[#1D1D1F]"
          }`}
        >
          {activeTab === "shell" && (
            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="flex-1 min-h-0 overflow-y-auto os-scroll p-4 font-mono text-[12.5px] leading-relaxed space-y-3"
            >
              {/* Grasio-inspired Amber Status Line */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    executeCommand("help");
                  }}
                  className={`text-left text-[12.5px] font-medium cursor-pointer hover:underline ${
                    isDark ? "text-[#E5C07B]" : "text-[#9A6700]"
                  }`}
                >
                  12 skills loaded: Figma, Flutter, Framer · /help
                </button>
              </div>

              {/* Grasio-style Warm Highlighted Command Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  executeCommand(input);
                  setInput("");
                }}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-[6px] ${
                  isDark
                    ? "bg-[#3A352C] text-white"
                    : "bg-[#F5EEDB] text-[#1D1D1F]"
                }`}
              >
                <span className="opacity-65 font-semibold">&gt;</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowUp" && cmdBuffer.length > 0) {
                      e.preventDefault();
                      const nextIdx = Math.min(
                        cmdIndex + 1,
                        cmdBuffer.length - 1
                      );
                      setCmdIndex(nextIdx);
                      setInput(cmdBuffer[nextIdx]);
                    } else if (e.key === "ArrowDown") {
                      e.preventDefault();
                      if (cmdIndex <= 0) {
                        setCmdIndex(-1);
                        setInput("");
                      } else {
                        const nextIdx = cmdIndex - 1;
                        setCmdIndex(nextIdx);
                        setInput(cmdBuffer[nextIdx]);
                      }
                    }
                  }}
                  placeholder="Type anything, then press Enter ↵"
                  aria-label="Ask Dede's terminal a command"
                  className={`flex-1 bg-transparent outline-none text-[12.5px] ${
                    isDark
                      ? "text-white placeholder:text-amber-100/50"
                      : "text-[#1D1D1F] placeholder:text-[#8E7C5B]"
                  }`}
                />
              </form>

              {/* Quick Command Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {QUICK_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      executeCommand(cmd);
                    }}
                    className={`os-focus px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                      isDark
                        ? "bg-white/[0.08] hover:bg-white/[0.16] text-slate-200"
                        : "bg-black/[0.06] hover:bg-black/[0.11] text-[#3A3A3C]"
                    }`}
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              {/* Command History Output */}
              {history.length > 0 && (
                <div className="space-y-3 pt-2 border-t border-current/10">
                  {history.map((entry) => (
                    <div key={entry.id} className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[#34C759] font-bold">➜</span>
                        <span
                          className={
                            isDark ? "text-sky-300" : "text-[#007AFF]"
                          }
                        >
                          ddfrnnd
                        </span>
                        <span className="opacity-45">~</span>
                        <span className="font-semibold">{entry.command}</span>
                      </div>
                      <div
                        className={`pl-5 whitespace-pre-wrap break-words ${
                          entry.accent === "error"
                            ? isDark
                              ? "text-rose-400"
                              : "text-rose-600"
                            : entry.accent === "success"
                              ? isDark
                                ? "text-emerald-300"
                                : "text-emerald-700"
                              : isDark
                                ? "text-slate-300"
                                : "text-slate-700"
                        }`}
                      >
                        {entry.output.join("\n")}
                      </div>
                      {entry.stackChips && entry.stackChips.length > 0 && (
                        <div className="pl-5 pt-1.5 flex flex-wrap gap-1.5">
                          {entry.stackChips.map((chip) => (
                            <span
                              key={chip.name}
                              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-[7px] border text-[11px] font-sans font-medium ${
                                isDark
                                  ? "bg-[#1A212E] border-white/10 text-slate-200"
                                  : "bg-white border-black/8 text-[#1D1D1F]"
                              }`}
                            >
                              <BrandLogo
                                icon={chip.icon}
                                name={chip.name}
                                size={15}
                                theme={theme}
                                accent={chip.accent}
                                framed={false}
                              />
                              <span>{chip.name}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {(activeTab === "design" || activeTab === "engineering") && (
            <div className="flex-1 min-h-0 overflow-y-auto os-scroll p-4 space-y-3">
              <div className="flex items-center justify-between font-mono text-[11.5px]">
                <span className={isDark ? "text-[#E5C07B]" : "text-[#9A6700]"}>
                  ~/skills/
                  {activeTab === "design"
                    ? "product-design.json"
                    : "flutter-ai-game.json"}
                </span>
                <span className="opacity-60">
                  {(activeTab === "design" ? designTools : devTools).length}{" "}
                  tools
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(activeTab === "design" ? designTools : devTools).map(
                  (tool) => (
                    <div
                      key={tool.name}
                      className={`p-3.5 rounded-[10px] border space-y-2 transition-colors ${
                        isDark
                          ? "bg-[#1A212E] border-white/[0.07] hover:border-white/[0.14]"
                          : "bg-white border-black/[0.06] hover:border-black/[0.12]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="flex items-center -space-x-1.5 flex-shrink-0">
                            <BrandLogo
                              icon={tool.icon}
                              name={tool.name}
                              size={26}
                              theme={theme}
                              accent={tool.accent}
                            />
                            {tool.secondaryIcon && (
                              <BrandLogo
                                icon={tool.secondaryIcon}
                                name="Git"
                                size={20}
                                theme={theme}
                                accent="#DE4C36"
                                className="relative z-10"
                              />
                            )}
                          </div>
                          <h3 className="text-[13px] font-semibold truncate">
                            {tool.name}
                          </h3>
                        </div>
                        <span
                          className={`text-[10.5px] font-mono px-2 py-0.5 rounded-full flex-shrink-0 ${
                            isDark
                              ? "bg-white/8 text-slate-300"
                              : "bg-[#EFEFF4] text-[#52525B]"
                          }`}
                        >
                          {tool.role}
                        </span>
                      </div>
                      <p
                        className={`text-[12px] leading-relaxed ${
                          isDark ? "text-slate-300" : "text-[#636366]"
                        }`}
                      >
                        {tool.description}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {activeTab === "notes" && (
            <div className="flex-1 min-h-0 overflow-y-auto os-scroll p-4 space-y-3">
              <p
                className={`font-mono text-[11.5px] ${
                  isDark ? "text-[#E5C07B]" : "text-[#9A6700]"
                }`}
              >
                ~/workflow/process.md
              </p>
              <div className="space-y-2.5">
                {[
                  {
                    step: "01 · Discover & Frame",
                    detail:
                      "Map user pain points, define clear success criteria, and structure user flows in Notion & Figma.",
                    brands: [
                      { name: "Notion", icon: "notion" as BrandIconKey, accent: "#71717a" },
                      { name: "Figma", icon: "figma" as BrandIconKey, accent: "#a855f7" },
                    ],
                  },
                  {
                    step: "02 · Design System & Prototype",
                    detail:
                      "Craft clean component tokens, responsive layouts, and interactive prototypes that feel effortless.",
                    brands: [
                      { name: "Figma", icon: "figma" as BrandIconKey, accent: "#a855f7" },
                      { name: "Framer", icon: "framer" as BrandIconKey, accent: "#0ea5e9" },
                    ],
                  },
                  {
                    step: "03 · Ship Production Code",
                    detail:
                      "Build cross-platform apps with Flutter/Dart or responsive web experiences with Framer, HTML/CSS & Next.js.",
                    brands: [
                      { name: "Flutter", icon: "flutter" as BrandIconKey, accent: "#38bdf8" },
                      { name: "Dart", icon: "dart" as BrandIconKey, accent: "#0284c7" },
                      { name: "Next.js", icon: "nextjs" as BrandIconKey, accent: "#18181b" },
                      { name: "GitHub", icon: "github" as BrandIconKey, accent: "#f43f5e" },
                    ],
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className={`p-3.5 rounded-[10px] border space-y-2 ${
                      isDark
                        ? "bg-[#1A212E] border-white/[0.07]"
                        : "bg-white border-black/[0.06]"
                    }`}
                  >
                    <p className="text-[12.5px] font-semibold">{item.step}</p>
                    <p
                      className={`text-[12px] leading-relaxed ${
                        isDark ? "text-slate-300" : "text-[#636366]"
                      }`}
                    >
                      {item.detail}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {item.brands.map((b) => (
                        <span
                          key={b.name}
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium ${
                            isDark
                              ? "bg-white/7 text-slate-200"
                              : "bg-[#EFEFF4] text-[#3A3A3C]"
                          }`}
                        >
                          <BrandLogo
                            icon={b.icon}
                            name={b.name}
                            size={14}
                            theme={theme}
                            accent={b.accent}
                            framed={false}
                          />
                          <span>{b.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Grasio-Style Bottom Right Action Bar */}
        <div className="pt-2.5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onOpenApp("resume")}
            className={macButtonClass("secondary", theme)}
          >
            Open Resume
          </button>
          <button
            type="button"
            onClick={() => onOpenApp("contact")}
            className={macButtonClass("primary", theme)}
          >
            Hire Dede
          </button>
        </div>
      </div>
    </div>
  );
}
