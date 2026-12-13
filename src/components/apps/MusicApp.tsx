"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { ThemeMode } from "@/types/os";

interface MusicAppProps {
  theme: ThemeMode;
}

interface StudioTrack {
  id: string;
  title: string;
  artist: string;
  mood: string;
  durationSec: number;
  gradient: string;
  /** Warm Maj9 / Lo-Fi chord frequencies (Hz) synthesized cleanly via Web Audio API */
  chords: number[][];
  stepMs: number;
}

const TRACKS: StudioTrack[] = [
  {
    id: "midnight-brebes",
    title: "Brebes Midnight Lo-Fi",
    artist: "DedeOS Studio Synth",
    mood: "Deep Focus · 78 BPM",
    durationSec: 184,
    gradient: "from-sky-600 via-blue-700 to-indigo-950",
    chords: [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 392.0], // G6
    ],
    stepMs: 2600,
  },
  {
    id: "figma-flow",
    title: "Figma Flow State",
    artist: "DedeOS Studio Synth",
    mood: "Warm Keys · 84 BPM",
    durationSec: 212,
    gradient: "from-rose-500 via-pink-600 to-violet-900",
    chords: [
      [293.66, 349.23, 440.0, 523.25], // Dm7
      [196.0, 246.94, 349.23, 440.0], // G9
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 440.0], // Am
    ],
    stepMs: 2300,
  },
  {
    id: "flutter-rain",
    title: "Flutter After Rain",
    artist: "DedeOS Studio Synth",
    mood: "Ambient Pad · 72 BPM",
    durationSec: 196,
    gradient: "from-emerald-500 via-teal-700 to-slate-900",
    chords: [
      [246.94, 293.66, 369.99, 440.0], // Bm7
      [196.0, 246.94, 293.66, 369.99], // Gmaj7
      [293.66, 369.99, 440.0, 554.37], // Dmaj7
      [220.0, 277.18, 329.63, 440.0], // A
    ],
    stepMs: 2900,
  },
];

function formatSec(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function MusicApp({ theme }: MusicAppProps) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(24);
  const [volume, setVolume] = useState(0.35);
  const [muted, setMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const chordStepRef = useRef(0);

  const track = TRACKS[trackIndex];
  const isDark = theme === "dark";

  // Update master gain live
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        muted ? 0 : volume * 0.2,
        audioCtxRef.current.currentTime,
        0.08
      );
    }
  }, [volume, muted]);

  // Synthesize gentle ambient lo-fi Rhodes chords while playing
  useEffect(() => {
    if (!isPlaying) return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
      masterGainRef.current = audioCtxRef.current.createGain();
      masterGainRef.current.gain.value = muted ? 0 : volume * 0.2;
      masterGainRef.current.connect(audioCtxRef.current.destination);
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const playChord = () => {
      if (!ctx || !masterGainRef.current) return;
      const chord = track.chords[chordStepRef.current % track.chords.length];
      chordStepRef.current += 1;

      const now = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1050, now);
      filter.connect(masterGainRef.current);

      chord.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = i % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime((i - 1.5) * 4, now);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(0.18 / chord.length, now + 0.14);
        env.gain.exponentialRampToValueAtTime(
          0.0001,
          now + track.stepMs / 1000 + 0.3
        );

        osc.connect(env);
        env.connect(filter);
        osc.start(now + i * 0.035);
        osc.stop(now + track.stepMs / 1000 + 0.35);
      });
    };

    playChord();
    const chordTimer = setInterval(playChord, track.stepMs);
    const tickTimer = setInterval(() => {
      setElapsed((prev) => (prev + 1 >= track.durationSec ? 0 : prev + 1));
    }, 1000);

    return () => {
      clearInterval(chordTimer);
      clearInterval(tickTimer);
    };
  }, [isPlaying, track, muted, volume]);

  // Cleanup AudioContext on window close/unmount
  useEffect(() => {
    return () => {
      audioCtxRef.current?.close().catch(() => {});
      audioCtxRef.current = null;
      masterGainRef.current = null;
    };
  }, []);

  const switchTrack = (dir: -1 | 1) => {
    chordStepRef.current = 0;
    setElapsed(0);
    setTrackIndex((prev) => (prev + dir + TRACKS.length) % TRACKS.length);
  };

  const progressPct = Math.min(100, (elapsed / track.durationSec) * 100);

  return (
    <div className="flex-1 min-h-0 px-3 pb-3 flex flex-col">
      <div
        className={`flex-1 min-h-0 rounded-[12px] border flex flex-col justify-between p-4 gap-3.5 overflow-y-auto os-scroll ${
          isDark
            ? "bg-[#15161B] border-white/[0.08]"
            : "bg-[#F5F5F7] border-black/[0.06]"
        }`}
      >
      {/* Album Art + Track Meta */}
      <div className="flex items-center gap-4">
        <div
          className={`relative w-24 h-24 rounded-2xl bg-gradient-to-br ${track.gradient} flex-shrink-0 shadow-lg overflow-hidden flex items-center justify-center ring-1 ring-white/15`}
        >
          {/* Minimalist Vinyl / Equalizer Graphic */}
          <div className="flex items-end gap-1 h-8">
            {[0.55, 1, 0.72, 0.88, 0.45].map((scale, idx) => (
              <span
                key={idx}
                className="w-1.5 rounded-full bg-white/90 transition-all duration-300"
                style={{
                  height: isPlaying
                    ? `${Math.round((0.35 + ((idx + elapsed) % 4) * 0.2) * 32)}px`
                    : `${Math.round(scale * 14)}px`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.06em] ${
              isDark ? "text-rose-300" : "text-rose-600"
            }`}
          >
            {track.mood}
          </p>
          <h2 className="text-[17px] font-bold tracking-[-0.02em] truncate">
            {track.title}
          </h2>
          <p
            className={`text-[12.5px] truncate ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {track.artist}
          </p>
        </div>
      </div>

      {/* Scrubber */}
      <div className="space-y-1.5">
        <input
          type="range"
          min={0}
          max={track.durationSec}
          value={elapsed}
          onChange={(e) => setElapsed(Number(e.target.value))}
          aria-label="Track progress"
          className="w-full accent-rose-500 cursor-pointer h-1.5"
        />
        <div
          className={`flex items-center justify-between text-[11px] tabular-nums ${
            isDark ? "text-slate-400" : "text-slate-500"
          }`}
        >
          <span>{formatSec(elapsed)}</span>
          <span>{formatSec(track.durationSec)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => switchTrack(-1)}
            aria-label="Previous track"
            className={`os-focus w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
              isDark ? "hover:bg-white/10 text-slate-200" : "hover:bg-slate-900/8 text-slate-800"
            }`}
          >
            <SkipBack size={16} />
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            className="os-focus w-11 h-11 rounded-full bg-rose-500 hover:bg-rose-400 text-white flex items-center justify-center shadow-md cursor-pointer transition-transform active:scale-95"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} className="translate-x-0.5" />}
          </button>

          <button
            type="button"
            onClick={() => switchTrack(1)}
            aria-label="Next track"
            className={`os-focus w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
              isDark ? "hover:bg-white/10 text-slate-200" : "hover:bg-slate-900/8 text-slate-800"
            }`}
          >
            <SkipForward size={16} />
          </button>
        </div>

        <div className="flex items-center gap-2 w-28">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute" : "Mute"}
            className="cursor-pointer opacity-75 hover:opacity-100"
          >
            {muted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => {
              setMuted(false);
              setVolume(Number(e.target.value));
            }}
            aria-label="Volume"
            className="w-full accent-rose-500 cursor-pointer h-1"
          />
        </div>
      </div>

      {/* Playlist Selector */}
      <div
        className={`pt-3 border-t space-y-1 ${
          isDark ? "border-white/8" : "border-slate-900/8"
        }`}
      >
        {TRACKS.map((t, idx) => {
          const active = idx === trackIndex;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                chordStepRef.current = 0;
                setTrackIndex(idx);
                setElapsed(0);
                setIsPlaying(true);
              }}
              className={`os-focus w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between text-left text-[12px] cursor-pointer transition-colors ${
                active
                  ? isDark
                    ? "bg-rose-500/18 text-rose-200 font-semibold"
                    : "bg-rose-50 text-rose-700 font-semibold"
                  : isDark
                    ? "text-slate-300 hover:bg-white/6"
                    : "text-slate-700 hover:bg-slate-900/5"
              }`}
            >
              <span className="truncate">
                0{idx + 1}. {t.title}
              </span>
              <span className="tabular-nums text-[11px] opacity-70 ml-2">
                {active && isPlaying ? `${Math.round(progressPct)}%` : formatSec(t.durationSec)}
              </span>
            </button>
          );
        })}
      </div>
      </div>
    </div>
  );
}
