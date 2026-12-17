"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Gift,
  Heart,
  MapPin,
  Sparkles,
  X,
} from "lucide-react";
import {
  THEMES,
  THEME_LIST,
  ThemeConfig,
  ThemeId,
} from "@/lib/themes";
import { weddingAudio } from "@/lib/audio";
import { ThemeOrnament, WaxSealButton } from "@/components/Ornaments";
import { Countdown } from "@/components/Countdown";
import { MusicPlayer } from "@/components/MusicPlayer";

interface WishEntry {
  id: string;
  name: string;
  status: "Hadir" | "Ragu" | "Berhalangan";
  guests: number;
  message: string;
  createdAt: string;
}

function downloadCalendarIcs(theme: ThemeConfig) {
  const start = new Date(theme.couple.dateISO);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
  const formatIcs = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const content = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Kisah Atelier//Wedding Invitation//ID",
    "BEGIN:VEVENT",
    `DTSTART:${formatIcs(start)}`,
    `DTEND:${formatIcs(end)}`,
    `SUMMARY:Pernikahan ${theme.couple.brideShort} & ${theme.couple.groomShort}`,
    `LOCATION:${theme.events.ceremonyVenue}, ${theme.events.ceremonyAddress}`,
    `DESCRIPTION:${theme.couple.quote}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${theme.couple.brideShort}-${theme.couple.groomShort}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function InvitationExperience({
  initialThemeId,
  initialGuestName,
  customConfig,
  customSlug,
  guestOnly = false,
}: {
  initialThemeId: ThemeId;
  initialGuestName?: string;
  customConfig?: ThemeConfig;
  customSlug?: string;
  guestOnly?: boolean;
}) {
  const [themeId, setThemeId] = useState<ThemeId>(initialThemeId);
  const styleTheme = THEMES[themeId];
  const theme: ThemeConfig = customConfig
    ? {
        ...customConfig,
        id: styleTheme.id,
        name: styleTheme.name,
        subtitle: styleTheme.subtitle,
        isDark: styleTheme.isDark,
        motif: styleTheme.motif,
        palette: styleTheme.palette,
      }
    : styleTheme;
  const p = theme.palette;

  const [isPreloading, setIsPreloading] = useState(true);
  const [isOpened, setIsOpened] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [showStudioBar, setShowStudioBar] = useState(true);
  const [guestName, setGuestName] = useState(
    initialGuestName?.trim() || "Bapak/Ibu & Sahabat Terkasih"
  );
  const [activeChapter, setActiveChapter] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [giftOpen, setGiftOpen] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  // Wishes & RSVP state (persisted per theme/client in localStorage via useSyncExternalStore)
  const storageKey = `kisah_wishes_${customSlug ?? themeId}`;
  const rawSavedWishes = useSyncExternalStore(
    (onStoreChange) => {
      const handler = () => onStoreChange();
      window.addEventListener("storage", handler);
      window.addEventListener("kisah-wishes-updated", handler);
      return () => {
        window.removeEventListener("storage", handler);
        window.removeEventListener("kisah-wishes-updated", handler);
      };
    },
    () => {
      try {
        return localStorage.getItem(storageKey);
      } catch {
        return null;
      }
    },
    () => null
  );

  const wishes = useMemo<WishEntry[]>(() => {
    if (rawSavedWishes) {
      try {
        return JSON.parse(rawSavedWishes) as WishEntry[];
      } catch {
        return theme.initialWishes;
      }
    }
    return theme.initialWishes;
  }, [rawSavedWishes, theme.initialWishes]);

  const [rsvpName, setRsvpName] = useState(initialGuestName?.trim() || "");
  const [rsvpStatus, setRsvpStatus] = useState<
    "Hadir" | "Ragu" | "Berhalangan"
  >("Hadir");
  const [rsvpGuests, setRsvpGuests] = useState(2);
  const [rsvpMessage, setRsvpMessage] = useState("");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const handleSelectTheme = (nextId: ThemeId) => {
    setThemeId(nextId);
    setActiveChapter(0);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsPreloading(false);
    }, 1150);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    weddingAudio.configure(theme.audio.presetId, theme.audio.customAudioUrl);
  }, [theme.audio.presetId, theme.audio.customAudioUrl]);

  useEffect(() => {
    return () => {
      weddingAudio.stop();
    };
  }, []);

  const handleOpenInvitation = () => {
    weddingAudio.configure(theme.audio.presetId, theme.audio.customAudioUrl);
    setIsOpened(true);
    const started = weddingAudio.start();
    setAudioPlaying(started);
  };

  const handleToggleAudio = () => {
    weddingAudio.configure(theme.audio.presetId, theme.audio.customAudioUrl);
    const next = weddingAudio.toggle();
    setAudioPlaying(next);
  };

  const handleCopyAccount = (acc: string) => {
    navigator.clipboard?.writeText(acc.replace(/\s+/g, ""));
    setCopiedAccount(acc);
    window.setTimeout(() => setCopiedAccount(null), 2200);
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim() || !rsvpMessage.trim()) return;

    const nextEntry: WishEntry = {
      id: `wish-${Date.now()}`,
      name: rsvpName.trim(),
      status: rsvpStatus,
      guests: rsvpStatus === "Berhalangan" ? 0 : rsvpGuests,
      message: rsvpMessage.trim(),
      createdAt: "Baru saja",
    };

    const updated = [nextEntry, ...wishes];
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
      window.dispatchEvent(new Event("kisah-wishes-updated"));
    } catch {
      // ignore quota error
    }
    setRsvpMessage("");
    setRsvpSubmitted(true);
    window.setTimeout(() => setRsvpSubmitted(false), 3500);
  };

  return (
    <div
      className="min-h-screen relative transition-colors duration-700 paper-grain"
      style={{
        backgroundColor: p.bg,
        color: p.text,
      }}
    >
      {/* Floating Atelier Demo Switcher Bar (hidden in pure guestOnly mode) */}
      {!guestOnly && (showStudioBar ? (
        <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-4xl">
          <div
            className="flex flex-wrap items-center justify-between gap-2 rounded-full px-3.5 py-2 backdrop-blur-md shadow-[0_14px_34px_rgba(0,0,0,0.16)]"
            style={{
              backgroundColor: theme.isDark
                ? "rgba(24, 21, 18, 0.86)"
                : "rgba(255, 253, 249, 0.88)",
              border: `1px solid ${p.border}`,
              color: p.text,
            }}
          >
            <div className="flex items-center gap-2">
              <Link
                href="/studio"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full transition-opacity hover:opacity-75"
                style={{ backgroundColor: p.accentSoft, color: p.accent }}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Studio</span>
              </Link>
              <Link
                href={customSlug ? `/builder?slug=${customSlug}` : "/builder"}
                className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full transition-opacity hover:opacity-80"
                style={{ border: `1px solid ${p.border}`, color: p.text }}
              >
                <span>Edit</span>
              </Link>
            </div>

            <div className="flex items-center gap-1 overflow-x-auto max-w-full py-0.5">
              {THEME_LIST.map((item) => {
                const active = item.id === themeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTheme(item.id)}
                    className="px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap transition-all cursor-pointer"
                    style={{
                      backgroundColor: active ? p.accent : "transparent",
                      color: active ? (theme.isDark ? "#12100E" : "#FAF7F2") : p.muted,
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                aria-label="Ubah nama tamu preview"
                placeholder="Nama tamu..."
                className="hidden lg:block w-36 text-xs rounded-full px-3 py-1 bg-transparent focus:outline-none"
                style={{ border: `1px solid ${p.border}` }}
              />
              <button
                type="button"
                onClick={() => setShowStudioBar(false)}
                title="Mode Tamu Murni (sembunyikan bar)"
                className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full opacity-75 hover:opacity-100 cursor-pointer"
                style={{ border: `1px solid ${p.border}` }}
              >
                <EyeOff className="w-3 h-3" />
                <span className="hidden sm:inline">Clean View</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowStudioBar(true)}
          className="fixed top-4 left-4 z-50 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] px-3 py-1.5 rounded-full backdrop-blur-md opacity-70 hover:opacity-100 transition cursor-pointer"
          style={{
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.border}`,
            color: p.text,
          }}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Atelier Bar</span>
        </button>
      ))}

      {/* STAGE 0: EDITORIAL COUPLE-NAME LOADING SCREEN */}
      <AnimatePresence>
        {isPreloading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 text-center"
            style={{ backgroundColor: p.bg, color: p.text }}
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center max-w-md"
            >
              <span
                className="text-[10px] uppercase tracking-[0.34em]"
                style={{ color: p.muted }}
              >
                The Wedding Of
              </span>

              <div className="my-4">
                <ThemeOrnament motif={theme.motif} color={p.accent} />
              </div>

              <h2 className="font-serif text-4xl sm:text-6xl font-light tracking-tight">
                {theme.couple.brideShort}
                <span className="italic mx-3" style={{ color: p.accent }}>
                  &amp;
                </span>
                {theme.couple.groomShort}
              </h2>

              <p
                className="mt-3 text-[11px] uppercase tracking-[0.26em]"
                style={{ color: p.muted }}
              >
                {theme.couple.dateDisplay}
              </p>

              {/* Animated hairline progress */}
              <div
                className="mt-8 w-44 h-px overflow-hidden rounded-full"
                style={{ backgroundColor: p.border }}
              >
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 1.05, ease: "easeInOut" }}
                  className="h-full w-full"
                  style={{ backgroundColor: p.accent }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STAGE 1: WAX-SEAL ENVELOPE COVER */}
      <AnimatePresence>
        {!isOpened && (
          <motion.section
            key="cover"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              y: -36,
              transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
            }}
            className="fixed inset-0 z-40 flex items-center justify-center p-5 md:p-8 overflow-y-auto"
            style={{ backgroundColor: p.bg }}
          >
            {/* Subtle background portrait vignette */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <Image
                src={theme.image}
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-20 scale-105 blur-[2px]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at center, ${p.bg}D9 0%, ${p.bg} 78%)`,
                }}
              />
            </div>

            {/* Envelope Stationery Card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-xl rounded-[28px] px-7 py-10 sm:px-12 sm:py-14 text-center shadow-[0_32px_80px_rgba(0,0,0,0.16)]"
              style={{
                backgroundColor: p.surfaceElevated,
                border: `1px solid ${p.border}`,
              }}
            >
              {/* Inner hairline stationery frame */}
              <div
                className="absolute inset-3.5 rounded-[20px] pointer-events-none"
                style={{ border: `1px solid ${p.border}` }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <span
                  className="text-[10px] uppercase tracking-[0.34em]"
                  style={{ color: p.muted }}
                >
                  The Wedding Celebration Of
                </span>

                <div className="my-4">
                  <ThemeOrnament motif={theme.motif} color={p.accent} />
                </div>

                <h1 className="font-serif text-4xl sm:text-6xl font-light tracking-tight leading-[1.04]">
                  {theme.couple.brideShort}
                  <span
                    className="block sm:inline italic font-normal mx-3 text-3xl sm:text-5xl"
                    style={{ color: p.accent }}
                  >
                    &amp;
                  </span>
                  {theme.couple.groomShort}
                </h1>

                <p
                  className="mt-4 text-xs uppercase tracking-[0.26em]"
                  style={{ color: p.muted }}
                >
                  {theme.couple.dateDisplay} &bull; {theme.couple.city}
                </p>

                {/* Personalized Guest Plate */}
                <div
                  className="mt-8 w-full max-w-sm rounded-2xl px-6 py-4"
                  style={{
                    backgroundColor: p.surface,
                    border: `1px solid ${p.border}`,
                  }}
                >
                  <p
                    className="text-[10px] uppercase tracking-[0.26em]"
                    style={{ color: p.muted }}
                  >
                    Kepada Yth. Bapak / Ibu / Saudara/i
                  </p>
                  <p className="mt-1.5 font-serif text-2xl italic font-medium">
                    {guestName || "Tamu Kehormatan"}
                  </p>
                </div>

                <div className="mt-9">
                  <WaxSealButton
                    monogram={theme.couple.monogram}
                    bg={p.sealBg}
                    textColor={p.sealText}
                    label="Ketuk Segel untuk Membuka"
                    onClick={handleOpenInvitation}
                  />
                </div>
              </div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* STAGE 2: INSIDE THE INVITATION */}
      {isOpened && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          {/* Floating Audio Disc */}
          <MusicPlayer
            playing={audioPlaying}
            onToggle={handleToggleAudio}
            surfaceColor={
              theme.isDark
                ? "rgba(30, 27, 24, 0.88)"
                : "rgba(255, 253, 249, 0.9)"
            }
            textColor={p.text}
            accentColor={p.accent}
            borderColor={p.border}
            trackLabel={theme.audio.trackTitle || `${theme.name} — Ambient`}
          />

          {/* 1. EDITORIAL HERO SECTION */}
          <section className="pt-28 pb-20 px-6 md:px-12 max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="lg:col-span-6 text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] mb-6" style={{ color: p.accent }}>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{theme.subtitle}</span>
                </div>

                <h1 className="font-serif text-5xl sm:text-7xl font-light leading-[0.98] tracking-tight">
                  {theme.couple.brideShort}
                  <span
                    className="italic font-normal block my-1 text-4xl sm:text-6xl"
                    style={{ color: p.accent }}
                  >
                    &amp; {theme.couple.groomShort}
                  </span>
                </h1>

                <p
                  className="mt-6 text-xs uppercase tracking-[0.28em]"
                  style={{ color: p.muted }}
                >
                  {theme.couple.dateDisplay} &mdash; {theme.couple.city}
                </p>

                <blockquote
                  className="mt-8 pl-0 lg:pl-5 lg:border-l text-lg sm:text-xl font-serif italic leading-relaxed max-w-lg mx-auto lg:mx-0"
                  style={{ borderColor: p.accent, color: p.muted }}
                >
                  &ldquo;{theme.couple.quote}&rdquo;
                  <footer className="mt-2 not-italic font-sans text-[11px] uppercase tracking-[0.22em] opacity-75">
                    {theme.couple.quoteSource}
                  </footer>
                </blockquote>

                <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <a
                    href="#rsvp"
                    className="px-6 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-transform hover:scale-[1.02]"
                    style={{
                      backgroundColor: p.accent,
                      color: theme.isDark ? "#12100E" : "#FAF7F2",
                    }}
                  >
                    Konfirmasi Kehadiran
                  </a>
                  <button
                    type="button"
                    onClick={() => downloadCalendarIcs(theme)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
                    style={{
                      border: `1px solid ${p.border}`,
                      color: p.text,
                    }}
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    <span>Simpan Tanggal</span>
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.12 }}
                className="lg:col-span-6 flex justify-center"
              >
                <div className="relative w-full max-w-md">
                  <div
                    className="arch-frame overflow-hidden aspect-[3/4] p-3 shadow-[0_28px_70px_rgba(0,0,0,0.14)]"
                    style={{
                      backgroundColor: p.surfaceElevated,
                      border: `1px solid ${p.border}`,
                    }}
                  >
                    <div className="arch-frame relative w-full h-full overflow-hidden">
                      <Image
                        src={theme.image}
                        alt={`${theme.couple.brideShort} & ${theme.couple.groomShort}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 448px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  {/* Floating monogram stamp */}
                  <div
                    className="absolute -bottom-5 -right-2 sm:right-4 rounded-full w-24 h-24 flex flex-col items-center justify-center shadow-xl"
                    style={{
                      backgroundColor: p.surfaceElevated,
                      border: `1px solid ${p.border}`,
                    }}
                  >
                    <span
                      className="font-serif italic text-xl"
                      style={{ color: p.accent }}
                    >
                      {theme.couple.monogram}
                    </span>
                    <span
                      className="text-[9px] uppercase tracking-[0.2em] mt-0.5"
                      style={{ color: p.muted }}
                    >
                      Save Date
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 2. COUNTDOWN */}
          <section className="px-6 md:px-12 max-w-5xl mx-auto py-8">
            <Countdown
              targetIso={theme.couple.dateISO}
              accentColor={p.accent}
              borderColor={p.border}
              mutedColor={p.muted}
            />
          </section>

          {/* 3. MEMPELAI */}
          <section className="px-6 md:px-12 max-w-5xl mx-auto py-20 text-center">
            <ThemeOrnament
              motif={theme.motif}
              color={p.accent}
              className="w-28 h-10 mx-auto mb-5"
            />
            <span
              className="text-[11px] uppercase tracking-[0.3em]"
              style={{ color: p.muted }}
            >
              Dengan Memohon Rahmat &amp; Ridho-Nya
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light">
              Kedua Mempelai
            </h2>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-stretch">
              {/* Bride */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl p-8 sm:p-10 flex flex-col justify-between"
                style={{
                  backgroundColor: p.surface,
                  border: `1px solid ${p.border}`,
                }}
              >
                <div>
                  <span
                    className="text-[10px] uppercase tracking-[0.28em]"
                    style={{ color: p.accent }}
                  >
                    The Bride
                  </span>
                  <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-normal">
                    {theme.couple.brideFull}
                  </h3>
                  <p
                    className="mt-4 text-sm leading-relaxed"
                    style={{ color: p.muted }}
                  >
                    {theme.couple.brideParents}
                  </p>
                </div>
                <p
                  className="mt-6 text-xs font-mono opacity-75"
                  style={{ color: p.accent }}
                >
                  {theme.couple.brideIg}
                </p>
              </motion.div>

              {/* Groom */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="rounded-3xl p-8 sm:p-10 flex flex-col justify-between"
                style={{
                  backgroundColor: p.surface,
                  border: `1px solid ${p.border}`,
                }}
              >
                <div>
                  <span
                    className="text-[10px] uppercase tracking-[0.28em]"
                    style={{ color: p.accent }}
                  >
                    The Groom
                  </span>
                  <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-normal">
                    {theme.couple.groomFull}
                  </h3>
                  <p
                    className="mt-4 text-sm leading-relaxed"
                    style={{ color: p.muted }}
                  >
                    {theme.couple.groomParents}
                  </p>
                </div>
                <p
                  className="mt-6 text-xs font-mono opacity-75"
                  style={{ color: p.accent }}
                >
                  {theme.couple.groomIg}
                </p>
              </motion.div>
            </div>
          </section>

          {/* 4. KISAH PERJALANAN (INTERACTIVE TIMELINE) */}
          <section
            className="py-20 px-6 md:px-12"
            style={{
              backgroundColor: p.surface,
              borderTop: `1px solid ${p.border}`,
              borderBottom: `1px solid ${p.border}`,
            }}
          >
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <span
                  className="text-[11px] uppercase tracking-[0.28em]"
                  style={{ color: p.accent }}
                >
                  Our Chronicle
                </span>
                <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light">
                  Jejak Kisah Kami
                </h2>
              </div>

              <div className="flex justify-center gap-3 mb-10 flex-wrap">
                {theme.story.map((chapter, idx) => {
                  const active = idx === activeChapter;
                  return (
                    <button
                      key={chapter.year}
                      type="button"
                      onClick={() => setActiveChapter(idx)}
                      className="px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.2em] transition-all cursor-pointer"
                      style={{
                        backgroundColor: active ? p.accent : "transparent",
                        color: active
                          ? theme.isDark
                            ? "#12100E"
                            : "#FAF7F2"
                          : p.muted,
                        border: `1px solid ${active ? p.accent : p.border}`,
                      }}
                    >
                      Bab {idx + 1} &bull; {chapter.year}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${themeId}-${activeChapter}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-3xl p-8 sm:p-12 text-center"
                  style={{
                    backgroundColor: p.surfaceElevated,
                    border: `1px solid ${p.border}`,
                  }}
                >
                  <span
                    className="font-serif italic text-2xl"
                    style={{ color: p.accent }}
                  >
                    {theme.story[activeChapter].year}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-light">
                    {theme.story[activeChapter].title}
                  </h3>
                  <p
                    className="mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
                    style={{ color: p.muted }}
                  >
                    {theme.story[activeChapter].caption}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* 5. RANGKAIAN ACARA & DRESS CODE */}
          <section className="py-20 px-6 md:px-12 max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <span
                className="text-[11px] uppercase tracking-[0.28em]"
                style={{ color: p.accent }}
              >
                Save The Dates
              </span>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light">
                Rangkaian Acara
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  label: "Bagian Pertama",
                  title: theme.events.ceremonyTitle,
                  time: theme.events.ceremonyTime,
                  venue: theme.events.ceremonyVenue,
                  address: theme.events.ceremonyAddress,
                },
                {
                  label: "Bagian Kedua",
                  title: theme.events.receptionTitle,
                  time: theme.events.receptionTime,
                  venue: theme.events.receptionVenue,
                  address: theme.events.receptionAddress,
                },
              ].map((ev) => (
                <div
                  key={ev.title}
                  className="rounded-3xl p-8 sm:p-10 flex flex-col justify-between"
                  style={{
                    backgroundColor: p.surfaceElevated,
                    border: `1px solid ${p.border}`,
                  }}
                >
                  <div>
                    <span
                      className="text-[10px] uppercase tracking-[0.26em]"
                      style={{ color: p.accent }}
                    >
                      {ev.label}
                    </span>
                    <h3 className="mt-2 font-serif text-3xl font-light">
                      {ev.title}
                    </h3>
                    <p
                      className="mt-4 text-sm font-medium tracking-wide"
                      style={{ color: p.text }}
                    >
                      {theme.couple.dateDisplay}
                    </p>
                    <p
                      className="mt-1 text-sm font-mono"
                      style={{ color: p.accent }}
                    >
                      {ev.time}
                    </p>
                    <div
                      className="my-6 h-px w-full"
                      style={{ backgroundColor: p.border }}
                    />
                    <p className="font-medium text-base">{ev.venue}</p>
                    <p
                      className="mt-1 text-sm leading-relaxed"
                      style={{ color: p.muted }}
                    >
                      {ev.address}
                    </p>
                  </div>

                  <div className="mt-7">
                    <a
                      href={theme.events.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] px-5 py-2.5 rounded-full transition-opacity hover:opacity-80"
                      style={{
                        backgroundColor: p.accentSoft,
                        color: p.accent,
                      }}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Petunjuk Arah Maps</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Dress code swatches */}
            <div
              className="mt-10 rounded-3xl p-7 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
              style={{
                backgroundColor: p.surface,
                border: `1px solid ${p.border}`,
              }}
            >
              <div className="text-center sm:text-left">
                <span
                  className="text-[10px] uppercase tracking-[0.26em]"
                  style={{ color: p.accent }}
                >
                  Palet Busana Tamu
                </span>
                <p className="mt-1 font-serif text-2xl font-light">
                  {theme.events.dressCodeLabel}
                </p>
              </div>
              <div className="flex items-center gap-4">
                {theme.events.dressCodeColors.map((swatch) => (
                  <div
                    key={swatch.name}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <span
                      className="w-9 h-9 rounded-full shadow-inner"
                      style={{
                        backgroundColor: swatch.hex,
                        border: `1px solid ${p.border}`,
                      }}
                    />
                    <span
                      className="text-[10px] tracking-wide"
                      style={{ color: p.muted }}
                    >
                      {swatch.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. GALERI FOTO & LIGHTBOX */}
          <section className="py-16 px-6 md:px-12 max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span
                  className="text-[11px] uppercase tracking-[0.28em]"
                  style={{ color: p.accent }}
                >
                  Editorial Gallery
                </span>
                <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light">
                  Bingkai Kenangan
                </h2>
              </div>
              <p className="text-xs max-w-xs" style={{ color: p.muted }}>
                Ketuk foto untuk melihat detail dalam tampilan galeri layar penuh.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {theme.galleryImages.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer ${
                    idx % 2 === 1 ? "md:translate-y-6" : ""
                  }`}
                  style={{ border: `1px solid ${p.border}` }}
                >
                  <Image
                    src={src}
                    alt={`Galeri ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </button>
              ))}
            </div>
          </section>

          {/* 7. RSVP & BUKU UCAPAN */}
          <section
            id="rsvp"
            className="py-20 px-6 md:px-12 max-w-5xl mx-auto mt-6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Form */}
              <div
                className="lg:col-span-5 rounded-3xl p-8"
                style={{
                  backgroundColor: p.surfaceElevated,
                  border: `1px solid ${p.border}`,
                }}
              >
                <span
                  className="text-[10px] uppercase tracking-[0.28em]"
                  style={{ color: p.accent }}
                >
                  RSVP &amp; Doa Restu
                </span>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light">
                  Konfirmasi Kehadiran
                </h2>

                <form onSubmit={handleRsvpSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      className="block text-[11px] uppercase tracking-[0.18em] mb-1.5"
                      style={{ color: p.muted }}
                    >
                      Nama Tamu
                    </label>
                    <input
                      type="text"
                      required
                      value={rsvpName}
                      onChange={(e) => setRsvpName(e.target.value)}
                      placeholder="Contoh: Ibu Kartika Sari"
                      className="w-full rounded-xl px-4 py-2.5 text-sm bg-transparent focus:outline-none"
                      style={{ border: `1px solid ${p.border}` }}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {(["Hadir", "Ragu", "Berhalangan"] as const).map(
                      (status) => {
                        const active = rsvpStatus === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() => setRsvpStatus(status)}
                            className="py-2 rounded-xl text-xs font-medium transition-all cursor-pointer"
                            style={{
                              backgroundColor: active
                                ? p.accent
                                : "transparent",
                              color: active
                                ? theme.isDark
                                  ? "#12100E"
                                  : "#FAF7F2"
                                : p.muted,
                              border: `1px solid ${
                                active ? p.accent : p.border
                              }`,
                            }}
                          >
                            {status}
                          </button>
                        );
                      }
                    )}
                  </div>

                  {rsvpStatus !== "Berhalangan" && (
                    <div>
                      <label
                        className="block text-[11px] uppercase tracking-[0.18em] mb-1.5"
                        style={{ color: p.muted }}
                      >
                        Jumlah Tamu
                      </label>
                      <select
                        value={rsvpGuests}
                        onChange={(e) => setRsvpGuests(Number(e.target.value))}
                        className="w-full rounded-xl px-4 py-2.5 text-sm bg-transparent focus:outline-none"
                        style={{
                          border: `1px solid ${p.border}`,
                          backgroundColor: p.surfaceElevated,
                        }}
                      >
                        <option value={1}>1 Orang</option>
                        <option value={2}>2 Orang</option>
                        <option value={3}>3 Orang (Keluarga)</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label
                      className="block text-[11px] uppercase tracking-[0.18em] mb-1.5"
                      style={{ color: p.muted }}
                    >
                      Ucapan &amp; Doa
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={rsvpMessage}
                      onChange={(e) => setRsvpMessage(e.target.value)}
                      placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
                      className="w-full rounded-xl px-4 py-2.5 text-sm bg-transparent focus:outline-none resize-none"
                      style={{ border: `1px solid ${p.border}` }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full text-xs uppercase tracking-[0.22em] font-medium transition-transform hover:scale-[1.01] cursor-pointer"
                    style={{
                      backgroundColor: p.accent,
                      color: theme.isDark ? "#12100E" : "#FAF7F2",
                    }}
                  >
                    {rsvpSubmitted ? "Terkirim — Terima Kasih!" : "Kirim Ucapan & RSVP"}
                  </button>
                </form>
              </div>

              {/* Guestbook Wall */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-serif text-3xl font-light">
                      Buku Ucapan ({wishes.length})
                    </h3>
                    <Heart
                      className="w-4 h-4"
                      style={{ color: p.accent }}
                    />
                  </div>

                  <div className="space-y-4 max-h-[430px] overflow-y-auto pr-1">
                    {wishes.map((wish) => (
                      <div
                        key={wish.id}
                        className="rounded-2xl p-5"
                        style={{
                          backgroundColor: p.surface,
                          border: `1px solid ${p.border}`,
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-serif text-xl font-medium">
                            {wish.name}
                          </span>
                          <span
                            className="text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full"
                            style={{
                              backgroundColor: p.accentSoft,
                              color: p.accent,
                            }}
                          >
                            {wish.status}
                            {wish.guests > 0 ? ` • ${wish.guests} Tamu` : ""}
                          </span>
                        </div>
                        <p
                          className="mt-2 text-sm leading-relaxed"
                          style={{ color: p.muted }}
                        >
                          {wish.message}
                        </p>
                        <p className="mt-2 text-[11px] opacity-55">
                          {wish.createdAt}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 8. TANDA KASIH / AMPLOP DIGITAL */}
          <section className="py-16 px-6 md:px-12 max-w-3xl mx-auto text-center">
            <div
              className="rounded-3xl p-8 sm:p-12"
              style={{
                backgroundColor: p.surface,
                border: `1px solid ${p.border}`,
              }}
            >
              <Gift
                className="w-6 h-6 mx-auto mb-3"
                style={{ color: p.accent }}
              />
              <h2 className="font-serif text-3xl sm:text-4xl font-light">
                Tanda Kasih
              </h2>
              <p
                className="mt-3 text-sm max-w-md mx-auto leading-relaxed"
                style={{ color: p.muted }}
              >
                Doa restu dan kehadiran Anda merupakan karunia terindah bagi
                kami. Namun apabila berkenan mengirimkan tanda kasih secara
                digital, kami menyediakannya dengan penuh hormat.
              </p>

              <button
                type="button"
                onClick={() => setGiftOpen((v) => !v)}
                className="mt-6 px-6 py-2.5 rounded-full text-xs uppercase tracking-[0.2em] transition-all cursor-pointer"
                style={{
                  border: `1px solid ${p.accent}`,
                  color: p.accent,
                }}
              >
                {giftOpen ? "Tutup Amplop Digital" : "Buka Amplop Digital"}
              </button>

              <AnimatePresence>
                {giftOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                      {theme.gifts.map((gift) => {
                        const isCopied = copiedAccount === gift.accountNumber;
                        return (
                          <div
                            key={gift.accountNumber}
                            className="rounded-2xl p-5 flex flex-col justify-between"
                            style={{
                              backgroundColor: p.surfaceElevated,
                              border: `1px solid ${p.border}`,
                            }}
                          >
                            <div>
                              <span
                                className="text-[10px] uppercase tracking-[0.22em]"
                                style={{ color: p.accent }}
                              >
                                {gift.bankName}
                              </span>
                              <p className="mt-2 font-mono text-lg tracking-wider">
                                {gift.accountNumber}
                              </p>
                              <p
                                className="mt-1 text-xs"
                                style={{ color: p.muted }}
                              >
                                a.n. {gift.accountHolder}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyAccount(gift.accountNumber)
                              }
                              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer"
                              style={{ color: p.accent }}
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Nomor Rekening Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Salin Nomor Rekening</span>
                                </>
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* FOOTER */}
          <footer
            className="py-14 px-6 text-center border-t"
            style={{ borderColor: p.border }}
          >
            <p className="font-serif italic text-3xl">
              {theme.couple.brideShort} &amp; {theme.couple.groomShort}
            </p>
            <p
              className="mt-2 text-[11px] uppercase tracking-[0.28em]"
              style={{ color: p.muted }}
            >
              {guestOnly ? (
                <>
                  {theme.couple.dateDisplay} &bull; {theme.couple.city}
                </>
              ) : (
                <>
                  Crafted Exclusively by{" "}
                  <Link href="/studio" className="underline underline-offset-4">
                    KISAH ATELIER
                  </Link>
                </>
              )}
            </p>
          </footer>
        </motion.main>
      )}

      {/* GALLERY LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxIdx(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Tutup galeri"
              className="absolute top-5 right-5 text-white/80 hover:text-white p-2 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx(
                  (lightboxIdx - 1 + theme.galleryImages.length) %
                    theme.galleryImages.length
                );
              }}
              aria-label="Foto sebelumnya"
              className="absolute left-3 sm:left-8 text-white/80 hover:text-white p-2 cursor-pointer"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            <div
              className="relative w-[90vw] max-w-4xl h-[82vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={theme.galleryImages[lightboxIdx]}
                alt="Foto penuh"
                fill
                sizes="90vw"
                className="rounded-2xl object-contain"
              />
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx(
                  (lightboxIdx + 1) % theme.galleryImages.length
                );
              }}
              aria-label="Foto berikutnya"
              className="absolute right-3 sm:right-8 text-white/80 hover:text-white p-2 cursor-pointer"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
