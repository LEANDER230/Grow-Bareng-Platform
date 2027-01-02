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
const WA_GROUP_URL = "https://chat.whatsapp.com/G7fBMntK8gr0i43UYoErgZ";

type QuotaInfo = {
  total: number;
  remaining: number;
  isFull: boolean;
};

type AccentKey = "sky" | "emerald" | "amber";

type RuangTumbuh = {
  id: "bbc" | "hm" | "bmf";
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  href: string;
  accent: AccentKey;
  badgeText: string;
  highlights: string[];
};

const TIGA_RUANG_TUMBUH: RuangTumbuh[] = [
  {
    id: "bbc",
    kicker: "Literasi & Kenal Diri",
    title: "Baca Bareng Club",
    subtitle: "30-Day Challenge · Digital Detox",
    description:
      "Ruang buat kamu yang pengin konsisten membaca setiap pagi lewat 30 Day Morning Reading Challenge atau rehat dari layar di sesi Digital Detox.",
    ctaLabel: "Buka Baca Bareng",
    href: "/baca-bareng-club",
    accent: "sky",
    badgeText: "HABIT & LITERASI",
    highlights: ["30 Day Reading", "Digital Detox", "Sharing Session"],
  },
  {
    id: "hm",
    kicker: "Fun, Sport & Networking",
    title: "Hours & Miles",
    subtitle: "Running · Back to Nature",
    description:
      "Lari santai tanpa mikirin kecepatan sekaligus kenalan sama circle baru lewat Running & Networking serta perjalanan alam Back to Nature.",
    ctaLabel: "Buka Hours & Miles",
    href: "/hours-and-miles",
    accent: "emerald",
    badgeText: "SPORT & NETWORKING",
    highlights: ["Running & Networking", "Back to Nature", "Pemula Friendly"],
  },
  {
    id: "bmf",
    kicker: "Festival Tahunan",
    title: "Berani Mulai Festival",
    subtitle: "Self Development Festival",
    description:
      "Perayaan tahunan buat kamu yang pengin berhenti overthinking dan akhirnya berani mengambil langkah pertama bersama ribuan anak muda lainnya.",
    ctaLabel: "Lihat Festival",
    href: "/berani-mulai-festival",
    accent: "amber",
    badgeText: "FESTIVAL 2027",
    highlights: ["Talks & Insight", "Community Stage", "Expo & Activity"],
  },
];

type PosterSlide = {
  id: string;
  ip: "bbc" | "hm" | "bmf" | "talks";
  tag: string;
  title: string;
  subtitle: string;
  date: string;
  location: string;
  imageUrl: string; // Isi dengan path gambar kamu di folder public/, misal: "/posters/slide-1.jpg"
  href: string;
  accent: AccentKey;
};

const POSTER_SLIDES: PosterSlide[] = [
  {
    id: "slide-1",
    ip: "talks",
    tag: "Grow Bareng Talks",
    title: "Belajar Bareng Talks",
    subtitle: "Sesi diskusi, bedah perspektif, dan insight langsung bersama praktisi serta pembicara inspiratif.",
    date: "Coming Soon · 2027",
    location: "Online & Offline Session",
    imageUrl: "",
    href: "/berani-mulai-festival",
    accent: "amber",
  },
  {
    id: "slide-2",
    ip: "bbc",
    tag: "Baca Bareng Club",
    title: "30-Day Morning Reading Challenge",
    subtitle: "Bangun habit membaca buku dan bangun pagi bersama setiap jam 05.00 WIB selama 30 hari penuh.",
    date: "Batch Bulanan · 05.00 WIB",
    location: "Live Online Community",
    imageUrl: "",
    href: "/baca-bareng-club",
    accent: "sky",
  },
  {
    id: "slide-3",
    ip: "bbc",
    tag: "Baca Bareng Club",
    title: "Digital Detox Offline",
    subtitle: "Stop scrolling. Start smiling, connecting, and reading with real people di ruang terbuka hijau.",
    date: "Weekend Session",
    location: "Taman Suropati, Jakarta Pusat",
    imageUrl: "",
    href: "/baca-bareng-club",
    accent: "sky",
  },
  {
    id: "slide-4",
    ip: "hm",
    tag: "Hours & Miles",
    title: "Running & Networking",
    subtitle: "Lari santai 3K easy pace tanpa intimidasi, ngobrol seru, dan memperluas circle baru yang suportif.",
    date: "Jadwal di Grup Komunitas",
    location: "GBK Softball Field Area",
    imageUrl: "",
    href: "/hours-and-miles",
    accent: "emerald",
  },
  {
    id: "slide-5",
    ip: "hm",
    tag: "Hours & Miles",
    title: "Back to Nature: Escape & Reload",
    subtitle: "Tinggalkan rutinitas dan layar sejenak untuk menjelajah alam, curug, dan mengisi ulang energi.",
    date: "Trip Terkurasi",
    location: "Pamijahan, Bogor & Curug",
    imageUrl: "",
    href: "/hours-and-miles",
    accent: "emerald",
  },
];

type TractionItem = {
  id: "followers" | "members" | "posts" | "volunteer" | "rating";
  prefix?: string;
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  sub: string;
  accent: AccentKey;
};

const TRACTION_STATS: TractionItem[] = [
  {
    id: "followers",
    prefix: ">",
    target: 45,
    suffix: "K",
    label: "Followers",
    sub: "Aktif di seluruh kanal",
    accent: "emerald",
  },
  {
    id: "members",
    prefix: ">",
    target: 8,
    suffix: "K",
    label: "Active Members",
    sub: "Telegram & WhatsApp",
    accent: "sky",
  },
  {
    id: "posts",
    prefix: ">",
    target: 1,
    suffix: "K",
    label: "Posts",
    sub: "Konten konsisten",
    accent: "amber",
  },
  {
    id: "volunteer",
    target: 100,
    suffix: "+",
    label: "Volunteer Alumni",
    sub: "Tim berdedikasi",
    accent: "emerald",
  },
  {
    id: "rating",
    target: 4.8,
    decimals: 1,
    suffix: "/5",
    label: "Satisfaction",
    sub: "Rating peserta",
    accent: "amber",
  },
];

const JOURNEY_ITEMS = [
  { year: "Des 2021", title: "TikTok Personal Account", desc: "Langkah awal berbagi cerita & insight self-development secara konsisten." },
  { year: "Jan 2022", title: "Telegram Communities", desc: "Ruang kumpul pertama bagi anak muda yang ingin bertumbuh bareng." },
  { year: "Mar 2022", title: "Build Grow Bareng", desc: "Resmi hadir sebagai platform pengembangan diri #BeraniMulaiLagi." },
  { year: "Feb 2024", title: "10.000 Followers Instagram", desc: "Ekosistem berkembang pesat secara organik melalui konten yang relate." },
  { year: "Des 2025", title: "Kolaborasi & Offline Activity", desc: "Menjalankan kampanye kolaborasi brand dan aktivitas tatap muka." },
  { year: "Saat Ini", title: "Ekosistem & Subscription", desc: "30 Days Challenge bulanan, 100+ alumni volunteer, rating kepuasan 4.8/5." },
  { year: "2027", title: "Ekspansi & Festival", desc: "Hadir di Bandung & Yogyakarta, menyelenggarakan festival sendiri, dan berkembang menjadi social media agency." },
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
      <div className="h-16 w-[185px] flex items-center justify-start overflow-visible">
        <div className="origin-left scale-[1.0] flex items-center [&>*]:max-h-14 [&>*]:w-auto [&>*]:object-contain">
          <BacaBarengLogo size="md" />
        </div>
      </div>
    );
  }
  if (id === "hm") {
    return (
      <div className="h-16 w-[185px] flex items-center justify-start overflow-visible">
        <div className="origin-left scale-[1.22] flex items-center [&>*]:max-h-14 [&>*]:w-auto [&>*]:object-contain">
          <HoursAndMilesLogo size="md" />
        </div>
      </div>
    );
  }
  return (
    <div className="h-16 w-[185px] flex items-center justify-start overflow-visible">
      <div className="origin-left scale-[1.26] flex items-center [&>*]:max-h-14 [&>*]:w-auto [&>*]:object-contain">
        <BeraniMulaiLogo size="md" />
      </div>
    </div>
  );
}

/**
 * Animasi visual khusus ketika gambar poster belum di-upload
 * (Menampilkan logo IP + orbit halus + pulse modern)
 */
function AnimatedPosterFallback({ slide }: { slide: PosterSlide }) {
  const ringColor =
    slide.accent === "sky"
      ? "border-sky-400/30"
      : slide.accent === "amber"
      ? "border-amber-400/30"
      : "border-emerald-400/30";

  const glowBg =
    slide.accent === "sky"
      ? "radial-gradient(circle, rgba(56,189,248,0.22) 0%, transparent 70%)"
      : slide.accent === "amber"
      ? "radial-gradient(circle, rgba(251,191,36,0.22) 0%, transparent 70%)"
      : "radial-gradient(circle, rgba(16,185,129,0.22) 0%, transparent 70%)";

  const dotColor =
    slide.accent === "sky"
      ? "bg-sky-300"
      : slide.accent === "amber"
      ? "bg-amber-300"
      : "bg-emerald-300";

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#0b100e]">
      <div
        className="animate-poster-glow absolute inset-0"
        style={{ background: glowBg }}
      />
      <div
        className={`animate-spin-slow absolute w-56 h-56 rounded-full border border-dashed ${ringColor}`}
      >
        <span className={`absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full ${dotColor}`} />
      </div>
      <div className={`absolute w-40 h-40 rounded-full border ${ringColor}`} />
      <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center">
        {slide.ip === "bbc" && (
          <div className="scale-[1.2] mb-2 [&>*]:max-h-14 [&>*]:w-auto">
            <BacaBarengLogo size="md" />
          </div>
        )}
        {slide.ip === "hm" && (
          <div className="scale-[1.35] mb-2 [&>*]:max-h-14 [&>*]:w-auto">
            <HoursAndMilesLogo size="md" />
          </div>
        )}
        {slide.ip === "bmf" && (
          <div className="scale-[1.35] mb-2 [&>*]:max-h-14 [&>*]:w-auto">
            <BeraniMulaiLogo size="md" />
          </div>
        )}
        {slide.ip === "talks" && (
          <div className="flex flex-col items-center">
            <div className="h-14 w-14 rounded-2xl border border-amber-300/40 bg-amber-400/10 flex items-center justify-center mb-3 animate-float-slow">
              <svg className="w-7 h-7 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" x2="12" y1="19" y2="22" />
              </svg>
            </div>
            <span className="text-sm font-extrabold tracking-wide text-amber-200 uppercase">
              Belajar Bareng
            </span>
            <span className="text-xs font-bold tracking-[0.22em] text-white/75 uppercase mt-0.5">
              TALKS
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function TractionBadgeIcon({ id, accent }: { id: TractionItem["id"]; accent: AccentKey }) {
  const wrapClass =
    accent === "sky"
      ? "from-sky-400/25 to-sky-500/5 border-sky-300/40 text-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.18)]"
      : accent === "amber"
      ? "from-amber-400/25 to-amber-500/5 border-amber-300/40 text-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.18)]"
      : "from-emerald-400/25 to-emerald-500/5 border-emerald-300/40 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.2)]";

  return (
    <div
      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br border transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 ${wrapClass}`}
    >
      {id === "followers" && (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-3.866 0-7 2.239-7 5v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1c0-2.761-3.134-5-7-5Zm7.5-2.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm.5 2a6.47 6.47 0 0 1 2.25.4c1.61.62 2.75 1.84 2.75 3.35V18a1 1 0 0 1-1 1h-3.1a6.45 6.45 0 0 0 .1-1c0-2.06-.92-3.93-2.4-5.22.44-.18.91-.28 1.4-.28Z" />
        </svg>
      )}
      {id === "members" && (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.91 1.456 5.512 3.738 7.21V22l3.428-1.88c.91.252 1.875.388 2.834.388 5.523 0 10-4.145 10-9.265C22 6.145 17.523 2 12 2Zm-3 10.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm3 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm3 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z" />
        </svg>
      )}
      {id === "posts" && (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H5Zm4 5.5A1.5 1.5 0 1 1 7.5 10 1.5 1.5 0 0 1 9 8.5Zm9 9.5H6l3.5-4.5 2.5 3 3.5-4.5L18 18Z" />
        </svg>
      )}
      {id === "volunteer" && (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      )}
      {id === "rating" && (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.25l2.917 5.91 6.523.948-4.72 4.6 1.114 6.496L12 17.136l-5.834 3.068 1.114-6.496-4.72-4.6 6.523-.948L12 2.25z" />
        </svg>
      )}
    </div>
  );
}

function CountUpNumber({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  triggerKey,
  active,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  triggerKey: number;
  active: boolean;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) {
      setVal(0);
      return;
    }
    let raf = 0;
    const duration = 3200;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
      else setVal(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, triggerKey, target]);

  return (
    <span className="tabular-nums">
      {prefix}
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
}

function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out transform-gpu ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  const [quotas, setQuotas] = useState<Record<string, QuotaInfo>>({});
  const [selectedId, setSelectedId] = useState<RuangTumbuh["id"]>("hm");
  const [activeSlide, setActiveSlide] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const [statsTrigger, setStatsTrigger] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const statsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(height > 0 ? Math.min(100, Math.max(0, (top / height) * 100)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-play slider poster 5 slide setiap 5.5 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % POSTER_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          setStatsTrigger((n) => n + 1);
        } else {
          setStatsVisible(false);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const endpoint = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
    if (!endpoint) return;
    fetch(endpoint, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!data) return;
        const next: Record<string, QuotaInfo> = {};
        if (data["hours-and-miles-kawah-ratu"]) next.hm = data["hours-and-miles-kawah-ratu"];
        else if (data.hoursAndMiles) next.hm = data.hoursAndMiles;
        if (data["baca-bareng-club"]) next.bbc = data["baca-bareng-club"];
        else if (data.bacaBarengClub) next.bbc = data.bacaBarengClub;
        if (data["berani-mulai-festival"]) next.bmf = data["berani-mulai-festival"];
        else if (data.beraniMulaiFestival) next.bmf = data.beraniMulaiFestival;
        setQuotas(next);
      })
      .catch(() => {});
  }, []);

  const waUrl = (text: string) =>
    `https://wa.me/${CP_WA_NUMBER}?text=${encodeURIComponent(text)}`;

  const currentSlide = POSTER_SLIDES[activeSlide];

  return (
    <div
      className="relative min-h-screen bg-[#080d0b] text-white antialiased overflow-x-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[2.5px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#00B37E] via-[#6EE7B7] to-amber-300 transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      <style jsx>{`
        @keyframes glowDriftA {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(4%, -3%, 0) scale(1.08); }
        }
        @keyframes glowDriftB {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-4%, 3%, 0) scale(1.06); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes posterGlow {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
        @keyframes fadeSlideIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-glow-a { animation: glowDriftA 18s ease-in-out infinite; }
        .animate-glow-b { animation: glowDriftB 22s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 24s linear infinite; }
        .animate-float-slow { animation: floatSlow 4s ease-in-out infinite; }
        .animate-poster-glow { animation: posterGlow 5s ease-in-out infinite; }
        .animate-fade-in { animation: fadeSlideIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>

      {/* ==================== LATAR BELAKANG WARM OBSIDIAN + EMERALD + AMBER (STANDAR HOURS & MILES) ==================== */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 85% 55% at 50% -10%, rgba(16,185,129,0.22) 0%, transparent 60%), radial-gradient(ellipse 65% 45% at 88% 18%, rgba(217,119,6,0.2) 0%, transparent 62%), radial-gradient(ellipse 70% 50% at 10% 75%, rgba(6,95,70,0.28) 0%, transparent 65%), linear-gradient(180deg, #080d0b 0%, #0b110e 52%, #070a09 100%)",
          }}
        />
        <div
          className="animate-glow-a absolute -top-24 left-[15%] h-[500px] w-[500px] rounded-full opacity-[0.22]"
          style={{ background: "radial-gradient(circle, rgba(16,185,129,0.55) 0%, transparent 70%)" }}
        />
        <div
          className="animate-glow-b absolute top-[12%] right-[8%] h-[460px] w-[460px] rounded-full opacity-[0.2]"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.5) 0%, transparent 70%)" }}
        />
      </div>

      {/* ==================== KONTEN UTAMA ==================== */}
      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-20">
        {/* HERO SINGKAT & TO THE POINT */}
        <section className="mb-12 sm:mb-14 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6EE7B7] mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                Sejak Des 2021 · #BeraniMulaiLagi
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                Tiga Ruang Tumbuh
              </h1>
              <p className="text-sm sm:text-base text-white/70 mt-3 leading-relaxed">
                Platform pengembangan diri untuk anak muda Indonesia. Mulai dari membangun kebiasaan baik, bergerak bareng, hingga berani mengambil langkah pertama.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              className="self-start md:self-auto shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0d1c16] to-[#132920] border border-white/15 hover:border-amber-300/60 hover:text-amber-200 text-xs font-bold text-white/90 transition-all duration-200 shadow-[0_8px_24px_rgba(0,0,0,0.35)] cursor-pointer active:scale-[0.98]"
            >
              <span>Lihat Sejarah (2021–2027)</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </section>

        {/* TIGA RUANG TUMBUH (KLIK = MENYALA TERANG ALA HOURS & MILES) */}
        <section id="ruang-tumbuh" className="mb-16 sm:mb-20">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/55">
              Pilih Ruang Tumbuh
            </p>
            <span className="text-[11px] text-white/45">
              Klik kartu untuk menyorot
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {TIGA_RUANG_TUMBUH.map((item, idx) => {
              const isSelected = selectedId === item.id;
              const q = quotas[item.id];
              const isFull = q ? q.isFull : false;
              const hasQuota = q && q.total > 0;

              const activeCardStyles =
                item.accent === "sky"
                  ? "border-sky-400/80 bg-gradient-to-b from-[#0b1f29]/95 to-[#0b110e]/95 shadow-[0_0_40px_rgba(56,189,248,0.18)]"
                  : item.accent === "amber"
                  ? "border-amber-400/85 bg-gradient-to-b from-[#241b0b]/95 to-[#0b110e]/95 shadow-[0_0_40px_rgba(251,191,36,0.18)]"
                  : "border-emerald-400/85 bg-gradient-to-b from-[#092118]/95 to-[#0b110e]/95 shadow-[0_0_40px_rgba(16,185,129,0.2)]";

              const idleCardStyles =
                "border-white/[0.12] bg-gradient-to-b from-[#121714]/90 to-[#0b100e]/90 hover:border-white/30";

              const btnStyles =
                item.accent === "sky"
                  ? isSelected
                    ? "bg-gradient-to-r from-sky-400 to-cyan-300 text-[#04141c] shadow-[0_6px_22px_rgba(56,189,248,0.3)]"
                    : "bg-white/[0.06] border border-sky-300/35 text-sky-200 hover:bg-sky-400/15"
                  : item.accent === "amber"
                  ? isSelected
                    ? "bg-gradient-to-r from-amber-400 to-yellow-300 text-[#1c1303] shadow-[0_6px_22px_rgba(251,191,36,0.3)]"
                    : "bg-white/[0.06] border border-amber-300/35 text-amber-200 hover:bg-amber-400/15"
                  : isSelected
                  ? "bg-gradient-to-r from-[#00B37E] to-[#34D399] text-[#02140e] shadow-[0_6px_22px_rgba(16,185,129,0.32)]"
                  : "bg-white/[0.06] border border-emerald-300/35 text-emerald-200 hover:bg-emerald-400/15";

              const accentText =
                item.accent === "sky"
                  ? "text-sky-300"
                  : item.accent === "amber"
                  ? "text-amber-300"
                  : "text-emerald-300";

              return (
                <ScrollReveal key={item.id} delay={idx * 80} className="h-full">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setSelectedId(item.id);
                    }}
                    className={`flex flex-col justify-between h-full rounded-2xl border p-6 transition-all duration-300 cursor-pointer hover:-translate-y-1 ${
                      isSelected ? activeCardStyles : idleCardStyles
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-5">
                        <RuangLogo id={item.id} />
                        <span
                          className={`shrink-0 text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-md border ${
                            isSelected
                              ? "border-white/25 bg-white/10 text-white"
                              : "border-white/10 bg-white/[0.04] text-white/60"
                          }`}
                        >
                          {q ? (isFull ? "Ditutup" : hasQuota ? `Sisa ${q.remaining}` : "Buka") : isSelected ? "Dipilih" : "Pilih"}
                        </span>
                      </div>

                      <p className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${accentText}`}>
                        {item.badgeText}
                      </p>
                      <h2 className="text-xl font-bold text-white mb-1">
                        {item.title}
                      </h2>
                      <p className="text-xs font-medium text-white/55 mb-3">
                        {item.subtitle}
                      </p>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.09] text-white/80"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7">
                      <Link
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        className={`flex items-center justify-center w-full py-3 rounded-xl text-sm font-bold transition-all duration-200 active:scale-[0.98] ${btnStyles}`}
                      >
                        {item.ctaLabel}
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* SLIDER POSTER 5 SLIDE (DENGAN ANIMASI OTOMATIS JIKA BELUM UPLOAD GAMBAR) */}
        <ScrollReveal>
          <section id="poster" className="mb-16 sm:mb-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300 mb-1">
                  Showcase Poster · 5 Slide
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Poster &amp; Program Pilihan
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Slide sebelumnya"
                  onClick={() =>
                    setActiveSlide((prev) => (prev - 1 + POSTER_SLIDES.length) % POSTER_SLIDES.length)
                  }
                  className="h-10 w-10 rounded-xl border border-white/15 bg-white/[0.04] hover:border-amber-300/60 hover:bg-amber-400/10 text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  &larr;
                </button>
                <span className="text-xs font-bold tabular-nums text-white/75 px-2">
                  0{activeSlide + 1} / 0{POSTER_SLIDES.length}
                </span>
                <button
                  type="button"
                  aria-label="Slide berikutnya"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % POSTER_SLIDES.length)}
                  className="h-10 w-10 rounded-xl border border-white/15 bg-white/[0.04] hover:border-emerald-300/60 hover:bg-emerald-400/10 text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  &rarr;
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-white/[0.12] bg-gradient-to-br from-[#121815]/95 via-[#0d1210]/95 to-[#16130d]/95 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              <div key={currentSlide.id} className="grid grid-cols-1 md:grid-cols-12 animate-fade-in">
                {/* Area Poster / Animasi */}
                <div className="md:col-span-5 aspect-[4/5] md:aspect-auto md:min-h-[380px] relative border-b md:border-b-0 md:border-r border-white/[0.09]">
                  {currentSlide.imageUrl ? (
                    <img
                      src={currentSlide.imageUrl}
                      alt={currentSlide.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <AnimatedPosterFallback slide={currentSlide} />
                  )}
                </div>

                {/* Area Informasi Slide */}
                <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                  <div>
                    <span
                      className={`inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border mb-4 ${
                        currentSlide.accent === "sky"
                          ? "bg-sky-400/10 border-sky-300/35 text-sky-200"
                          : currentSlide.accent === "amber"
                          ? "bg-amber-400/10 border-amber-300/35 text-amber-200"
                          : "bg-emerald-400/10 border-emerald-300/35 text-emerald-200"
                      }`}
                    >
                      Slide 0{activeSlide + 1} · {currentSlide.tag}
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-3">
                      {currentSlide.title}
                    </h3>
                    <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-lg">
                      {currentSlide.subtitle}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3 text-xs text-white/75">
                      <span className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10">
                        {currentSlide.date}
                      </span>
                      <span className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10">
                        {currentSlide.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <Link
                      href={currentSlide.href}
                      className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-[#00B37E] to-[#34D399] hover:brightness-110 text-[#02140e] text-sm font-bold transition-all shadow-[0_8px_24px_rgba(16,185,129,0.28)] active:scale-[0.98]"
                    >
                      Lihat Detail Program &rarr;
                    </Link>

                    {/* Dot Indicators 5 Slide */}
                    <div className="flex items-center gap-2">
                      {POSTER_SLIDES.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          aria-label={`Buka slide ${idx + 1}`}
                          onClick={() => setActiveSlide(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === activeSlide
                              ? "w-8 bg-gradient-to-r from-emerald-400 to-amber-300"
                              : "w-2 bg-white/25 hover:bg-white/50"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* TRACTION (IKON BERDIMENSI + COUNT-UP LAMBAT SETIAP KALI DI-SCROLL) */}
        <section ref={statsRef} className="mb-16 sm:mb-20">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {TRACTION_STATS.map((stat) => {
              const valueColor =
                stat.accent === "sky"
                  ? "text-sky-300"
                  : stat.accent === "amber"
                  ? "text-amber-300"
                  : "text-emerald-300";

              return (
                <div
                  key={stat.id}
                  className="group rounded-2xl border border-white/[0.11] bg-gradient-to-b from-[#131916]/90 to-[#0b100e]/90 hover:border-white/30 px-5 py-6 transition-all duration-300 hover:-translate-y-1 shadow-[0_12px_30px_rgba(0,0,0,0.3)]"
                >
                  <TractionBadgeIcon id={stat.id} accent={stat.accent} />
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-4">
                    <CountUpNumber
                      target={stat.target}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      active={statsVisible}
                      triggerKey={statsTrigger}
                    />
                  </p>
                  <p className={`text-xs font-bold mt-1 ${valueColor}`}>
                    {stat.label}
                  </p>
                  <p className="text-[11px] text-white/50 mt-0.5">{stat.sub}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* KOLABORASI KAMI */}
        <ScrollReveal>
          <section id="kolaborasi" className="mb-16 sm:mb-20">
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
                href={waUrl("Halo Admin Grow Bareng, saya tertarik untuk berkolaborasi dengan Grow Bareng.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-xl bg-gradient-to-r from-[#00B37E]/15 to-amber-400/15 border border-emerald-400/35 text-xs font-bold text-emerald-200 hover:border-amber-300/60 hover:text-white transition-all shrink-0"
              >
                Ajak Kolaborasi &rarr;
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KOLABORASI_PARTNERS.map((partner) => (
                <div
                  key={partner}
                  className="flex items-center justify-center text-center rounded-xl border border-white/[0.11] bg-gradient-to-b from-[#131916]/85 to-[#0b100e]/85 hover:border-emerald-300/40 px-4 py-5 text-xs sm:text-sm font-semibold text-white/80 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  {partner}
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* OPEN VOLUNTEER, WHATSAPP ADMIN & GRUP KOMUNITAS GROW BARENG */}
        <ScrollReveal>
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
            <Link
              href="/volunteer"
              className="group rounded-2xl border border-white/[0.12] bg-gradient-to-br from-[#1b170e]/90 to-[#0c100e]/90 hover:border-amber-300/60 p-5 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400/25 to-amber-500/5 border border-amber-300/40 text-amber-300 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.418 0-8 2.239-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.761-3.582-5-8-5Z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    Open Volunteer · Ditutup
                  </span>
                  <p className="text-sm font-bold text-white mt-1">Info Divisi &amp; Waitlist</p>
                </div>
              </div>
              <span className="text-xs font-bold text-amber-200/80 group-hover:text-amber-200 mt-4">
                Buka halaman &rarr;
              </span>
            </Link>

            <a
              href={waUrl("Halo Admin Grow Bareng, saya ingin bertanya tentang program & jadwal kegiatan terdekat.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/[0.12] bg-gradient-to-br from-[#0e1d17]/90 to-[#0c100e]/90 hover:border-emerald-300/60 p-5 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400/25 to-emerald-500/5 border border-emerald-300/40 text-emerald-300 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.37-.15-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    WhatsApp Admin
                  </span>
                  <p className="text-sm font-bold text-white mt-1">Tanya Admin Grow Bareng</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-200/80 group-hover:text-emerald-200 mt-4">
                Chat sekarang &rarr;
              </span>
            </a>

            <a
              href={WA_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/[0.12] bg-gradient-to-br from-[#0e1920]/90 to-[#0c100e]/90 hover:border-sky-300/60 p-5 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400/25 to-sky-500/5 border border-sky-300/40 text-sky-300 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-8 1a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm8 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4ZM8 14c-2.33 0-7 1.17-7 3.5V20h5v-2c0-1.48.78-2.77 2.09-3.79A9.2 9.2 0 0 0 8 14Z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                    Event Grow Bareng
                  </span>
                  <p className="text-sm font-bold text-white mt-1">Gabung Grup Komunitas</p>
                </div>
              </div>
              <span className="text-xs font-bold text-sky-200/80 group-hover:text-sky-200 mt-4">
                Gabung sekarang &rarr;
              </span>
            </a>
          </section>
        </ScrollReveal>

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

      {/* MODAL SEJARAH GROW BARENG (2021 - 2027) */}
      {historyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setHistoryOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-gradient-to-b from-[#121915] to-[#0a0f0d] p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  Journey
                </p>
                <h2 className="text-2xl font-extrabold text-white mt-1">
                  Sejarah Grow Bareng (2021–2027)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="text-xs font-bold px-3.5 py-1.5 rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-white/35 cursor-pointer"
              >
                Tutup
              </button>
            </div>

            <div className="space-y-4 border-l border-white/15 pl-5">
              {JOURNEY_ITEMS.map((item) => (
                <div key={item.year} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    {item.year}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-0.5">{item.title}</h3>
                  <p className="text-xs text-white/68 mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
