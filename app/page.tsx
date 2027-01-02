"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  HoursAndMilesLogo,
  BacaBarengLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

const CP_WA_NUMBER = "6289638689825";
const IG_URL = "https://instagram.com/growbareng.id";
const WA_GROUP_URL = "https://bit.ly/hoursnmiles";

type QuotaInfo = {
  total: number;
  remaining: number;
  isFull: boolean;
};

type ProgramItem = {
  id: "hm" | "bbc" | "bmf";
  title: string;
  subtitle: string;
  description: string;
  href: string;
  accent: "emerald" | "amber" | "sky";
  tags: string[];
  statsLabel: string;
};

const PROGRAMS: ProgramItem[] = [
  {
    id: "hm",
    title: "Hours & Miles",
    subtitle: "Back to Nature · Running & Networking",
    description:
      "Ruang gerak bareng circle baru lewat trip alam pegunungan dan sesi lari santai di kota. Cocok buat kamu yang ingin reload energi sekaligus tambah koneksi.",
    href: "/hours-and-miles",
    accent: "emerald",
    tags: ["Outdoor Trip", "Night Run GBK"],
    statsLabel: "2 Pilihan Aktivitas",
  },
  {
    id: "bbc",
    title: "Baca Bareng Club",
    subtitle: "Diskusi Buku · Tumbuh Bersama",
    description:
      "Komunitas baca buku santai yang mempertemukan pembaca dari berbagai latar belakang untuk bertukar perspektif, berbagi insight, dan konsisten bertumbuh.",
    href: "/baca-bareng-club",
    accent: "sky",
    tags: ["Book Club", "Diskusi Santai"],
    statsLabel: "Terbuka untuk Umum",
  },
  {
    id: "bmf",
    title: "Berani Mulai Festival",
    subtitle: "Kolaborasi · Aksi Nyata",
    description:
      "Festival dan ruang temu untuk kamu yang ingin berhenti menunda dan mulai melangkah—dilengkapi sesi berbagi, aktivitas kolaboratif, dan jejaring baru.",
    href: "/berani-mulai-festival",
    accent: "amber",
    tags: ["Festival", "Networking"],
    statsLabel: "Event Spesial",
  },
];

const HIGHLIGHTS = [
  {
    title: "Circle Baru yang Hangat",
    desc: "Datang sendiri tetap nyaman. Setiap sesi dirancang supaya mudah kenalan tanpa canggung.",
    icon: "users",
  },
  {
    title: "Terbuka untuk Pemula",
    desc: "Tidak perlu sudah jago lari, sering naik gunung, atau khatam banyak buku untuk ikut.",
    icon: "compass",
  },
  {
    title: "Aktivitas Terkurasi",
    desc: "Jadwal, meeting point, dan alur kegiatan disiapkan rapi sehingga kamu tinggal menikmati momen.",
    icon: "sparkles",
  },
];

function HighlightIcon({ type }: { type: string }) {
  if (type === "users") {
    return (
      <svg className="w-5 h-5 text-[#6EE7B7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  if (type === "compass") {
    return (
      <svg className="w-5 h-5 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-5 text-sky-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}

function ProgramLogo({ id }: { id: "hm" | "bbc" | "bmf" }) {
  if (id === "hm") {
    return (
      <div className="h-14 sm:h-16 flex items-center [&>*]:h-14 sm:[&>*]:h-16 [&>*]:w-auto [&>*]:max-w-[200px] [&>*]:object-contain">
        <HoursAndMilesLogo size="md" />
      </div>
    );
  }
  if (id === "bbc") {
    return (
      <div className="h-14 sm:h-16 flex items-center [&>*]:h-14 sm:[&>*]:h-16 [&>*]:w-auto [&>*]:max-w-[200px] [&>*]:object-contain">
        <BacaBarengLogo size="md" />
      </div>
    );
  }
  return (
    <div className="h-14 sm:h-16 flex items-center [&>*]:h-14 sm:[&>*]:h-16 [&>*]:w-auto [&>*]:max-w-[200px] [&>*]:object-contain">
      <BeraniMulaiLogo size="md" />
    </div>
  );
}

export default function HomePage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [quotas, setQuotas] = useState<Record<string, QuotaInfo>>({});

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const endpoint = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
    if (!endpoint) return;

    fetch(endpoint, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!data) return;
        const next: Record<string, QuotaInfo> = {};
        if (data["hours-and-miles-kawah-ratu"]) {
          next.hm = data["hours-and-miles-kawah-ratu"];
        } else if (data.hoursAndMiles) {
          next.hm = data.hoursAndMiles;
        }
        if (data["baca-bareng-club"]) {
          next.bbc = data["baca-bareng-club"];
        } else if (data.bacaBarengClub) {
          next.bbc = data.bacaBarengClub;
        }
        if (data["berani-mulai-festival"]) {
          next.bmf = data["berani-mulai-festival"];
        } else if (data.beraniMulaiFestival) {
          next.bmf = data.beraniMulaiFestival;
        }
        setQuotas(next);
      })
      .catch(() => {});
  }, []);

  function getWaContactUrl() {
    const message = "Halo Admin Grow Bareng, saya ingin bertanya tentang program & jadwal kegiatan terdekat.";
    return `https://wa.me/${CP_WA_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  return (
    <div className="relative min-h-screen bg-[#02140e] text-white antialiased overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[3px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#00B37E] via-[#6EE7B7] to-amber-300 transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <style jsx>{`
        @keyframes ridgeDashFlow {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -160;
          }
        }
        @keyframes trackDashMove {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -120;
          }
        }
        @keyframes starTwinkle {
          0%, 100% {
            opacity: 0.25;
          }
          50% {
            opacity: 0.92;
          }
        }
        @keyframes revealUp {
          0% {
            opacity: 0;
            transform: translateY(14px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes cpOnlinePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.28);
            opacity: 0.65;
          }
        }
        @keyframes ctaGlow {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.18), inset 0 0 18px rgba(52, 211, 153, 0.06);
          }
          50% {
            box-shadow: 0 0 24px 2px rgba(52, 211, 153, 0.24), inset 0 0 24px rgba(52, 211, 153, 0.12);
          }
        }
        .animate-ridge-dash {
          animation: ridgeDashFlow 14s linear infinite;
        }
        .animate-track-dash {
          animation: trackDashMove 10s linear infinite;
        }
        .animate-star-twinkle {
          animation: starTwinkle 4s ease-in-out infinite;
        }
        .animate-reveal-up {
          animation: revealUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-cp-pulse {
          animation: cpOnlinePulse 2s ease-in-out infinite;
        }
        .animate-cta-glow {
          animation: ctaGlow 3.2s ease-in-out infinite;
        }
      `}</style>

      {/* ==================== LATAR BELAKANG DINAMIS 60FPS (ALA HOURS & MILES) ==================== */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden z-0 transform-gpu"
        style={{ contain: "strict" }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 15%, rgba(52,211,153,0.16) 0%, transparent 65%), radial-gradient(ellipse 65% 45% at 85% 75%, rgba(251,191,36,0.08) 0%, transparent 65%), linear-gradient(180deg, #031912 0%, #05261c 48%, #02120d 100%)",
          }}
        />

        <svg
          className="absolute inset-0 w-full h-full opacity-90 transform-gpu"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          {/* Titik Embun / Bintang Halus */}
          <circle cx="140" cy="130" r="1.5" fill="#A7F3D0" className="animate-star-twinkle" />
          <circle cx="380" cy="220" r="1.2" fill="#6EE7B7" className="animate-star-twinkle" style={{ animationDelay: "1.2s" }} />
          <circle cx="690" cy="95" r="1.7" fill="#A7F3D0" className="animate-star-twinkle" style={{ animationDelay: "0.4s" }} />
          <circle cx="980" cy="175" r="1.3" fill="#FDE68A" className="animate-star-twinkle" style={{ animationDelay: "1.8s" }} />
          <circle cx="1290" cy="115" r="1.5" fill="#6EE7B7" className="animate-star-twinkle" style={{ animationDelay: "0.9s" }} />

          {/* Garis Lintasan & Kontur Atas Mengalir Halus */}
          <path
            d="M-120 290 C 260 180, 620 340, 1020 200 C 1260 115, 1410 170, 1580 120"
            fill="none"
            stroke="#6EE7B7"
            strokeOpacity="0.16"
            strokeWidth="1.2"
            strokeDasharray="8 14"
            className="animate-ridge-dash"
          />
          <circle cx="1180" cy="210" r="240" stroke="#6EE7B7" strokeOpacity="0.08" strokeWidth="1" fill="none" />
          <circle cx="1180" cy="210" r="165" stroke="#34D399" strokeOpacity="0.1" strokeWidth="0.9" strokeDasharray="5 10" className="animate-track-dash" fill="none" />

          {/* Lapis Gunung Belakang (Flat ultra-ringan 60fps) */}
          <path
            fill="#0b3a2b"
            fillOpacity="0.45"
            d="M0,745 L180,615 L340,685 L520,535 L710,655 L910,500 L1110,625 L1295,525 L1440,605 L1440,900 L0,900 Z"
          />
          <path
            d="M0,745 L180,615 L340,685 L520,535 L710,655 L910,500 L1110,625 L1295,525 L1440,605"
            fill="none"
            stroke="#6EE7B7"
            strokeOpacity="0.32"
            strokeWidth="1.6"
            strokeDasharray="10 14"
            className="animate-ridge-dash"
          />

          {/* Lapis Gunung Tengah */}
          <path
            fill="#06281d"
            fillOpacity="0.86"
            d="M0,790 L220,670 L430,745 L645,605 L865,715 L1085,585 L1305,695 L1440,640 L1440,900 L0,900 Z"
          />
          <path
            d="M0,790 L220,670 L430,745 L645,605 L865,715 L1085,585 L1305,695 L1440,640"
            fill="none"
            stroke="#34D399"
            strokeOpacity="0.24"
            strokeWidth="1.4"
            strokeDasharray="7 12"
            className="animate-track-dash"
          />

          {/* Lapis Depan */}
          <path
            fill="#02140e"
            d="M0,835 C290,760 550,845 860,765 C1140,695 1315,785 1440,745 L1440,900 L0,900 Z"
          />
        </svg>
      </div>

      {/* ==================== KONTEN UTAMA ==================== */}
      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 pt-28 sm:pt-36 pb-20">
        {/* HERO SECTION */}
        <section className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 animate-reveal-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/12 text-[11px] font-semibold text-[#6EE7B7] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399] animate-cp-pulse" />
            <span>Komunitas Tumbuh Bareng</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
            Ruang Bertemu, Bergerak, dan{" "}
            <span className="bg-gradient-to-r from-[#6EE7B7] via-[#34D399] to-amber-200 bg-clip-text text-transparent">
              Tumbuh Bareng
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl mx-auto">
            Dari trip alam pegunungan, lari santai di tengah kota, diskusi buku, sampai festival kolaborasi. Pilih ruang yang paling pas untuk kamu mulai hari ini.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#program"
              className="animate-cta-glow w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#00B37E]/15 hover:bg-[#00B37E]/25 border border-[#34D399]/60 hover:border-[#6EE7B7] text-[#A7F3D0] hover:text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Lihat Semua Program
            </a>
            <a
              href={getWaContactUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/12 hover:border-white/25 text-white/90 hover:text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Tanya Admin
            </a>
          </div>
        </section>

        {/* SECTION 3 PROGRAM UTAMA */}
        <section id="program" className="scroll-mt-24 mb-16 sm:mb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6EE7B7] mb-1">
                Program Kami
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Pilih Pengalaman yang Kamu Cari
              </h2>
            </div>
            <p className="text-xs text-white/55">
              Klik salah satu program untuk melihat detail &amp; mendaftar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {PROGRAMS.map((item) => {
              const q = quotas[item.id];
              const isFull = q ? q.isFull : false;
              const hasQuota = q && q.total > 0;

              const accentBorder =
                item.accent === "amber"
                  ? "hover:border-amber-300/60 hover:shadow-[0_0_28px_rgba(251,191,36,0.14)]"
                  : item.accent === "sky"
                  ? "hover:border-sky-300/60 hover:shadow-[0_0_28px_rgba(56,189,248,0.14)]"
                  : "hover:border-[#34D399]/60 hover:shadow-[0_0_28px_rgba(52,211,153,0.16)]";

              const accentText =
                item.accent === "amber"
                  ? "text-amber-300"
                  : item.accent === "sky"
                  ? "text-sky-300"
                  : "text-[#6EE7B7]";

              const accentBg =
                item.accent === "amber"
                  ? "bg-amber-400/15 border-amber-300/35 text-amber-200"
                  : item.accent === "sky"
                  ? "bg-sky-400/15 border-sky-300/35 text-sky-200"
                  : "bg-[#00B37E]/15 border-[#34D399]/35 text-[#6EE7B7]";

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`group flex flex-col justify-between rounded-2xl border border-white/[0.12] bg-[#041d15]/88 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 active:scale-[0.99] ${accentBorder}`}
                >
                  <div>
                    {/* Status Badge */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wide px-2.5 py-0.5 rounded-md border ${
                          isFull
                            ? "bg-white/[0.06] border-white/15 text-white/65"
                            : accentBg
                        }`}
                      >
                        {isFull ? "Ditutup" : hasQuota ? `Sisa ${q.remaining} Slot` : "Buka"}
                      </span>
                      <span className="text-[11px] font-medium text-white/50">
                        {item.statsLabel}
                      </span>
                    </div>

                    {/* Logo Resmi */}
                    <div className="mb-3">
                      <ProgramLogo id={item.id} />
                    </div>

                    <p className={`text-xs font-semibold mb-2 ${accentText}`}>
                      {item.subtitle}
                    </p>
                    <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-medium px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-semibold text-white group-hover:text-white transition-colors">
                      Buka Halaman
                    </span>
                    <span className={`text-xs font-semibold ${accentText}`}>
                      Selengkapnya
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* SECTION KENAPA GROW BARENG */}
        <section className="mb-16 sm:mb-20">
          <div className="rounded-2xl border border-white/[0.12] bg-[#041d15]/88 p-6 sm:p-8">
            <div className="max-w-xl mb-6">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6EE7B7] mb-1">
                Kenapa Grow Bareng
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Bukan Sekadar Kumpul, Tapi Saling Menguatkan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.09] bg-black/25 p-5 hover:border-white/20 transition-all duration-200"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 mb-3.5">
                    <HighlightIcon type={item.icon} />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/65 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION HUBUNGI ADMIN & KOMUNITAS */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          <a
            href={getWaContactUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.12] bg-[#041d15]/88 p-5 hover:border-[#34D399]/60 hover:shadow-[0_0_24px_rgba(52,211,153,0.16)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#00B37E]/20 border border-[#34D399]/40 text-[#6EE7B7] shrink-0">
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.37-.15-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
                <span className="animate-cp-pulse absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#34D399] border-2 border-[#041d15]" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Tanya Admin Grow Bareng</p>
                <p className="text-xs text-white/60">Info jadwal, kuota, dan kolaborasi</p>
              </div>
            </div>
            <span className="text-xs font-semibold border border-[#34D399]/35 text-[#6EE7B7] px-3 py-1.5 rounded-lg group-hover:bg-[#00B37E] group-hover:text-white transition-colors shrink-0">
              Chat
            </span>
          </a>

          <a
            href={WA_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.12] bg-[#041d15]/88 p-5 hover:border-amber-300/60 hover:shadow-[0_0_24px_rgba(251,191,36,0.14)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-300/40 text-amber-300 shrink-0">
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-white">Gabung Grup Komunitas</p>
                <p className="text-xs text-white/60">Update event terbaru langsung di WhatsApp</p>
              </div>
            </div>
            <span className="text-xs font-semibold border border-amber-300/35 text-amber-200 px-3 py-1.5 rounded-lg group-hover:bg-amber-400 group-hover:text-black transition-colors shrink-0">
              Gabung
            </span>
          </a>
        </section>

        {/* FOOTER */}
        <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>&copy; {new Date().getFullYear()} Grow Bareng. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/hours-and-miles" className="hover:text-white transition-colors">
              Hours &amp; Miles
            </Link>
            <Link href="/baca-bareng-club" className="hover:text-white transition-colors">
              Baca Bareng Club
            </Link>
            <Link href="/berani-mulai-festival" className="hover:text-white transition-colors">
              Berani Mulai Festival
            </Link>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
