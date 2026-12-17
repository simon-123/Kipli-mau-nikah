import { AudioPresetId } from "@/lib/audio";
import { MotifType } from "@/components/Ornaments";

export type ThemeId =
  | "old-money"
  | "heritage"
  | "botanical"
  | "black-tie"
  | "aceh"
  | "batak"
  | "minang"
  | "betawi"
  | "sunda"
  | "bali"
  | "bugis"
  | "papua"
  | "kipli";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  subtitle: string;
  category: string;
  collectionGroup: "nusantara" | "luxury";
  regionLabel: string;
  tagline: string;
  description: string;
  badge: string;
  isDark: boolean;
  motif: MotifType;
  image: string;
  galleryImages: string[];
  audio: {
    presetId: AudioPresetId;
    trackTitle: string;
    customAudioUrl?: string;
  };
  palette: {
    bg: string;
    surface: string;
    surfaceElevated: string;
    text: string;
    muted: string;
    accent: string;
    accentSoft: string;
    border: string;
    sealBg: string;
    sealText: string;
  };
  couple: {
    brideShort: string;
    brideFull: string;
    brideParents: string;
    brideIg: string;
    groomShort: string;
    groomFull: string;
    groomParents: string;
    groomIg: string;
    monogram: string;
    dateDisplay: string;
    dateISO: string;
    city: string;
    quote: string;
    quoteSource: string;
  };
  events: {
    ceremonyTitle: string;
    ceremonyTime: string;
    ceremonyVenue: string;
    ceremonyAddress: string;
    receptionTitle: string;
    receptionTime: string;
    receptionVenue: string;
    receptionAddress: string;
    mapUrl: string;
    dressCodeLabel: string;
    dressCodeColors: { name: string; hex: string }[];
  };
  story: {
    year: string;
    title: string;
    caption: string;
  }[];
  gifts: {
    bankName: string;
    accountNumber: string;
    accountHolder: string;
  }[];
  initialWishes: {
    id: string;
    name: string;
    status: "Hadir" | "Ragu" | "Berhalangan";
    guests: number;
    message: string;
    createdAt: string;
  }[];
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  "old-money": {
    id: "old-money",
    name: "Villa Toscana",
    subtitle: "Editorial Old Money",
    category: "Quiet Luxury",
    collectionGroup: "luxury",
    regionLabel: "International Editorial",
    tagline: "Timeless ivory parchment, Roman serif poise, and sunlit estate warmth.",
    description:
      "Terinspirasi surat undangan cetak Eropa klasik. Memadukan tipografi editorial kontras tinggi, ruang napas luas, dan segel lilin abadi.",
    badge: "Most Requested",
    isDark: false,
    motif: "classic-crest",
    image: "/images/theme-old-money.jpg",
    galleryImages: [
      "/images/hero-editorial.jpg",
      "/images/theme-old-money.jpg",
      "/images/theme-botanical.jpg",
      "/images/theme-black-tie.jpg",
    ],
    audio: {
      presetId: "ivory-piano",
      trackTitle: "Nocturne in Ivory — Piano Klasik",
    },
    palette: {
      bg: "#FAF7F2",
      surface: "#F2ECE1",
      surfaceElevated: "#FFFFFF",
      text: "#1E1A16",
      muted: "#6B6156",
      accent: "#A68246",
      accentSoft: "rgba(166, 130, 70, 0.14)",
      border: "rgba(30, 26, 22, 0.12)",
      sealBg: "#7E2E2B",
      sealText: "#F7EFE4",
    },
    couple: {
      brideShort: "Celine",
      brideFull: "Celine Larasati Kusuma",
      brideParents: "Putri pertama Bpk. Hendrawan Kusuma & Ibu Maya Kusuma",
      brideIg: "@celinelarasati",
      groomShort: "Julian",
      groomFull: "Julian Pratama Wijaya",
      groomParents: "Putra kedua Bpk. Dharma Wijaya & Ibu Ratna Wijaya",
      groomIg: "@julianpratama",
      monogram: "C & J",
      dateDisplay: "Sabtu, 24 Oktober 2027",
      dateISO: "2027-10-24T10:00:00+07:00",
      city: "Menteng, Jakarta Pusat",
      quote:
        "Di antara ribuan jalan yang kita tempuh, cinta selalu tahu cara membawa pulang dua hati yang saling mencari.",
      quoteSource: "Surat untuk Masa Depan — Celine & Julian",
    },
    events: {
      ceremonyTitle: "Holy Matrimony & Pemberkatan",
      ceremonyTime: "10.00 — 11.30 WIB",
      ceremonyVenue: "Glasshouse Conservatory, Menteng",
      ceremonyAddress: "Jl. HOS. Cokroaminoto No. 79, Menteng, Jakarta Pusat",
      receptionTitle: "Intimate Garden Soirée",
      receptionTime: "18.30 — 21.30 WIB",
      receptionVenue: "Villa Courtyard Pavilion",
      receptionAddress: "Jl. Teuku Umar No. 18, Menteng, Jakarta Pusat",
      mapUrl: "https://maps.google.com/?q=Menteng+Jakarta+Pusat",
      dressCodeLabel: "Formal Garden Attire — Ivory, Champagne & Espresso",
      dressCodeColors: [
        { name: "Ivory", hex: "#F3ECE1" },
        { name: "Champagne", hex: "#D2BFA3" },
        { name: "Warm Taupe", hex: "#8A7968" },
        { name: "Espresso", hex: "#2A221C" },
      ],
    },
    story: [
      {
        year: "2021",
        title: "Pertemuan di Pameran Arsitektur",
        caption:
          "Berawal dari diskusi singkat mengenai sketsa klasik di sebuah galeri seni di Kemang, yang berlanjut hingga kopi sore tak berujung.",
      },
      {
        year: "2024",
        title: "Musim Gugur di Florence",
        caption:
          "Di bawah teras batu kapur yang hangat saat senja, kami sepakat menata langkah bersama menuju babak kehidupan yang baru.",
      },
      {
        year: "2027",
        title: "Janji Seumur Hidup",
        caption:
          "Dengan restu keluarga tercinta, kami mengundang Anda merayakan awal perjalanan suci kami.",
      },
    ],
    gifts: [
      {
        bankName: "BCA Prioritas",
        accountNumber: "5400 8821 9044",
        accountHolder: "Celine Larasati Kusuma",
      },
      {
        bankName: "Bank Mandiri",
        accountNumber: "1220 0091 7742 1",
        accountHolder: "Julian Pratama Wijaya",
      },
    ],
    initialWishes: [
      {
        id: "om-1",
        name: "Keluarga Besar Prof. Santoso",
        status: "Hadir",
        guests: 2,
        message:
          "Selamat menempuh hidup baru Celine & Julian. Semoga rumah tangga kalian senantiasa dipenuhi keteduhan.",
        createdAt: "2 jam lalu",
      },
      {
        id: "om-2",
        name: "Clarissa & Adrian Tan",
        status: "Hadir",
        guests: 2,
        message:
          "Tidak sabar menyaksikan momen sakral kalian di Menteng! Undangan ini terasa seperti karya cetak sungguhan.",
        createdAt: "Kemarin",
      },
    ],
  },

  aceh: {
    id: "aceh",
    name: "Serambi Rencong",
    subtitle: "Aceh Darussalam Royal",
    category: "Adat Sabang – Aceh",
    collectionGroup: "nusantara",
    regionLabel: "Sabang & Banda Aceh",
    tagline: "Deep emerald velvet, Pinto Aceh filigree, and Serambi Mekkah grace.",
    description:
      "Mengangkat keagungan adat Aceh dalam nuansa hijau zamrud dan emas Pinto Aceh yang modern, khidmat, dan berwibawa.",
    badge: "Sumatera Utara / Aceh",
    isDark: true,
    motif: "aceh-pinto",
    image: "/images/theme-black-tie.jpg",
    galleryImages: [
      "/images/theme-black-tie.jpg",
      "/images/hero-editorial.jpg",
      "/images/theme-heritage.jpg",
      "/images/theme-old-money.jpg",
    ],
    audio: {
      presetId: "arabesque-serambi",
      trackTitle: "Serambi Harmoni — Petikan Akustik Aceh",
    },
    palette: {
      bg: "#0D2019",
      surface: "#152E24",
      surfaceElevated: "#1C3B2F",
      text: "#F7F1E5",
      muted: "#B8C2BA",
      accent: "#D3A956",
      accentSoft: "rgba(211, 169, 86, 0.16)",
      border: "rgba(247, 241, 229, 0.15)",
      sealBg: "#D3A956",
      sealText: "#0D2019",
    },
    couple: {
      brideShort: "Cut Meutia",
      brideFull: "Cut Meutia Safira, S.Ked",
      brideParents: "Putri Teuku Iskandar Muda & Cut Nyak Fatimah",
      brideIg: "@cutmeutiasafira",
      groomShort: "Teuku Farhan",
      groomFull: "Teuku Farhan Al-Farisi",
      groomParents: "Putra Teuku Muhammad Ridwan & Ibu Nurul Aini",
      groomIg: "@teukufarhan",
      monogram: "M & F",
      dateDisplay: "Minggu, 12 September 2027",
      dateISO: "2027-09-12T09:00:00+07:00",
      city: "Banda Aceh",
      quote:
        "Di bawah naungan doa Serambi Mekkah, dua keluarga bersatu dalam ikatan suci yang diridhoi Ilahi.",
      quoteSource: "Cut Meutia & Teuku Farhan",
    },
    events: {
      ceremonyTitle: "Akad Nikah & Peusijuek",
      ceremonyTime: "09.00 — 11.00 WIB",
      ceremonyVenue: "Anjong Mon Mata Pavilion",
      ceremonyAddress: "Jl. Sultan Alauddin Mahmudsyah, Banda Aceh",
      receptionTitle: "Walimatul Ursy & Adat Aceh",
      receptionTime: "12.00 — 16.00 WIB",
      receptionVenue: "Bale Meuseraya Ballroom",
      receptionAddress: "Jl. T. Nyak Arief, Banda Aceh",
      mapUrl: "https://maps.google.com/?q=Banda+Aceh",
      dressCodeLabel: "Busana Muslim Formal & Songket Aceh — Zamrud & Emas",
      dressCodeColors: [
        { name: "Zamrud", hex: "#0F2920" },
        { name: "Emas Pinto", hex: "#D3A956" },
        { name: "Gading", hex: "#F5EFE2" },
        { name: "Hitam Sutera", hex: "#1B1B18" },
      ],
    },
    story: [
      {
        year: "2023",
        title: "Pertemuan di Sabang",
        caption: "Berawal dari tugas pengabdian masyarakat di Pulau Weh yang mempertemukan langkah kami.",
      },
      {
        year: "2026",
        title: "Jak Ba Ranub (Lamaran Adat)",
        caption: "Keluarga besar mengantarkan sirih kehormatan sebagai tanda ikatan resmi dua keluarga.",
      },
      {
        year: "2027",
        title: "Peusijuek & Pelaminan",
        caption: "Memohon doa restu untuk melangkah menuju rumah tangga yang sakinah dan penuh berkah.",
      },
    ],
    gifts: [
      {
        bankName: "Bank Syariah Indonesia (BSI)",
        accountNumber: "7180 9921 441",
        accountHolder: "Cut Meutia Safira",
      },
      {
        bankName: "Bank Aceh Syariah",
        accountNumber: "0100 2291 884",
        accountHolder: "Teuku Farhan Al-Farisi",
      },
    ],
    initialWishes: [
      {
        id: "ac-1",
        name: "Teuku Kemal & Keluarga",
        status: "Hadir",
        guests: 2,
        message: "Barakallahu lakuma wa baraka 'alaikuma. Semoga menjadi keluarga penuh keberkahan di Banda Aceh.",
        createdAt: "1 jam lalu",
      },
    ],
  },

  batak: {
    id: "batak",
    name: "Ulos Toba Agung",
    subtitle: "Batak Royal Heritage",
    category: "Adat Batak Toba",
    collectionGroup: "nusantara",
    regionLabel: "Danau Toba & Medan",
    tagline: "Woven Ulos crimson-ebony, Gorga heritage arch, and sacred Toba grace.",
    description:
      "Terinspirasi kemuliaan kain Ulos Ragidup dan ukiran Gorga Batak Toba. Memadukan warna hitam arang, merah marun ulos, dan aksen emas yang kokoh namun elegan.",
    badge: "Sumatera Utara / Batak",
    isDark: true,
    motif: "batak-gorga",
    image: "/images/theme-black-tie.jpg",
    galleryImages: [
      "/images/theme-black-tie.jpg",
      "/images/hero-editorial.jpg",
      "/images/theme-heritage.jpg",
      "/images/theme-old-money.jpg",
    ],
    audio: {
      presetId: "arabesque-serambi",
      trackTitle: "Serambi Harmoni — Gondang & Akustik Toba",
    },
    palette: {
      bg: "#161113",
      surface: "#23191D",
      surfaceElevated: "#2F2126",
      text: "#F7F0E7",
      muted: "#C7B7BC",
      accent: "#D4A356",
      accentSoft: "rgba(212, 163, 86, 0.16)",
      border: "rgba(247, 240, 231, 0.15)",
      sealBg: "#9C2F34",
      sealText: "#FAF2E8",
    },
    couple: {
      brideShort: "Tiara",
      brideFull: "Tiara Naomi br. Siregar",
      brideParents: "Boru ni Bpk. Mangapul Siregar & Ibu Rosianna br. Simanjuntak",
      brideIg: "@tiarasiregar",
      groomShort: "Jonathan",
      groomFull: "Jonathan Sahat Parulian Situmorang",
      groomParents: "Anak ni Bpk. Parlindungan Situmorang & Ibu Berliana br. Pasaribu",
      groomIg: "@jonathansitumorang",
      monogram: "T & J",
      dateDisplay: "Sabtu, 23 Oktober 2027",
      dateISO: "2027-10-23T09:30:00+07:00",
      city: "Medan & Balige",
      quote:
        "Horas tondi madingin, pir tondi matogu — dua marga disatukan dalam kasih Tuhan dan restu Dalihan Na Tolu.",
      quoteSource: "Tiara & Jonathan — Sumatera Utara",
    },
    events: {
      ceremonyTitle: "Pemberkatan Nikah Kudus",
      ceremonyTime: "09.30 — 11.30 WIB",
      ceremonyVenue: "HKBP Sudirman Sanctuary",
      ceremonyAddress: "Jl. Jend. Sudirman No. 17, Medan",
      receptionTitle: "Adat Marunjuk & Pesta Unjuk",
      receptionTime: "12.30 — 17.00 WIB",
      receptionVenue: "Wisma Toba Grand Convention",
      receptionAddress: "Jl. Imam Bonjol No. 45, Medan",
      mapUrl: "https://maps.google.com/?q=Medan+Sumatera+Utara",
      dressCodeLabel: "Kebaya & Jas dengan Ulos — Marun Ulos, Hitam & Emas",
      dressCodeColors: [
        { name: "Arang Toba", hex: "#161113" },
        { name: "Merah Ulos", hex: "#8E282E" },
        { name: "Emas Gorga", hex: "#D4A356" },
        { name: "Gading", hex: "#F5ECE0" },
      ],
    },
    story: [
      {
        year: "2023",
        title: "Pertemuan di Tepian Danau Toba",
        caption: "Berawal dari acara reuni keluarga di Balige yang membuka percakapan panjang di tepi danau.",
      },
      {
        year: "2026",
        title: "Marhusip & Martumpol",
        caption: "Kedua keluarga besar duduk bersama dalam adat Marhusip dan janji suci Martumpol.",
      },
      {
        year: "2027",
        title: "Pesta Unjuk & Mangulosi",
        caption: "Memohon doa restu dan berkat Dalihan Na Tolu atas rumah tangga kami.",
      },
    ],
    gifts: [
      {
        bankName: "Bank Mandiri",
        accountNumber: "1060 0094 2218 5",
        accountHolder: "Tiara Naomi Siregar",
      },
      {
        bankName: "BCA",
        accountNumber: "0224 8819 77",
        accountHolder: "Jonathan Situmorang",
      },
    ],
    initialWishes: [
      {
        id: "btk-1",
        name: "Tulang Manurung & Nantulang",
        status: "Hadir",
        guests: 2,
        message: "Horas bere! Selamat menempuh hidup baru Tiara & Jonathan, sai dipasu-pasu Tuhan ma hamu.",
        createdAt: "2 jam lalu",
      },
    ],
  },

  betawi: {
    id: "betawi",
    name: "Kembang Kelapa",
    subtitle: "Betawi & Melayu Klasik",
    category: "Adat Betawi – Jakarta",
    collectionGroup: "nusantara",
    regionLabel: "Jakarta & Pesisir Melayu",
    tagline: "Gigi Balang filigree, warm sandalwood ivory, and classic Batavia poise.",
    description:
      "Menghidupkan pesona klasik Batavia dalam nuansa gading hangat, ornamen Gigi Balang yang halus, dan sentuhan marun-emas yang meriah namun bersahaja.",
    badge: "DKI Jakarta",
    isDark: false,
    motif: "betawi-balang",
    image: "/images/theme-old-money.jpg",
    galleryImages: [
      "/images/theme-old-money.jpg",
      "/images/theme-heritage.jpg",
      "/images/hero-editorial.jpg",
      "/images/theme-botanical.jpg",
    ],
    audio: {
      presetId: "arabesque-serambi",
      trackTitle: "Serambi Harmoni — Gambang & Akustik",
    },
    palette: {
      bg: "#FAF5ED",
      surface: "#EFE4D4",
      surfaceElevated: "#FFFFFF",
      text: "#241914",
      muted: "#6B574C",
      accent: "#A85634",
      accentSoft: "rgba(168, 86, 52, 0.14)",
      border: "rgba(36, 25, 20, 0.12)",
      sealBg: "#8E3D23",
      sealText: "#FAF3E8",
    },
    couple: {
      brideShort: "Zia",
      brideFull: "Zia Humaira, S.E.",
      brideParents: "Putri Bpk. H. Maman Abdurahman & Ibu Hj. Siti Fatimah",
      brideIg: "@ziahumaira",
      groomShort: "Muklis",
      groomFull: "Muklis Ramadhan, S.Kom",
      groomParents: "Putra Bpk. H. Anwar Sanusi & Ibu Hj. Aminah",
      groomIg: "@muklisramadhan",
      monogram: "Z & M",
      dateDisplay: "Minggu, 19 Desember 2027",
      dateISO: "2027-12-19T09:00:00+07:00",
      city: "Kemang, Jakarta Selatan",
      quote:
        "Dengan memohon rahmat Allah SWT, kami menyatukan dua keluarga dalam ikatan suci penuh syukur.",
      quoteSource: "Zia & Muklis — Jakarta",
    },
    events: {
      ceremonyTitle: "Akad Nikah & Palang Pintu",
      ceremonyTime: "09.00 — 11.00 WIB",
      ceremonyVenue: "Pendopo Kemang Heritage",
      ceremonyAddress: "Jl. Kemang Selatan Raya No. 88, Jakarta Selatan",
      receptionTitle: "Resepsi & Jamuan Silaturahmi",
      receptionTime: "12.00 — 15.30 WIB",
      receptionVenue: "Pendopo Kemang Ballroom",
      receptionAddress: "Jl. Kemang Selatan Raya No. 88, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Kemang+Jakarta+Selatan",
      dressCodeLabel: "Kebaya Encim / Beskap Demang — Ivory, Terracotta & Gold",
      dressCodeColors: [
        { name: "Gading", hex: "#FAF5ED" },
        { name: "Terracotta", hex: "#A85634" },
        { name: "Emas Klasik", hex: "#C89B54" },
        { name: "Espresso", hex: "#241914" },
      ],
    },
    story: [
      {
        year: "2023",
        title: "Bertemu di Jakarta Selatan",
        caption: "Bermula dari rekan satu tim proyek kreatif yang berujung menjadi sahabat seumur hidup.",
      },
      {
        year: "2026",
        title: "Prosesi Ngedelengin & Lamaran",
        caption: "Silaturahmi hangat kedua keluarga diiringi doa dan restu orang tua.",
      },
      {
        year: "2027",
        title: "Menuju Pelaminan",
        caption: "Mengharap kehadiran sahabat dan kerabat untuk merayakan hari bahagia kami.",
      },
    ],
    gifts: [
      {
        bankName: "BCA",
        accountNumber: "5250 9912 44",
        accountHolder: "Zia Humaira",
      },
      {
        bankName: "Bank Mandiri",
        accountNumber: "1270 0088 1924 1",
        accountHolder: "Muklis Ramadhan",
      },
    ],
    initialWishes: [
      {
        id: "btw-1",
        name: "Bang Rojak & Mpok Nuri",
        status: "Hadir",
        guests: 2,
        message: "Selamat ya Muklis & Zia! InsyaAllah hadir menyaksikan Palang Pintu di Kemang.",
        createdAt: "1 jam lalu",
      },
    ],
  },

  minang: {
    id: "minang",
    name: "Rumah Gadang Emas",
    subtitle: "Minangkabau Songket",
    category: "Adat Minang",
    collectionGroup: "nusantara",
    regionLabel: "Padang & Bukittinggi",
    tagline: "Regal crimson velvet, Pandai Sikek woven gold, and Minang dignity.",
    description:
      "Kemegahan motif songket Pandai Sikek dan siluet atap Gonjong dalam balutan merah marun tua yang anggun serta bernilai tinggi.",
    badge: "Sumatera Barat",
    isDark: true,
    motif: "minang-gonjong",
    image: "/images/theme-black-tie.jpg",
    galleryImages: [
      "/images/theme-black-tie.jpg",
      "/images/theme-heritage.jpg",
      "/images/hero-editorial.jpg",
      "/images/theme-old-money.jpg",
    ],
    audio: {
      presetId: "arabesque-serambi",
      trackTitle: "Serambi Harmoni — Saluang & Akustik Minang",
    },
    palette: {
      bg: "#260B0E",
      surface: "#361116",
      surfaceElevated: "#45161D",
      text: "#FAF2E8",
      muted: "#D4BEB4",
      accent: "#D9A94E",
      accentSoft: "rgba(217, 169, 78, 0.16)",
      border: "rgba(250, 242, 232, 0.15)",
      sealBg: "#D9A94E",
      sealText: "#260B0E",
    },
    couple: {
      brideShort: "Puti Raisa",
      brideFull: "Puti Raisa Maharani",
      brideParents: "Putri Bpk. H. Darwis Sutan Bagindo & Ibu Hj. Rosmawati",
      brideIg: "@putiraisa",
      groomShort: "Hafiz",
      groomFull: "Muhammad Hafiz Sutan Pamuncak",
      groomParents: "Putra Bpk. H. Syamsul Bahri & Ibu Hj. Nurhayati",
      groomIg: "@hafizpamuncak",
      monogram: "R & H",
      dateDisplay: "Sabtu, 02 Oktober 2027",
      dateISO: "2027-10-02T09:00:00+07:00",
      city: "Bukittinggi, Sumatera Barat",
      quote:
        "Adat basandi syarak, syarak basandi Kitabullah — menyatukan dua hati dalam restu ranah Minang.",
      quoteSource: "Puti Raisa & Hafiz",
    },
    events: {
      ceremonyTitle: "Akad Nikah & Batagak Gala",
      ceremonyTime: "09.00 — 11.00 WIB",
      ceremonyVenue: "Masjid Raya Syekh Ahmad Khatib",
      ceremonyAddress: "Jl. Khatib Sulaiman, Padang",
      receptionTitle: "Baralek Gadang",
      receptionTime: "12.00 — 16.00 WIB",
      receptionVenue: "Istana Pagaruyung Pavilion Hall",
      receptionAddress: "Bukittinggi, Sumatera Barat",
      mapUrl: "https://maps.google.com/?q=Bukittinggi+Sumatera+Barat",
      dressCodeLabel: "Baju Kuruang Basiba & Teluk Belanga — Marun & Emas",
      dressCodeColors: [
        { name: "Marun Songket", hex: "#5A151B" },
        { name: "Emas Suntiang", hex: "#D9A94E" },
        { name: "Krem Sutera", hex: "#F5EBDD" },
        { name: "Hitam Arang", hex: "#1B1516" },
      ],
    },
    story: [
      {
        year: "2022",
        title: "Pertemuan di Jam Gadang",
        caption: "Kembali pulang ke Bukittinggi mempertemukan dua sahabat lama dalam cerita yang baru.",
      },
      {
        year: "2026",
        title: "Maminang & Batuka Tando",
        caption: "Prosesi adat bertukar tanda ikatan di hadapan ninik mamak dan keluarga besar.",
      },
      {
        year: "2027",
        title: "Baralek Gadang",
        caption: "Mengundang sanak saudara dan sahabat untuk berbagi kebahagiaan di pelaminan.",
      },
    ],
    gifts: [
      {
        bankName: "Bank Nagari",
        accountNumber: "2100 0210 9984 1",
        accountHolder: "Puti Raisa Maharani",
      },
      {
        bankName: "BSI",
        accountNumber: "7009 4412 889",
        accountHolder: "Muhammad Hafiz",
      },
    ],
    initialWishes: [
      {
        id: "mn-1",
        name: "Uni Nadia & Uda Rendra",
        status: "Hadir",
        guests: 2,
        message: "Salamaik menempuh hidup baru Puti & Hafiz! InsyaAllah kami hadir di acara Baralek.",
        createdAt: "3 jam lalu",
      },
    ],
  },

  sunda: {
    id: "sunda",
    name: "Parahyangan Siger",
    subtitle: "Sunda Aristocrat",
    category: "Adat Sunda",
    collectionGroup: "nusantara",
    regionLabel: "Bandung & Priangan",
    tagline: "Jasmine ivory silk, Sundanese Siger poise, and cool Bandung mornings.",
    description:
      "Kelembutan budaya Priangan dalam balutan putih melati, kayu cendana hangat, dan ornamen Siger halus yang terasa bersih serta aristokratis.",
    badge: "Jawa Barat",
    isDark: false,
    motif: "sunda-siger",
    image: "/images/theme-botanical.jpg",
    galleryImages: [
      "/images/theme-botanical.jpg",
      "/images/hero-editorial.jpg",
      "/images/theme-old-money.jpg",
      "/images/theme-heritage.jpg",
    ],
    audio: {
      presetId: "pentatonic-gamelan",
      trackTitle: "Svara Pelog — Kecapi & Suling Sunda",
    },
    palette: {
      bg: "#FBF8F3",
      surface: "#F1EAE0",
      surfaceElevated: "#FFFFFF",
      text: "#2A211B",
      muted: "#6F6053",
      accent: "#B08647",
      accentSoft: "rgba(176, 134, 71, 0.14)",
      border: "rgba(42, 33, 27, 0.12)",
      sealBg: "#8B6935",
      sealText: "#FAF6EF",
    },
    couple: {
      brideShort: "Neng Laras",
      brideFull: "Neng Larasati Kusumah",
      brideParents: "Putri Bpk. H. Dedi Kusumah & Ibu Hj. Tuti Herawati",
      brideIg: "@larasatikusumah",
      groomShort: "Kang Galih",
      groomFull: "Galih Pratama Putra",
      groomParents: "Putra Bpk. Ir. Bambang Permana & Ibu Ratih Dewi",
      groomIg: "@galihpratama",
      monogram: "L & G",
      dateDisplay: "Minggu, 07 November 2027",
      dateISO: "2027-11-07T08:30:00+07:00",
      city: "Dago Pakar, Bandung",
      quote:
        "Silih asah, silih asih, silih asuh — ngawangun kulawarga nu sakinah dina kanyaah.",
      quoteSource: "Laras & Galih — Bandung",
    },
    events: {
      ceremonyTitle: "Akad Nikah & Sawer Panganten",
      ceremonyTime: "08.30 — 10.30 WIB",
      ceremonyVenue: "Gedong Pendopo Parahyangan",
      ceremonyAddress: "Jl. Ir. H. Juanda No. 120, Dago, Bandung",
      receptionTitle: "Resepsi Taman Priangan",
      receptionTime: "11.30 — 14.30 WIB",
      receptionVenue: "The Valley Courtyard, Dago Pakar",
      receptionAddress: "Jl. Lembah Pakar Timur, Bandung",
      mapUrl: "https://maps.google.com/?q=Dago+Bandung",
      dressCodeLabel: "Kebaya Sunda & Beskap — Melati Putih, Gading & Champagne",
      dressCodeColors: [
        { name: "Melati", hex: "#FAF7F2" },
        { name: "Champagne", hex: "#D6C1A3" },
        { name: "Cendana", hex: "#9E7848" },
        { name: "Coklat Tua", hex: "#352820" },
      ],
    },
    story: [
      {
        year: "2022",
        title: "Hujan di Jalan Braga",
        caption: "Pertemuan tak terduga di sebuah pameran desain di jantung kota Bandung.",
      },
      {
        year: "2025",
        title: "Seserahan & Restu Keluarga",
        caption: "Keluarga berkumpul hangat dalam prosesi lamaran sederhana penuh tawa.",
      },
      {
        year: "2027",
        title: "Menuju Pelaminan Priangan",
        caption: "Merayakan penyatuan dua hati dengan adat Sunda yang khidmat.",
      },
    ],
    gifts: [
      {
        bankName: "Bank BJB",
        accountNumber: "0098 2219 4410 1",
        accountHolder: "Larasati Kusumah",
      },
      {
        bankName: "BCA",
        accountNumber: "2820 4419 77",
        accountHolder: "Galih Pratama Putra",
      },
    ],
    initialWishes: [
      {
        id: "sd-1",
        name: "Teh Rina & Kang Asep",
        status: "Hadir",
        guests: 2,
        message: "Wilujeng nikah Neng Laras & Kang Galih! Mugia langgeng salamina.",
        createdAt: "4 jam lalu",
      },
    ],
  },

  heritage: {
    id: "heritage",
    name: "Pendopo Svara",
    subtitle: "Javanese Royal Heritage",
    category: "Adat Jawa",
    collectionGroup: "nusantara",
    regionLabel: "Yogyakarta & Solo",
    tagline: "Teakwood soga warmth, delicate melati garlands, and aristocratic poise.",
    description:
      "Menghadirkan wibawa budaya Jawa modern tanpa kesan kuno. Ornamen gunungan halus, warna kayu jati dan perunggu, serta tata letak penuh hormat.",
    badge: "Heritage Signature",
    isDark: false,
    motif: "gunungan",
    image: "/images/theme-heritage.jpg",
    galleryImages: [
      "/images/theme-heritage.jpg",
      "/images/hero-editorial.jpg",
      "/images/theme-old-money.jpg",
      "/images/theme-black-tie.jpg",
    ],
    audio: {
      presetId: "pentatonic-gamelan",
      trackTitle: "Svara Pelog Nusantara — Gamelan Lembut",
    },
    palette: {
      bg: "#F6EFE5",
      surface: "#EBDFCE",
      surfaceElevated: "#FFFBF5",
      text: "#271810",
      muted: "#6E5341",
      accent: "#9C6E32",
      accentSoft: "rgba(156, 110, 50, 0.14)",
      border: "rgba(39, 24, 16, 0.13)",
      sealBg: "#5B291C",
      sealText: "#F5E9D6",
    },
    couple: {
      brideShort: "Kirana",
      brideFull: "R.Aj. Kirana Prameswari",
      brideParents: "Putri KRMH. Prawirodihardjo & Ibu Sekar Arum",
      brideIg: "@kiranaprameswari",
      groomShort: "Baskoro",
      groomFull: "Baskoro Adiwijaya, S.Ars",
      groomParents: "Putra Bpk. Suryo Adiwijaya & Ibu Endang Lestari",
      groomIg: "@baskoroadiwijaya",
      monogram: "K & B",
      dateDisplay: "Minggu, 14 November 2027",
      dateISO: "2027-11-14T08:00:00+07:00",
      city: "Yogyakarta",
      quote:
        "Mugi tansah pinaringan berkah, tentrem ing ati, lan lestari ngantos kaken-ninen.",
      quoteSource: "Doa Restu Keluarga — Kirana & Baskoro",
    },
    events: {
      ceremonyTitle: "Akad Nikah & Panggih",
      ceremonyTime: "08.00 — 10.30 WIB",
      ceremonyVenue: "Pendopo Agung Ndalem Svara",
      ceremonyAddress: "Jl. Rotowijayan No. 12, Kraton, Yogyakarta",
      receptionTitle: "Resepsi & Pahargyan Ageng",
      receptionTime: "12.00 — 15.00 WIB",
      receptionVenue: "Taman Sari Royal Pavilion",
      receptionAddress: "Jl. Rotowijayan No. 12, Kraton, Yogyakarta",
      mapUrl: "https://maps.google.com/?q=Kraton+Yogyakarta",
      dressCodeLabel: "Batik Wastra / Kebaya & Beskap — Soga, Bronze & Cream",
      dressCodeColors: [
        { name: "Gading", hex: "#EFE4D3" },
        { name: "Soga Emas", hex: "#A87B3E" },
        { name: "Coklat Jati", hex: "#5F3E28" },
        { name: "Hitam Karsa", hex: "#231711" },
      ],
    },
    story: [
      {
        year: "2022",
        title: "Sapaan Hangat di Kotagede",
        caption:
          "Pertemuan dalam proyek pelestarian arsitektur cagar budaya mempertemukan kami dalam kecintaan yang sama pada tradisi.",
      },
      {
        year: "2025",
        title: "Prosesi Lamaran Keluarga",
        caption:
          "Rangkaian hantaran tradisional dan restu hangat kedua orang tua menjadi penanda keseriusan langkah kami.",
      },
      {
        year: "2027",
        title: "Pahargyan Agung",
        caption:
          "Merayakan penyatuan dua keluarga besar dalam balutan adat Jawa yang khidmat dan bersahaja.",
      },
    ],
    gifts: [
      {
        bankName: "Bank Mandiri",
        accountNumber: "1370 0198 4412 0",
        accountHolder: "Kirana Prameswari",
      },
      {
        bankName: "BCA",
        accountNumber: "0374 9912 88",
        accountHolder: "Baskoro Adiwijaya",
      },
    ],
    initialWishes: [
      {
        id: "hg-1",
        name: "Gusti Prabu & Keluarga",
        status: "Hadir",
        guests: 2,
        message:
          "Nderek bingah kagem Mbak Kirana lan Mas Baskoro. Mugia tansah dados keluarga sakinah, mawaddah, warahmah.",
        createdAt: "3 jam lalu",
      },
      {
        id: "hg-2",
        name: "Nimas Ayu & Bagus",
        status: "Hadir",
        guests: 2,
        message:
          "Sungguh anggun nuansa pendoponya. InsyaAllah kami hadir tepat waktu untuk menyaksikan prosesi Panggih.",
        createdAt: "1 hari lalu",
      },
    ],
  },

  bali: {
    id: "bali",
    name: "Pura Agung Ubud",
    subtitle: "Bali Sacred Luxury",
    category: "Adat Bali",
    collectionGroup: "nusantara",
    regionLabel: "Bali & Nusa Tenggara",
    tagline: "Volcanic sandstone warmth, Padma lotus symmetry, and Ubud serenity.",
    description:
      "Terinspirasi kemegahan ukiran batu padas Bali, bunga kamboja putih, dan nuansa senja tropis Ubud yang damai nan berkelas.",
    badge: "Bali Heritage",
    isDark: false,
    motif: "bali-padma",
    image: "/images/theme-old-money.jpg",
    galleryImages: [
      "/images/theme-old-money.jpg",
      "/images/theme-botanical.jpg",
      "/images/hero-editorial.jpg",
      "/images/theme-heritage.jpg",
    ],
    audio: {
      presetId: "pentatonic-gamelan",
      trackTitle: "Svara Pelog — Rindik & Suling Bali",
    },
    palette: {
      bg: "#F5EFE6",
      surface: "#EAE0D1",
      surfaceElevated: "#FFFDF9",
      text: "#251E18",
      muted: "#6A5C4E",
      accent: "#B58338",
      accentSoft: "rgba(181, 131, 56, 0.14)",
      border: "rgba(37, 30, 24, 0.13)",
      sealBg: "#9C6924",
      sealText: "#FAF3E8",
    },
    couple: {
      brideShort: "Putu Ayu",
      brideFull: "Ni Putu Ayu Sriwahyuni",
      brideParents: "Putri I Made Wijaya & Ni Luh Sariani",
      brideIg: "@putuayusri",
      groomShort: "Bagus Agung",
      groomFull: "Anak Agung Bagus Maheswara",
      groomParents: "Putra Anak Agung Gde Putra & Ibu Anak Agung Istri",
      groomIg: "@bagusmaheswara",
      monogram: "P & B",
      dateDisplay: "Sabtu, 27 November 2027",
      dateISO: "2027-11-27T16:00:00+08:00",
      city: "Ubud, Bali",
      quote:
        "Om Swastyastu — dalam harmoni Tri Hita Karana, dua jiwa bersatu di bawah restu semesta.",
      quoteSource: "Putu Ayu & Bagus Agung",
    },
    events: {
      ceremonyTitle: "Upacara Pawiwahan",
      ceremonyTime: "10.00 — 12.30 WITA",
      ceremonyVenue: "Puri Saren Agung Courtyard",
      ceremonyAddress: "Jl. Raya Ubud, Gianyar, Bali",
      receptionTitle: "Resepsi Senja di Ubud",
      receptionTime: "17.30 — 21.00 WITA",
      receptionVenue: "Sayan Ridge Pavilion",
      receptionAddress: "Jl. Raya Sayan, Ubud, Bali",
      mapUrl: "https://maps.google.com/?q=Ubud+Bali",
      dressCodeLabel: "Kebaya Payas Madya & Endek Bali — Krem, Emas & Terracotta",
      dressCodeColors: [
        { name: "Kamboja", hex: "#F7F1E6" },
        { name: "Emas Prada", hex: "#C29242" },
        { name: "Batu Padas", hex: "#8B745D" },
        { name: "Kayu Ubud", hex: "#2D221A" },
      ],
    },
    story: [
      {
        year: "2022",
        title: "Senja di Pantai Sanur",
        caption: "Diskusi ringan mengenai arsitektur pura berlanjut menjadi perjalanan panjang bersama.",
      },
      {
        year: "2026",
        title: "Memadik & Restu Keluarga",
        caption: "Keluarga kedua pihak duduk bersama dalam suasana hangat adat Bali.",
      },
      {
        year: "2027",
        title: "Pawiwahan Suci",
        caption: "Memohon doa restu sahabat dan kerabat atas ikatan suci kami.",
      },
    ],
    gifts: [
      {
        bankName: "Bank BPD Bali",
        accountNumber: "0110 2291 0041 2",
        accountHolder: "Ni Putu Ayu Sriwahyuni",
      },
      {
        bankName: "BCA",
        accountNumber: "7700 8129 44",
        accountHolder: "Anak Agung Bagus Maheswara",
      },
    ],
    initialWishes: [
      {
        id: "bl-1",
        name: "Bli Komang & Gek Tari",
        status: "Hadir",
        guests: 2,
        message: "Rahajeng nyanggra rahina pawiwahan Putu Ayu lan Bagus! Sampai jumpa di Ubud.",
        createdAt: "5 jam lalu",
      },
    ],
  },

  bugis: {
    id: "bugis",
    name: "Phinisi & Sutera",
    subtitle: "Bugis-Makassar Silk",
    category: "Adat Sulawesi",
    collectionGroup: "nusantara",
    regionLabel: "Makassar & Sulawesi",
    tagline: "Royal plum silk, Phinisi heritage sails, and warm Makassar gold.",
    description:
      "Terinspirasi kehalusan tenun Lipa Sabbe (sutera Bugis) berwarna ungu anggun dengan sentuhan emas yang memancarkan keteguhan dan kemewahan.",
    badge: "Sulawesi Heritage",
    isDark: true,
    motif: "bugis-phinisi",
    image: "/images/theme-heritage.jpg",
    galleryImages: [
      "/images/theme-heritage.jpg",
      "/images/theme-black-tie.jpg",
      "/images/hero-editorial.jpg",
      "/images/theme-old-money.jpg",
    ],
    audio: {
      presetId: "island-sunrise",
      trackTitle: "Senja Timur — Petikan Kecapi Makassar",
    },
    palette: {
      bg: "#1B1325",
      surface: "#261B34",
      surfaceElevated: "#322443",
      text: "#F7F1E7",
      muted: "#C3B7CD",
      accent: "#D5A756",
      accentSoft: "rgba(213, 167, 86, 0.16)",
      border: "rgba(247, 241, 231, 0.15)",
      sealBg: "#D5A756",
      sealText: "#1B1325",
    },
    couple: {
      brideShort: "Andi Tenri",
      brideFull: "Andi Tenri Pada, S.E.",
      brideParents: "Putri Andi Mappanyukki & Ibu Andi Besse",
      brideIg: "@anditenripada",
      groomShort: "Andi Fajar",
      groomFull: "Andi Muhammad Fajar",
      groomParents: "Putra H. Andi Baso & Ibu Hj. St. Rahmah",
      groomIg: "@andifajar",
      monogram: "T & F",
      dateDisplay: "Sabtu, 04 Desember 2027",
      dateISO: "2027-12-04T19:00:00+08:00",
      city: "Makassar, Sulawesi Selatan",
      quote:
        "Sipakatau, sipakalebbi, sipakainge — saling memuliakan dalam layar kehidupan yang satu.",
      quoteSource: "Andi Tenri & Andi Fajar",
    },
    events: {
      ceremonyTitle: "Akad Nikah & Mappenre Botting",
      ceremonyTime: "10.00 — 12.00 WITA",
      ceremonyVenue: "Masjid Al-Markaz Al-Islami",
      ceremonyAddress: "Jl. Masjid Raya, Makassar",
      receptionTitle: "Resepsi Adat Baju Bodo",
      receptionTime: "19.00 — 22.00 WITA",
      receptionVenue: "Phinisi Grand Ballroom, Losari",
      receptionAddress: "Jl. Penghibur, Pantai Losari, Makassar",
      mapUrl: "https://maps.google.com/?q=Pantai+Losari+Makassar",
      dressCodeLabel: "Baju Bodo / Jas Tutup & Lipa Sabbe — Ungu Plum & Emas",
      dressCodeColors: [
        { name: "Plum Sutera", hex: "#351F47" },
        { name: "Emas Phinisi", hex: "#D5A756" },
        { name: "Pearl", hex: "#F5EFE6" },
        { name: "Obsidian", hex: "#16111D" },
      ],
    },
    story: [
      {
        year: "2023",
        title: "Pelabuhan Losari di Kala Senja",
        caption: "Pertemuan hangat di kota kelahiran yang menumbuhkan kesamaan visi keluarga.",
      },
      {
        year: "2026",
        title: "Mappettuada & Mappacci",
        caption: "Prosesi sakral memohon kesucian hati dan doa restu para sesepuh Bugis-Makassar.",
      },
      {
        year: "2027",
        title: "Berlayar Bersama",
        caption: "Mengundang sahabat dan kerabat merayakan malam resepsi di tepi Losari.",
      },
    ],
    gifts: [
      {
        bankName: "Bank Sulselbar",
        accountNumber: "1300 0219 8841",
        accountHolder: "Andi Tenri Pada",
      },
      {
        bankName: "Bank Mandiri",
        accountNumber: "1520 0091 4421 0",
        accountHolder: "Andi Muhammad Fajar",
      },
    ],
    initialWishes: [
      {
        id: "bg-1",
        name: "Daeng Iwan & Keluarga",
        status: "Hadir",
        guests: 2,
        message: "Salama'ki Andi Tenri & Andi Fajar! Semoga langgeng sampai akhir hayat.",
        createdAt: "6 jam lalu",
      },
    ],
  },

  papua: {
    id: "papua",
    name: "Cenderawasih Timur",
    subtitle: "Papua Eastern Heritage",
    category: "Adat Papua – Merauke",
    collectionGroup: "nusantara",
    regionLabel: "Jayapura, Raja Ampat & Merauke",
    tagline: "Warm terracotta timber, sunrise Cenderawasih gold, and eastern horizon calm.",
    description:
      "Menghormati keindahan Indonesia Timur dari Raja Ampat hingga Merauke: tekstur kayu alami, motif geometris timur, dan cahaya matahari terbit yang hangat.",
    badge: "Indonesia Timur / Merauke",
    isDark: true,
    motif: "papua-cendrawasih",
    image: "/images/theme-heritage.jpg",
    galleryImages: [
      "/images/theme-heritage.jpg",
      "/images/theme-botanical.jpg",
      "/images/hero-editorial.jpg",
      "/images/theme-black-tie.jpg",
    ],
    audio: {
      presetId: "island-sunrise",
      trackTitle: "Senja Timur Nusantara — Kalimba & Ombak",
    },
    palette: {
      bg: "#17120F",
      surface: "#231B16",
      surfaceElevated: "#2E231D",
      text: "#F6EFE5",
      muted: "#C4B4A5",
      accent: "#D89A4B",
      accentSoft: "rgba(216, 154, 75, 0.16)",
      border: "rgba(246, 239, 229, 0.15)",
      sealBg: "#C77D32",
      sealText: "#FAF4EA",
    },
    couple: {
      brideShort: "Marisa",
      brideFull: "Marisa Yoku, S.Psi",
      brideParents: "Putri Bpk. Markus Yoku & Ibu Naomi Rumere",
      brideIg: "@marisayoku",
      groomShort: "Samuel",
      groomFull: "Samuel Gebze, M.T.",
      groomParents: "Putra Bpk. Fransiskus Gebze & Ibu Maria Kaize",
      groomIg: "@samuelgebze",
      monogram: "M & S",
      dateDisplay: "Sabtu, 11 Desember 2027",
      dateISO: "2027-12-11T15:00:00+09:00",
      city: "Jayapura & Merauke",
      quote:
        "Dari timur matahari terbit pertama kali, kasih kami bertumbuh setia dalam lindungan Sang Pencipta.",
      quoteSource: "Marisa & Samuel — Tanah Papua",
    },
    events: {
      ceremonyTitle: "Pemberkatan Nikah Kudus",
      ceremonyTime: "15.00 — 16.30 WIT",
      ceremonyVenue: "Kapel Bukit Sentani",
      ceremonyAddress: "Kawasan Danau Sentani, Jayapura, Papua",
      receptionTitle: "Syukuran & Jamuan Senja Timur",
      receptionTime: "18.30 — 21.30 WIT",
      receptionVenue: "Cenderawasih Waterfront Pavilion",
      receptionAddress: "Teluk Yos Sudarso, Jayapura, Papua",
      mapUrl: "https://maps.google.com/?q=Danau+Sentani+Papua",
      dressCodeLabel: "Tenun & Batik Papua Elegan — Terracotta, Ebony & Emas",
      dressCodeColors: [
        { name: "Ebony", hex: "#17120F" },
        { name: "Terracotta", hex: "#9E5632" },
        { name: "Mentari", hex: "#D89A4B" },
        { name: "Ivory", hex: "#F5EDE1" },
      ],
    },
    story: [
      {
        year: "2022",
        title: "Danau Sentani di Pagi Hari",
        caption: "Bertemu di program pengembangan pendidikan daerah yang menyatukan hati kami.",
      },
      {
        year: "2026",
        title: "Pertemuan Dua Keluarga Merauke & Sentani",
        caption: "Keluarga berkumpul hangat dalam syukur dan penyambutan adat penuh sukacita.",
      },
      {
        year: "2027",
        title: "Janji Kasih di Timur Nusantara",
        caption: "Mengundang sahabat dari Sabang hingga Merauke dalam sukacita kami.",
      },
    ],
    gifts: [
      {
        bankName: "Bank Papua",
        accountNumber: "1002 0194 8821",
        accountHolder: "Marisa Yoku",
      },
      {
        bankName: "Bank Mandiri",
        accountNumber: "1540 0081 2290 4",
        accountHolder: "Samuel Gebze",
      },
    ],
    initialWishes: [
      {
        id: "pp-1",
        name: "Kaka Yohanes & Keluarga",
        status: "Hadir",
        guests: 2,
        message: "Tuhan memberkati rumah tangga Marisa & Samuel selalu! Salam hangat dari Merauke.",
        createdAt: "2 jam lalu",
      },
    ],
  },

  botanical: {
    id: "botanical",
    name: "Conservatory Mist",
    subtitle: "Botanical Garden Romantic",
    category: "Organic Fine Art",
    collectionGroup: "luxury",
    regionLabel: "Garden & Bali Resort",
    tagline: "Soft eucalyptus linen, sunlit glasshouse florals, and serene intimacy.",
    description:
      "Dirancang untuk pernikahan taman dan destinasi Bali. Palet sage lembut, ilustrasi botani garis tipis, dan transisi halaman sehalus embun pagi.",
    badge: "Destination Favorite",
    isDark: false,
    motif: "botanical",
    image: "/images/theme-botanical.jpg",
    galleryImages: [
      "/images/theme-botanical.jpg",
      "/images/hero-editorial.jpg",
      "/images/theme-old-money.jpg",
      "/images/theme-heritage.jpg",
    ],
    audio: {
      presetId: "ivory-piano",
      trackTitle: "Nocturne in Ivory — Garden Piano",
    },
    palette: {
      bg: "#F3F5F0",
      surface: "#E6EBE1",
      surfaceElevated: "#FCFDFB",
      text: "#1E2920",
      muted: "#58675B",
      accent: "#6B7E62",
      accentSoft: "rgba(107, 126, 98, 0.14)",
      border: "rgba(30, 41, 32, 0.12)",
      sealBg: "#4B5D47",
      sealText: "#F2F5EE",
    },
    couple: {
      brideShort: "Nadia",
      brideFull: "Nadia Kinanti Putri",
      brideParents: "Putri Bpk. Gunawan Hartono & Ibu Lestari Dewi",
      brideIg: "@nadiakinanti",
      groomShort: "Raka",
      groomFull: "Raka Mahendra Putra",
      groomParents: "Putra Bpk. Antonius Mahendra & Ibu Karina Sari",
      groomIg: "@rakamahendra",
      monogram: "N & R",
      dateDisplay: "Sabtu, 18 Desember 2027",
      dateISO: "2027-12-18T15:30:00+08:00",
      city: "Ubud, Bali",
      quote:
        "Like olive branches leaning toward morning light, we grow wiser and gentler side by side.",
      quoteSource: "Vows in the Conservatory — Nadia & Raka",
    },
    events: {
      ceremonyTitle: "Garden Vow Ceremony",
      ceremonyTime: "15.30 — 17.00 WITA",
      ceremonyVenue: "Sayan Botanical Glasshouse",
      ceremonyAddress: "Jl. Raya Sayan, Ubud, Gianyar, Bali",
      receptionTitle: "Candlelit Alfresco Dinner",
      receptionTime: "18.30 — 22.00 WITA",
      receptionVenue: "The Terrace Lawn",
      receptionAddress: "Jl. Raya Sayan, Ubud, Gianyar, Bali",
      mapUrl: "https://maps.google.com/?q=Ubud+Bali",
      dressCodeLabel: "Linen & Silk Resort Formal — Sage, Mist White & Olive",
      dressCodeColors: [
        { name: "Mist White", hex: "#F5F7F3" },
        { name: "Soft Sage", hex: "#B9C6B2" },
        { name: "Olive Leaf", hex: "#6F8267" },
        { name: "Deep Moss", hex: "#28372A" },
      ],
    },
    story: [
      {
        year: "2023",
        title: "Hujan Sore di Ubud",
        caption:
          "Berteduh di sebuah kedai teh herbal kecil di tepi sawah Ubud yang berubah menjadi percakapan empat jam penuh tawa.",
      },
      {
        year: "2025",
        title: "Janji di Kebun Raya",
        caption:
          "Dikelilingi kabut pagi dan pepohonan pinus, sebuah cincin sederhana tersemat dengan penuh keyakinan.",
      },
      {
        year: "2027",
        title: "Kembali ke Tempat Pertama",
        caption:
          "Mengajak sahabat terdekat kembali ke Ubud untuk merayakan babak terindah dalam hidup kami.",
      },
    ],
    gifts: [
      {
        bankName: "BCA",
        accountNumber: "7720 4518 90",
        accountHolder: "Nadia Kinanti Putri",
      },
      {
        bankName: "Jenius / SMBC",
        accountNumber: "9001 4412 887",
        accountHolder: "Raka Mahendra Putra",
      },
    ],
    initialWishes: [
      {
        id: "bt-1",
        name: "Bianca & Gio",
        status: "Hadir",
        guests: 2,
        message:
          "Sudah pesan tiket ke Bali! Tidak sabar melihat conservatory glasshouse-nya di hari bahagia Nadia & Raka.",
        createdAt: "5 jam lalu",
      },
      {
        id: "bt-2",
        name: "Tante Melati & Om Budi",
        status: "Hadir",
        guests: 2,
        message:
          "Doa terbaik dari Bandung untuk kalian berdua. Semoga selalu rukun, hangat, dan saling menguatkan.",
        createdAt: "2 hari lalu",
      },
    ],
  },

  "black-tie": {
    id: "black-tie",
    name: "Midnight Gala",
    subtitle: "Black-Tie Nocturne Luxury",
    category: "Evening Couture",
    collectionGroup: "luxury",
    regionLabel: "Ballroom Prestige",
    tagline: "Obsidian chiaroscuro, liquid champagne gold, and modern ballroom prestige.",
    description:
      "Untuk perayaan malam hari yang megah dan intim. Kontras hitam pekat berpadu kilau emas hangat yang memancarkan kemewahan kelas dunia.",
    badge: "Couture Edition",
    isDark: true,
    motif: "art-deco",
    image: "/images/theme-black-tie.jpg",
    galleryImages: [
      "/images/theme-black-tie.jpg",
      "/images/hero-editorial.jpg",
      "/images/theme-old-money.jpg",
      "/images/theme-heritage.jpg",
    ],
    audio: {
      presetId: "midnight-cello",
      trackTitle: "Velvet Nocturne — Evening Strings",
    },
    palette: {
      bg: "#0D0C0B",
      surface: "#161412",
      surfaceElevated: "#1E1B18",
      text: "#F3ECE0",
      muted: "#A69B8C",
      accent: "#D4B06A",
      accentSoft: "rgba(212, 176, 106, 0.14)",
      border: "rgba(243, 236, 224, 0.14)",
      sealBg: "#D4B06A",
      sealText: "#12100E",
    },
    couple: {
      brideShort: "Sienna",
      brideFull: "Sienna Aurelia Tanuwijaya",
      brideParents: "Putri Bpk. William Tanuwijaya & Ibu Evelyn Halim",
      brideIg: "@siennaaurelia",
      groomShort: "Dimas",
      groomFull: "Dimas Suryaputra Pratama",
      groomParents: "Putra Bpk. Arya Pratama & Ibu Sandra Dewi",
      groomIg: "@dimassuryaputra",
      monogram: "S & D",
      dateDisplay: "Sabtu, 29 Januari 2028",
      dateISO: "2028-01-29T19:00:00+07:00",
      city: "SCBD, Jakarta Selatan",
      quote:
        "Under velvet midnight skies and quiet candlelight, two stories become one timeless symphony.",
      quoteSource: "The Nocturne Soirée — Sienna & Dimas",
    },
    events: {
      ceremonyTitle: "Private Candlelit Vows",
      ceremonyTime: "16.30 — 18.00 WIB",
      ceremonyVenue: "The Private Conservatory, Level 62",
      ceremonyAddress: "District 8 SCBD Lot 28, Jakarta Selatan",
      receptionTitle: "Black-Tie Champagne Gala",
      receptionTime: "19.00 — 23.00 WIB",
      receptionVenue: "The Grand Ballroom",
      receptionAddress: "District 8 SCBD Lot 28, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=SCBD+Jakarta+Selatan",
      dressCodeLabel: "Strict Black-Tie — Midnight Black, Silk Ivory & Gold",
      dressCodeColors: [
        { name: "Obsidian", hex: "#0E0D0C" },
        { name: "Charcoal", hex: "#2A2622" },
        { name: "Champagne", hex: "#C2A164" },
        { name: "Pearl", hex: "#F1EAE0" },
      ],
    },
    story: [
      {
        year: "2022",
        title: "Malam Amal di Jakarta",
        caption:
          "Duduk bersebelahan di meja gala yang sama, bertukar pandangan tentang musik klasik dan mimpi besar kami.",
      },
      {
        year: "2025",
        title: "Paris Midnight Walk",
        caption:
          "Di tepi Sungai Seine setelah konser simfoni malam, langkah kami resmi terikat oleh satu janji.",
      },
      {
        year: "2028",
        title: "The Midnight Soirée",
        caption:
          "Sebuah perayaan malam yang hangat untuk berbagi kebahagiaan bersama sahabat dan keluarga.",
      },
    ],
    gifts: [
      {
        bankName: "BCA Solitaire",
        accountNumber: "8800 1290 4411",
        accountHolder: "Sienna Aurelia Tanuwijaya",
      },
      {
        bankName: "Bank Mandiri Private",
        accountNumber: "1040 0088 7120 9",
        accountHolder: "Dimas Suryaputra Pratama",
      },
    ],
    initialWishes: [
      {
        id: "bk-1",
        name: "Dr. Kevin & Natasha",
        status: "Hadir",
        guests: 2,
        message:
          "Elegant beyond words. Counting down the days to celebrate your black-tie gala evening!",
        createdAt: "4 jam lalu",
      },
      {
        id: "bk-2",
        name: "Vania Wijaya",
        status: "Hadir",
        guests: 1,
        message:
          "Congratulations Sienna & Dimas! Wishing you a lifetime of grace, warmth, and brilliance.",
        createdAt: "Kemarin",
      },
    ],
  },

  kipli: {
    id: "kipli",
    name: "Ananda & Rafi",
    subtitle: "Edisi Spesial • Kisah Teh Botol",
    category: "Adat Jawa Modern",
    collectionGroup: "nusantara",
    regionLabel: "Cilincing, Jakarta Utara",
    tagline: "Berawal dari sebotol Teh Botol, berlanjut sampai pelaminan PPKDJU.",
    description:
      "Edisi spesial Ananda Aprilia Sari & Rafi Zakyy Afrhiza (Kipli) — memadukan balutan adat Jawa hitam-emas dengan foto modern pengantin di Jakarta Utara.",
    badge: "Live Event • 19 Des 2026",
    isDark: false,
    motif: "gunungan",
    image: "/images/ananda-rafi-jawa.webp",
    galleryImages: [
      "/images/ananda-rafi-jawa.webp",
      "/images/ananda-rafi-white.webp",
      "/images/theme-heritage.jpg",
      "/images/theme-old-money.jpg",
    ],
    audio: {
      presetId: "pentatonic-gamelan",
      trackTitle: "Svara Pelog — Ananda & Rafi",
    },
    palette: {
      bg: "#FAF7F2",
      surface: "#F2ECE1",
      surfaceElevated: "#FFFFFF",
      text: "#1E1A16",
      muted: "#6B6156",
      accent: "#A68246",
      accentSoft: "rgba(166, 130, 70, 0.14)",
      border: "rgba(30, 26, 22, 0.12)",
      sealBg: "#7E2E2B",
      sealText: "#F7EFE4",
    },
    couple: {
      brideShort: "Ananda",
      brideFull: "Ananda Aprilia Sari",
      brideParents: "Putri tercinta dari Keluarga Besar Jakarta Utara",
      brideIg: "@anandaaprilia",
      groomShort: "Rafi",
      groomFull: "Rafi Zakyy Afrhiza",
      groomParents: "Putra tercinta dari Keluarga Besar (Kipli)",
      groomIg: "@rafizakyy",
      monogram: "A & R",
      dateDisplay: "Sabtu, 19 Desember 2026",
      dateISO: "2026-12-19T10:00:00+07:00",
      city: "Cilincing, Jakarta Utara",
      quote:
        "Berawal dari ketemu dan dikasih sebotol Teh Botol, siapa sangka obrolan ringan itu membawa kami ke pelaminan.",
      quoteSource: "Kisah Teh Botol — Ananda & Rafi",
    },
    events: {
      ceremonyTitle: "Bagian Pertama",
      ceremonyTime: "10.00 — 11.30 WIB",
      ceremonyVenue: "PPKDJU",
      ceremonyAddress:
        "Jl. Raya Gereja Tugu No.20, RT.7/RW.6, Semper Bar., Kec. Cilincing, Jkt Utara, Daerah Khusus Ibukota Jakarta 14130",
      receptionTitle: "Bagian Kedua",
      receptionTime: "18.30 — 21.30 WIB",
      receptionVenue: "PPKDJU",
      receptionAddress:
        "Jl. Raya Gereja Tugu No.20, RT.7/RW.6, Semper Bar., Kec. Cilincing, Jkt Utara, Daerah Khusus Ibukota Jakarta 14130",
      mapUrl: "https://share.google/dj6BrmXH1T9FpMswP",
      dressCodeLabel: "Hitam Emas Jawa atau Putih Elegan — Bebas Rapi",
      dressCodeColors: [
        { name: "Putih Bridal", hex: "#FAF7F2" },
        { name: "Emas Jawa", hex: "#C89B54" },
        { name: "Hitam Elegan", hex: "#1E1A16" },
        { name: "Teh Botol", hex: "#6E3F24" },
      ],
    },
    story: [
      {
        year: "Awal Ketemu",
        title: "Sebotol Teh Botol Pertama",
        caption:
          "Berawal dari momen sederhana waktu pertama kali ketemu dan dikasih Teh Botol. Dari situ obrolan mulai nyambung tanpa henti.",
      },
      {
        year: "Perjalanan",
        title: "Dari Bercanda Jadi Serius",
        caption:
          "Hari-hari di Jakarta Utara makin seru bareng, sampai akhirnya sepakat melangkah dari bercanda menjadi rencana masa depan bersama.",
      },
      {
        year: "19 Des 2026",
        title: "Menuju Pelaminan di PPKDJU",
        caption:
          "Besok banget! Sabtu, 19 Desember 2026 di PPKDJU Cilincing. Ditunggu kehadirannya (dan doa terbaiknya ya!).",
      },
    ],
    gifts: [
      {
        bankName: "BCA",
        accountNumber: "5400 8821 9044",
        accountHolder: "Ananda Aprilia Sari",
      },
      {
        bankName: "Bank Mandiri",
        accountNumber: "1220 0091 7742 1",
        accountHolder: "Rafi Zakyy Afrhiza",
      },
    ],
    initialWishes: [
      {
        id: "kp-1",
        name: "Geng Teh Botol PPKDJU",
        status: "Hadir",
        guests: 2,
        message:
          "Weh Kipli akhirnya nikah beneran besok! Semoga lancar di PPKDJU Cilincing, samawa Ananda & Rafi!",
        createdAt: "Baru saja",
      },
      {
        id: "kp-2",
        name: "Anak Cilincing",
        status: "Hadir",
        guests: 2,
        message:
          "Modal Teh Botol doang bisa sampai pelaminan, panutan banget bang Rafi & Kak Ananda!",
        createdAt: "1 jam lalu",
      },
    ],
  },
};

export const THEME_LIST: ThemeConfig[] = [
  THEMES["old-money"],
  THEMES["heritage"],
  THEMES["aceh"],
  THEMES["batak"],
  THEMES["minang"],
  THEMES["betawi"],
  THEMES["sunda"],
  THEMES["bali"],
  THEMES["bugis"],
  THEMES["papua"],
  THEMES["botanical"],
  THEMES["black-tie"],
  THEMES["kipli"],
];

export function resolveTheme(id?: string | null): ThemeConfig {
  if (id === "ananda-rafi" || id === "kipli-mau-nikah") {
    return THEMES["kipli"];
  }
  if (id && id in THEMES) {
    return THEMES[id as ThemeId];
  }
  return THEMES["old-money"];
}
