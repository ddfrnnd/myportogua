"use client";

import React from "react";
import type { ProfileData, ThemeMode } from "@/types/os";
import {
  AdminSectionCard,
  ChipListEditor,
  FieldLabel,
  ImageUploaderField,
  PdfUploaderField,
  inputClass,
} from "./AdminPrimitives";

interface ProfileEditorProps {
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
  theme: ThemeMode;
  supabaseReady: boolean;
  onNotify: (type: "success" | "error", msg: string) => void;
}

export default function ProfileEditor({
  profile,
  onChange,
  theme,
  supabaseReady,
  onNotify,
}: ProfileEditorProps) {
  const update = <K extends keyof ProfileData>(
    key: K,
    value: ProfileData[K]
  ) => {
    onChange({ ...profile, [key]: value });
  };

  return (
    <div className="space-y-4">
      <AdminSectionCard
        title="Foto Portrait & Identitas Utama"
        description="Foto ini dipakai sebagai wallpaper portrait studio di Desktop dan foto profil di jendela About Me. Disarankan memakai PNG transparan tanpa background."
        theme={theme}
      >
        <ImageUploaderField
          label="Foto Portrait"
          value={profile.portrait}
          onChange={(url) => update("portrait", url)}
          folder="portrait"
          aspect="portrait"
          theme={theme}
          supabaseReady={supabaseReady}
          onNotify={onNotify}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
          <div>
            <FieldLabel label="Nama Lengkap" theme={theme} />
            <input
              type="text"
              value={profile.name}
              onChange={(e) => update("name", e.target.value)}
              className={inputClass(theme)}
            />
          </div>
          <div>
            <FieldLabel
              label="Handle / Short Name"
              hint="Muncul di Terminal"
              theme={theme}
            />
            <input
              type="text"
              value={profile.shortName}
              onChange={(e) => update("shortName", e.target.value)}
              className={inputClass(theme)}
            />
          </div>
          <div>
            <FieldLabel label="Role / Jabatan" theme={theme} />
            <input
              type="text"
              value={profile.role}
              onChange={(e) => update("role", e.target.value)}
              className={inputClass(theme)}
            />
          </div>
          <div>
            <FieldLabel label="Status Ketersediaan" theme={theme} />
            <input
              type="text"
              value={profile.availability}
              onChange={(e) => update("availability", e.target.value)}
              placeholder="Available for work"
              className={inputClass(theme)}
            />
          </div>
          <div>
            <FieldLabel label="Lokasi" theme={theme} />
            <input
              type="text"
              value={profile.location}
              onChange={(e) => update("location", e.target.value)}
              placeholder="Brebes, Indonesia"
              className={inputClass(theme)}
            />
          </div>
          <div>
            <FieldLabel label="Email" theme={theme} />
            <input
              type="email"
              value={profile.email}
              onChange={(e) => update("email", e.target.value)}
              className={inputClass(theme)}
            />
          </div>
          <div>
            <FieldLabel
              label="GitHub Username"
              hint="Profil & grafik commit"
              theme={theme}
            />
            <input
              type="text"
              value={profile.githubUsername ?? ""}
              onChange={(e) =>
                update("githubUsername", e.target.value.replace(/^@/, ""))
              }
              placeholder="ddfrnnd"
              className={inputClass(theme)}
            />
          </div>
          <div>
            <FieldLabel
              label="Spotify Profil URL (Opsional)"
              hint="Tampil kartu profil / Follow"
              theme={theme}
            />
            <input
              type="url"
              value={profile.spotifyProfileUrl ?? ""}
              onChange={(e) => update("spotifyProfileUrl", e.target.value)}
              placeholder="https://open.spotify.com/user/..."
              className={inputClass(theme)}
            />
          </div>
          <div className="sm:col-span-2">
            <FieldLabel
              label="Spotify URL (Playlist / Lagu / Album / Artist / Profil)"
              hint="Bisa isi playlist, track, album, artist, atau langsung link profil /user/..."
              theme={theme}
            />
            <input
              type="url"
              value={profile.spotifyUrl ?? ""}
              onChange={(e) => update("spotifyUrl", e.target.value)}
              placeholder="https://open.spotify.com/playlist/... atau https://open.spotify.com/user/..."
              className={inputClass(theme)}
            />
          </div>
        </div>
      </AdminSectionCard>

      <AdminSectionCard
        title="Dokumen CV / Resume (PDF)"
        description="Dokumen PDF ini langsung tampil saat pengunjung membuka ikon Resume.pdf di desktop maupun mobile, lengkap dengan tombol buka layar penuh dan download."
        theme={theme}
      >
        <PdfUploaderField
          label="File Resume.pdf"
          value={profile.resumeUrl ?? ""}
          onChange={(url) => update("resumeUrl", url)}
          theme={theme}
          supabaseReady={supabaseReady}
          onNotify={onNotify}
        />
      </AdminSectionCard>

      <AdminSectionCard
        title="Bio & Narasi Profil"
        description="Tampil di jendela About Me, Resume, dan ringkasan Technical Toolkit."
        theme={theme}
      >
        <div className="space-y-3.5">
          <div>
            <FieldLabel label="Tagline Singkat" theme={theme} />
            <textarea
              rows={2}
              value={profile.tagline}
              onChange={(e) => update("tagline", e.target.value)}
              className={inputClass(theme)}
            />
          </div>
          <div>
            <FieldLabel label="Bio Lengkap (About Me & Resume)" theme={theme} />
            <textarea
              rows={4}
              value={profile.bio}
              onChange={(e) => update("bio", e.target.value)}
              className={inputClass(theme)}
            />
          </div>
          <div>
            <FieldLabel
              label="Ringkasan Tech Stack (Resume Tab Tech Stack)"
              theme={theme}
            />
            <textarea
              rows={3}
              value={profile.stackSummary}
              onChange={(e) => update("stackSummary", e.target.value)}
              className={inputClass(theme)}
            />
          </div>
        </div>
      </AdminSectionCard>

      <AdminSectionCard
        title="Keahlian Utama (Disciplines)"
        description="Ditampilkan sebagai badge skill di About Me dan Core Strengths di Resume."
        theme={theme}
      >
        <ChipListEditor
          label="Daftar Keahlian"
          hint={`${profile.disciplines.length} item`}
          items={profile.disciplines}
          onChange={(next) => update("disciplines", next)}
          placeholder="Contoh: Mobile App Design, Design System..."
          theme={theme}
        />
      </AdminSectionCard>
    </div>
  );
}
