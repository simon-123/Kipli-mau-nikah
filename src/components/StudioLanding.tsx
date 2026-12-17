"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Disc3,
  ExternalLink,
  Mail,
  MessageCircle,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { THEMES, THEME_LIST, ThemeId } from "@/lib/themes";
import { weddingAudio } from "@/lib/audio";
import { ThemeOrnament, WaxSealButton } from "@/components/Ornaments";

type StudioTab = "guest-link" | "wax-audio" | "rsvp-gift";

const PACKAGES = [
  {
    tier: "Atelier Lite",
    price: "Rp 35.000",
    note: "Harga Promo Shopee • Aktif 3 Bulan • Siap 24 Jam",
    featured: false,
    description:
      "Paket hemat siap saing di Shopee & Facebook tanpa mengurangi kesan mewah. Cocok untuk akad nikah maupun resepsi intim.",
    items: [
      "Pilih 1 dari 12 Tema Nusantara & Luxury",
      "Loading Nama Mempelai + Segel Lilin Interaktif",
      "Musik Latar Kurasi Sesuai Tema Daerah / Luxury",
      "Personalisasi Nama Tamu Tanpa Batas (?to=NamaTamu)",
      "Countdown, Detail Lokasi Acara & Peta Google Maps",
      "Hingga 4 Foto Galeri & 1 Rekening Amplop Digital",
    ],
  },
  {
    tier: "Bespoke Editorial",
    price: "Rp 75.000",
    note: "Paling Laris • Aktif 1 Tahun • Bebas Revisi",
    featured: true,
    description:
      "Paket lengkap favorit pengantin dengan fitur interaktif penuh, request lagu MP3 sendiri, galeri lightbox, RSVP, dan buku ucapan.",
    items: [
      "Semua Fitur Atelier Lite + Masa Aktif 1 Tahun",
      "Request Lagu Custom Klien (Upload MP3 / Link Lagu)",
      "RSVP Konfirmasi Kehadiran & Buku Ucapan Tamu Live",
      "Amplop Digital Multi-Rekening dengan Copy Sekali Sentuh",
      "Galeri Foto Editorial + Lightbox Layar Penuh (Hingga 12 Foto)",
      "Palet Dress Code Interaktif & Kisah Perjalanan (Story Chapters)",
    ],
  },
  {
    tier: "Private Couture",
    price: "Rp 199.000",
    note: "Aktif Selamanya • Prioritas Express 6 Jam",
    featured: false,
    description:
      "Untuk pasangan atau Wedding Organizer yang menginginkan layanan terima beres prioritas, tanpa watermark, serta opsi custom domain (.com).",
    items: [
      "Semua Fitur Bespoke Editorial + Masa Aktif Selamanya",
      "Pengerjaan Prioritas Express (Selesai 6 Jam)",
      "White-Label Tanpa Watermark Studio + Custom Warna",
      "Bantuan Sebar Link WhatsApp Formal Siap Pakai",
      "Tersedia Add-On Custom Domain Pribadi (.com / .id)",
    ],
  },
];

export function StudioLanding() {
  const [selectedThemeId, setSelectedThemeId] = useState<ThemeId>("old-money");
  const [collectionFilter, setCollectionFilter] = useState<
    "all" | "nusantara" | "luxury"
  >("all");
  const activeTheme = THEMES[selectedThemeId];

  const filteredThemes = THEME_LIST.filter((t) =>
    collectionFilter === "all" ? true : t.collectionGroup === collectionFilter
  );

  const [heroGuestInput, setHeroGuestInput] = useState("Bapak Hendra Wijaya");
  const [studioTab, setStudioTab] = useState<StudioTab>("guest-link");
  const [broadcastInput, setBroadcastInput] = useState(
    "Bapak Hendra Wijaya\nIbu Clarissa & Keluarga\nDr. Adrian Tan"
  );
  const [copiedGuestIdx, setCopiedGuestIdx] = useState<number | null>(null);
  const [previewSealed, setPreviewSealed] = useState(true);
  const [audioPlaying, setAudioPlaying] = useState(false);

  // Order consultation modal state
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultPackage, setConsultPackage] = useState("Bespoke Editorial");
  const [consultCouple, setConsultCouple] = useState("");
  const [consultDate, setConsultDate] = useState("");
  const [consultNotes, setConsultNotes] = useState("");
  const [consultCopied, setConsultCopied] = useState(false);

  useEffect(() => {
    return () => {
      weddingAudio.stop();
    };
  }, []);

  const guestLines = broadcastInput
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 6);

  const buildInvitePath = (tId: ThemeId, guest: string) => {
    const clean = guest.trim() || "Tamu Kehormatan";
    return `/undangan/${tId}?to=${encodeURIComponent(clean)}`;
  };

  const handleSelectShowcaseTheme = (id: ThemeId) => {
    setSelectedThemeId(id);
    setPreviewSealed(true);
    weddingAudio.configure(
      THEMES[id].audio.presetId,
      THEMES[id].audio.customAudioUrl
    );
  };

  const handleToggleAudio = () => {
    weddingAudio.configure(
      activeTheme.audio.presetId,
      activeTheme.audio.customAudioUrl
    );
    const next = weddingAudio.toggle();
    setAudioPlaying(next);
  };

  const handlePreviewUnseal = () => {
    setPreviewSealed(false);
    weddingAudio.configure(
      activeTheme.audio.presetId,
      activeTheme.audio.customAudioUrl
    );
    if (!audioPlaying) {
      const started = weddingAudio.start();
      setAudioPlaying(started);
    }
  };

  const handleCopyBroadcast = (guest: string, idx: number) => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://kisahatelier.id";
    const url = `${origin}${buildInvitePath(selectedThemeId, guest)}`;
    const waText = `Kepada Yth. ${guest},\n\nDengan penuh rasa syukur dan kebahagiaan, kami mengundang Anda untuk menghadiri hari pernikahan ${activeTheme.couple.brideShort} & ${activeTheme.couple.groomShort}.\n\nSilakan buka undangan personal Anda melalui tautan berikut:\n${url}\n\nMerupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.`;

    navigator.clipboard?.writeText(waText);
    setCopiedGuestIdx(idx);
    window.setTimeout(() => setCopiedGuestIdx(null), 2200);
  };

  const handleCopyConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = `Halo KISAH ATELIER,\nSaya tertarik memesan undangan pernikahan digital.\n\n• Paket: ${consultPackage}\n• Tema Pilihan: ${activeTheme.name} (${activeTheme.subtitle})\n• Nama Mempelai: ${consultCouple || "-"}\n• Rencana Tanggal: ${consultDate || "-"}\n• Catatan: ${consultNotes || "-"}`;
    navigator.clipboard?.writeText(summary);
    setConsultCopied(true);
    window.setTimeout(() => setConsultCopied(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E1A16] paper-grain">
      {/* LIVE SPECIAL BANNER */}
      <div className="bg-[#1E1A16] text-[#FAF7F2] text-xs py-2.5 px-4 text-center border-b border-[#A68246]/30">
        <span className="text-[#D4B06A] uppercase tracking-[0.18em] font-medium mr-2">
          Live Test Wedding:
        </span>
        <span>
          Ananda Aprilia Sari &amp; Rafi Zakyy Afrhiza &bull; Sabtu, 19 Desember
          2026 di PPKDJU
        </span>
        <Link
          href="/undangan/kipli"
          className="ml-3 inline-flex items-center gap-1 underline text-[#D4B06A] hover:text-white font-medium"
        >
          <span>Buka Undangan</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 1. TOP ATELIER NAVIGATION */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#FAF7F2]/85 border-b border-[#1E1A16]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-18 flex items-center justify-between">
          <Link href="/studio" className="flex items-baseline gap-2.5">
            <span className="font-serif text-2xl tracking-[0.06em] font-medium">
              KISAH
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#A68246] font-medium">
              Atelier
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.2em] text-[#5C5349]">
            <a href="#koleksi" className="hover:text-[#1E1A16] transition-colors">
              Koleksi Tema
            </a>
            <a href="#fitur" className="hover:text-[#1E1A16] transition-colors">
              Studio UI/UX
            </a>
            <a href="#paket" className="hover:text-[#1E1A16] transition-colors">
              Paket &amp; Harga
            </a>
            <Link
              href="/builder"
              className="text-[#A68246] font-medium hover:text-[#1E1A16] transition-colors"
            >
              Admin Editor
            </Link>
            <Link
              href="/promo-kit"
              className="hover:text-[#1E1A16] transition-colors"
            >
              Promo Kit
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleAudio}
              title={audioPlaying ? "Matikan audio demo" : "Dengarkan audio ambient"}
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] px-3.5 py-2 rounded-full border border-[#1E1A16]/15 hover:border-[#A68246] transition-colors cursor-pointer"
            >
              {audioPlaying ? (
                <Volume2 className="w-3.5 h-3.5 text-[#A68246]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 opacity-60" />
              )}
              <span>{audioPlaying ? "Audio On" : "Ambient"}</span>
            </button>

            <Link
              href="/builder"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] px-4 py-2.5 rounded-full border border-[#1E1A16]/15 hover:border-[#A68246] transition-colors"
            >
              <span>Admin Editor</span>
            </Link>

            <Link
              href={buildInvitePath(selectedThemeId, heroGuestInput)}
              className="inline-flex items-center gap-1.5 bg-[#1E1A16] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] px-5 py-2.5 rounded-full hover:bg-[#332C25] transition-colors"
            >
              <span>Buka Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* 2. EDITORIAL HERO */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.28em] text-[#A68246] mb-6">
              <span className="w-7 h-px bg-[#A68246]" />
              <span>Bespoke Digital Stationery &bull; Jakarta &amp; Bali</span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl xl:text-[74px] font-light leading-[1.01] tracking-tight text-[#1E1A16]">
              Undangan Digital yang Terasa Seperti{" "}
              <span className="italic font-normal text-[#A68246]">
                Karya Cetak Tangan.
              </span>
            </h1>

            <p className="mt-7 text-base sm:text-lg text-[#5C5349] leading-relaxed max-w-2xl font-light">
              Bukan sekadar template kaku. KISAH Atelier memadukan tipografi
              majalah editorial, loading nama pengantin yang elegan, ritual
              segel lilin interaktif, musik daerah maupun lagu custom klien, dan
              12 tema mewah Nusantara hingga Editorial Luxury.
            </p>

            {/* Live Hero Personalizer Widget */}
            <div className="mt-10 p-5 sm:p-6 rounded-3xl bg-[#F3ECE1]/85 border border-[#1E1A16]/12 max-w-2xl">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#6B6156] font-medium">
                  Coba Personalisasi Link Tamu Langsung
                </span>
                <span className="text-[11px] font-mono text-[#A68246]">
                  ?to=NamaTamu
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={heroGuestInput}
                  onChange={(e) => setHeroGuestInput(e.target.value)}
                  placeholder="Ketik nama tamu kehormatan..."
                  className="flex-1 rounded-full bg-[#FAF7F2] border border-[#1E1A16]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#A68246]"
                />
                <Link
                  href={buildInvitePath(selectedThemeId, heroGuestInput)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A68246] text-[#FAF7F2] px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#916F38] transition-colors whitespace-nowrap"
                >
                  <span>Buka Undangan Ini</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <span className="text-[11px] text-[#6B6156]">Tema aktif:</span>
                {THEME_LIST.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectShowcaseTheme(t.id)}
                    className={`text-[11px] px-3 py-1 rounded-full border transition-all cursor-pointer ${
                      selectedThemeId === t.id
                        ? "bg-[#1E1A16] text-[#FAF7F2] border-[#1E1A16]"
                        : "border-[#1E1A16]/15 text-[#5C5349] hover:border-[#A68246]"
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Subtle Metrics / Trust Strip */}
            <div className="mt-10 pt-8 border-t border-[#1E1A16]/10 grid grid-cols-3 gap-6 max-w-xl">
              <div>
                <p className="font-serif text-3xl text-[#1E1A16]">12</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#6B6156]">
                  Tema Adat &amp; Luxury
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#1E1A16]">340+</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#6B6156]">
                  Perayaan Terwujud
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#1E1A16]">24 Jam</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#6B6156]">
                  Waktu Terbit Cepat
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Arch Editorial Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-[420px]">
              <div className="arch-frame bg-[#FFFFFF] p-3.5 border border-[#1E1A16]/12 shadow-[0_32px_80px_rgba(30,26,22,0.12)]">
                <div className="arch-frame overflow-hidden aspect-[3/4] relative">
                  <Image
                    src="/images/hero-editorial.jpg"
                    alt="Editorial Couple Portrait"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/65 via-black/20 to-transparent text-[#FAF7F2]">
                    <p className="text-[10px] uppercase tracking-[0.28em] opacity-80">
                      Issue No. 04 &mdash; Bespoke Digital
                    </p>
                    <p className="mt-1 font-serif italic text-2xl">
                      Timeless Editorial Poise
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Craftsmanship Card */}
              <div className="hidden sm:flex items-center gap-3.5 absolute -left-8 bottom-12 bg-[#FAF7F2] border border-[#1E1A16]/12 rounded-2xl px-4 py-3 shadow-[0_18px_40px_rgba(30,26,22,0.12)]">
                <div className="w-10 h-10 rounded-full bg-[#7E2E2B] text-[#F7EFE4] flex items-center justify-center font-serif italic text-sm">
                  K&amp;S
                </div>
                <div>
                  <p className="text-xs font-medium text-[#1E1A16]">
                    Segel Lilin Interaktif
                  </p>
                  <p className="text-[11px] text-[#6B6156]">
                    Sentuhan pembuka bernuansa cetak
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. QUIET LUXURY CRAFTSMANSHIP STRIP */}
      <section className="border-y border-[#1E1A16]/12 bg-[#F3ECE1]/65">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              num: "01",
              title: "Tipografi Kurasi",
              desc: "Kombinasi serif klasik bernapas editorial dengan keterbacaan presisi di layar ponsel.",
            },
            {
              num: "02",
              title: "Ritual Segel Lilin",
              desc: "Tamu disapa personal sebelum mengetuk segel lilin untuk membuka isi undangan.",
            },
            {
              num: "03",
              title: "Musik Ambient Alami",
              desc: "Harmoni piano lembut melayang yang memberi suasana khidmat begitu undangan terbuka.",
            },
            {
              num: "04",
              title: "Siap Jual Untuk Bisnis",
              desc: "Mendukung banyak tema, generator link WhatsApp tamu, RSVP & amplop digital.",
            },
          ].map((item) => (
            <div key={item.num} className="space-y-2">
              <span className="font-mono text-[11px] text-[#A68246]">
                {item.num}
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#1E1A16]">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#5C5349]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE MULTI-THEME LIVE SHOWCASE */}
      <section id="koleksi" className="max-w-7xl mx-auto px-6 md:px-10 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#A68246]">
              The Curated Editions &bull; Sabang Sampai Merauke
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light tracking-tight">
              Dua Belas Tema Nusantara &amp;{" "}
              <span className="italic">Kemewahan Editorial.</span>
            </h2>
          </div>
          <p className="text-sm text-[#5C5349] max-w-md leading-relaxed">
            Dari Aceh, Batak, Minang, Betawi, Sunda, Jawa, Bali, Bugis hingga
            Papua — lengkap dengan ornamen budaya, musik pengiring yang serasi,
            dan tema luxury modern.
          </p>
        </div>

        {/* Collection Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {[
            { id: "all" as const, label: `Semua Koleksi (${THEME_LIST.length})` },
            {
              id: "nusantara" as const,
              label: `Nusantara: Sabang – Merauke (${
                THEME_LIST.filter((t) => t.collectionGroup === "nusantara").length
              })`,
            },
            { id: "luxury" as const, label: "Luxury & Editorial (3)" },
          ].map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setCollectionFilter(pill.id)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] transition-all cursor-pointer ${
                collectionFilter === pill.id
                  ? "bg-[#1E1A16] text-[#FAF7F2]"
                  : "bg-[#F3ECE1] text-[#5C5349] border border-[#1E1A16]/12 hover:border-[#A68246]"
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Theme Selector List */}
          <div className="lg:col-span-6 space-y-4 max-h-[700px] overflow-y-auto pr-1">
            {filteredThemes.map((themeItem) => {
              const isSelected = themeItem.id === selectedThemeId;
              return (
                <div
                  key={themeItem.id}
                  onClick={() => handleSelectShowcaseTheme(themeItem.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleSelectShowcaseTheme(themeItem.id);
                    }
                  }}
                  className={`group rounded-3xl p-6 transition-all duration-300 cursor-pointer border ${
                    isSelected
                      ? "bg-[#FFFFFF] border-[#A68246] shadow-[0_20px_50px_rgba(30,26,22,0.08)]"
                      : "bg-[#F3ECE1]/50 border-[#1E1A16]/10 hover:bg-[#FFFFFF]/80"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-20 rounded-xl overflow-hidden shrink-0 border border-[#1E1A16]/10">
                        <Image
                          src={themeItem.image}
                          alt={themeItem.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase tracking-[0.22em] text-[#A68246] font-medium">
                            {themeItem.category}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#A68246]/12 text-[#8C6B32]">
                            {themeItem.badge}
                          </span>
                        </div>
                        <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-normal text-[#1E1A16]">
                          {themeItem.name}
                        </h3>
                        <p className="text-xs text-[#6B6156]">
                          {themeItem.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Palette Swatches */}
                    <div className="hidden sm:flex items-center -space-x-1.5 pt-1">
                      {[
                        themeItem.palette.bg,
                        themeItem.palette.surface,
                        themeItem.palette.accent,
                        themeItem.palette.text,
                      ].map((hex, i) => (
                        <span
                          key={`${themeItem.id}-${i}`}
                          className="w-5 h-5 rounded-full border border-white shadow-sm"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-[#5C5349] leading-relaxed">
                    {themeItem.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#1E1A16]/10 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-[#6B6156]">
                      ♪ {themeItem.audio.trackTitle}
                    </span>
                    <Link
                      href={buildInvitePath(themeItem.id, heroGuestInput)}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-[#1E1A16] hover:text-[#A68246] transition-colors"
                    >
                      <span>Buka Fullscreen</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Interactive Mobile Editorial Preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 flex flex-col items-center">
            <div className="w-full max-w-[400px] rounded-[42px] p-3 bg-[#1E1A16] shadow-[0_38px_90px_rgba(30,26,22,0.22)]">
              <div
                className="rounded-[32px] overflow-hidden min-h-[600px] relative flex flex-col justify-between transition-colors duration-500"
                style={{
                  backgroundColor: activeTheme.palette.bg,
                  color: activeTheme.palette.text,
                }}
              >
                {/* Top phone notch indicator */}
                <div className="px-6 pt-4 pb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] opacity-60">
                  <span>{activeTheme.name}</span>
                  <button
                    type="button"
                    onClick={() => setPreviewSealed((v) => !v)}
                    className="underline cursor-pointer"
                  >
                    {previewSealed ? "Live Cover" : "Tutup Amplop"}
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {previewSealed ? (
                    <motion.div
                      key={`sealed-${activeTheme.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      className="flex-1 px-7 py-8 flex flex-col items-center justify-center text-center"
                    >
                      <span
                        className="text-[9px] uppercase tracking-[0.32em]"
                        style={{ color: activeTheme.palette.muted }}
                      >
                        The Wedding Of
                      </span>
                      <div className="my-3">
                        <ThemeOrnament
                          motif={activeTheme.motif}
                          color={activeTheme.palette.accent}
                          className="w-24 h-8"
                        />
                      </div>
                      <h4 className="font-serif text-4xl font-light leading-tight">
                        {activeTheme.couple.brideShort}
                        <span
                          className="italic block text-2xl my-0.5"
                          style={{ color: activeTheme.palette.accent }}
                        >
                          &amp; {activeTheme.couple.groomShort}
                        </span>
                      </h4>
                      <p
                        className="mt-3 text-[10px] uppercase tracking-[0.24em]"
                        style={{ color: activeTheme.palette.muted }}
                      >
                        {activeTheme.couple.dateDisplay}
                      </p>

                      <div
                        className="mt-6 w-full rounded-2xl px-4 py-3"
                        style={{
                          backgroundColor: activeTheme.palette.surface,
                          border: `1px solid ${activeTheme.palette.border}`,
                        }}
                      >
                        <p
                          className="text-[9px] uppercase tracking-[0.22em]"
                          style={{ color: activeTheme.palette.muted }}
                        >
                          Kepada Yth.
                        </p>
                        <p className="mt-0.5 font-serif italic text-lg truncate">
                          {heroGuestInput || "Tamu Kehormatan"}
                        </p>
                      </div>

                      <div className="mt-7">
                        <WaxSealButton
                          monogram={activeTheme.couple.monogram}
                          bg={activeTheme.palette.sealBg}
                          textColor={activeTheme.palette.sealText}
                          label="Ketuk Segel Demo"
                          size="md"
                          onClick={handlePreviewUnseal}
                        />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`open-${activeTheme.id}`}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 px-6 pb-7 pt-2 flex flex-col justify-between text-center"
                    >
                      <div>
                        <div
                          className="arch-frame overflow-hidden aspect-[4/3] p-1.5 mx-auto max-w-[260px]"
                          style={{
                            backgroundColor: activeTheme.palette.surfaceElevated,
                            border: `1px solid ${activeTheme.palette.border}`,
                          }}
                        >
                          <div className="arch-frame relative w-full h-full overflow-hidden">
                            <Image
                              src={activeTheme.image}
                              alt={activeTheme.name}
                              fill
                              sizes="260px"
                              className="object-cover"
                            />
                          </div>
                        </div>

                        <h4 className="mt-5 font-serif text-3xl font-light">
                          {activeTheme.couple.brideShort} &amp;{" "}
                          {activeTheme.couple.groomShort}
                        </h4>
                        <p
                          className="mt-1 text-[10px] uppercase tracking-[0.22em]"
                          style={{ color: activeTheme.palette.accent }}
                        >
                          {activeTheme.events.ceremonyVenue}
                        </p>
                        <p
                          className="mt-3 text-xs italic font-serif leading-relaxed px-2"
                          style={{ color: activeTheme.palette.muted }}
                        >
                          &ldquo;{activeTheme.couple.quote}&rdquo;
                        </p>
                      </div>

                      <div className="mt-5 space-y-2.5">
                        <Link
                          href={buildInvitePath(activeTheme.id, heroGuestInput)}
                          className="block w-full py-3 rounded-full text-[11px] uppercase tracking-[0.2em] font-medium transition-opacity hover:opacity-90"
                          style={{
                            backgroundColor: activeTheme.palette.accent,
                            color: activeTheme.isDark ? "#12100E" : "#FAF7F2",
                          }}
                        >
                          Jelajahi Halaman Lengkap &rarr;
                        </Link>
                        <button
                          type="button"
                          onClick={() => setPreviewSealed(true)}
                          className="text-[11px] underline opacity-65 cursor-pointer"
                        >
                          Pasang Kembali Segel Lilin
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STUDIO UI/UX LAB & WHATSAPP BROADCAST GENERATOR */}
      <section
        id="fitur"
        className="py-24 px-6 md:px-10 border-y border-[#1E1A16]/12 bg-[#F3ECE1]/55"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#A68246]">
              Interactive Atelier Tools
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light">
              Bukan Sekadar Tampilan —{" "}
              <span className="italic">Dirancang Untuk Operasional Bisnis.</span>
            </h2>
          </div>

          {/* Interactive Tabs */}
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              {
                id: "guest-link" as const,
                label: "01. Generator Sebar Tamu WhatsApp",
              },
              {
                id: "wax-audio" as const,
                label: "02. Penguji Audio & Segel Lilin",
              },
              {
                id: "rsvp-gift" as const,
                label: "03. RSVP, Ucapan & Amplop Digital",
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStudioTab(tab.id)}
                className={`px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] transition-all cursor-pointer ${
                  studioTab === tab.id
                    ? "bg-[#1E1A16] text-[#FAF7F2]"
                    : "bg-[#FAF7F2] text-[#5C5349] border border-[#1E1A16]/12 hover:border-[#A68246]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="rounded-[32px] bg-[#FFFFFF] border border-[#1E1A16]/12 p-6 sm:p-10 shadow-[0_24px_60px_rgba(30,26,22,0.06)]">
            {studioTab === "guest-link" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <h3 className="font-serif text-3xl font-light">
                    Buat Pesan Personal Otomatis
                  </h3>
                  <p className="text-sm text-[#5C5349] leading-relaxed">
                    Klien Anda cukup menuliskan daftar nama tamu (satu per baris).
                    Sistem otomatis meracik tautan personal dan kalimat sapaan
                    formal siap tempel ke WhatsApp.
                  </p>
                  <textarea
                    rows={5}
                    value={broadcastInput}
                    onChange={(e) => setBroadcastInput(e.target.value)}
                    className="w-full rounded-2xl border border-[#1E1A16]/15 bg-[#FAF7F2] p-4 text-sm focus:outline-none focus:border-[#A68246]"
                    placeholder="Tulis 1 nama tamu per baris..."
                  />
                </div>

                <div className="lg:col-span-7 space-y-3">
                  {guestLines.map((guest, idx) => (
                    <div
                      key={`${guest}-${idx}`}
                      className="rounded-2xl border border-[#1E1A16]/12 bg-[#FAF7F2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-serif text-xl text-[#1E1A16]">
                          {guest}
                        </p>
                        <p className="text-xs font-mono text-[#A68246] truncate">
                          {buildInvitePath(selectedThemeId, guest)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyBroadcast(guest, idx)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1E1A16] text-[#FAF7F2] text-xs cursor-pointer hover:bg-[#332C25]"
                        >
                          {copiedGuestIdx === idx ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Tersalin!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Salin Teks WA</span>
                            </>
                          )}
                        </button>
                        <Link
                          href={buildInvitePath(selectedThemeId, guest)}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#1E1A16]/15 hover:border-[#A68246]"
                          title="Buka undangan tamu ini"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {studioTab === "wax-audio" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#A68246]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Tactile Opening Experience</span>
                  </span>
                  <h3 className="font-serif text-3xl font-light">
                    Musik Ambient &amp; Vinyl Controller
                  </h3>
                  <p className="text-sm text-[#5C5349] leading-relaxed">
                    Saat tamu mengetuk segel lilin untuk membuka undangan, alunan
                    piano ambient lembut otomatis mengalun perlahan. Dilengkapi
                    piringan vinyl berputar yang bisa dijeda kapan saja.
                  </p>
                  <button
                    type="button"
                    onClick={handleToggleAudio}
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#1E1A16] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] cursor-pointer"
                  >
                    <Disc3
                      className={`w-4 h-4 ${
                        audioPlaying ? "animate-vinyl" : "animate-vinyl-paused"
                      }`}
                    />
                    <span>
                      {audioPlaying
                        ? "Jeda Musik Ambient"
                        : "Putar Sampel Musik Ambient"}
                    </span>
                  </button>
                </div>

                <div className="rounded-3xl bg-[#FAF7F2] border border-[#1E1A16]/12 p-8 flex flex-col items-center justify-center text-center">
                  <WaxSealButton
                    monogram={activeTheme.couple.monogram}
                    bg={activeTheme.palette.sealBg}
                    textColor={activeTheme.palette.sealText}
                    label={`Segel Tema ${activeTheme.name}`}
                    onClick={handleToggleAudio}
                  />
                </div>
              </div>
            )}

            {studioTab === "rsvp-gift" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <h3 className="font-serif text-3xl font-light">
                    RSVP Real-Time &amp; Amplop Digital Elegan
                  </h3>
                  <p className="text-sm text-[#5C5349] leading-relaxed">
                    Tamu dapat mengonfirmasi kehadiran beserta jumlah tamu dan
                    meninggalkan doa restu di dinding ucapan. Fitur Amplop
                    Digital tampil tersembunyi di balik tombol elegan agar tetap
                    menjaga kesantunan undangan.
                  </p>
                  <Link
                    href={`/undangan/${selectedThemeId}#rsvp`}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A68246] font-medium hover:underline"
                  >
                    <span>Coba Langsung di Demo Tema {activeTheme.name}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="rounded-3xl bg-[#FAF7F2] border border-[#1E1A16]/12 p-6 space-y-4">
                  {activeTheme.initialWishes.map((w) => (
                    <div
                      key={w.id}
                      className="rounded-2xl bg-white p-4 border border-[#1E1A16]/10"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-lg">{w.name}</span>
                        <span className="text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full bg-[#A68246]/15 text-[#8C6B32]">
                          {w.status} &bull; {w.guests} Tamu
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#5C5349]">
                        {w.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. PACKAGES & INVESTMENT */}
      <section id="paket" className="max-w-7xl mx-auto px-6 md:px-10 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#A68246]">
            Commission &amp; Packages
          </span>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light">
            Investasi Undangan Kurasi
          </h2>
          <p className="mt-4 text-sm text-[#5C5349] leading-relaxed">
            Struktur paket siap jual untuk bisnis studio undangan Anda — mulai
            dari edisi kurasi cepat hingga karya khusus berdomain pribadi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.tier}
              className={`rounded-[30px] p-8 sm:p-9 flex flex-col justify-between transition-transform duration-300 ${
                pkg.featured
                  ? "bg-[#1E1A16] text-[#FAF7F2] shadow-[0_32px_80px_rgba(30,26,22,0.22)]"
                  : "bg-[#FFFFFF] text-[#1E1A16] border border-[#1E1A16]/12"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[10px] uppercase tracking-[0.26em] ${
                      pkg.featured ? "text-[#D4B06A]" : "text-[#A68246]"
                    }`}
                  >
                    {pkg.tier}
                  </span>
                  {pkg.featured && (
                    <span className="text-[10px] uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[#D4B06A]/20 text-[#D4B06A]">
                      Signature Choice
                    </span>
                  )}
                </div>

                <p className="mt-5 font-serif text-4xl font-light">
                  {pkg.price}
                </p>
                <p
                  className={`mt-1 text-xs ${
                    pkg.featured ? "text-[#FAF7F2]/65" : "text-[#6B6156]"
                  }`}
                >
                  {pkg.note}
                </p>

                <p
                  className={`mt-5 text-sm leading-relaxed ${
                    pkg.featured ? "text-[#FAF7F2]/80" : "text-[#5C5349]"
                  }`}
                >
                  {pkg.description}
                </p>

                <div
                  className={`my-6 h-px ${
                    pkg.featured ? "bg-[#FAF7F2]/15" : "bg-[#1E1A16]/10"
                  }`}
                />

                <ul className="space-y-3">
                  {pkg.items.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-xs leading-relaxed"
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.featured ? "text-[#D4B06A]" : "text-[#A68246]"
                        }`}
                      />
                      <span
                        className={
                          pkg.featured ? "text-[#FAF7F2]/85" : "text-[#423A33]"
                        }
                      >
                        {line}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setConsultPackage(pkg.tier);
                  setConsultOpen(true);
                }}
                className={`mt-8 w-full py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer ${
                  pkg.featured
                    ? "bg-[#D4B06A] text-[#1E1A16] hover:bg-[#C39D55]"
                    : "bg-[#1E1A16] text-[#FAF7F2] hover:bg-[#332C25]"
                }`}
              >
                Pesan Paket Ini
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 7. EDITORIAL FOOTER */}
      <footer className="border-t border-[#1E1A16]/12 bg-[#F3ECE1]/70 pt-16 pb-12 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#1E1A16]/10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-3xl tracking-[0.06em]">
                  KISAH
                </span>
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#A68246]">
                  Atelier
                </span>
              </div>
              <p className="text-sm text-[#5C5349] max-w-sm leading-relaxed">
                Studio perancangan undangan pernikahan digital bergaya editorial.
                Mengubah setiap undangan menjadi kenangan awal yang berkelas.
              </p>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#A68246]">
                Akses Cepat Demo Tema
              </p>
              <div className="flex flex-col space-y-2 text-sm text-[#423A33]">
                {THEME_LIST.map((t) => (
                  <Link
                    key={t.id}
                    href={`/undangan/${t.id}`}
                    className="hover:text-[#A68246] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>
                      {t.name} &mdash; {t.subtitle}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#A68246]">
                Studio Concierge
              </p>
              <p className="text-sm text-[#5C5349]">
                Senin &ndash; Sabtu, 09.00 &ndash; 19.00 WIB
              </p>
              <button
                type="button"
                onClick={() => setConsultOpen(true)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] px-5 py-2.5 rounded-full border border-[#1E1A16]/20 hover:border-[#A68246] transition-colors cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Jadwalkan Konsultasi</span>
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B6156]">
            <span>&copy; 2026 KISAH ATELIER. All rights reserved.</span>
            <span className="font-serif italic text-base text-[#1E1A16]">
              Crafted with human poise &amp; editorial detail.
            </span>
          </div>
        </div>
      </footer>

      {/* CONSULTATION / ORDER MODAL */}
      <AnimatePresence>
        {consultOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setConsultOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[28px] bg-[#FAF7F2] text-[#1E1A16] border border-[#1E1A16]/15 p-7 sm:p-9 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setConsultOpen(false)}
                aria-label="Tutup modal"
                className="absolute top-5 right-5 p-2 opacity-60 hover:opacity-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-[10px] uppercase tracking-[0.26em] text-[#A68246]">
                Bespoke Order Brief
              </span>
              <h3 className="mt-1.5 font-serif text-3xl font-light">
                Mulai Pembuatan Undangan
              </h3>
              <p className="mt-2 text-xs text-[#5C5349]">
                Lengkapi detail ringkas berikut untuk menyalin format pemesanan
                siap kirim ke WhatsApp studio.
              </p>

              <form onSubmit={handleCopyConsultation} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6B6156] mb-1">
                      Paket Pilihan
                    </label>
                    <select
                      value={consultPackage}
                      onChange={(e) => setConsultPackage(e.target.value)}
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2.5 text-sm focus:outline-none"
                    >
                      {PACKAGES.map((p) => (
                        <option key={p.tier} value={p.tier}>
                          {p.tier} ({p.price})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6B6156] mb-1">
                      Tema Pilihan
                    </label>
                    <select
                      value={selectedThemeId}
                      onChange={(e) =>
                        setSelectedThemeId(e.target.value as ThemeId)
                      }
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2.5 text-sm focus:outline-none"
                    >
                      {THEME_LIST.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name} ({t.subtitle})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6B6156] mb-1">
                    Nama Panggilan Mempelai
                  </label>
                  <input
                    type="text"
                    required
                    value={consultCouple}
                    onChange={(e) => setConsultCouple(e.target.value)}
                    placeholder="Contoh: Celine & Julian"
                    className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-4 py-2.5 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6B6156] mb-1">
                    Rencana Tanggal Acara
                  </label>
                  <input
                    type="text"
                    value={consultDate}
                    onChange={(e) => setConsultDate(e.target.value)}
                    placeholder="Contoh: 24 Oktober 2027"
                    className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-4 py-2.5 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6B6156] mb-1">
                    Catatan Khusus
                  </label>
                  <textarea
                    rows={2}
                    value={consultNotes}
                    onChange={(e) => setConsultNotes(e.target.value)}
                    placeholder="Misal: pakai domain khusus, nuansa warna lebih hangat..."
                    className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-4 py-2.5 text-sm focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#1E1A16] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#332C25] transition-colors cursor-pointer"
                >
                  {consultCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#D4B06A]" />
                      <span>Brief Pemesanan Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4" />
                      <span>Salin Brief Konsultasi WhatsApp</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
