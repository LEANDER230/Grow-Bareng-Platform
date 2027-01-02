"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

const CP_WA_NUMBER = "6289638689825";
const IG_URL = "https://instagram.com/grow.bareng";
const WA_GROUP_URL = "https://bit.ly/hoursnmiles";

type QuotaInfo = {
  total: number;
  remaining: number;
  isFull: boolean;
};

type RuangTumbuh = {
  id: "bbc" | "hm" | "bmf";
  kicker: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  accent: "sky" | "emerald" | "amber";
  tags: string[];
};

const TIGA_RUANG_TUMBUH: RuangTumbuh[] = [
  {
    id: "bbc",
    kicker: "Literasi & Kenal Diri",
    title: "Baca Bareng Club",
    description:
      "Ruang buat kamu yang pengin konsisten membaca lewat 30 Day Morning Reading Challenge atau rehat dari layar di Digital Detox.",
    ctaLabel: "Buka Baca Bareng",
    href: "/baca-bareng-club",
    accent: "sky",
    tags: ["30 Day Challenge", "Digital Detox"],
  },
  {
    id: "hm",
    kicker: "Fun, Sport & Networking",
    title: "Hours & Miles",
    description:
      "Lari santai tanpa mikirin kecepatan sekaligus kenalan sama circle baru lewat Running & Networking serta Back to Nature.",
    ctaLabel: "Buka Hours & Miles",
    href: "/hours-and-miles",
    accent: "emerald",
    tags: ["Running & Networking", "Back to Nature"],
  },
  {
    id: "bmf",
    kicker: "Festival Tahunan",
    title: "Berani Mulai Festival",
    description:
      "Perayaan tahunan buat kamu yang pengin berhenti overthinking dan akhirnya berani mengambil langkah pertama.",
    ctaLabel: "Lihat Festival",
    href: "/berani-mulai-festival",
    accent: "amber",
    tags: ["Self Development", "Festival"],
  },
];

type TractionItem = {
  id: string;
  prefix?: string;
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  sub: string;
  icon: "followers" | "members" | "posts" | "volunteer" | "rating";
  accentColor: string;
};

const TRACTION_STATS: TractionItem[] = [
  {
    id: "followers",
    prefix: ">",
    target: 45,
    suffix: "K",
    label: "Social Media Followers",
    sub: "Aktif di seluruh kanal",
    icon: "followers",
    accentColor: "text-[#6EE7B7]",
  },
  {
    id: "members",
    prefix: ">",
    target: 8,
    suffix: "K",
    label: "Active Members",
    sub: "Telegram & WhatsApp",
    icon: "members",
    accentColor: "text-sky-300",
  },
  {
    id: "posts",
    prefix: ">",
    target: 1,
    suffix: "K",
    label: "Social Media Posts",
    sub: "Konten konsisten & relate",
    icon: "posts",
    accentColor: "text-amber-300",
  },
  {
    id: "volunteer",
    target: 100,
    suffix: "+",
    label: "Volunteer Alumni",
    sub: "Tim yang berdedikasi",
    icon: "volunteer",
    accentColor: "text-[#6EE7B7]",
  },
  {
    id: "rating",
    target: 4.8,
    decimals: 1,
    suffix: "/5",
    label: "Level of Satisfaction",
    sub: "Umpan balik peserta",
    icon: "rating",
    accentColor: "text-amber-300",
  },
];

type PosterItem = {
  id: string;
  ip: string;
  title: string;
  date: string;
  imageUrl: string;
  href: string;
  accent: "sky" | "emerald" | "amber";
};

const POSTERS_SHOWCASE: PosterItem[] = [
  {
    id: "poster-1",
    ip: "Baca Bareng Club",
    title: "30-Day Morning Reading Challenge",
    date: "Setiap 05.00 WIB",
    imageUrl: "", // Ganti dengan path poster kamu, misal: "/posters/30-day-reading.jpg"
    href: "/baca-bareng-club",
    accent: "sky",
  },
  {
    id: "poster-2",
    ip: "Baca Bareng Club",
    title: "Digital Detox Offline Session",
    date: "Taman Suropati · Jakarta",
    imageUrl: "", // Ganti dengan path poster kamu, misal: "/posters/digital-detox.jpg"
    href: "/baca-bareng-club",
    accent: "sky",
  },
  {
    id: "poster-3",
    ip: "Hours & Miles",
    title: "Running & Networking",
    date: "GBK · Easy Pace 3K",
    imageUrl: "", // Ganti dengan path poster kamu, misal: "/posters/running-networking.jpg"
    href: "/hours-and-miles",
    accent: "emerald",
  },
  {
    id: "poster-4",
    ip: "Hours & Miles",
    title: "Back to Nature: Trip Alam",
    date: "Satu Hari Tiga Curug",
    imageUrl: "", // Ganti dengan path poster kamu, misal: "/posters/back-to-nature.jpg"
    href: "/hours-and-miles",
    accent: "emerald",
  },
];

const JOURNEY_TIMELINE = [
  {
    period: "Des 2021",
    title: "TikTok Personal Account",
    desc: "Langkah awal berbagi cerita dan insight pengembangan diri secara konsisten.",
  },
  {
    period: "Jan 2022",
    title: "Telegram Communities",
    desc: "Ruang kumpul pertama bagi anak muda yang ingin bertumbuh bersama.",
  },
  {
    period: "Mar 2022",
    title: "Build Grow Bareng",
    desc: "Lahir secara resmi sebagai platform pengembangan diri #BeraniMulaiLagi.",
  },
  {
    period: "Feb 2024",
    title: "10.000 Followers di Instagram",
    desc: "Ekosistem semakin luas dengan konten yang relate dan komunitas yang aktif.",
  },
  {
    period: "Des 2025",
    title: "Kolaborasi & Aktivitas Offline",
    desc: "Menjalankan kampanye kolaborasi brand dan berbagai kegiatan tatap muka.",
  },
  {
    period: "Saat Ini",
    title: "Ekosistem & Subscription",
    desc: "Monthly subscription 30 Days Challenge, 100+ alumni volunteer, dan rating kepuasan 4.8/5.",
  },
  {
    period: "2027",
    title: "Ekspansi & Festival",
    desc: "Memperluas jangkauan ke Bandung & Yogyakarta, menyelenggarakan festival sendiri, dan berkembang menjadi social media agency.",
  },
];

const KOLABORASI_PARTNERS = [
  "Gramedia Digital",
  "MySkill",
  "Lemonilo",
  "Ruangguru",
  "Covermake",
  "Finetiks",
  "AIESEC",
  "Cressida",
  "GNFI",
  "StudentsxCEOs",
  "PetaScholar",
  "Kawan Girl",
];

function RuangLogo({ id }: { id: "bbc" | "hm" | "bmf" }) {
  if (id === "bbc") {
    return (
      <div className="h-14 flex items-center [&>*]:h-14 [&>*]:w-auto [&>*]:max-w-[175px] [&>*]:object-contain [&>*]:object-left">
        <BacaBarengLogo size="md" />
      </div>
    );
  }
  if (id === "hm") {
    return (
      <div className="h-14 flex items-center [&>*]:h-14 [&>*]:w-auto [&>*]:max-w-[175px] [&>*]:object-contain [&>*]:object-left">
        <HoursAndMilesLogo size="md" />
      </div>
    );
  }
  return (
    <div className="h-14 flex items-center [&>*]:h-14 [&>*]:w-auto [&>*]:max-w-[175px] [&>*]:object-contain [&>*]:object-left">
      <BeraniMulaiLogo size="md" />
    </div>
  );
}

function TractionIcon({
  type,
  className,
}: {
  type: TractionItem["icon"];
  className: string;
}) {
  if (type === "followers") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  if (type === "members") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    );
  }
  if (type === "posts") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
    );
  }
  if (type === "volunteer") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function CountUpNumber({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  start,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  start: boolean;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start) return;
    let rafId = 0;
    const duration = 2400;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic agar lambat dan elegan di akhir
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCurrent(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [start, target]);

  const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function HomePage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [quotas, setQuotas] = useState<Record<string, QuotaInfo>>({});
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);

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
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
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

  function getWaUrl(text: string) {
    return `https://wa.me/${CP_WA_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  return (
    <div className="relative min-h-screen bg-[#02140e] text-white antialiased overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[2px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#00B37E] via-[#6EE7B7] to-amber-300 transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <style jsx>{`
        @keyframes ridgeDashFlow {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -160; }
        }
        @keyframes trackDashMove {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -120; }
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 0.22; }
          50% { opacity: 0.88; }
        }
        @keyframes revealUp {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes cpOnlinePulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.25); opacity: 0.6; }
        }
        .animate-ridge-dash {
          animation: ridgeDashFlow 14s linear infinite;
        }
        .animate-track-dash {
          animation: trackDashMove 10s linear infinite;
        }
        .animate-star-twinkle {
          animation: starTwinkle 4.5s ease-in-out infinite;
        }
        .animate-reveal-up {
          animation: revealUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-cp-pulse {
          animation: cpOnlinePulse 2s ease-in-out infinite;
        }
      `}</style>

      {/* ==================== LATAR BELAKANG / WALLPAPER HIDUP 60FPS ==================== */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden z-0 transform-gpu"
        style={{ contain: "strict" }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 8%, rgba(52,211,153,0.14) 0%, transparent 65%), radial-gradient(ellipse 60% 45% at 88% 72%, rgba(251,191,36,0.06) 0%, transparent 65%), linear-gradient(180deg, #031c14 0%, #05281d 52%, #02140e 100%)",
          }}
        />

        <svg
          className="absolute inset-0 w-full h-full opacity-90 transform-gpu"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          {/* Titik Embun / Bintang Halus */}
          <circle cx="145" cy="125" r="1.4" fill="#A7F3D0" className="animate-star-twinkle" />
          <circle cx="390" cy="205" r="1.1" fill="#6EE7B7" className="animate-star-twinkle" style={{ animationDelay: "1.2s" }} />
          <circle cx="710" cy="92" r="1.6" fill="#A7F3D0" className="animate-star-twinkle" style={{ animationDelay: "0.4s" }} />
          <circle cx="995" cy="175" r="1.3" fill="#FDE68A" className="animate-star-twinkle" style={{ animationDelay: "1.8s" }} />
          <circle cx="1295" cy="115" r="1.5" fill="#6EE7B7" className="animate-star-twinkle" style={{ animationDelay: "0.9s" }} />

          {/* Garis Kontur Mengalir Halus */}
          <path
            d="M-120 265 C 260 155, 620 315, 1020 185 C 1260 105, 1410 155, 1580 110"
            fill="none"
            stroke="#6EE7B7"
            strokeOpacity="0.14"
            strokeWidth="1.2"
            strokeDasharray="8 14"
            className="animate-ridge-dash"
          />
          <circle cx="1180" cy="200" r="230" stroke="#6EE7B7" strokeOpacity="0.06" strokeWidth="1" fill="none" />
          <circle cx="1180" cy="200" r="155" stroke="#34D399" strokeOpacity="0.08" strokeWidth="0.9" strokeDasharray="5 10" className="animate-track-dash" fill="none" />

          {/* Siluet Gunung Belakang */}
          <path
            fill="#0b3a2b"
            fillOpacity="0.38"
            d="M0,745 L180,615 L340,685 L520,535 L710,655 L910,500 L1110,625 L1295,525 L1440,605 L1440,900 L0,900 Z"
          />
          <path
            d="M0,745 L180,615 L340,685 L520,535 L710,655 L910,500 L1110,625 L1295,525 L1440,605"
            fill="none"
            stroke="#6EE7B7"
            strokeOpacity="0.26"
            strokeWidth="1.5"
            strokeDasharray="10 14"
            className="animate-ridge-dash"
          />

          {/* Siluet Gunung Tengah */}
          <path
            fill="#06281d"
            fillOpacity="0.86"
            d="M0,790 L220,670 L430,745 L645,605 L865,715 L1085,585 L1305,695 L1440,640 L1440,900 L0,900 Z"
          />
          <path
            d="M0,790 L220,670 L430,745 L645,605 L865,715 L1085,585 L1305,695 L1440,640"
            fill="none"
            stroke="#34D399"
            strokeOpacity="0.2"
            strokeWidth="1.3"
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
      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-20">
        {/* 1. TIGA RUANG TUMBUH */}
        <section id="ruang-tumbuh" className="scroll-mt-24 mb-20 animate-reveal-up">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Tiga Ruang Tumbuh
            </h1>
            <p className="text-sm text-white/65 mt-2 max-w-xl leading-relaxed">
              Ekosistem komunitas Grow Bareng untuk bertemu, bergerak, dan bertumbuh bersama lewat tiga ruang utama.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {TIGA_RUANG_TUMBUH.map((item) => {
              const q = quotas[item.id];
              const isFull = q ? q.isFull : false;
              const hasQuota = q && q.total > 0;

              const cardHoverBorder =
                item.accent === "sky"
                  ? "hover:border-sky-300/45"
                  : item.accent === "amber"
                  ? "hover:border-amber-300/45"
                  : "hover:border-[#34D399]/50";

              const btnBorder =
                item.accent === "sky"
                  ? "border-sky-300/35 text-sky-200 hover:border-sky-300 hover:text-white hover:bg-sky-400/10"
                  : item.accent === "amber"
                  ? "border-amber-300/35 text-amber-200 hover:border-amber-300 hover:text-white hover:bg-amber-400/10"
                  : "border-[#34D399]/40 text-[#6EE7B7] hover:border-[#6EE7B7] hover:text-white hover:bg-[#00B37E]/12";

              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between h-full rounded-2xl border border-white/[0.11] bg-[#041d15]/60 p-6 transition-all duration-300 hover:-translate-y-1 ${cardHoverBorder}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-7">
                      <RuangLogo id={item.id} />
                      {q && (
                        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-md border border-white/15 bg-transparent text-white/75">
                          {isFull ? "Ditutup" : hasQuota ? `Sisa ${q.remaining}` : "Buka"}
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-semibold text-white/75 mb-1.5">
                      {item.kicker}
                    </p>
                    <h2 className="text-xl font-bold text-white mb-2.5">
                      {item.title}
                    </h2>
                    <p className="text-sm text-white/68 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-medium px-2.5 py-1 rounded-lg border border-white/[0.1] bg-transparent text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tombol menyatu dengan latar belakang */}
                  <div className="mt-8">
                    <Link
                      href={item.href}
                      className={`flex items-center justify-center w-full py-3 rounded-xl border bg-transparent text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${btnBorder}`}
                    >
                      {item.ctaLabel}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. PENGANTAR & ANGKA TRACTION (LAMBAT, HALUS, EYE-CATCHING) */}
        <section ref={statsRef} className="mb-20">
          <div className="mb-6 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6EE7B7] mb-1.5">
              Grow Bareng dalam Angka
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Bertumbuh Bersama Ekosistem yang Aktif
            </h2>
            <p className="text-sm text-white/65 mt-2 leading-relaxed">
              Platform pengembangan diri yang menghubungkan Growmates, komunitas, dan berbagai brand dalam gerakan positif yang berkelanjutan.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
            {TRACTION_STATS.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-white/[0.1] bg-[#041d15]/55 hover:border-white/25 p-5 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.12] bg-transparent mb-4">
                  <TractionIcon type={stat.icon} className={`w-4 h-4 ${stat.accentColor}`} />
                </div>
                <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-white tabular-nums">
                  <CountUpNumber
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    start={statsVisible}
                  />
                </p>
                <p className={`text-xs font-semibold mt-1 ${stat.accentColor}`}>
                  {stat.label}
                </p>
                <p className="text-[11px] text-white/50 mt-0.5 leading-snug">
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. POSTER & PROGRAM TERBARU (RASIO 4:5 SIAP PAKAI) */}
        <section id="poster" className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6EE7B7] mb-1">
                Poster &amp; Kegiatan
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Dokumentasi &amp; Agenda Terdekat
              </h2>
            </div>
            <p className="text-xs text-white/55">
              Klik poster untuk menuju halaman pendaftaran
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {POSTERS_SHOWCASE.map((poster) => {
              const borderHover =
                poster.accent === "sky"
                  ? "hover:border-sky-300/50"
                  : poster.accent === "amber"
                  ? "hover:border-amber-300/50"
                  : "hover:border-[#34D399]/55";

              return (
                <Link
                  key={poster.id}
                  href={poster.href}
                  className={`group flex flex-col rounded-2xl border border-white/[0.11] bg-[#041d15]/55 overflow-hidden transition-all duration-300 hover:-translate-y-1 ${borderHover}`}
                >
                  <div className="relative aspect-[4/5] w-full bg-black/25 border-b border-white/[0.08] overflow-hidden flex items-center justify-center">
                    {poster.imageUrl ? (
                      <img
                        src={poster.imageUrl}
                        alt={poster.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="p-5 text-center">
                        <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/15 text-white/60 mb-3">
                          Slot Poster 4:5
                        </span>
                        <p className="text-xs text-white/45 leading-relaxed">
                          Tambahkan file gambar di <code className="text-white/70">POSTERS_SHOWCASE</code>
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6EE7B7]">
                      {poster.ip}
                    </p>
                    <h3 className="text-sm font-bold text-white mt-1 line-clamp-2">
                      {poster.title}
                    </h3>
                    <p className="text-[11px] text-white/55 mt-1">{poster.date}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 4. SEJARAH & PERJALANAN GROW BARENG (2021 - 2027) */}
        <section id="sejarah" className="mb-20">
          <div className="mb-8 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6EE7B7] mb-1">
              Journey
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Perjalanan Grow Bareng (2021 – 2027)
            </h2>
            <p className="text-sm text-white/65 mt-2 leading-relaxed">
              Dimulai dari akun personal sederhana hingga tumbuh menjadi ekosistem komunitas dan gerakan pengembangan diri bagi anak muda Indonesia.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l border-white/[0.14] space-y-6">
            {JOURNEY_TIMELINE.map((item) => (
              <div key={item.period} className="relative">
                <span className="absolute -left-[29px] sm:-left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#34D399] ring-4 ring-[#02140e]" />
                <div className="rounded-xl border border-white/[0.09] bg-[#041d15]/48 px-5 py-4 hover:border-white/20 transition-colors duration-200">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                    {item.period}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/68 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. KOLABORASI KAMI */}
        <section id="kolaborasi" className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Kolaborasi Kami
              </h2>
              <p className="text-sm text-white/65 mt-1">
                Brand dan komunitas yang pernah jalan bareng Grow Bareng.
              </p>
            </div>
            <a
              href={getWaUrl("Halo Admin Grow Bareng, saya tertarik untuk berkolaborasi dengan Grow Bareng.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#6EE7B7] hover:text-white underline underline-offset-4 transition-colors shrink-0"
            >
              Ajak Kolaborasi
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {KOLABORASI_PARTNERS.map((partner) => (
              <div
                key={partner}
                className="flex items-center justify-center text-center rounded-xl border border-white/[0.1] bg-[#041d15]/50 hover:border-white/25 px-4 py-5 text-xs sm:text-sm font-semibold text-white/80 hover:text-white transition-all duration-200"
              >
                {partner}
              </div>
            ))}
          </div>
        </section>

        {/* 6. BANNER OPEN VOLUNTEER */}
        <section className="mb-16">
          <div className="rounded-2xl border border-white/[0.11] bg-[#041d15]/58 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-transparent text-[11px] font-semibold text-amber-200 mb-3">
                <span>Open Volunteer · Saat Ini Ditutup</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Mau Jadi Bagian dari Tim Grow Bareng?
              </h2>
              <p className="text-sm text-white/68 mt-2 leading-relaxed">
                Lihat 6 divisi, pilihan IP, keuntungan program internal, dan daftar waitlist untuk batch berikutnya.
              </p>
            </div>
            <Link
              href="/volunteer"
              className="shrink-0 inline-flex items-center justify-center px-6 py-3 rounded-xl border border-white/20 hover:border-[#6EE7B7] bg-transparent hover:bg-[#00B37E]/10 text-white hover:text-[#A7F3D0] text-sm font-semibold transition-all duration-200 active:scale-[0.98]"
            >
              Lihat Info Volunteer
            </Link>
          </div>
        </section>

        {/* 7. KONTAK RESMI & KOMUNITAS */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          <a
            href={getWaUrl("Halo Admin Grow Bareng, saya ingin bertanya tentang program & jadwal kegiatan terdekat.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.11] bg-[#041d15]/55 p-5 hover:border-[#34D399]/50 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#34D399]/35 bg-transparent text-[#6EE7B7] shrink-0">
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.37-.15-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
                <span className="animate-cp-pulse absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#34D399] border-2 border-[#02140e]" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Tanya Admin Grow Bareng</p>
                <p className="text-xs text-white/60">Info jadwal, kuota, dan kolaborasi</p>
              </div>
            </div>
            <span className="text-xs font-semibold border border-[#34D399]/35 text-[#6EE7B7] px-3.5 py-1.5 rounded-lg bg-transparent group-hover:border-[#6EE7B7] group-hover:text-white transition-colors shrink-0">
              Chat
            </span>
          </a>

          <a
            href={WA_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.11] bg-[#041d15]/55 p-5 hover:border-amber-300/50 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-300/35 bg-transparent text-amber-300 shrink-0">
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
            <span className="text-xs font-semibold border border-amber-300/35 text-amber-200 px-3.5 py-1.5 rounded-lg bg-transparent group-hover:border-amber-300 group-hover:text-white transition-colors shrink-0">
              Gabung
            </span>
          </a>
        </section>

        {/* FOOTER */}
        <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>&copy; {new Date().getFullYear()} Grow Bareng. All rights reserved.</p>
          <div className="flex items-center gap-5 flex-wrap justify-center">
            <Link href="/baca-bareng-club" className="hover:text-white transition-colors">
              Baca Bareng Club
            </Link>
            <Link href="/hours-and-miles" className="hover:text-white transition-colors">
              Hours &amp; Miles
            </Link>
            <Link href="/berani-mulai-festival" className="hover:text-white transition-colors">
              Berani Mulai Festival
            </Link>
            <Link href="/volunteer" className="hover:text-white transition-colors">
              Open Volunteer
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
