"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
} from "lucide-react";
import {
  getOptimizedPortraitUrl,
  isNextOptimizableImage,
  isPreblurredDefaultPortrait,
} from "@/lib/image-utils";

interface AdminLoginProps {
  portrait: string;
  ownerName: string;
  passwordConfigured: boolean;
}

export default function AdminLogin({
  portrait,
  ownerName,
  passwordConfigured,
}: AdminLoginProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const preblurred = isPreblurredDefaultPortrait(portrait);
  const backdropUrl = getOptimizedPortraitUrl(portrait);
  const canOptimizeAvatar = isNextOptimizableImage(portrait);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim() || loading) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !json.ok) {
        setError(json.error || "Login gagal.");
        return;
      }

      router.refresh();
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#D9DCE1] text-[#1D1D1F] flex flex-col items-center justify-center p-4">
      {/* Soft studio portrait backdrop (pre-blurred 11 KB WebP for zero mobile GPU blur cost) */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#E6E9EF_0%,#D6DAE2_55%,#C5CAD4_100%)]" />
        <div className="absolute inset-0 flex items-end justify-center opacity-60">
          <div
            className={`relative h-[104vh] aspect-[2/3] -mb-[3vh] flex items-end justify-center ${
              preblurred ? "" : "studio-cutout-mask"
            }`}
          >
            <div
              role="presentation"
              style={{
                backgroundImage: `url("${backdropUrl.replace(/["\\]/g, "\\$&")}")`,
                backgroundSize: "contain",
                backgroundPosition: "bottom center",
                backgroundRepeat: "no-repeat",
              }}
              className={`h-full w-full ${preblurred ? "" : "blur-[10px]"}`}
            />
          </div>
        </div>
      </div>

      <main className="relative z-10 w-full max-w-[390px] space-y-4">
        <div className="rounded-[22px] bg-white/88 backdrop-blur-md lg:backdrop-blur-2xl border border-white/85 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_12px_32px_-8px_rgba(15,23,42,0.14),0_28px_64px_-16px_rgba(15,23,42,0.20)] p-6 md:p-7 space-y-5">
          {/* Owner Avatar & Title */}
          <div className="flex flex-col items-center text-center space-y-2.5">
            <div className="relative">
              <div className="relative w-20 h-20 rounded-full overflow-hidden ring-4 ring-white shadow-md bg-gradient-to-b from-[#E6E9F0] to-[#CBD1DC]">
                {canOptimizeAvatar ? (
                  <Image
                    src={portrait}
                    alt={ownerName}
                    fill
                    sizes="80px"
                    quality={75}
                    priority
                    className="object-cover object-[50%_24%]"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={portrait}
                    alt={ownerName}
                    className="w-full h-full object-cover object-[50%_24%]"
                  />
                )}
              </div>
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 w-7 h-7 rounded-full bg-[#007AFF] text-white flex items-center justify-center ring-2 ring-white shadow-sm"
              >
                <Lock size={13} strokeWidth={2.4} />
              </span>
            </div>

            <div>
              <h1 className="text-[19px] font-bold tracking-[-0.02em]">
                {ownerName}
              </h1>
              <p className="text-[12.5px] text-[#636366] mt-0.5">
                Portfolio Admin
              </p>
            </div>
          </div>

          {/* Setup warning if ADMIN_PASSWORD is not set yet */}
          {!passwordConfigured && (
            <div className="rounded-[12px] bg-amber-50 border border-amber-200/90 p-3.5 text-[12px] text-amber-950 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold">
                <AlertTriangle size={14} className="text-amber-600 flex-shrink-0" />
                <span>ADMIN_PASSWORD belum diatur</span>
              </div>
              <p className="leading-relaxed text-amber-900/85">
                Tambahkan{" "}
                <code className="font-mono bg-amber-200/60 px-1 py-0.5 rounded text-[11px]">
                  ADMIN_PASSWORD=password-anda
                </code>{" "}
                ke file <code className="font-mono">.env.local</code> (atau
                Vercel Environment Variables), lalu restart server.
              </p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-[12px] font-semibold text-[#3A3A3C]"
              >
                Password Admin
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password backoffice..."
                  className="os-focus w-full pl-3.5 pr-11 py-2.5 rounded-[10px] text-[16px] lg:text-[13.5px] bg-white border border-slate-900/12 text-[#1D1D1F] placeholder:text-slate-400 outline-none focus:border-[#007AFF] transition-[border-color,background-color] duration-150"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={
                    showPassword ? "Sembunyikan password" : "Tampilkan password"
                  }
                  className="os-focus absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-[8px] text-slate-500 hover:text-slate-800 hover:bg-slate-900/[0.05] transition-[background-color,color,transform] duration-150 active:scale-[0.94] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff size={16} aria-hidden="true" />
                  ) : (
                    <Eye size={16} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="text-[12px] font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-[9px] px-3 py-2"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !password.trim() || !passwordConfigured}
              className="os-focus w-full min-h-[42px] py-2.5 rounded-[10px] bg-[#007AFF] hover:bg-[#006BE0] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[13.5px] font-semibold shadow-[0_1px_2px_rgba(0,122,255,0.28),0_4px_12px_rgba(0,122,255,0.26)] transition-[background-color,box-shadow,transform,opacity] duration-150 cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <Loader2 size={15} aria-hidden="true" className="animate-spin" />
                  <span>Memeriksa...</span>
                </>
              ) : (
                <span>Masuk ke Backoffice</span>
              )}
            </button>
          </form>
        </div>

        <div className="flex justify-center">
          <Link
            href="/"
            className="os-focus inline-flex items-center gap-1.5 min-h-[36px] px-4 py-1.5 rounded-full text-[12px] font-semibold bg-white/80 hover:bg-white/95 border border-slate-900/10 text-[#1D1D1F] backdrop-blur-xl shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-[background-color,transform] duration-150 active:scale-[0.98]"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Kembali ke Desktop Portfolio</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
