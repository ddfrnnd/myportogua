"use client";

import React, { useState } from "react";
import type { ProfileData, ThemeMode } from "@/types/os";
import {
  AdminSectionCard,
  AdminSegmentedTabs,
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

type ProfileTab = "identity" | "bio" | "cv";

export default function ProfileEditor({
  profile,
  onChange,
  theme,
  supabaseReady,
  onNotify,
}: ProfileEditorProps) {
  const [tab, setTab] = useState<ProfileTab>("identity");

  const update = <K extends keyof ProfileData>(
    key: K,
    value: ProfileData[K]
  ) => {
    onChange({ ...profile, [key]: value });
  };

  return (
    <div className="space-y-4">
      <AdminSegmentedTabs<ProfileTab>
        ariaLabel="Bagian Profil & CV"
        activeTab={tab}
        onChange={setTab}
        theme={theme}
        tabs={[
          { id: "identity", label: "Identitas & Foto" },
          {
            id: "bio",
            label: "Bio & Keahlian",
            badge: profile.disciplines.length,
          },
          {
            id: "cv",
            label: "CV & Integrasi",
            badge: profile.resumeUrl?.trim() ? "PDF" : undefined,
          },
        ]}
      />

      {tab === "identity" && (
        <AdminSectionCard
          title="Foto Portrait & Identitas Utama"
          description="Dipakai di wallpaper portrait Desktop dan kartu About Me. Disarankan PNG transparan."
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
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
          </div>
        </AdminSectionCard>
      )}

      {tab === "bio" && (
        <div className="space-y-4">
          <AdminSectionCard
            title="Narasi Profil"
            description="Tampil di jendela About Me, Resume, dan ringkasan Technical Toolkit."
            theme={theme}
          >
            <div className="space-y-4">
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
                <FieldLabel
                  label="Bio Lengkap (About Me & Resume)"
                  theme={theme}
                />
                <textarea
                  rows={4}
                  value={profile.bio}
                  onChange={(e) => update("bio", e.target.value)}
                  className={inputClass(theme)}
                />
              </div>
              <div>
                <FieldLabel
                  label="Ringkasan Tech Stack (Resume)"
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
      )}

      {tab === "cv" && (
        <div className="space-y-4">
          <AdminSectionCard
            title="Dokumen CV / Resume (PDF)"
            description="Langsung tampil saat pengunjung membuka ikon Resume.pdf di Desktop maupun Mobile."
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
            title="Integrasi GitHub & Spotify"
            description="Menghubungkan grafik commit GitHub serta profil atau playlist Spotify di Desktop."
            theme={theme}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  label="Spotify Profil URL"
                  hint="Opsional · Kartu profil"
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
                  label="Spotify Playlist / Lagu / Album URL"
                  hint="Embed pemutar Spotify"
                  theme={theme}
                />
                <input
                  type="url"
                  value={profile.spotifyUrl ?? ""}
                  onChange={(e) => update("spotifyUrl", e.target.value)}
                  placeholder="https://open.spotify.com/playlist/... atau https://open.spotify.com/track/..."
                  className={inputClass(theme)}
                />
              </div>
            </div>
          </AdminSectionCard>
        </div>
      )}
    </div>
  );
}
