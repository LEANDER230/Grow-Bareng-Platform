"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

type EventItem = {
  id: string;
  category: string;
  date: string;
  time: string;
  title: string;
  subtitle: string;
  // Cukup tulis prefix nama file (tanpa -1.jpg).
  // Sistem otomatis mengecek -1.jpg s/d -5.jpg di public/poster/
  posterPrefix: string;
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

// Upload file poster ukuran Feed IG (4:5) ke folder public/poster/
// Contoh:
// talk-1-1.jpg, talk-1-2.jpg (kalau cuma upload 2, otomatis tampil 2 slide!)
// digital-detox-1.jpg, digital-detox-2.jpg, digital-detox-3.jpg (otomatis 3 slide!)
const AGENDA_EVENTS: EventItem[] = [
  {
    id: "talk-1",
    category: "Talk #1",
    date: "28 Jan 2027",
    time: "19:30–20:30 WIB",
    title: "Sehat Fisik, Sehat Pikiran.",
    subtitle: "Belajar Bareng Talk #1",
    posterPrefix: "/poster/talk-1",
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
    details: [
      "Lari santai sepulang kerja tanpa tekanan pace sekaligus eksplor alam bareng circle baru.",
    ],
    href: "/hours-and-miles",
    cta: "Ikut Hours & Miles",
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

const HELPER_OPTIONS = [
  {
    q: "Mau rutin baca & kurangi main HP",
    title: "Baca Bareng Club",
    desc: "Pas banget buat kamu yang pengin konsisten baca lewat 30 Day Challenge jam 5 pagi atau santai di Digital Detox.",
    href: "/baca-bareng",
    cta: "Buka Baca Bareng",
  },
  {
    q: "Mau ikut diskusi & insight praktisi",
    title: "Belajar Bareng Talks #1 & #2",
    desc: "Sesi talkshow bareng narasumber keren soal kesehatan fisik, pikiran, dan kedewasaan emosional.",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Daftar Sekarang",
    external: true,
  },
  {
    q: "Mau olahraga santai & cari teman baru",
    title: "Hours & Miles",
    desc: "Lari santai tanpa mikirin pace dan trip bulanan ke alam terbuka.",
    href: "/hours-and-miles",
    cta: "Ikut Hours & Miles",
  },
  {
    q: "Mau bantu di balik layar sebagai tim",
    title: "Volunteer Grow Bareng",
    desc: "Gabung bareng 100+ alumni tim untuk ikut ngerancang event dan program seru lainnya.",
    href: "/volunteer",
    cta: "Daftar Volunteer",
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

function MascotIcon({ size = "sm" }: { size?: "sm" | "lg" }) {
  const box = size === "lg" ? "w-11 h-11" : "w-7 h-7";
  return (
    <div
      className={`${box} rounded-full bg-gradient-to-br from-[#34D399] to-[#008C62] flex items-center justify-center shadow-lg shadow-[#00B37E]/30 animate-orb shrink-0`}
    >
      <svg
        className={size === "lg" ? "w-6 h-6 text-white" : "w-4 h-4 text-white"}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20V10" />
        <path d="M12 14c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6z" />
        <path d="M12 12c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6z" />
      </svg>
    </div>
  );
}

/**
 * Smart Poster Carousel:
 * Otomatis mengecek -1.jpg sampai -5.jpg di folder public/poster/.
 * Yang ADA filenya saja yang akan ditampilkan sebagai slide & titik indikator.
 * Kalau belum ada satupun file, tampil placeholder animasi elegan.
 */
function SmartPosterCarousel({
  prefix,
  alt,
}: {
  prefix: string;
  alt: string;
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

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((prevIdx) => (prevIdx - 1 + total) % total);
  };

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((prevIdx) => (prevIdx + 1) % total);
  };

  return (
    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-gradient-to-br from-[#00B37E]/20 via-[#0B4A38]/55 to-[#041B14] border border-white/[0.08]">
      {!checked ? (
        <div className="w-full h-full animate-pulse bg-white/[0.04]" />
      ) : total === 0 ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-4 text-center">
          <div className="w-10 h-10 rounded-full bg-[#00B37E]/20 border border-[#34D399]/30 flex items-center justify-center animate-orb">
            <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
            Poster Feed IG (4:5)
          </span>
          <span className="text-[11px] text-white/45">Segera hadir</span>
        </div>
      ) : (
        <>
          <img
            src={validSlides[idx]}
            alt={`${alt} - Slide ${idx + 1}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Slide sebelumnya"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-[#00B37E] text-white text-sm flex items-center justify-center backdrop-blur-sm transition-colors"
              >
                &lsaquo;
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Slide berikutnya"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-[#00B37E] text-white text-sm flex items-center justify-center backdrop-blur-sm transition-colors"
              >
                &rsaquo;
              </button>

              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/45 px-2.5 py-1 rounded-full backdrop-blur-sm">
                {validSlides.map((_, dotIdx) => (
                  <span
                    key={dotIdx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      dotIdx === idx ? "w-4 bg-[#34D399]" : "w-1.5 bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default function HomePage() {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [helperOpen, setHelperOpen] = useState(false);
  const [helperPick, setHelperPick] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scrollCarousel = (dir: "left" | "right") => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir === "left" ? -310 : 310,
      behavior: "smooth",
    });
  };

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

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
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

        {/* 2. AGENDA & PENDAFTARAN — SMART AUTO-DETECT POSTER (1–5 SLIDE) */}
        <section id="agenda" className="py-8 scroll-mt-20">
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Agenda &amp; Pendaftaran
              </h2>
              <p className="text-xs sm:text-sm text-white/65 mt-1">
                Geser poster untuk lihat slide berikutnya, lalu tap kartu untuk detail &amp; daftar.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollCarousel("left")}
                aria-label="Geser kiri"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#00B37E] text-white flex items-center justify-center transition-colors"
              >
                &larr;
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel("right")}
                aria-label="Geser kanan"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#00B37E] text-white flex items-center justify-center transition-colors"
              >
                &rarr;
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 items-stretch [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {AGENDA_EVENTS.map((ev) => (
              <div
                key={ev.id}
                onClick={() => setSelectedEvent(ev)}
                className="group cursor-pointer snap-start shrink-0 w-[78vw] sm:w-[270px] text-left card-glow border border-white/[0.08] hover:border-[#34D399]/50 bg-white/[0.07] hover:bg-white/[0.13] backdrop-blur-xl rounded-3xl p-4 flex flex-col justify-between active:scale-[0.98]"
              >
                <div>
                  <SmartPosterCarousel
                    prefix={ev.posterPrefix}
                    alt={ev.title}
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
                  <h3 className="text-base font-extrabold text-white mt-0.5 leading-snug">
                    {ev.title}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2 text-xs font-bold">
                  <span className="text-white/65 truncate">{ev.time}</span>
                  <span className="shrink-0 text-[#34D399]">Detail &amp; Daftar</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. TIGA RUANG TUMBUH */}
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

        {/* 4. KOLABORASI */}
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

      {/* Tombol Melayang Maskot — Terkunci di Pojok Kanan Bawah */}
      <button
        type="button"
        onClick={() => {
          setHelperOpen(true);
          setHelperPick(null);
        }}
        style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 40 }}
        className="btn-shine flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-[#06291E]/95 border border-[#34D399]/50 hover:border-[#34D399] text-white text-xs font-extrabold shadow-2xl shadow-[#00B37E]/30 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95"
      >
        <MascotIcon size="sm" />
        <span className="whitespace-nowrap">Bingung pilih?</span>
      </button>

      {/* Modal Helper dengan Maskot Animasi */}
      {helperOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setHelperOpen(false)}
        >
          <div
            className="animate-modal-in relative overflow-hidden bg-gradient-to-b from-[#0B4A38] to-[#052118] border border-[#34D399]/30 rounded-3xl p-6 max-w-sm w-full shadow-2xl shadow-[#00B37E]/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
              <MascotIcon size="lg" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
                  Teman Pilih Grow Bareng
                </p>
                <h3 className="text-base font-extrabold text-white leading-tight">
                  Cocoknya ikut yang mana ya?
                </h3>
              </div>
            </div>

            {helperPick === null ? (
              <div className="mt-4 space-y-2.5">
                {HELPER_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt.q}
                    type="button"
                    onClick={() => setHelperPick(idx)}
                    style={{ animationDelay: `${idx * 50}ms` }}
                    className="animate-pop-in w-full text-left px-4 py-3 rounded-2xl bg-white/[0.08] hover:bg-[#00B37E] border border-white/[0.06] hover:border-[#34D399] text-xs font-semibold text-white transition-all duration-200 hover:translate-x-1 flex items-center justify-between gap-2"
                  >
                    <span>{opt.q}</span>
                    <span className="text-[#6EE7B7] font-bold">&rsaquo;</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="animate-pop-in mt-4 bg-white/[0.08] border border-[#34D399]/30 rounded-2xl p-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
                  Rekomendasi buat kamu
                </p>
                <h4 className="text-lg font-extrabold text-white mt-1">
                  {HELPER_OPTIONS[helperPick].title}
                </h4>
                <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                  {HELPER_OPTIONS[helperPick].desc}
                </p>

                <div className="mt-4 flex gap-2">
                  {HELPER_OPTIONS[helperPick].external ? (
                    <a
                      href={HELPER_OPTIONS[helperPick].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shine flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold text-center"
                    >
                      {HELPER_OPTIONS[helperPick].cta}
                    </a>
                  ) : (
                    <Link
                      href={HELPER_OPTIONS[helperPick].href}
                      onClick={() => setHelperOpen(false)}
                      className="btn-shine flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold text-center"
                    >
                      {HELPER_OPTIONS[helperPick].cta}
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setHelperPick(null)}
                    className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold"
                  >
                    Ulang
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setHelperOpen(false)}
              className="mt-4 w-full py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white/80 transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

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
