"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

type EventTheme = "health" | "ramadan" | "reading" | "detox" | "running";

type EventItem = {
  id: string;
  category: string;
  date: string;
  time: string;
  title: string;
  subtitle: string;
  posterPrefix: string;
  theme: EventTheme;
  speakers?: string[];
  details: string[];
  href: string;
  cta: string;
  external?: boolean;
};

const MAX_POSTER_SLOTS = 5;

const METRICS = [
  { value: "15K+", label: "Followers IG" },
  { value: "6K+", label: "Anggota Telegram" },
  { value: "4.8/5", label: "Rating Kepuasan" },
  { value: "100+", label: "Alumni Tim" },
];

const AGENDA_EVENTS: EventItem[] = [
  {
    id: "talk-1",
    category: "Talk #1",
    date: "28 Jan 2027",
    time: "19:30–20:30 WIB",
    title: "Sehat Fisik, Sehat Pikiran.",
    subtitle: "Belajar Bareng Talk #1",
    posterPrefix: "/poster/talk-1",
    theme: "health",
    speakers: [
      "dr. Faris Annas — Lecturer, Content Creator & Surfers",
      "Salsabila Nur Azizah — Trainer at FITHUB",
    ],
    details: [
      "Belajar Bareng Talks adalah sesi diskusi interaktif bareng praktisi.",
      "Membahas hubungan kesehatan fisik dengan fokus dan produktivitas.",
      "Sudah termasuk dalam tiket 30 Day Challenge.",
    ],
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Daftar Sekarang",
    external: true,
  },
  {
    id: "talk-2",
    category: "Talk #2",
    date: "29 Jan 2027",
    time: "19:30–20:30 WIB",
    title: "Menjadi Dewasa saat Puasa",
    subtitle: "Belajar Bareng Talk #2",
    posterPrefix: "/poster/talk-2",
    theme: "ramadan",
    speakers: [
      "Moh. Rifli Mubarak — Orygen Global Mental Health Fellow",
      "Naurah Nazifah, S.Psi — Founder & Counselor Narajiwa",
    ],
    details: [
      "Fokus pada self-awareness, emotional maturity, dan kebiasaan positif.",
      "Termasuk Group Access, Reading Kit (sticker & workbook), dan 4x Book Review.",
    ],
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Daftar Early Bird",
    external: true,
  },
  {
    id: "bbc-challenge",
    category: "Baca Bareng",
    date: "Setiap Pagi",
    time: "05:00 WIB · Zoom",
    title: "30 Day Reading Challenge",
    subtitle: "Bangun kebiasaan baca & journaling",
    posterPrefix: "/poster/30-day-challenge",
    theme: "reading",
    details: [
      "Biar niat baca nggak cuma jadi wacana, mulai bareng mentor & teman yang suportif.",
      "Bonus Belajar Bareng Talks 1 & 2, Reading Kit, dan 4x Book Review.",
    ],
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Daftar 30 Day Challenge",
    external: true,
  },
  {
    id: "digital-detox",
    category: "Offline",
    date: "2x / Bulan",
    time: "Di Taman",
    title: "Digital Detox: Silent Reading",
    subtitle: "Lepas HP sejenak & baca santai",
    posterPrefix: "/poster/digital-detox",
    theme: "detox",
    details: [
      "Ruang offline buat mengurangi screen time, main games, dan kenalan sama teman baru.",
      "Cek jadwal dan lokasi terbaru di halaman Baca Bareng Club.",
    ],
    href: "/baca-bareng",
    cta: "Lihat Jadwal",
  },
  {
    id: "hm-run",
    category: "Hours & Miles",
    date: "Rutin",
    time: "Mingguan & Bulanan",
    title: "Running & Back to Nature",
    subtitle: "10% sport, 10% networking, 80% fun",
    posterPrefix: "/poster/hours-and-miles",
    theme: "running",
    details: [
      "Lari santai sepulang kerja tanpa tekanan pace sekaligus eksplor alam bareng circle baru.",
    ],
    href: "/hours-and-miles",
    cta: "Ikut Hours & Miles",
  },
];

const FINDER_OPTIONS = [
  {
    id: "habit",
    label: "Mau rutin baca",
    badge: "Baca Bareng Club",
    title: "30 Day Reading Challenge",
    desc: "Cocok buat kamu yang niat baca tapi sering ketunda. Bareng mentor & teman setiap jam 05:00 WIB lewat Zoom.",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Daftar 30 Day Challenge",
    external: true,
  },
  {
    id: "talk",
    label: "Mau insight praktisi",
    badge: "Belajar Bareng Talks",
    title: "Talk #1 & Talk #2 (Jan 2027)",
    desc: "Diskusi interaktif soal kesehatan fisik, pikiran, self-awareness, dan kedewasaan emosional bersama 4 narasumber.",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Amankan Slot Early Bird",
    external: true,
  },
  {
    id: "sport",
    label: "Mau gerak & cari circle",
    badge: "Hours & Miles",
    title: "Running & Back to Nature",
    desc: "Lari santai sepulang kerja tanpa tekanan pace ditambah trip bulanan ke alam terbuka.",
    href: "/hours-and-miles",
    cta: "Buka Hours & Miles",
  },
  {
    id: "team",
    label: "Mau ikut jadi tim",
    badge: "Volunteer Grow Bareng",
    title: "Bergabung di Balik Layar",
    desc: "Kolaborasi bareng 100+ alumni tim untuk merancang event dan ekosistem tumbuh bareng anak muda.",
    href: "/volunteer",
    cta: "Gabung Volunteer",
  },
];

const PROGRAMS = [
  {
    id: "baca-bareng",
    logo: <BacaBarengLogo size="lg" />,
    title: "Baca Bareng Club",
    tagline: "Literasi & Kenal Diri",
    desc: "Ruang buat kamu yang pengin konsisten membaca lewat 30 Day Challenge atau rehat dari layar di Digital Detox.",
    href: "/baca-bareng",
    cta: "Buka Baca Bareng",
  },
  {
    id: "hours-and-miles",
    logo: <HoursAndMilesLogo size="lg" />,
    title: "Hours & Miles",
    tagline: "Fun, Sport & Networking",
    desc: "Lari santai tanpa mikirin kecepatan sekaligus kenalan sama circle baru lewat Running & Back to Nature.",
    href: "/hours-and-miles",
    cta: "Buka Hours & Miles",
  },
  {
    id: "berani-mulai-festival",
    logo: <BeraniMulaiLogo size="lg" />,
    title: "Berani Mulai Festival",
    tagline: "Festival Tahunan",
    desc: "Perayaan tahunan buat kamu yang pengin berhenti overthinking dan akhirnya berani ngambil langkah pertama.",
    href: "/berani-mulai-festival",
    cta: "Lihat Festival",
  },
];

const COLLABORATORS = [
  "Gramedia Digital",
  "MySkill",
  "Lemonilo",
  "Ruangguru",
  "English Academy",
  "GNFI",
  "Finetiks",
  "Cressida",
  "PetaScholar",
  "Beauvrys",
  "Kawan",
  "Students CEOs",
];

function ThematicPosterVisual({ theme }: { theme: EventTheme }) {
  if (theme === "health") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
        <div className="absolute w-32 h-32 rounded-full bg-[#34D399]/15 blur-2xl animate-pulse" />
        <svg
          viewBox="0 0 120 60"
          className="w-28 h-16 text-[#6EE7B7] relative z-10 mb-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M4 32 H26 L36 12 L48 50 L60 22 L70 36 L82 32 H116"
            className="animate-pulse"
          />
        </svg>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
          Poster Segera Hadir
        </span>
        <span className="text-[10px] text-white/45 mt-0.5">
          Feed IG (4:5)
        </span>
      </div>
    );
  }

  if (theme === "ramadan") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
        <div className="absolute w-28 h-28 rounded-full bg-[#FDE68A]/10 blur-2xl animate-pulse" />
        <svg
          viewBox="0 0 64 64"
          className="w-14 h-14 text-[#A7F3D0] relative z-10 mb-2 animate-orb"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M40 12a20 20 0 1 0 12 36A16 16 0 0 1 40 12z" />
          <path d="M46 16v6M43 19h6" className="animate-pulse" />
          <path d="M54 28v4M52 30h4" />
        </svg>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
          Poster Segera Hadir
        </span>
        <span className="text-[10px] text-white/45 mt-0.5">
          Feed IG (4:5)
        </span>
      </div>
    );
  }

  if (theme === "reading") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
        <div className="absolute w-32 h-32 rounded-full bg-[#34D399]/15 blur-2xl animate-pulse" />
        <svg
          viewBox="0 0 64 64"
          className="w-16 h-16 text-[#6EE7B7] relative z-10 mb-2 animate-orb"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M32 18c-6-4-14-4-22-2v32c8-2 16-2 22 2 6-4 14-4 22-2V16c-8-2-16-2-22 2z" />
          <path d="M32 18v32" />
          <path d="M16 26h10M16 33h10M38 26h10M38 33h10" />
        </svg>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
          Poster Segera Hadir
        </span>
        <span className="text-[10px] text-white/45 mt-0.5">
          Feed IG (4:5)
        </span>
      </div>
    );
  }

  if (theme === "detox") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
        <div className="absolute w-32 h-32 rounded-full bg-[#34D399]/15 blur-2xl animate-pulse" />
        <svg
          viewBox="0 0 64 64"
          className="w-16 h-16 text-[#6EE7B7] relative z-10 mb-2 animate-orb"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 32h24v12a10 10 0 0 1-10 10H28a10 10 0 0 1-10-10V32z" />
          <path d="M42 35h4a5 5 0 0 1 0 10h-4" />
          <path d="M24 24c0-4 3-4 3-8M32 24c0-4 3-4 3-8" className="animate-pulse" />
        </svg>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
          Poster Segera Hadir
        </span>
        <span className="text-[10px] text-white/45 mt-0.5">
          Feed IG (4:5)
        </span>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
      <div className="absolute w-32 h-32 rounded-full bg-[#34D399]/15 blur-2xl animate-pulse" />
      <svg
        viewBox="0 0 64 64"
        className="w-16 h-16 text-[#6EE7B7] relative z-10 mb-2 animate-orb"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 48 L22 20 L34 38 L44 26 L58 48 Z" />
        <path d="M10 54 H54" className="animate-pulse" />
      </svg>
      <span className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
        Poster Segera Hadir
      </span>
      <span className="text-[10px] text-white/45 mt-0.5">
        Feed IG (4:5)
      </span>
    </div>
  );
}

function SmartPosterCarousel({
  prefix,
  alt,
  theme,
}: {
  prefix: string;
  alt: string;
  theme: EventTheme;
}) {
  const [validSlides, setValidSlides] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    let active = true;
    const candidates = Array.from(
      { length: MAX_POSTER_SLOTS },
      (_, i) => `${prefix}-${i + 1}.jpg`
    );

    const checkImage = (src: string) =>
      new Promise<string | null>((resolve) => {
        const img = new Image();
        img.onload = () => resolve(src);
        img.onerror = () => resolve(null);
        img.src = src;
      });

    Promise.all(candidates.map(checkImage)).then((results) => {
      if (!active) return;
      const found = results.filter((item): item is string => item !== null);
      setValidSlides(found);
      setIdx(0);
      setChecked(true);
    });

    return () => {
      active = false;
    };
  }, [prefix]);

  const total = validSlides.length;

  return (
    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden mb-3.5 bg-gradient-to-br from-[#00B37E]/15 via-[#0B4A38]/55 to-[#041B14] border border-white/[0.08]">
      {!checked ? (
        <div className="w-full h-full animate-pulse bg-white/[0.04]" />
      ) : total === 0 ? (
        <ThematicPosterVisual theme={theme} />
      ) : (
        <>
          <img
            src={validSlides[idx]}
            alt={`${alt} - Slide ${idx + 1}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {total > 1 && (
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-sm">
              {validSlides.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  aria-label={`Slide ${dotIdx + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIdx(dotIdx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    dotIdx === idx ? "w-5 bg-[#34D399]" : "w-1.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function HomePage() {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [finderId, setFinderId] = useState<string>(FINDER_OPTIONS[0].id);

  const activeFinder =
    FINDER_OPTIONS.find((item) => item.id === finderId) || FINDER_OPTIONS[0];

  return (
    <div className="relative min-h-screen bg-animated-gradient text-white overflow-x-hidden">
      {/* Ambient cahaya gradasi */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#00B37E]/20 blur-[120px] animate-orb" />
        <div
          className="absolute top-[40%] -right-24 w-[30rem] h-[30rem] rounded-full bg-[#00657F]/25 blur-[130px] animate-orb"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* 1. HERO */}
        <section className="pt-20 pb-8 sm:pt-24 sm:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-pop-in">
          <div className="lg:col-span-7 text-left">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Berani mulai,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] via-[#A7F3D0] to-[#34D399] animate-shimmer-text">
                tumbuh bareng
              </span>
              , bangun masa depan.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
              Pilih agenda yang mau kamu ikuti, daftar langsung tanpa ribet,
              atau gabung jadi bagian dari tim volunteer Grow Bareng.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#agenda"
                className="btn-shine px-6 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold transition-transform duration-200 active:scale-95"
              >
                Lihat Agenda &amp; Daftar
              </a>
              <Link
                href="/volunteer"
                className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-all duration-200 active:scale-95"
              >
                Gabung Volunteer
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {METRICS.map((stat) => (
              <div
                key={stat.label}
                className="card-glow border border-white/[0.08] hover:border-[#34D399]/40 bg-white/[0.06] backdrop-blur-md rounded-2xl p-4 sm:p-5 text-left"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-white">
                  {stat.value}
                </p>
                <p className="text-xs text-white/65 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. AGENDA & PENDAFTARAN — GRID PRESISI (TANPA PANAH & TANPA KEPOTONG) */}
        <section id="agenda" className="py-8 scroll-mt-20">
          <div className="mb-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Agenda &amp; Pendaftaran
            </h2>
            <p className="text-xs sm:text-sm text-white/65 mt-1">
              Semua agenda aktif ditampilkan utuh. Klik kartu untuk lihat detail pembicara dan cara daftar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {AGENDA_EVENTS.map((ev) => (
              <div
                key={ev.id}
                onClick={() => setSelectedEvent(ev)}
                className="group cursor-pointer card-glow border border-white/[0.08] hover:border-[#34D399]/50 bg-white/[0.07] hover:bg-white/[0.13] backdrop-blur-xl rounded-3xl p-4 flex flex-col justify-between active:scale-[0.98]"
              >
                <div>
                  <SmartPosterCarousel
                    prefix={ev.posterPrefix}
                    alt={ev.title}
                    theme={ev.theme}
                  />

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="shrink-0 whitespace-nowrap px-2.5 py-1 rounded-full bg-[#00B37E]/25 text-[#6EE7B7] text-[10px] font-bold uppercase tracking-wider">
                      {ev.category}
                    </span>
                    <span className="text-[11px] font-medium text-white/60 truncate">
                      {ev.date}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-[#A7F3D0]">
                    {ev.subtitle}
                  </p>
                  <h3 className="text-sm sm:text-base font-extrabold text-white mt-0.5 leading-snug">
                    {ev.title}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="text-white/65 truncate">{ev.time}</span>
                  <span className="shrink-0 text-[#34D399]">Detail</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. REKOMENDASI INTERAKTIF — MENYATU DI HALAMAN, TIDAK MENGHALANGI KARTU */}
        <section className="py-6">
          <div className="bg-white/[0.06] border border-white/[0.09] backdrop-blur-xl rounded-3xl p-6 sm:p-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="max-w-md">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-1">
                  Panduan Cepat
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  Bingung mulai dari mana?
                </h2>
                <p className="text-xs sm:text-sm text-white/65 mt-1">
                  Pilih tujuan yang paling dekat sama kamu sekarang.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {FINDER_OPTIONS.map((opt) => {
                  const isActive = opt.id === finderId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFinderId(opt.id)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 active:scale-95 ${
                        isActive
                          ? "bg-[#00B37E] text-white shadow-lg shadow-[#00B37E]/30"
                          : "bg-white/[0.08] text-white/75 hover:bg-white/[0.16]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={activeFinder.id}
              className="animate-pop-in mt-5 bg-[#06291E]/75 border border-[#34D399]/25 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
                  {activeFinder.badge}
                </p>
                <h3 className="text-lg font-extrabold text-white mt-0.5">
                  {activeFinder.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-2xl">
                  {activeFinder.desc}
                </p>
              </div>

              {activeFinder.external ? (
                <a
                  href={activeFinder.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine shrink-0 px-6 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold text-center transition"
                >
                  {activeFinder.cta}
                </a>
              ) : (
                <Link
                  href={activeFinder.href}
                  className="btn-shine shrink-0 px-6 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold text-center transition"
                >
                  {activeFinder.cta}
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* 4. TIGA RUANG TUMBUH */}
        <section id="program" className="py-8 scroll-mt-20">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-5">
            Tiga Ruang Tumbuh
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {PROGRAMS.map((item) => (
              <div
                key={item.id}
                className="card-glow border border-white/[0.08] hover:border-[#34D399]/50 group bg-white/[0.07] hover:bg-white/[0.12] backdrop-blur-xl rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="h-14 w-full flex items-center justify-start mb-4">
                    {item.logo}
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7] mb-1">
                    {item.tagline}
                  </p>
                  <h3 className="text-lg font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed mt-2">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="btn-shine mt-6 block w-full py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold text-center transition-transform duration-200 active:scale-95"
                >
                  {item.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 5. KOLABORASI */}
        <section className="pt-6 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Kolaborasi Kami
              </h2>
              <p className="text-xs sm:text-sm text-white/65 mt-1">
                Brand dan komunitas yang pernah jalan bareng Grow Bareng.
              </p>
            </div>
            <a
              href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20tertarik%20untuk%20berkolaborasi."
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#6EE7B7] hover:text-white transition-colors"
            >
              Ajak Kolaborasi
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {COLLABORATORS.map((brand) => (
              <div
                key={brand}
                className="bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.06] rounded-2xl py-4 px-4 flex items-center justify-center text-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <span className="text-xs sm:text-sm font-bold text-white/85 tracking-tight">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Modal Detail Agenda */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="animate-modal-in bg-[#06291E] border border-white/10 rounded-3xl p-6 max-w-md w-full shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <SmartPosterCarousel
              prefix={selectedEvent.posterPrefix}
              alt={selectedEvent.title}
              theme={selectedEvent.theme}
            />

            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="shrink-0 whitespace-nowrap px-3 py-1 rounded-full bg-[#00B37E]/25 text-[#6EE7B7] text-[10px] font-bold uppercase tracking-wider">
                {selectedEvent.category}
              </span>
              <span className="text-xs text-white/60 text-right">
                {selectedEvent.date} · {selectedEvent.time}
              </span>
            </div>

            <p className="text-xs font-semibold text-[#A7F3D0]">
              {selectedEvent.subtitle}
            </p>
            <h3 className="text-xl font-extrabold text-white mt-0.5">
              {selectedEvent.title}
            </h3>

            {selectedEvent.speakers && (
              <div className="mt-4 bg-white/[0.06] rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/55 mb-2">
                  Pembicara
                </p>
                <ul className="space-y-1.5 text-xs text-white/85">
                  {selectedEvent.speakers.map((sp) => (
                    <li key={sp}>{sp}</li>
                  ))}
                </ul>
              </div>
            )}

            <ul className="mt-4 space-y-2 text-xs sm:text-sm text-white/80">
              {selectedEvent.details.map((dt) => (
                <li key={dt} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  <span>{dt}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-2.5">
              {selectedEvent.external ? (
                <a
                  href={selectedEvent.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold text-center transition"
                >
                  {selectedEvent.cta}
                </a>
              ) : (
                <Link
                  href={selectedEvent.href}
                  className="btn-shine flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold text-center transition"
                >
                  {selectedEvent.cta}
                </Link>
              )}
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
