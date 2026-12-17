"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ImageDown,
  Layers,
  Sparkles,
} from "lucide-react";
import { THEMES, THEME_LIST, ThemeConfig, ThemeId } from "@/lib/themes";
import {
  archPath,
  drawImageCover,
  loadCanvasImage,
  renderShopeeThemePoster,
  roundRectPath,
} from "@/lib/shopee-renderer";

type SlideId =
  | "shopee-cover"
  | "shopee-themes"
  | "shopee-features"
  | "facebook-ad";

interface SlideMeta {
  id: SlideId;
  title: string;
  platform: string;
  width: number;
  height: number;
  filename: string;
}

const SLIDES: SlideMeta[] = [
  {
    id: "shopee-cover",
    title: "Slide 1 — Cover Utama Shopee (1:1)",
    platform: "Shopee 1080×1080",
    width: 1080,
    height: 1080,
    filename: "01-shopee-cover-utama.png",
  },
  {
    id: "shopee-themes",
    title: "Slide 2 — Katalog 12 Tema Nusantara & Luxury",
    platform: "Shopee / FB 1080×1080",
    width: 1080,
    height: 1080,
    filename: "02-katalog-12-tema.png",
  },
  {
    id: "shopee-features",
    title: "Slide 3 — Fitur UI/UX Premium (Dark Luxury)",
    platform: "Shopee / FB 1080×1080",
    width: 1080,
    height: 1080,
    filename: "03-fitur-uiux-luxury.png",
  },
  {
    id: "facebook-ad",
    title: "Slide 4 — Poster Iklan Facebook & IG Feed (4:5)",
    platform: "Facebook / IG 1080×1350",
    width: 1080,
    height: 1350,
    filename: "04-facebook-ig-ad.png",
  },
];

function triggerPngDownload(canvas: HTMLCanvasElement, filename: string) {
  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function PromoKitStudio() {
  const [mode, setMode] = useState<"themes-12" | "promo-4">("themes-12");
  const [brandName, setBrandName] = useState("KISAH ATELIER");
  const [headline, setHeadline] = useState(
    "Undangan Digital Rasa Karya Cetak Tangan"
  );
  const [promoPrice, setPromoPrice] = useState("Rp 35.000");
  const [originalPrice, setOriginalPrice] = useState("Rp 99.000");
  const [contactHandle, setContactHandle] = useState(
    "WA: 0812-xxxx-xxxx • Shopee: @kisahatelier"
  );

  const [selectedThemeId, setSelectedThemeId] = useState<ThemeId>("old-money");
  const [activeSlide, setActiveSlide] = useState<SlideId>("shopee-cover");
  const [rendering, setRendering] = useState(false);
  const [batchProgress, setBatchProgress] = useState<string | null>(null);
  const [copiedCaption, setCopiedCaption] = useState<
    "shopee" | "facebook" | null
  >(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const currentMeta = SLIDES.find((s) => s.id === activeSlide) || SLIDES[0];
  const activeTheme: ThemeConfig = THEMES[selectedThemeId];
  const activeThemeIndex =
    THEME_LIST.findIndex((t) => t.id === selectedThemeId) + 1;

  const renderSlideToCanvas = useCallback(
    async (canvas: HTMLCanvasElement, slideId: SlideId) => {
      const meta = SLIDES.find((s) => s.id === slideId) || SLIDES[0];
      canvas.width = meta.width;
      canvas.height = meta.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (typeof document !== "undefined" && document.fonts) {
        await document.fonts.ready;
      }

      const [
        coverImg,
        heroImg,
        oldMoneyImg,
        heritageImg,
        botanicalImg,
        blackTieImg,
      ] = await Promise.all([
        loadCanvasImage("/promo/shopee-cover-luxury.jpg"),
        loadCanvasImage("/images/hero-editorial.jpg"),
        loadCanvasImage("/images/theme-old-money.jpg"),
        loadCanvasImage("/images/theme-heritage.jpg"),
        loadCanvasImage("/images/theme-botanical.jpg"),
        loadCanvasImage("/images/theme-black-tie.jpg"),
      ]);

      const serif = '"Cormorant Garamond", Georgia, serif';
      const sans = '"Plus Jakarta Sans", system-ui, sans-serif';

      if (slideId === "shopee-cover") {
        drawImageCover(ctx, coverImg, 0, 0, 1080, 1080);

        roundRectPath(ctx, 52, 48, 360, 56, 28);
        ctx.fillStyle = "rgba(30, 26, 22, 0.88)";
        ctx.fill();
        ctx.fillStyle = "#D4B06A";
        ctx.font = `600 19px ${sans}`;
        ctx.textAlign = "center";
        ctx.fillText("12 TEMA ADAT & LUXURY", 232, 83);

        roundRectPath(ctx, 44, 738, 992, 298, 34);
        ctx.fillStyle = "rgba(250, 247, 242, 0.95)";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgba(166, 130, 70, 0.45)";
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.fillStyle = "#A68246";
        ctx.font = `600 20px ${sans}`;
        ctx.fillText(brandName.toUpperCase(), 88, 796);

        ctx.fillStyle = "#1E1A16";
        ctx.font = `400 46px ${serif}`;
        ctx.fillText(headline.slice(0, 38), 88, 858);

        ctx.fillStyle = "#5C5349";
        ctx.font = `400 22px ${sans}`;
        ctx.fillText(
          "Segel Lilin Interaktif • Loading Nama Pengantin • Request Lagu • RSVP",
          88,
          908
        );

        ctx.fillStyle = "#8C7D6D";
        ctx.font = `500 22px ${sans}`;
        ctx.fillText(originalPrice, 88, 976);
        const origW = ctx.measureText(originalPrice).width;
        ctx.strokeStyle = "#8C7D6D";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(88, 969);
        ctx.lineTo(88 + origW, 969);
        ctx.stroke();

        ctx.fillStyle = "#7E2E2B";
        ctx.font = `700 44px ${sans}`;
        ctx.fillText(promoPrice, 108 + origW, 982);

        roundRectPath(ctx, 738, 932, 260, 66, 33);
        ctx.fillStyle = "#1E1A16";
        ctx.fill();
        ctx.fillStyle = "#FAF7F2";
        ctx.font = `600 21px ${sans}`;
        ctx.textAlign = "center";
        ctx.fillText("SIAP 24 JAM →", 868, 972);
      } else if (slideId === "shopee-themes") {
        ctx.fillStyle = "#FAF7F2";
        ctx.fillRect(0, 0, 1080, 1080);

        ctx.strokeStyle = "rgba(166, 130, 70, 0.35)";
        ctx.lineWidth = 2;
        ctx.strokeRect(32, 32, 1016, 1016);

        ctx.textAlign = "center";
        ctx.fillStyle = "#A68246";
        ctx.font = `600 20px ${sans}`;
        ctx.fillText(`${brandName.toUpperCase()} • KOLEKSI LENGKAP`, 540, 102);

        ctx.fillStyle = "#1E1A16";
        ctx.font = `400 58px ${serif}`;
        ctx.fillText("12 Tema Nusantara & Luxury", 540, 168);

        ctx.fillStyle = "#5C5349";
        ctx.font = `400 22px ${sans}`;
        ctx.fillText(
          "Bisa Ganti Foto Klien, Gedung, Maps, Rekening & Lagu Daerah/Custom",
          540,
          212
        );

        const cards = [
          { img: oldMoneyImg, title: "Villa Toscana", sub: "Old Money Editorial" },
          { img: heritageImg, title: "Pendopo Svara", sub: "Adat Jawa & Sunda" },
          { img: botanicalImg, title: "Conservatory", sub: "Botanical & Bali" },
          { img: blackTieImg, title: "Midnight Gala", sub: "Black-Tie & Batak" },
        ];

        const cardW = 220;
        const cardH = 380;
        const gap = 24;
        const startX = (1080 - (cardW * 4 + gap * 3)) / 2;

        cards.forEach((c, idx) => {
          const cx = startX + idx * (cardW + gap);
          const cy = 270;

          roundRectPath(ctx, cx, cy, cardW, cardH, 24);
          ctx.fillStyle = "#FFFFFF";
          ctx.fill();
          ctx.strokeStyle = "rgba(30, 26, 22, 0.12)";
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.save();
          archPath(ctx, cx + 14, cy + 14, cardW - 28, 258);
          ctx.clip();
          drawImageCover(ctx, c.img, cx + 14, cy + 14, cardW - 28, 258);
          ctx.restore();

          ctx.textAlign = "center";
          ctx.fillStyle = "#1E1A16";
          ctx.font = `500 28px ${serif}`;
          ctx.fillText(c.title, cx + cardW / 2, cy + 314);

          ctx.fillStyle = "#A68246";
          ctx.font = `500 16px ${sans}`;
          ctx.fillText(c.sub, cx + cardW / 2, cy + 344);
        });

        roundRectPath(ctx, 76, 700, 928, 178, 28);
        ctx.fillStyle = "#F2ECE1";
        ctx.fill();

        ctx.textAlign = "center";
        ctx.fillStyle = "#A68246";
        ctx.font = `600 19px ${sans}`;
        ctx.fillText("TERSEDIA ADAT SABANG SAMPAI MERAUKE", 540, 750);

        ctx.fillStyle = "#1E1A16";
        ctx.font = `400 32px ${serif}`;
        ctx.fillText(
          "Aceh • Batak • Minang • Betawi • Sunda • Jawa",
          540,
          802
        );
        ctx.fillText(
          "Bali • Bugis-Makassar • Papua • Old Money • Botanical • Black-Tie",
          540,
          848
        );

        ctx.fillStyle = "#1E1A16";
        roundRectPath(ctx, 76, 916, 928, 86, 43);
        ctx.fill();
        ctx.fillStyle = "#FAF7F2";
        ctx.font = `600 24px ${sans}`;
        ctx.fillText(`MULAI ${promoPrice}  •  ${contactHandle}`, 540, 968);
      } else if (slideId === "shopee-features") {
        ctx.fillStyle = "#14110F";
        ctx.fillRect(0, 0, 1080, 1080);

        ctx.strokeStyle = "rgba(212, 176, 106, 0.35)";
        ctx.lineWidth = 2;
        ctx.strokeRect(32, 32, 1016, 1016);

        ctx.save();
        archPath(ctx, 608, 130, 396, 650);
        ctx.clip();
        drawImageCover(ctx, heroImg, 608, 130, 396, 650);
        ctx.restore();
        ctx.strokeStyle = "#D4B06A";
        ctx.lineWidth = 2;
        archPath(ctx, 608, 130, 396, 650);
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.fillStyle = "#D4B06A";
        ctx.font = `600 20px ${sans}`;
        ctx.fillText(`${brandName.toUpperCase()} • UI/UX PREMIUM`, 78, 118);

        ctx.fillStyle = "#FAF7F2";
        ctx.font = `400 56px ${serif}`;
        ctx.fillText("Tampilan Mewah,", 78, 186);
        ctx.fillStyle = "#D4B06A";
        ctx.font = `italic 400 56px ${serif}`;
        ctx.fillText("Bukan Template Biasa.", 78, 248);

        const features = [
          ["01", "Loading Nama Mempelai", "Muklis & Zia tampil elegan saat dibuka"],
          ["02", "Segel Lilin Interaktif", "Sensasi buka amplop cetak mewah"],
          ["03", "Musik Sesuai Adat / MP3", "Bisa pakai lagu pilihan pasangan"],
          ["04", "Link Tamu Tanpa Batas", "Otomatis sapa nama tiap tamu di WA"],
          ["05", "RSVP & Buku Ucapan", "Doa restu + konfirmasi hadir real-time"],
          ["06", "Amplop Digital & Maps", "Salin rekening sekali sentuh + Google Maps"],
        ];

        features.forEach((f, idx) => {
          const fy = 330 + idx * 96;
          ctx.fillStyle = "#D4B06A";
          ctx.font = `600 18px ${sans}`;
          ctx.fillText(f[0], 78, fy);

          ctx.fillStyle = "#FAF7F2";
          ctx.font = `500 26px ${sans}`;
          ctx.fillText(f[1], 124, fy);

          ctx.fillStyle = "#A69B8C";
          ctx.font = `400 19px ${sans}`;
          ctx.fillText(f[2], 124, fy + 30);
        });

        roundRectPath(ctx, 78, 926, 926, 82, 41);
        ctx.fillStyle = "#D4B06A";
        ctx.fill();
        ctx.textAlign = "center";
        ctx.fillStyle = "#14110F";
        ctx.font = `700 24px ${sans}`;
        ctx.fillText(`MULAI ${promoPrice}  •  TERIMA BERES 24 JAM`, 540, 976);
      } else {
        ctx.fillStyle = "#FAF7F2";
        ctx.fillRect(0, 0, 1080, 1350);

        ctx.save();
        roundRectPath(ctx, 48, 48, 984, 680, 36);
        ctx.clip();
        drawImageCover(ctx, coverImg, 48, 48, 984, 680);
        ctx.restore();

        roundRectPath(ctx, 84, 84, 340, 56, 28);
        ctx.fillStyle = "rgba(30, 26, 22, 0.88)";
        ctx.fill();
        ctx.textAlign = "center";
        ctx.fillStyle = "#D4B06A";
        ctx.font = `600 19px ${sans}`;
        ctx.fillText(brandName.toUpperCase(), 254, 119);

        ctx.textAlign = "center";
        ctx.fillStyle = "#A68246";
        ctx.font = `600 21px ${sans}`;
        ctx.fillText("UNDANGAN PERNIKAHAN DIGITAL EKSLUSIF", 540, 804);

        ctx.fillStyle = "#1E1A16";
        ctx.font = `400 60px ${serif}`;
        ctx.fillText("Bikin Tamu Terkesan", 540, 876);
        ctx.font = `italic 400 60px ${serif}`;
        ctx.fillStyle = "#7E2E2B";
        ctx.fillText("Sejak Ketukan Pertama.", 540, 944);

        ctx.fillStyle = "#5C5349";
        ctx.font = `400 24px ${sans}`;
        ctx.fillText(
          "12 Tema Adat Nusantara & Luxury • Segel Lilin • Custom Lagu MP3",
          540,
          1012
        );
        ctx.fillText(
          "Tinggal Kirim Foto, Gedung & Rekening — Beres dalam 24 Jam",
          540,
          1048
        );

        roundRectPath(ctx, 180, 1102, 720, 104, 52);
        ctx.fillStyle = "#1E1A16";
        ctx.fill();

        ctx.fillStyle = "#B5AA99";
        ctx.font = `400 24px ${sans}`;
        ctx.fillText(`Harga Normal ${originalPrice}`, 355, 1164);

        ctx.fillStyle = "#D4B06A";
        ctx.font = `700 40px ${sans}`;
        ctx.fillText(promoPrice, 695, 1168);

        ctx.fillStyle = "#5C5349";
        ctx.font = `500 22px ${sans}`;
        ctx.fillText(contactHandle, 540, 1272);
      }
    },
    [brandName, contactHandle, headline, originalPrice, promoPrice]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let active = true;
    const t = window.setTimeout(() => {
      if (active) setRendering(true);
    }, 0);

    const job =
      mode === "themes-12"
        ? renderShopeeThemePoster(canvas, activeTheme)
        : renderSlideToCanvas(canvas, activeSlide);

    job
      .catch(() => undefined)
      .finally(() => {
        window.clearTimeout(t);
        if (active) setRendering(false);
      });

    return () => {
      active = false;
      window.clearTimeout(t);
    };
  }, [
    activeSlide,
    activeTheme,
    activeThemeIndex,
    brandName,
    mode,
    promoPrice,
    renderSlideToCanvas,
  ]);

  const handleDownloadOneTheme = async (theme: ThemeConfig, idx: number) => {
    const temp = document.createElement("canvas");
    await renderShopeeThemePoster(temp, theme);
    triggerPngDownload(
      temp,
      `${String(idx + 1).padStart(2, "0")}-${theme.id}-${theme.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")}.png`
    );
  };

  const handleDownloadAll12 = async () => {
    const temp = document.createElement("canvas");
    for (let i = 0; i < THEME_LIST.length; i++) {
      const theme = THEME_LIST[i];
      setBatchProgress(`Mengunduh ${i + 1}/12 (${theme.name})...`);
      await renderShopeeThemePoster(temp, theme);
      triggerPngDownload(
        temp,
        `${String(i + 1).padStart(2, "0")}-${theme.id}-${theme.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}.png`
      );
      await new Promise((r) => window.setTimeout(r, 240));
    }
    setBatchProgress("Semua 12 gambar selesai diunduh!");
    window.setTimeout(() => setBatchProgress(null), 3000);
  };

  const handleDownloadSlide = async (slide: SlideMeta) => {
    const temp = document.createElement("canvas");
    await renderSlideToCanvas(temp, slide.id);
    triggerPngDownload(temp, slide.filename);
  };

  const shopeeCaption = `✨ UNDANGAN PERNIKAHAN DIGITAL EKSLUSIF (${brandName}) — MULAI ${promoPrice}! ✨
Jangan mau kalah mewah sama undangan mahal! Tampilan bergaya majalah editorial dengan harga ramah di kantong, bukan template pasaran kaku.

💎 KENAPA HARUS PESAN DI KAMI?
✅ Layar Loading Nama Pengantin (contoh: The Wedding Of Muklis & Zia)
✅ Cover Amplop & Segel Lilin Interaktif (diketuk untuk membuka)
✅ 12 Pilihan Tema Adat Sabang–Merauke & Luxury:
   • Adat Aceh, Batak (Ulos), Minang, Betawi, Sunda, Jawa, Bali, Bugis, Papua
   • Luxury Old Money, Botanical Garden, Black-Tie Gala
✅ Musik Latar Otomatis Sesuai Daerah / Bisa Request Lagu MP3 Sendiri
✅ Gratis Personalisasi Nama Tamu Tanpa Batas (?to=NamaTamu)
✅ Buku Ucapan & RSVP Kehadiran Real-Time
✅ Amplop Digital (Copy Nomor Rekening Sekali Klik) + Google Maps Lokasi
✅ Terima Beres 24 Jam — Cukup kirim foto, lokasi gedung, dan rekening!

🏷️ PILIHAN PAKET HEMAT:
• Atelier Lite: Rp 35.000 (Aktif 3 Bulan, 4 Foto, Musik Kurasi, 1 Rekening)
• Bespoke Editorial (Best Seller): Rp 75.000 (Aktif 1 Tahun, 12 Foto Lightbox, Request Lagu MP3, Multi-Rekening, RSVP)
• Private Couture: Rp 199.000 (Aktif Selamanya, Express 6 Jam, Tanpa Watermark)`;

  const facebookCaption = `Cari undangan pernikahan digital yang kelihatan MAHAL & ELEGAN tapi harganya mulai ${promoPrice} aja? 💍✨

Biar tamu terkesan sejak klik pertama — ini fitur dari ${brandName}:
💌 Loading Nama Pengantin otomatis & Ketuk Segel Lilin interaktif
🎶 Lagu latar sesuai adat (Aceh, Batak, Minang, Betawi, Jawa, Sunda, Bali, Bugis, Papua) atau request lagu MP3 favorit kalian
📍 Lengkap dengan RSVP ucapan tamu, Google Maps gedung, Galeri Foto & Amplop Digital
⚡ Terima beres 24 jam — tinggal kirim foto, data gedung & rekening!

Harga promo mulai ${promoPrice} saja (dari ${originalPrice}), paket lengkap Rp 75.000 aktif 1 tahun!
Mau lihat demo live-nya? Langsung klik link atau chat ${contactHandle} ya!`;

  const handleCopyCaption = (kind: "shopee" | "facebook") => {
    navigator.clipboard?.writeText(
      kind === "shopee" ? shopeeCaption : facebookCaption
    );
    setCopiedCaption(kind);
    window.setTimeout(() => setCopiedCaption(null), 2200);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E1A16] paper-grain">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#FAF7F2]/90 border-b border-[#1E1A16]/12">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-18 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/studio"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] px-3.5 py-2 rounded-full border border-[#1E1A16]/15 hover:border-[#A68246]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Studio</span>
            </Link>
            <div>
              <h1 className="font-serif text-xl sm:text-2xl leading-none">
                Shopee 12-Theme &amp; FB Promo Kit
              </h1>
              <p className="text-[11px] text-[#6B6156] mt-0.5">
                12 gambar mentahan Shopee bersih (4 mockup HP per tema, tanpa
                label harga) + 4 poster promo FB
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadAll12}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] px-4 py-2.5 rounded-full bg-[#A68246] text-[#FAF7F2] hover:bg-[#8D6C35] cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Download Semua 12 Tema (.png)</span>
            </button>
            <a
              href="/promo/shopee-cover-luxury.jpg"
              download="shopee-cover-tanpa-teks.jpg"
              className="hidden md:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] px-4 py-2.5 rounded-full bg-[#1E1A16] text-[#FAF7F2] hover:bg-[#332C25]"
            >
              <ImageDown className="w-3.5 h-3.5" />
              <span>Foto Polos</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT CONTROLS */}
        <div className="lg:col-span-5 space-y-6">
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-full bg-[#EFE8DD] border border-[#1E1A16]/10">
            <button
              type="button"
              onClick={() => setMode("themes-12")}
              className={`py-2.5 px-4 rounded-full text-xs font-medium cursor-pointer transition-all ${
                mode === "themes-12"
                  ? "bg-[#1E1A16] text-[#FAF7F2]"
                  : "text-[#5C5349]"
              }`}
            >
              12 Mentahan Shopee (Bersih)
            </button>
            <button
              type="button"
              onClick={() => setMode("promo-4")}
              className={`py-2.5 px-4 rounded-full text-xs font-medium cursor-pointer transition-all ${
                mode === "promo-4"
                  ? "bg-[#1E1A16] text-[#FAF7F2]"
                  : "text-[#5C5349]"
              }`}
            >
              4 Poster Promo &amp; FB Ad
            </button>
          </div>

          {batchProgress && (
            <div className="rounded-2xl bg-[#A68246]/15 border border-[#A68246]/40 px-4 py-3 text-xs font-medium text-[#7D5E29]">
              {batchProgress}
            </div>
          )}

          {/* Brand & Price Settings */}
          <div className="rounded-[28px] bg-white border border-[#1E1A16]/12 p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#A68246]">
              <Sparkles className="w-4 h-4" />
              <span className="text-[11px] uppercase tracking-[0.22em] font-medium">
                Kustomisasi Toko &amp; Harga
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6B6156] mb-1">
                  Nama Toko / Brand
                </label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="w-full rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-3.5 py-2 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6B6156] mb-1">
                  Harga Mulai
                </label>
                <input
                  type="text"
                  value={promoPrice}
                  onChange={(e) => setPromoPrice(e.target.value)}
                  className="w-full rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-3.5 py-2 text-sm focus:outline-none"
                />
              </div>
            </div>

            {mode === "promo-4" && (
              <>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6B6156] mb-1">
                    Headline Cover Utama
                  </label>
                  <input
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="w-full rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-3.5 py-2 text-sm focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6B6156] mb-1">
                      Harga Coret
                    </label>
                    <input
                      type="text"
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(e.target.value)}
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6B6156] mb-1">
                      Kontak WA / Shopee
                    </label>
                    <input
                      type="text"
                      value={contactHandle}
                      onChange={(e) => setContactHandle(e.target.value)}
                      className="w-full rounded-xl border border-[#1E1A16]/15 bg-[#FAF7F2] px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {mode === "themes-12" ? (
            <div className="rounded-[28px] bg-white border border-[#1E1A16]/12 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#A68246] font-medium">
                  Pilih 1 dari 12 Gambar Variasi Tema
                </span>
                <span className="text-[11px] text-[#6B6156]">1080×1080 PNG</span>
              </div>

              <div className="space-y-2.5 max-h-[430px] overflow-y-auto pr-1">
                {THEME_LIST.map((themeItem, idx) => {
                  const active = themeItem.id === selectedThemeId;
                  return (
                    <div
                      key={themeItem.id}
                      onClick={() => setSelectedThemeId(themeItem.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          setSelectedThemeId(themeItem.id);
                        }
                      }}
                      className={`rounded-2xl p-3.5 border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                        active
                          ? "border-[#A68246] bg-[#FAF7F2]"
                          : "border-[#1E1A16]/12 hover:border-[#A68246]/50"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs text-[#A68246] w-6 shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <span
                            className="w-4 h-4 rounded-full border border-black/15"
                            style={{ backgroundColor: themeItem.palette.bg }}
                          />
                          <span
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: themeItem.palette.accent }}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-serif text-lg leading-tight truncate">
                            {themeItem.name}
                          </p>
                          <p className="text-[11px] text-[#6B6156] truncate">
                            {themeItem.regionLabel} &bull; {themeItem.couple.brideShort} &amp; {themeItem.couple.groomShort}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownloadOneTheme(themeItem, idx);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1E1A16] text-[#FAF7F2] text-[11px] cursor-pointer shrink-0 hover:bg-[#332C25]"
                      >
                        <Download className="w-3 h-3" />
                        <span>PNG</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="rounded-[28px] bg-white border border-[#1E1A16]/12 p-6 space-y-3">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#A68246] font-medium block mb-1">
                Pilih &amp; Download 4 Poster Promo
              </span>

              {SLIDES.map((s) => {
                const active = s.id === activeSlide;
                return (
                  <div
                    key={s.id}
                    onClick={() => setActiveSlide(s.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setActiveSlide(s.id);
                    }}
                    className={`rounded-2xl p-4 border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                      active
                        ? "border-[#A68246] bg-[#FAF7F2]"
                        : "border-[#1E1A16]/12 hover:border-[#A68246]/50"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium">{s.title}</p>
                      <p className="text-[11px] text-[#6B6156]">{s.platform}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadSlide(s);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1E1A16] text-[#FAF7F2] text-xs cursor-pointer shrink-0 hover:bg-[#332C25]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PNG</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Copywriting Templates */}
          <div className="rounded-[28px] bg-white border border-[#1E1A16]/12 p-6 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#A68246] font-medium block">
              Salin Deskripsi Jualan Siap Pakai
            </span>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => handleCopyCaption("shopee")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#1E1A16]/20 hover:border-[#A68246] text-xs cursor-pointer"
              >
                {copiedCaption === "shopee" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#A68246]" />
                    <span>Deskripsi Shopee Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Deskripsi Shopee</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopyCaption("facebook")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#1E1A16]/20 hover:border-[#A68246] text-xs cursor-pointer"
              >
                {copiedCaption === "facebook" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#A68246]" />
                    <span>Caption Facebook Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Caption Facebook</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT CANVAS PREVIEW */}
        <div className="lg:col-span-7 lg:sticky lg:top-24 flex flex-col items-center">
          <div className="w-full max-w-[540px] flex items-center justify-between mb-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#6B6156]">
              {mode === "themes-12"
                ? `Tema ${String(activeThemeIndex).padStart(2, "0")}/12 — ${activeTheme.name}`
                : currentMeta.title}{" "}
              {rendering ? "(Merender...)" : ""}
            </span>
            <button
              type="button"
              onClick={() =>
                mode === "themes-12"
                  ? handleDownloadOneTheme(activeTheme, activeThemeIndex - 1)
                  : handleDownloadSlide(currentMeta)
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#A68246] text-[#FAF7F2] text-xs uppercase tracking-[0.16em] cursor-pointer hover:bg-[#8E6D37]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Gambar Ini</span>
            </button>
          </div>

          <div className="w-full max-w-[540px] rounded-3xl overflow-hidden border border-[#1E1A16]/15 shadow-[0_32px_80px_rgba(30,26,22,0.14)] bg-white">
            <canvas ref={canvasRef} className="w-full h-auto block" />
          </div>
        </div>
      </main>
    </div>
  );
}
