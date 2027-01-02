"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

type EventTheme = "health" | "ramadan" | "reading" | "detox" | "running" | "volunteer";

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

type MetricItem = {
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  isRating?: boolean;
};

const MAX_POSTER_SLOTS = 5;

const METRICS: MetricItem[] = [
  { target: 15, suffix: "K+", label: "Followers IG" },
  { target: 6, suffix: "K+", label: "Anggota Telegram" },
  { target: 4.8, suffix: "/5", decimals: 1, label: "Rating Kepuasan", isRating: true },
  { target: 100, suffix: "+", label: "Alumni Tim" },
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
  {
    id: "oprec-volunteer",
    category: "Oprec Volunteer",
    date: "Batch Terbaru",
    time: "Online / Hybrid",
    title: "Open Recruitment Volunteer",
    subtitle: "Jadi bagian dari tim Grow Bareng",
    posterPrefix: "/poster/oprec-volunteer",
    theme: "volunteer",
    details: [
      "Terbuka untuk kamu yang ingin belajar merancang program, event, konten, dan kolaborasi.",
      "Bergabung bareng 100+ alumni tim untuk membangun ruang tumbuh yang suportif.",
      "Cek divisi yang sedang dibuka dan alur pendaftaran di halaman Volunteer.",
    ],
    href: "/volunteer",
    cta: "Daftar Volunteer",
  },
];

const PROGRAMS = [
  {
    id: "baca-bareng",
    logo: <BacaBarengLogo size="lg" />,
    logoClass: "[&>*]:h-14 [&>*]:w-auto [&>*]:max-w-[200px]",
    title: "Baca Bareng Club",
    tagline: "Literasi & Kenal Diri",
    desc: "Ruang buat kamu yang pengin konsisten membaca lewat 30 Day Challenge atau rehat dari layar di Digital Detox.",
    href: "/baca-bareng",
    cta: "Buka Baca Bareng",
  },
  {
    id: "hours-and-miles",
    logo: <HoursAndMilesLogo size="lg" />,
    logoClass: "[&>*]:h-16 sm:[&>*]:h-20 [&>*]:w-auto [&>*]:max-w-[240px]",
    title: "Hours & Miles",
    tagline: "Fun, Sport & Networking",
    desc: "Lari santai tanpa mikirin kecepatan sekaligus kenalan sama circle baru lewat Running & Back to Nature.",
    href: "/hours-and-miles",
    cta: "Buka Hours & Miles",
  },
  {
    id: "berani-mulai-festival",
    logo: <BeraniMulaiLogo size="lg" />,
    logoClass: "[&>*]:h-16 sm:[&>*]:h-20 [&>*]:w-auto [&>*]:max-w-[240px]",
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

function AnimatedMetricCard({ stat }: { stat: MetricItem }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1400; // ms
    let startTime: number | null = null;
    let rafId = 0;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutQuart agar melambat halus saat mendekati angka akhir
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(stat.target * eased);

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        setDisplayValue(stat.target);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [stat.target]);

  const formatted =
    stat.decimals && stat.decimals > 0
      ? displayValue.toFixed(stat.decimals)
      : Math.round(displayValue).toString();

  return (
    <div className="card-glow border border-white/[0.08] hover:border-[#34D399]/40 bg-white/[0.06] backdrop-blur-md rounded-2xl p-4 sm:p-5 text-left flex flex-col justify-between transition-all duration-300">
      <div>
        <div className="flex items-baseline gap-0.5">
          <p className="text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
            {formatted}
          </p>
          <span className="text-lg sm:text-xl font-bold text-[#34D399]">
            {stat.suffix}
          </span>
        </div>

        {stat.isRating && (
          <div
            className="flex items-center gap-0.5 mt-1.5"
            aria-label="Rating 4.8 dari 5 bintang"
          >
            {[0, 1, 2, 3, 4].map((starIdx) => (
              <svg
                key={starIdx}
                viewBox="0 0 20 20"
                className={`w-3.5 h-3.5 ${
                  starIdx < 4 ? "text-amber-300" : "text-amber-300/75"
                }`}
                fill="currentColor"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs font-medium text-white/65 mt-1.5">
        {stat.label}
      </p>
    </div>
  );
}

function ThematicPosterVisual({
  theme,
  compact = false,
}: {
  theme: EventTheme;
  compact?: boolean;
}) {
  const iconSize = compact ? "w-10 h-10 mb-1.5" : "w-16 h-16 mb-2.5";

  if (theme === "health") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center relative overflow-hidden">
        <div className="absolute w-28 h-28 rounded-full bg-[#34D399]/15 blur-2xl animate-pulse" />
        <svg
          viewBox="0 0 120 60"
          className={`${compact ? "w-20 h-10 mb-1.5" : "w-28 h-16 mb-2.5"} text-[#6EE7B7] relative z-10`}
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
        <span className="text-[11px] font-medium tracking-wide text-white/60 relative z-10">
          Segera hadir
        </span>
      </div>
    );
  }
  if (theme === "ramadan") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center relative overflow-hidden">
        <div className="absolute w-28 h-28 rounded-full bg-[#FDE68A]/10 blur-2xl animate-pulse" />
        <svg
          viewBox="0 0 64 64"
          className={`${iconSize} text-[#A7F3D0] relative z-10 animate-orb`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M40 12a20 20 0 1 0 12 36A16 16 0 0 1 40 12z" />
          <path d="M46 16v6M43 19h6" className="animate-pulse" />
        </svg>
        <span className="text-[11px] font-medium tracking-wide text-white/60 relative z-10">
          Segera hadir
        </span>
      </div>
    );
  }
  if (theme === "reading") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center relative overflow-hidden">
        <div className="absolute w-28 h-28 rounded-full bg-[#34D399]/15 blur-2xl animate-pulse" />
        <svg
          viewBox="0 0 64 64"
          className={`${iconSize} text-[#6EE7B7] relative z-10 animate-orb`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M32 18c-6-4-14-4-22-2v32c8-2 16-2 22 2 6-4 14-4 22-2V16c-8-2-16-2-22 2z" />
          <path d="M32 18v32" />
        </svg>
        <span className="text-[11px] font-medium tracking-wide text-white/60 relative z-10">
          Segera hadir
        </span>
      </div>
    );
  }
  if (theme === "detox") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center relative overflow-hidden">
        <div className="absolute w-28 h-28 rounded-full bg-[#34D399]/15 blur-2xl animate-pulse" />
        <svg
          viewBox="0 0 64 64"
          className={`${iconSize} text-[#6EE7B7] relative z-10 animate-orb`}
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
        <span className="text-[11px] font-medium tracking-wide text-white/60 relative z-10">
          Segera hadir
        </span>
      </div>
    );
  }
  if (theme === "volunteer") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center relative overflow-hidden">
        <div className="absolute w-28 h-28 rounded-full bg-[#34D399]/20 blur-2xl animate-pulse" />
        <svg
          viewBox="0 0 64 64"
          className={`${iconSize} text-[#6EE7B7] relative z-10 animate-orb`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 30a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
          <path d="M42 30a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
          <path d="M10 48c0-6.6 5.4-12 12-12 2.8 0 5.4 1 7.4 2.6" />
          <path d="M54 48c0-6.6-5.4-12-12-12-2.8 0-5.4 1-7.4 2.6" />
          <path d="M24 52c0-5.5 3.6-10 8-10s8 4.5 8 10" />
        </svg>
        <span className="text-[11px] font-medium tracking-wide text-white/60 relative z-10">
          Segera hadir
        </span>
      </div>
    );
  }
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center relative overflow-hidden">
      <div className="absolute w-28 h-28 rounded-full bg-[#34D399]/15 blur-2xl animate-pulse" />
      <svg
        viewBox="0 0 64 64"
        className={`${iconSize} text-[#6EE7B7] relative z-10 animate-orb`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 48 L22 20 L34 38 L44 26 L58 48 Z" />
        <path d="M10 54 H54" className="animate-pulse" />
      </svg>
      <span className="text-[11px] font-medium tracking-wide text-white/60 relative z-10">
        Segera hadir
      </span>
    </div>
  );
}

function SmartPosterCarousel({
  prefix,
  alt,
  theme,
  compact = false,
}: {
  prefix: string;
  alt: string;
  theme: EventTheme;
  compact?: boolean;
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

    Promise.all(
      candidates.map(
        (src) =>
          new Promise<string | null>((resolve) => {
            const img = new Image();
            img.onload = () => resolve(src);
            img.onerror = () => resolve(null);
            img.src = src;
          })
      )
    ).then((results) => {
      if (!active) return;
      setValidSlides(results.filter((x): x is string => x !== null));
      setIdx(0);
      setChecked(true);
    });

    return () => {
      active = false;
    };
  }, [prefix]);

  const total = validSlides.length;
  const sizeClass = compact ? "h-32" : "aspect-[4/5]";

  return (
    <div
      className={`relative w-full ${sizeClass} rounded-2xl overflow-hidden mb-3.5 bg-gradient-to-br from-[#00B37E]/15 via-[#0B4A38]/55 to-[#041B14] border border-white/[0.08]`}
    >
      {!checked ? (
        <div className="w-full h-full animate-pulse bg-white/[0.04]" />
      ) : total === 0 ? (
        <ThematicPosterVisual theme={theme} compact={compact} />
      ) : (
        <>
          <img
            src={validSlides[idx]}
            alt={`${alt} - Slide ${idx + 1}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {!compact && total > 1 && (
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

  return (
    <div className="relative min-h-screen bg-animated-gradient text-white antialiased overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#00B37E]/20 blur-[120px] animate-orb" />
        <div
          className="absolute top-[40%] -right-24 w-[30rem] h-[30rem] rounded-full bg-[#00657F]/25 blur-[130px] animate-orb"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pb-10">
        {/* 1. HERO + ANIMATED METRICS */}
        <section className="pt-20 pb-6 sm:pt-24 sm:pb-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center animate-pop-in">
          <div className="lg:col-span-7 text-left">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.12] text-white">
              Berani mulai,{" "}
              <span className="text-[#34D399]">
                tumbuh bareng
              </span>
              , bangun masa depan.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-lg font-normal">
              Pilih agenda yang mau kamu ikuti, daftar langsung tanpa ribet,
              atau gabung jadi bagian dari tim volunteer Grow Bareng.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#agenda"
                className="btn-shine px-6 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-semibold transition-transform duration-200 active:scale-95"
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
              <AnimatedMetricCard key={stat.label} stat={stat} />
            ))}
          </div>
        </section>

        {/* 2. AGENDA & PENDAFTARAN — COMPACT HORIZONTAL SWIPE */}
        <section id="agenda" className="py-7 scroll-mt-20">
          <div className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white">
                Agenda &amp; Pendaftaran
              </h2>
              <p className="text-xs sm:text-sm text-white/70 mt-1">
                Geser ke samping untuk lihat semua acara, lalu tap untuk buka detail &amp; daftar.
              </p>
            </div>
            <span className="text-xs font-medium text-[#6EE7B7] bg-white/[0.06] border border-white/10 px-3.5 py-1 rounded-full w-fit">
              Geser ke samping
            </span>
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pt-3 pb-7 -mt-3 -mb-3 -mx-5 px-5 sm:mx-0 sm:px-0 items-stretch [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {AGENDA_EVENTS.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEvent(ev)}
                className="group snap-start shrink-0 w-[76vw] sm:w-[270px] text-left cursor-pointer card-glow border border-white/[0.08] hover:border-[#34D399]/50 bg-white/[0.07] hover:bg-white/[0.13] backdrop-blur-xl rounded-3xl p-4 flex flex-col justify-between active:scale-[0.98]"
              >
                <div>
                  <SmartPosterCarousel
                    prefix={ev.posterPrefix}
                    alt={ev.title}
                    theme={ev.theme}
                    compact
                  />

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="shrink-0 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-[#00B37E]/25 text-[#6EE7B7] text-[10px] font-semibold uppercase tracking-wide">
                      {ev.category}
                    </span>
                    <span className="text-[11px] font-medium text-white/65 truncate">
                      {ev.date}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#A7F3D0]">
                    {ev.subtitle}
                  </p>
                  <h3 className="text-base font-bold tracking-tight text-white mt-0.5 leading-snug">
                    {ev.title}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-white/65 truncate">
                    {ev.time}
                  </span>
                  <span className="shrink-0 text-[11px] font-semibold text-[#6EE7B7] bg-white/[0.08] group-hover:bg-[#00B37E] group-hover:text-white px-2.5 py-1 rounded-full transition-colors">
                    Lihat Detail
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 3. TIGA RUANG TUMBUH — LOGO LEBIH BESAR, PROPORSIONAL & BERSIH */}
        <section id="program" className="py-7 scroll-mt-20">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white mb-5">
            Tiga Ruang Tumbuh
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {PROGRAMS.map((item) => (
              <div
                key={item.id}
                className="card-glow border border-white/[0.08] hover:border-[#34D399]/50 group bg-white/[0.07] hover:bg-white/[0.12] backdrop-blur-xl rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`h-24 w-full flex items-center justify-start mb-4 [&>*]:object-contain [&>*]:shrink-0 ${item.logoClass}`}
                  >
                    {item.logo}
                  </div>
                  <p className="text-xs font-medium text-[#6EE7B7] mb-1">
                    {item.tagline}
                  </p>
                  <h3 className="text-lg font-bold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed mt-2 font-normal">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="btn-shine mt-6 block w-full py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-semibold text-center transition-transform duration-200 active:scale-95"
                >
                  {item.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 4. KOLABORASI — COMPACT & RAPI */}
        <section className="py-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white">
                Kolaborasi Kami
              </h2>
              <p className="text-xs sm:text-sm text-white/70 mt-1">
                Brand dan komunitas yang pernah jalan bareng Grow Bareng.
              </p>
            </div>
            <Link
              href="/kolaborasi"
              className="text-xs font-semibold text-[#6EE7B7] hover:text-white transition-colors w-fit"
            >
              Ajak Kolaborasi
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {COLLABORATORS.map((brand) => (
              <div
                key={brand}
                className="bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.07] hover:border-[#34D399]/35 rounded-2xl py-3.5 px-4 flex items-center justify-center text-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <span className="text-xs sm:text-sm font-semibold text-white/85 tracking-tight">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 5. CTA PENUTUP COMPACT (Menghilangkan space kosong sebelum footer) */}
        <section className="pt-2 pb-4">
          <div className="card-glow bg-gradient-to-r from-[#00B37E]/20 via-white/[0.06] to-[#00657F]/20 border border-white/[0.1] backdrop-blur-xl rounded-3xl px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                Siap mulai tumbuh bareng kami?
              </h3>
              <p className="text-xs sm:text-sm text-white/70 mt-1">
                Ikuti agenda terdekat atau hubungi tim Grow Bareng untuk kolaborasi brand &amp; komunitas.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="#agenda"
                className="btn-shine px-5 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-semibold transition active:scale-95"
              >
                Pilih Agenda
              </a>
              <a
                href="https://wa.me/6285694057352?text=Halo%20Kak%2C%20saya%20GrowMates.%20Saya%20tertarik%20untuk%20berkolaborasi."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs sm:text-sm font-semibold transition active:scale-95"
              >
                Hubungi Tim
              </a>
            </div>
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
              <span className="shrink-0 whitespace-nowrap px-3 py-1 rounded-full bg-[#00B37E]/25 text-[#6EE7B7] text-[10px] font-semibold uppercase tracking-wide">
                {selectedEvent.category}
              </span>
              <span className="text-xs text-white/65 text-right">
                {selectedEvent.date} · {selectedEvent.time}
              </span>
            </div>

            <p className="text-xs font-medium text-[#A7F3D0]">
              {selectedEvent.subtitle}
            </p>
            <h3 className="text-xl font-bold tracking-tight text-white mt-0.5">
              {selectedEvent.title}
            </h3>

            {selectedEvent.speakers && (
              <div className="mt-4 bg-white/[0.06] rounded-2xl p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55 mb-2">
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
                  className="btn-shine flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-semibold text-center transition"
                >
                  {selectedEvent.cta}
                </a>
              ) : (
                <Link
                  href={selectedEvent.href}
                  className="btn-shine flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-semibold text-center transition"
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
