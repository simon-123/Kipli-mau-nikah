"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  Download,
  Heart,
  Image as ImageIcon,
  Landmark,
  Music,
  Palette,
  Plus,
  Save,
  Send,
  Trash2,
  Upload,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import { THEMES, THEME_LIST, ThemeConfig, ThemeId } from "@/lib/themes";
import { AUDIO_PRESETS, AudioPresetId, weddingAudio } from "@/lib/audio";
import {
  CLIENTS_CHANGED_EVENT,
  SavedClientRecord,
  compressImageFile,
  createClientFromTheme,
  deleteClientRecord,
  parseSavedClients,
  readClientsRaw,
  saveClientRecord,
  slugifyClientName,
} from "@/lib/client-store";
import { ThemeOrnament, WaxSealButton } from "@/components/Ornaments";

type BuilderTab =
  | "theme"
  | "couple"
  | "venue"
  | "photos"
  | "gifts"
  | "share";

const TABS: { id: BuilderTab; label: string; icon: React.ReactNode }[] = [
  { id: "theme", label: "Tema & Cover", icon: <Palette className="w-3.5 h-3.5" /> },
  { id: "couple", label: "Mempelai", icon: <Users className="w-3.5 h-3.5" /> },
  { id: "venue", label: "Gedung & Maps", icon: <Building2 className="w-3.5 h-3.5" /> },
  { id: "photos", label: "Foto & Galeri", icon: <ImageIcon className="w-3.5 h-3.5" /> },
  { id: "gifts", label: "Rekening & Kisah", icon: <Landmark className="w-3.5 h-3.5" /> },
  { id: "share", label: "Sebar & Export", icon: <Send className="w-3.5 h-3.5" /> },
];

function toDateTimeLocal(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "2027-10-24T10:00";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function AdminBuilder() {
  const searchParams = useSearchParams();
  const requestedSlug = searchParams.get("slug");

  const rawClients = useSyncExternalStore(
    (onStoreChange) => {
      const handler = () => onStoreChange();
      window.addEventListener("storage", handler);
      window.addEventListener(CLIENTS_CHANGED_EVENT, handler);
      return () => {
        window.removeEventListener("storage", handler);
        window.removeEventListener(CLIENTS_CHANGED_EVENT, handler);
      };
    },
    () => readClientsRaw(),
    () => null
  );

  const savedClients = useMemo(
    () => parseSavedClients(rawClients),
    [rawClients]
  );

  const [draft, setDraft] = useState<SavedClientRecord>(() =>
    createClientFromTheme("old-money", "celine-julian-custom")
  );
  const [loadedSlugMarker, setLoadedSlugMarker] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<BuilderTab>("theme");
  const [previewMode, setPreviewMode] = useState<"loading" | "cover" | "inside">(
    "cover"
  );
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [uploadingInfo, setUploadingInfo] = useState<string | null>(null);
  const [testGuestName, setTestGuestName] = useState("Bapak Hendra Wijaya");
  const [copiedWa, setCopiedWa] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [audioTesting, setAudioTesting] = useState(false);

  const heroFileRef = useRef<HTMLInputElement | null>(null);
  const galleryFileRef = useRef<HTMLInputElement | null>(null);
  const importFileRef = useRef<HTMLInputElement | null>(null);
  const audioFileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      weddingAudio.stop();
    };
  }, []);

  // Sync initial requestedSlug once savedClients hydrates
  const matchedRequested = useMemo(
    () =>
      requestedSlug
        ? savedClients.find((c) => c.slug === requestedSlug)
        : undefined,
    [requestedSlug, savedClients]
  );

  const activeDraft: SavedClientRecord =
    matchedRequested && loadedSlugMarker !== matchedRequested.slug
      ? matchedRequested
      : draft;

  const baseTheme = THEMES[activeDraft.baseThemeId];
  const cfg = activeDraft.config;
  const p = baseTheme.palette;

  const updateDraft = (updater: (prev: SavedClientRecord) => SavedClientRecord) => {
    setDraft((prev) => {
      const source =
        matchedRequested && loadedSlugMarker !== matchedRequested.slug
          ? matchedRequested
          : prev;
      if (matchedRequested && loadedSlugMarker !== matchedRequested.slug) {
        setLoadedSlugMarker(matchedRequested.slug);
      }
      return updater(source);
    });
  };

  const updateConfig = (updater: (prev: ThemeConfig) => ThemeConfig) => {
    updateDraft((prev) => ({
      ...prev,
      config: updater(prev.config),
    }));
  };

  const handleSwitchBaseTheme = (nextThemeId: ThemeId) => {
    const nextPaletteTheme = THEMES[nextThemeId];
    updateDraft((prev) => ({
      ...prev,
      baseThemeId: nextThemeId,
      config: {
        ...prev.config,
        id: nextThemeId,
        isDark: nextPaletteTheme.isDark,
        motif: nextPaletteTheme.motif,
        palette: nextPaletteTheme.palette,
        audio: prev.config.audio?.customAudioUrl
          ? prev.config.audio
          : nextPaletteTheme.audio,
      },
    }));
  };

  const handleToggleAudioTest = () => {
    weddingAudio.configure(cfg.audio.presetId, cfg.audio.customAudioUrl);
    const playing = weddingAudio.toggle();
    setAudioTesting(playing);
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      setSaveNotice("File audio > 2.5MB. Sebaiknya tempel link URL .mp3 agar penyimpanan tetap ringan.");
      e.target.value = "";
      window.setTimeout(() => setSaveNotice(null), 3500);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      updateConfig((prev) => ({
        ...prev,
        audio: {
          ...prev.audio,
          trackTitle: file.name.replace(/\.[^/.]+$/, ""),
          customAudioUrl: dataUrl,
        },
      }));
      setSaveNotice(`Lagu "${file.name}" berhasil dipasang!`);
      window.setTimeout(() => setSaveNotice(null), 2600);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleCreateNewClient = (themeId: ThemeId = "old-money") => {
    const fresh = createClientFromTheme(themeId);
    setLoadedSlugMarker(fresh.slug);
    setDraft(fresh);
    saveClientRecord(fresh);
    setSaveNotice(`Proyek baru "${fresh.slug}" dibuat & disimpan`);
    window.setTimeout(() => setSaveNotice(null), 2600);
  };

  const handleSelectSavedClient = (record: SavedClientRecord) => {
    setLoadedSlugMarker(record.slug);
    setDraft(record);
  };

  const handleSave = () => {
    const cleanSlug =
      slugifyClientName(activeDraft.slug) || `klien-${Date.now().toString().slice(-4)}`;
    const normalized: SavedClientRecord = {
      ...activeDraft,
      slug: cleanSlug,
    };
    setLoadedSlugMarker(cleanSlug);
    setDraft(normalized);
    saveClientRecord(normalized);
    setSaveNotice("Tersimpan! Link undangan langsung aktif.");
    window.setTimeout(() => setSaveNotice(null), 2800);
  };

  const handleDeleteClient = (slug: string) => {
    deleteClientRecord(slug);
    if (activeDraft.slug === slug) {
      const fresh = createClientFromTheme("old-money", "klien-baru");
      setLoadedSlugMarker(fresh.slug);
      setDraft(fresh);
    }
  };

  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingInfo("Mengompres foto utama...");
    try {
      const dataUrl = await compressImageFile(file, 1200);
      updateConfig((prev) => ({
        ...prev,
        image: dataUrl,
        galleryImages: [dataUrl, ...prev.galleryImages.slice(1)],
      }));
      setUploadingInfo("Foto utama berhasil dipasang!");
    } catch {
      setUploadingInfo("Gagal membaca gambar.");
    } finally {
      e.target.value = "";
      window.setTimeout(() => setUploadingInfo(null), 2400);
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 6);
    if (files.length === 0) return;
    setUploadingInfo(`Memproses ${files.length} foto galeri...`);
    try {
      const encoded = await Promise.all(
        files.map((f) => compressImageFile(f, 1000))
      );
      updateConfig((prev) => ({
        ...prev,
        galleryImages: [...prev.galleryImages, ...encoded].slice(0, 8),
      }));
      setUploadingInfo(`${encoded.length} foto ditambahkan ke galeri.`);
    } catch {
      setUploadingInfo("Sebagian foto gagal diproses.");
    } finally {
      e.target.value = "";
      window.setTimeout(() => setUploadingInfo(null), 2400);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(activeDraft, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeDraft.slug || "klien"}.kisah.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as SavedClientRecord;
      if (parsed?.slug && parsed?.config?.couple) {
        setLoadedSlugMarker(parsed.slug);
        setDraft(parsed);
        saveClientRecord(parsed);
        setSaveNotice(`Data "${parsed.slug}" berhasil diimpor!`);
      }
    } catch {
      setSaveNotice("Format JSON tidak valid.");
    } finally {
      e.target.value = "";
      window.setTimeout(() => setSaveNotice(null), 2800);
    }
  };

  const liveInviteUrl = `/undangan/${
    slugifyClientName(activeDraft.slug) || activeDraft.baseThemeId
  }?to=${encodeURIComponent(testGuestName || "Tamu Kehormatan")}`;

  const handleCopyWaTemplate = () => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://kisahatelier.id";
    const message = `Kepada Yth. ${testGuestName},\n\nDengan memohon rahmat dan ridho-Nya, kami mengundang Anda untuk menghadiri hari pernikahan ${cfg.couple.brideShort} & ${cfg.couple.groomShort}.\n\nBuka undangan digital Anda di:\n${origin}${liveInviteUrl}\n\nKehadiran serta doa restu Anda adalah kehormatan bagi kami.`;
    navigator.clipboard?.writeText(message);
    setCopiedWa(true);
    window.setTimeout(() => setCopiedWa(false), 2200);
  };

  const handleCopyCodeSnippet = () => {
    navigator.clipboard?.writeText(JSON.stringify(cfg, null, 2));
    setCopiedSnippet(true);
    window.setTimeout(() => setCopiedSnippet(false), 2400);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E1A16] paper-grain">
      {/* TOP BAR */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#FAF7F2]/90 border-b border-[#1E1A16]/12">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-18 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link
              href="/studio"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] px-3.5 py-2 rounded-full border border-[#1E1A16]/15 hover:border-[#A68246] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Studio</span>
            </Link>
            <div>
              <p className="font-serif text-xl sm:text-2xl leading-none">
                Atelier Admin Builder
              </p>
              <p className="text-[11px] text-[#6B6156] mt-0.5">
                Isi data pengantin, foto, gedung &amp; rekening tanpa sentuh kode
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {saveNotice && (
              <span className="hidden md:inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-[#A68246]/15 text-[#7F5E28]">
                <Check className="w-3.5 h-3.5" />
                <span>{saveNotice}</span>
              </span>
            )}

            <button
              type="button"
              onClick={() => handleCreateNewClient(activeDraft.baseThemeId)}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] px-4 py-2.5 rounded-full border border-[#1E1A16]/15 hover:border-[#A68246] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Klien Baru</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] px-5 py-2.5 rounded-full bg-[#1E1A16] text-[#FAF7F2] hover:bg-[#332C25] transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Simpan</span>
            </button>

            <Link
              href={liveInviteUrl}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] px-5 py-2.5 rounded-full bg-[#A68246] text-[#FAF7F2] hover:bg-[#8E6D37] transition-colors"
            >
              <span>Buka Live</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* SAVED CLIENTS STRIP */}
      <div className="border-b border-[#1E1A16]/10 bg-[#F3ECE1]/65">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-3 flex items-center gap-3 overflow-x-auto">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B6156] shrink-0">
            Proyek Tersimpan ({savedClients.length}):
          </span>

          {savedClients.length === 0 ? (
            <span className="text-xs text-[#6B6156] italic">
              Belum ada klien tersimpan &mdash; edit form di bawah lalu klik{" "}
              <strong>Simpan</strong> untuk mengaktifkan URL klien.
            </span>
          ) : (
            savedClients.map((item) => {
              const isCurrent = item.slug === activeDraft.slug;
              return (
                <div
                  key={item.slug}
                  className={`inline-flex items-center gap-2 rounded-full pl-3.5 pr-2 py-1 text-xs border shrink-0 transition-colors ${
                    isCurrent
                      ? "bg-[#1E1A16] text-[#FAF7F2] border-[#1E1A16]"
                      : "bg-[#FAF7F2] text-[#1E1A16] border-[#1E1A16]/15"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectSavedClient(item)}
                    className="cursor-pointer font-medium"
                  >
                    {item.config.couple.brideShort} &amp;{" "}
                    {item.config.couple.groomShort}{" "}
                    <span className="opacity-60 font-mono text-[10px]">
                      /{item.slug}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteClient(item.slug)}
                    aria-label={`Hapus ${item.slug}`}
                    className="p-1 opacity-60 hover:opacity-100 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* MAIN WORKSPACE GRID */}
      <main className="max-w-7xl mx-auto px-5 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: STRUCTURED EDITOR FORM */}
        <div className="lg:col-span-7 space-y-6">
          {/* Tab Strip */}
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#1E1A16] text-[#FAF7F2]"
                      : "bg-white text-[#5C5349] border border-[#1E1A16]/12 hover:border-[#A68246]"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-[28px] bg-white border border-[#1E1A16]/12 p-6 sm:p-8 shadow-[0_20px_50px_rgba(30,26,22,0.05)]">
            {/* TAB 1: TEMA & COVER */}
            {activeTab === "theme" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6B6156] mb-2">
                    1. Pilih Gaya Desain Dasar (Sabang – Merauke &amp; Luxury)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[260px] overflow-y-auto pr-1">
                    {THEME_LIST.map((t) => {
                      const active = activeDraft.baseThemeId === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => handleSwitchBaseTheme(t.id)}
                          className={`rounded-2xl p-3 text-left border transition-all cursor-pointer ${
                            active
                              ? "border-[#A68246] bg-[#FAF7F2] ring-1 ring-[#A68246]"
                              : "border-[#1E1A16]/12 hover:border-[#A68246]/50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-1.5">
                            <div className="flex items-center gap-1">
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/10"
                                style={{ backgroundColor: t.palette.bg }}
                              />
                              <span
                                className="w-3.5 h-3.5 rounded-full"
                                style={{ backgroundColor: t.palette.accent }}
                              />
                            </div>
                            <span className="text-[9px] uppercase tracking-wider text-[#A68246]">
                              {t.collectionGroup === "nusantara" ? "Adat" : "Luxury"}
                            </span>
                          </div>
                          <p className="font-serif text-base leading-tight">
                            {t.name}
                          </p>
                          <p className="text-[10px] text-[#6B6156] mt-0.5 truncate">
                            {t.regionLabel}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6B6156] mb-1.5">
                      URL Slug Klien (Unik)
                    </label>
                    <div className="flex items-center rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm">
                      <span className="text-[#6B6156] font-mono text-xs mr-1">
                        /undangan/
                      </span>
                      <input
                        type="text"
                        value={activeDraft.slug}
                        onChange={(e) =>
                          updateDraft((prev) => ({
                            ...prev,
                            slug: slugifyClientName(e.target.value),
                          }))
                        }
                        placeholder="rina-budi"
                        className="w-full bg-transparent font-mono text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6B6156] mb-1.5">
                      Monogram Segel Lilin
                    </label>
                    <input
                      type="text"
                      value={cfg.couple.monogram}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          couple: { ...prev.couple, monogram: e.target.value },
                        }))
                      }
                      placeholder="R & B"
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-4 py-2.5 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6B6156] mb-1.5">
                      Teks Tanggal Acara
                    </label>
                    <input
                      type="text"
                      value={cfg.couple.dateDisplay}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          couple: { ...prev.couple, dateDisplay: e.target.value },
                        }))
                      }
                      placeholder="Sabtu, 24 Oktober 2027"
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-4 py-2.5 text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6B6156] mb-1.5">
                      Target Countdown
                    </label>
                    <input
                      type="datetime-local"
                      value={toDateTimeLocal(cfg.couple.dateISO)}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (!val) return;
                        updateConfig((prev) => ({
                          ...prev,
                          couple: {
                            ...prev.couple,
                            dateISO: new Date(val).toISOString(),
                          },
                        }));
                      }}
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6B6156] mb-1.5">
                      Kota Acara
                    </label>
                    <input
                      type="text"
                      value={cfg.couple.city}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          couple: { ...prev.couple, city: e.target.value },
                        }))
                      }
                      placeholder="Jakarta Selatan"
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-4 py-2.5 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6B6156] mb-1.5">
                    Kutipan / Ayat / Puisi Undangan
                  </label>
                  <textarea
                    rows={3}
                    value={cfg.couple.quote}
                    onChange={(e) =>
                      updateConfig((prev) => ({
                        ...prev,
                        couple: { ...prev.couple, quote: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-4 py-2.5 text-sm focus:outline-none resize-none"
                  />
                </div>

                {/* MUSIC & CUSTOM SONG SECTION */}
                <div className="rounded-2xl bg-[#FAF7F2] p-5 border border-[#1E1A16]/12 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Music className="w-4 h-4 text-[#A68246]" />
                      <span className="text-[11px] uppercase tracking-[0.2em] font-medium">
                        Musik &amp; Lagu Latar Undangan
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleToggleAudioTest}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1E1A16] text-[#FAF7F2] text-xs cursor-pointer"
                    >
                      {audioTesting ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5" />
                          <span>Hentikan Tes</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Tes Dengar</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6156] mb-1">
                        Pilih Instrumen Kurasi (Sesuai Adat/Tema)
                      </label>
                      <select
                        value={cfg.audio.presetId}
                        onChange={(e) => {
                          const presetId = e.target.value as AudioPresetId;
                          const matched = AUDIO_PRESETS.find((x) => x.id === presetId);
                          updateConfig((prev) => ({
                            ...prev,
                            audio: {
                              ...prev.audio,
                              presetId,
                              trackTitle:
                                prev.audio.customAudioUrl
                                  ? prev.audio.trackTitle
                                  : matched?.label || prev.audio.trackTitle,
                            },
                          }));
                        }}
                        className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3 py-2 text-xs focus:outline-none"
                      >
                        {AUDIO_PRESETS.map((ap) => (
                          <option key={ap.id} value={ap.id}>
                            {ap.label} — {ap.subtitle}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6156] mb-1">
                        Judul Lagu di Pemutar Vinyl
                      </label>
                      <input
                        type="text"
                        value={cfg.audio.trackTitle}
                        onChange={(e) =>
                          updateConfig((prev) => ({
                            ...prev,
                            audio: { ...prev.audio, trackTitle: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3 py-2 text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                    <input
                      ref={audioFileRef}
                      type="file"
                      accept="audio/*"
                      onChange={handleAudioUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => audioFileRef.current?.click()}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-[#1E1A16]/20 hover:border-[#A68246] bg-white text-xs cursor-pointer shrink-0"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload MP3 Klien</span>
                    </button>
                    <input
                      type="url"
                      value={
                        cfg.audio.customAudioUrl?.startsWith("data:")
                          ? ""
                          : cfg.audio.customAudioUrl || ""
                      }
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          audio: {
                            ...prev.audio,
                            customAudioUrl: e.target.value || undefined,
                          },
                        }))
                      }
                      placeholder="Atau tempel URL lagu (.mp3 / .ogg)..."
                      className="flex-1 rounded-full border border-[#1E1A16]/15 bg-white px-4 py-2 text-xs focus:outline-none"
                    />
                    {cfg.audio.customAudioUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          updateConfig((prev) => ({
                            ...prev,
                            audio: { ...prev.audio, customAudioUrl: undefined },
                          }))
                        }
                        className="text-xs text-[#7E2E2B] underline px-2 cursor-pointer"
                      >
                        Reset ke Bawaan
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: MEMPELAI */}
            {activeTab === "couple" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4 rounded-2xl bg-[#FAF7F2] p-5 border border-[#1E1A16]/10">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#A68246] font-medium">
                    Mempelai Wanita (The Bride)
                  </p>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6156] mb-1">
                      Nama Panggilan
                    </label>
                    <input
                      type="text"
                      value={cfg.couple.brideShort}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          couple: { ...prev.couple, brideShort: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6156] mb-1">
                      Nama Lengkap &amp; Gelar
                    </label>
                    <input
                      type="text"
                      value={cfg.couple.brideFull}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          couple: { ...prev.couple, brideFull: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6156] mb-1">
                      Putri Dari Bapak &amp; Ibu
                    </label>
                    <textarea
                      rows={2}
                      value={cfg.couple.brideParents}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          couple: { ...prev.couple, brideParents: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6156] mb-1">
                      Instagram
                    </label>
                    <input
                      type="text"
                      value={cfg.couple.brideIg}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          couple: { ...prev.couple, brideIg: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl bg-[#FAF7F2] p-5 border border-[#1E1A16]/10">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#A68246] font-medium">
                    Mempelai Pria (The Groom)
                  </p>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6156] mb-1">
                      Nama Panggilan
                    </label>
                    <input
                      type="text"
                      value={cfg.couple.groomShort}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          couple: { ...prev.couple, groomShort: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6156] mb-1">
                      Nama Lengkap &amp; Gelar
                    </label>
                    <input
                      type="text"
                      value={cfg.couple.groomFull}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          couple: { ...prev.couple, groomFull: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6156] mb-1">
                      Putra Dari Bapak &amp; Ibu
                    </label>
                    <textarea
                      rows={2}
                      value={cfg.couple.groomParents}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          couple: { ...prev.couple, groomParents: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6B6156] mb-1">
                      Instagram
                    </label>
                    <input
                      type="text"
                      value={cfg.couple.groomIg}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          couple: { ...prev.couple, groomIg: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: GEDUNG, LOKASI & MAPS */}
            {activeTab === "venue" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Ceremony */}
                  <div className="space-y-3 rounded-2xl bg-[#FAF7F2] p-5 border border-[#1E1A16]/10">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#A68246] font-medium">
                      Acara 1 (Akad / Pemberkatan)
                    </p>
                    <input
                      type="text"
                      value={cfg.events.ceremonyTitle}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          events: { ...prev.events, ceremonyTitle: e.target.value },
                        }))
                      }
                      placeholder="Judul Acara"
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                    <input
                      type="text"
                      value={cfg.events.ceremonyTime}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          events: { ...prev.events, ceremonyTime: e.target.value },
                        }))
                      }
                      placeholder="08.00 — 10.00 WIB"
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                    <input
                      type="text"
                      value={cfg.events.ceremonyVenue}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          events: { ...prev.events, ceremonyVenue: e.target.value },
                        }))
                      }
                      placeholder="Nama Gedung / Gereja / Masjid"
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={cfg.events.ceremonyAddress}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          events: {
                            ...prev.events,
                            ceremonyAddress: e.target.value,
                          },
                        }))
                      }
                      placeholder="Alamat lengkap lokasi..."
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none resize-none"
                    />
                  </div>

                  {/* Reception */}
                  <div className="space-y-3 rounded-2xl bg-[#FAF7F2] p-5 border border-[#1E1A16]/10">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#A68246] font-medium">
                      Acara 2 (Resepsi / Soirée)
                    </p>
                    <input
                      type="text"
                      value={cfg.events.receptionTitle}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          events: { ...prev.events, receptionTitle: e.target.value },
                        }))
                      }
                      placeholder="Judul Resepsi"
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                    <input
                      type="text"
                      value={cfg.events.receptionTime}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          events: { ...prev.events, receptionTime: e.target.value },
                        }))
                      }
                      placeholder="18.30 — 21.30 WIB"
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                    <input
                      type="text"
                      value={cfg.events.receptionVenue}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          events: { ...prev.events, receptionVenue: e.target.value },
                        }))
                      }
                      placeholder="Nama Ballroom / Hotel / Gedung"
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={cfg.events.receptionAddress}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          events: {
                            ...prev.events,
                            receptionAddress: e.target.value,
                          },
                        }))
                      }
                      placeholder="Alamat lengkap resepsi..."
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3.5 py-2 text-sm focus:outline-none resize-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6B6156] mb-1.5">
                    Link Google Maps Lokasi
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={cfg.events.mapUrl}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          events: { ...prev.events, mapUrl: e.target.value },
                        }))
                      }
                      placeholder="https://maps.google.com/?q=..."
                      className="flex-1 rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-4 py-2.5 text-sm focus:outline-none"
                    />
                    <a
                      href={cfg.events.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-xl border border-[#1E1A16]/15 text-xs uppercase tracking-[0.16em] inline-flex items-center gap-1 hover:border-[#A68246]"
                    >
                      <span>Tes</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6B6156] mb-1.5">
                    Keterangan Dress Code &amp; 4 Palet Warna
                  </label>
                  <input
                    type="text"
                    value={cfg.events.dressCodeLabel}
                    onChange={(e) =>
                      updateConfig((prev) => ({
                        ...prev,
                        events: { ...prev.events, dressCodeLabel: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-4 py-2.5 text-sm mb-3 focus:outline-none"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {cfg.events.dressCodeColors.map((sw, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 rounded-xl border border-[#1E1A16]/12 bg-[#FAF7F2] p-2"
                      >
                        <input
                          type="color"
                          value={sw.hex}
                          onChange={(e) => {
                            const hex = e.target.value;
                            updateConfig((prev) => ({
                              ...prev,
                              events: {
                                ...prev.events,
                                dressCodeColors: prev.events.dressCodeColors.map(
                                  (c, i) => (i === idx ? { ...c, hex } : c)
                                ),
                              },
                            }));
                          }}
                          className="w-7 h-7 rounded-full cursor-pointer border-0 bg-transparent"
                        />
                        <input
                          type="text"
                          value={sw.name}
                          onChange={(e) => {
                            const name = e.target.value;
                            updateConfig((prev) => ({
                              ...prev,
                              events: {
                                ...prev.events,
                                dressCodeColors: prev.events.dressCodeColors.map(
                                  (c, i) => (i === idx ? { ...c, name } : c)
                                ),
                              },
                            }));
                          }}
                          className="w-full text-xs bg-transparent focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: FOTO & GALERI */}
            {activeTab === "photos" && (
              <div className="space-y-6">
                {uploadingInfo && (
                  <div className="rounded-xl bg-[#A68246]/15 text-[#7F5E28] px-4 py-2.5 text-xs font-medium">
                    {uploadingInfo}
                  </div>
                )}

                <div className="rounded-2xl bg-[#FAF7F2] p-5 border border-[#1E1A16]/12 flex flex-col sm:flex-row gap-5 items-center">
                  <div className="relative w-28 h-36 rounded-2xl overflow-hidden border border-[#1E1A16]/10 shrink-0">
                    <Image
                      src={cfg.image}
                      alt="Foto Utama"
                      fill
                      unoptimized
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 space-y-3 w-full">
                    <div>
                      <p className="font-serif text-2xl font-light">
                        Foto Utama Cover &amp; Hero
                      </p>
                      <p className="text-xs text-[#6B6156]">
                        Upload langsung foto pre-wedding klien (otomatis
                        dikompres agar cepat terbuka) atau tempel URL foto.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <input
                        ref={heroFileRef}
                        type="file"
                        accept="image/*"
                        onChange={handleHeroUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => heroFileRef.current?.click()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1A16] text-[#FAF7F2] text-xs cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Foto Klien</span>
                      </button>
                      <input
                        type="text"
                        value={cfg.image.startsWith("data:") ? "" : cfg.image}
                        onChange={(e) =>
                          updateConfig((prev) => ({
                            ...prev,
                            image: e.target.value || prev.image,
                          }))
                        }
                        placeholder="Atau tempel URL https://..."
                        className="flex-1 min-w-[180px] rounded-full border border-[#1E1A16]/15 bg-white px-4 py-2 text-xs focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-serif text-2xl font-light">
                        Galeri Foto ({cfg.galleryImages.length}/8)
                      </p>
                      <p className="text-xs text-[#6B6156]">
                        Bisa pilih beberapa foto sekaligus dari folder klien.
                      </p>
                    </div>
                    <input
                      ref={galleryFileRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleGalleryUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => galleryFileRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#1E1A16]/20 hover:border-[#A68246] text-xs cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Foto Galeri</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {cfg.galleryImages.map((src, idx) => (
                      <div
                        key={`${idx}-${src.slice(0, 24)}`}
                        className="relative group rounded-2xl overflow-hidden aspect-[3/4] border border-[#1E1A16]/12"
                      >
                        <Image
                          src={src}
                          alt={`Galeri ${idx + 1}`}
                          fill
                          unoptimized
                          sizes="180px"
                          className="object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateConfig((prev) => ({
                              ...prev,
                              galleryImages: prev.galleryImages.filter(
                                (_, i) => i !== idx
                              ),
                            }))
                          }
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          title="Hapus foto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: REKENING AMPLOP DIGITAL & LOVE STORY */}
            {activeTab === "gifts" && (
              <div className="space-y-8">
                {/* Bank Accounts */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-serif text-2xl font-light">
                        Rekening Bank &amp; E-Wallet
                      </p>
                      <p className="text-xs text-[#6B6156]">
                        Tambahkan rekening pengantin untuk fitur Tanda Kasih /
                        Amplop Digital.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateConfig((prev) => ({
                          ...prev,
                          gifts: [
                            ...prev.gifts,
                            {
                              bankName: "BCA",
                              accountNumber: "0000 0000 00",
                              accountHolder: prev.couple.brideFull,
                            },
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1E1A16] text-[#FAF7F2] text-xs cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Rekening</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {cfg.gifts.map((gift, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-[#FAF7F2] p-4 border border-[#1E1A16]/10 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                      >
                        <input
                          type="text"
                          value={gift.bankName}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateConfig((prev) => ({
                              ...prev,
                              gifts: prev.gifts.map((g, i) =>
                                i === idx ? { ...g, bankName: val } : g
                              ),
                            }));
                          }}
                          placeholder="Nama Bank / GoPay"
                          className="sm:col-span-3 rounded-xl border border-[#1E1A16]/15 bg-white px-3 py-2 text-sm focus:outline-none"
                        />
                        <input
                          type="text"
                          value={gift.accountNumber}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateConfig((prev) => ({
                              ...prev,
                              gifts: prev.gifts.map((g, i) =>
                                i === idx ? { ...g, accountNumber: val } : g
                              ),
                            }));
                          }}
                          placeholder="Nomor Rekening"
                          className="sm:col-span-4 rounded-xl border border-[#1E1A16]/15 bg-white px-3 py-2 text-sm font-mono focus:outline-none"
                        />
                        <input
                          type="text"
                          value={gift.accountHolder}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateConfig((prev) => ({
                              ...prev,
                              gifts: prev.gifts.map((g, i) =>
                                i === idx ? { ...g, accountHolder: val } : g
                              ),
                            }));
                          }}
                          placeholder="Atas Nama"
                          className="sm:col-span-4 rounded-xl border border-[#1E1A16]/15 bg-white px-3 py-2 text-sm focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateConfig((prev) => ({
                              ...prev,
                              gifts: prev.gifts.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="Hapus rekening"
                          className="sm:col-span-1 flex justify-center p-2 text-[#7E2E2B] hover:opacity-75 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Love Story */}
                <div className="pt-6 border-t border-[#1E1A16]/10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-[#A68246]" />
                      <p className="font-serif text-2xl font-light">
                        Bab Kisah Cinta (Love Story)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateConfig((prev) => ({
                          ...prev,
                          story: [
                            ...prev.story,
                            {
                              year: "2027",
                              title: "Bab Baru",
                              caption: "Tuliskan momen spesial pasangan di sini...",
                            },
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#1E1A16]/15 text-xs cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Bab</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {cfg.story.map((st, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-[#FAF7F2] p-4 border border-[#1E1A16]/10 space-y-2.5"
                      >
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={st.year}
                            onChange={(e) => {
                              const year = e.target.value;
                              updateConfig((prev) => ({
                                ...prev,
                                story: prev.story.map((s, i) =>
                                  i === idx ? { ...s, year } : s
                                ),
                              }));
                            }}
                            placeholder="Tahun"
                            className="w-24 rounded-xl border border-[#1E1A16]/15 bg-white px-3 py-1.5 text-sm font-mono focus:outline-none"
                          />
                          <input
                            type="text"
                            value={st.title}
                            onChange={(e) => {
                              const title = e.target.value;
                              updateConfig((prev) => ({
                                ...prev,
                                story: prev.story.map((s, i) =>
                                  i === idx ? { ...s, title } : s
                                ),
                              }));
                            }}
                            placeholder="Judul Momen"
                            className="flex-1 rounded-xl border border-[#1E1A16]/15 bg-white px-3 py-1.5 text-sm focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateConfig((prev) => ({
                                ...prev,
                                story: prev.story.filter((_, i) => i !== idx),
                              }))
                            }
                            className="p-2 text-[#7E2E2B] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={st.caption}
                          onChange={(e) => {
                            const caption = e.target.value;
                            updateConfig((prev) => ({
                              ...prev,
                              story: prev.story.map((s, i) =>
                                i === idx ? { ...s, caption } : s
                              ),
                            }));
                          }}
                          className="w-full rounded-xl border border-[#1E1A16]/15 bg-white px-3 py-2 text-sm focus:outline-none resize-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: SEBAR & EXPORT */}
            {activeTab === "share" && (
              <div className="space-y-6">
                <div className="rounded-2xl bg-[#FAF7F2] p-5 border border-[#1E1A16]/12 space-y-3">
                  <p className="font-serif text-2xl font-light">
                    Buat Link Personal Tamu &amp; Teks WhatsApp
                  </p>
                  <p className="text-xs text-[#6B6156]">
                    Pastikan sudah klik <strong>Simpan</strong> agar tautan{" "}
                    <span className="font-mono">/undangan/{activeDraft.slug}</span>{" "}
                    aktif.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={testGuestName}
                      onChange={(e) => setTestGuestName(e.target.value)}
                      placeholder="Nama tamu..."
                      className="flex-1 rounded-full border border-[#1E1A16]/15 bg-white px-4 py-2.5 text-sm focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleCopyWaTemplate}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1E1A16] text-[#FAF7F2] text-xs cursor-pointer"
                    >
                      {copiedWa ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#D4B06A]" />
                          <span>Teks WA Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin Broadcast WA</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FAF7F2] p-5 border border-[#1E1A16]/12 space-y-3">
                  <p className="font-serif text-2xl font-light">
                    Backup &amp; Transfer Data Klien
                  </p>
                  <p className="text-xs text-[#6B6156] leading-relaxed">
                    Saat ini proyek klien tersimpan lokal di browser ini. Anda
                    bisa mengunduh file <code>.kisah.json</code> untuk arsip
                    klien, mengimpor ulang kapan saja, atau menyalin konfigurasi
                    untuk ditempel ke <code>src/lib/themes.ts</code> saat
                    deploy ke hosting.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#1E1A16]/20 hover:border-[#A68246] text-xs cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Backup (.json)</span>
                    </button>

                    <input
                      ref={importFileRef}
                      type="file"
                      accept=".json,application/json"
                      onChange={handleImportJson}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => importFileRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#1E1A16]/20 hover:border-[#A68246] text-xs cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Impor File (.json)</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyCodeSnippet}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#A68246] text-[#FAF7F2] text-xs cursor-pointer"
                    >
                      {copiedSnippet ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Config Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin Config JSON</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: REAL-TIME INTERACTIVE PREVIEW */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col items-center">
          <div className="w-full max-w-[390px] flex items-center justify-between mb-3 px-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B6156]">
              Live Preview Real-Time
            </span>
            <div className="inline-flex rounded-full border border-[#1E1A16]/15 p-0.5 bg-white">
              <button
                type="button"
                onClick={() => setPreviewMode("loading")}
                className={`px-2.5 py-1 rounded-full text-[11px] cursor-pointer ${
                  previewMode === "loading"
                    ? "bg-[#1E1A16] text-[#FAF7F2]"
                    : "text-[#6B6156]"
                }`}
              >
                Loading
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("cover")}
                className={`px-2.5 py-1 rounded-full text-[11px] cursor-pointer ${
                  previewMode === "cover"
                    ? "bg-[#1E1A16] text-[#FAF7F2]"
                    : "text-[#6B6156]"
                }`}
              >
                Cover Segel
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("inside")}
                className={`px-2.5 py-1 rounded-full text-[11px] cursor-pointer ${
                  previewMode === "inside"
                    ? "bg-[#1E1A16] text-[#FAF7F2]"
                    : "text-[#6B6156]"
                }`}
              >
                Isi &amp; Lokasi
              </button>
            </div>
          </div>

          <div className="w-full max-w-[390px] rounded-[42px] p-3 bg-[#1E1A16] shadow-[0_32px_80px_rgba(30,26,22,0.22)]">
            <div
              className="rounded-[32px] overflow-hidden min-h-[590px] max-h-[640px] overflow-y-auto transition-colors duration-500"
              style={{ backgroundColor: p.bg, color: p.text }}
            >
              {previewMode === "loading" ? (
                <div className="p-7 min-h-[590px] flex flex-col items-center justify-center text-center">
                  <span
                    className="text-[9px] uppercase tracking-[0.34em]"
                    style={{ color: p.muted }}
                  >
                    The Wedding Of
                  </span>
                  <div className="my-4">
                    <ThemeOrnament
                      motif={baseTheme.motif}
                      color={p.accent}
                      className="w-24 h-8"
                    />
                  </div>
                  <h3 className="font-serif text-4xl font-light leading-tight">
                    {cfg.couple.brideShort}
                    <span
                      className="italic mx-2"
                      style={{ color: p.accent }}
                    >
                      &amp;
                    </span>
                    {cfg.couple.groomShort}
                  </h3>
                  <p
                    className="mt-3 text-[10px] uppercase tracking-[0.24em]"
                    style={{ color: p.muted }}
                  >
                    {cfg.couple.dateDisplay}
                  </p>
                  <div
                    className="mt-7 w-36 h-px overflow-hidden rounded-full"
                    style={{ backgroundColor: p.border }}
                  >
                    <div
                      className="h-full w-2/3"
                      style={{ backgroundColor: p.accent }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewMode("cover")}
                    className="mt-8 text-[10px] uppercase tracking-[0.2em] underline opacity-70 cursor-pointer"
                  >
                    Lanjut ke Cover Segel &rarr;
                  </button>
                </div>
              ) : previewMode === "cover" ? (
                <div className="p-7 min-h-[590px] flex flex-col items-center justify-center text-center">
                  <span
                    className="text-[9px] uppercase tracking-[0.3em]"
                    style={{ color: p.muted }}
                  >
                    The Wedding Of
                  </span>
                  <div className="my-3">
                    <ThemeOrnament
                      motif={baseTheme.motif}
                      color={p.accent}
                      className="w-24 h-8"
                    />
                  </div>
                  <h3 className="font-serif text-4xl font-light leading-tight">
                    {cfg.couple.brideShort}
                    <span
                      className="italic block text-2xl my-0.5"
                      style={{ color: p.accent }}
                    >
                      &amp; {cfg.couple.groomShort}
                    </span>
                  </h3>
                  <p
                    className="mt-3 text-[10px] uppercase tracking-[0.22em]"
                    style={{ color: p.muted }}
                  >
                    {cfg.couple.dateDisplay}
                  </p>
                  <div
                    className="mt-6 w-full rounded-2xl px-4 py-3"
                    style={{
                      backgroundColor: p.surface,
                      border: `1px solid ${p.border}`,
                    }}
                  >
                    <p
                      className="text-[9px] uppercase tracking-[0.2em]"
                      style={{ color: p.muted }}
                    >
                      Kepada Yth.
                    </p>
                    <p className="mt-0.5 font-serif italic text-lg truncate">
                      {testGuestName || "Tamu Kehormatan"}
                    </p>
                  </div>
                  <div className="mt-7">
                    <WaxSealButton
                      monogram={cfg.couple.monogram}
                      bg={p.sealBg}
                      textColor={p.sealText}
                      label="Ketuk untuk Uji"
                      size="md"
                      onClick={() => setPreviewMode("inside")}
                    />
                  </div>
                </div>
              ) : (
                <div className="p-6 space-y-5 text-center">
                  <div
                    className="arch-frame overflow-hidden aspect-[3/4] max-w-[230px] mx-auto p-1.5"
                    style={{
                      backgroundColor: p.surfaceElevated,
                      border: `1px solid ${p.border}`,
                    }}
                  >
                    <div className="arch-frame relative w-full h-full overflow-hidden">
                      <Image
                        src={cfg.image}
                        alt={cfg.couple.brideShort}
                        fill
                        unoptimized
                        sizes="230px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-serif text-3xl font-light">
                      {cfg.couple.brideShort} &amp; {cfg.couple.groomShort}
                    </h4>
                    <p
                      className="text-[10px] uppercase tracking-[0.2em] mt-1"
                      style={{ color: p.accent }}
                    >
                      {cfg.couple.dateDisplay} &bull; {cfg.couple.city}
                    </p>
                  </div>

                  <div
                    className="rounded-2xl p-4 text-left space-y-2"
                    style={{
                      backgroundColor: p.surface,
                      border: `1px solid ${p.border}`,
                    }}
                  >
                    <p
                      className="text-[9px] uppercase tracking-[0.22em]"
                      style={{ color: p.accent }}
                    >
                      {cfg.events.ceremonyTitle}
                    </p>
                    <p className="text-xs font-semibold">
                      {cfg.events.ceremonyVenue}
                    </p>
                    <p className="text-[11px]" style={{ color: p.muted }}>
                      {cfg.events.ceremonyTime} &bull; {cfg.events.ceremonyAddress}
                    </p>
                    <div
                      className="h-px my-2"
                      style={{ backgroundColor: p.border }}
                    />
                    <p
                      className="text-[9px] uppercase tracking-[0.22em]"
                      style={{ color: p.accent }}
                    >
                      {cfg.events.receptionTitle}
                    </p>
                    <p className="text-xs font-semibold">
                      {cfg.events.receptionVenue}
                    </p>
                    <p className="text-[11px]" style={{ color: p.muted }}>
                      {cfg.events.receptionTime} &bull; {cfg.events.receptionAddress}
                    </p>
                  </div>

                  <div
                    className="rounded-2xl p-4 text-left space-y-1.5"
                    style={{
                      backgroundColor: p.surfaceElevated,
                      border: `1px solid ${p.border}`,
                    }}
                  >
                    <p
                      className="text-[9px] uppercase tracking-[0.22em]"
                      style={{ color: p.accent }}
                    >
                      Amplop Digital ({cfg.gifts.length} Rekening)
                    </p>
                    {cfg.gifts.map((g, idx) => (
                      <div key={idx} className="text-xs flex justify-between gap-2">
                        <span className="font-medium">{g.bankName}</span>
                        <span className="font-mono opacity-80">
                          {g.accountNumber}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
