"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

const IG_URL = "https://instagram.com/grow.bareng";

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
      "Ruang hangat untuk konsisten membaca setiap pagi lewat 30 Day Morning Reading Challenge atau rehat sejenak dari layar di sesi Digital Detox.",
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
      "Lari santai tanpa tekanan kecepatan sekaligus membangun relasi baru lewat Running & Networking serta perjalanan alam Back to Nature.",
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
      "Perayaan tahunan untuk berhenti overthinking dan akhirnya berani mengambil langkah pertama bersama ribuan anak muda lainnya.",
    ctaLabel: "Lihat Festival",
    href: "/berani-mulai-festival",
    accent: "amber",
    badgeText: "FESTIVAL 2027",
    highlights: ["Talks & Insight", "Community Stage", "Expo & Activity"],
  },
];

type PosterPhotoSlide = {
  id: string;
  label: string;
  caption: string;
  imageUrl: string;
};

type PosterCollection = {
  id: string;
  ip: "bbc" | "hm" | "bmf" | "talks";
  tag: string;
  title: string;
  summary: string;
  fullDescription: string;
  date: string;
  location: string;
  ctaLabel: string;
  ctaHref: string;
  accent: AccentKey;
  slides: PosterPhotoSlide[];
};

const POSTER_COLLECTIONS: PosterCollection[] = [
  {
    id: "talks",
    ip: "talks",
    tag: "Grow Bareng Talks",
    title: "Belajar Bareng Talks",
    summary: "Sesi diskusi, bedah perspektif, dan insight bersama praktisi inspiratif.",
    fullDescription:
      "Belajar Bareng Talks hadir sebagai ruang bertukar pikiran yang santai namun mendalam. Mulai dari karier, kebiasaan harian, kesehatan mental, hingga keberanian mengambil langkah pertama bersama pembicara pilihan.",
    date: "Segera Hadir · 2027",
    location: "Online & Offline Session",
    ctaLabel: "Lihat Info Festival & Talks",
    ctaHref: "/berani-mulai-festival",
    accent: "amber",
    slides: [
      { id: "t-1", label: "Poster Utama", caption: "Teaser Belajar Bareng Talks 2027", imageUrl: "" },
      { id: "t-2", label: "Slide 02", caption: "Topik pembahasan & highlight sesi", imageUrl: "" },
      { id: "t-3", label: "Slide 03", caption: "Profil pembicara & moderator", imageUrl: "" },
      { id: "t-4", label: "Slide 04", caption: "Rundown & lokasi kegiatan", imageUrl: "" },
      { id: "t-5", label: "Slide 05", caption: "Benefit peserta & informasi pendaftaran", imageUrl: "" },
    ],
  },
  {
    id: "bbc-reading",
    ip: "bbc",
    tag: "Baca Bareng Club",
    title: "30-Day Morning Reading",
    summary: "Bangun habit membaca buku dan bangun pagi setiap pukul 05.00 WIB.",
    fullDescription:
      "Program bulanan untuk membantu kamu konsisten membaca buku tanpa merasa sendirian. Setiap pagi kita hadir bersama, membaca dalam suasana tenang, lalu berbagi insight singkat untuk menjaga ritme bertumbuh.",
    date: "Batch Bulanan · 05.00 WIB",
    location: "Live Online Community",
    ctaLabel: "Daftar Baca Bareng Club",
    ctaHref: "/baca-bareng-club",
    accent: "sky",
    slides: [
      { id: "br-1", label: "Poster Utama", caption: "30-Day Morning Reading Challenge", imageUrl: "" },
      { id: "br-2", label: "Slide 02", caption: "Jadwal rutin baca pagi 05.00 WIB", imageUrl: "" },
      { id: "br-3", label: "Slide 03", caption: "Aturan main & sistem check-in", imageUrl: "" },
      { id: "br-4", label: "Slide 04", caption: "Manfaat bergabung bersama circle baca", imageUrl: "" },
      { id: "br-5", label: "Slide 05", caption: "Panduan pendaftaran batch berikutnya", imageUrl: "" },
    ],
  },
  {
    id: "bbc-detox",
    ip: "bbc",
    tag: "Baca Bareng Club",
    title: "Digital Detox Offline",
    summary: "Rehat dari layar, membaca buku bareng, dan berdiskusi tatap muka.",
    fullDescription:
      "Sesi akhir pekan untuk meletakkan ponsel sejenak. Kita berkumpul di ruang terbuka hijau, membaca buku favorit masing-masing, journaling, dan berdiskusi hangat bersama teman baru.",
    date: "Weekend Session",
    location: "Taman Suropati, Jakarta Pusat",
    ctaLabel: "Daftar Digital Detox",
    ctaHref: "/baca-bareng-club",
    accent: "sky",
    slides: [
      { id: "bd-1", label: "Poster Utama", caption: "Digital Detox Offline Session", imageUrl: "" },
      { id: "bd-2", label: "Slide 02", caption: "Agenda & alur kegiatan santai", imageUrl: "" },
      { id: "bd-3", label: "Slide 03", caption: "Perlengkapan yang disarankan", imageUrl: "" },
      { id: "bd-4", label: "Slide 04", caption: "Titik kumpul & akses lokasi", imageUrl: "" },
      { id: "bd-5", label: "Slide 05", caption: "Dokumentasi suasana sesi sebelumnya", imageUrl: "" },
    ],
  },
  {
    id: "hm-activities",
    ip: "hm",
    tag: "Hours & Miles",
    title: "Running & Back to Nature",
    summary: "Lari santai pemula friendly serta eksplorasi alam bareng circle baru.",
    fullDescription:
      "Hours & Miles menggabungkan olahraga ringan dengan suasana sosial yang hangat. Pilih lari santai di kawasan GBK untuk memperluas koneksi atau trip alam terkurasi untuk mengisi ulang energi.",
    date: "Jadwal Terkurasi",
    location: "GBK Jakarta & Pamijahan, Bogor",
    ctaLabel: "Daftar Hours & Miles",
    ctaHref: "/hours-and-miles",
    accent: "emerald",
    slides: [
      { id: "hm-1", label: "Poster Utama", caption: "Hours & Miles Running & Networking", imageUrl: "" },
      { id: "hm-2", label: "Slide 02", caption: "Rute lari santai easy pace", imageUrl: "" },
      { id: "hm-3", label: "Slide 03", caption: "Back to Nature: Escape to Nature", imageUrl: "" },
      { id: "hm-4", label: "Slide 04", caption: "Fasilitas & keamanan kegiatan", imageUrl: "" },
      { id: "hm-5", label: "Slide 05", caption: "Informasi kuota & pendaftaran", imageUrl: "" },
    ],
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
  progress: number;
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
    progress: 92,
  },
  {
    id: "members",
    prefix: ">",
    target: 8,
    suffix: "K",
    label: "Active Members",
    sub: "Telegram & WhatsApp",
    accent: "sky",
    progress: 82,
  },
  {
    id: "posts",
    prefix: ">",
    target: 1,
    suffix: "K",
    label: "Posts",
    sub: "Konten konsisten",
    accent: "amber",
    progress: 76,
  },
  {
    id: "volunteer",
    target: 100,
    suffix: "+",
    label: "Volunteer Alumni",
    sub: "Tim berdedikasi",
    accent: "emerald",
    progress: 88,
  },
  {
    id: "rating",
    target: 4.8,
    decimals: 1,
    suffix: "/5",
    label: "Satisfaction",
    sub: "Rating peserta",
    accent: "amber",
    progress: 96,
  },
];

const JOURNEY_ITEMS = [
  {
    year: "Des 2021",
    title: "TikTok Personal Account",
    desc: "Langkah awal berbagi cerita & insight self-development secara konsisten.",
    tint: "from-emerald-50 to-teal-50/70 border-emerald-200/80",
    badge: "bg-emerald-100 text-emerald-700",
  },
  {
    year: "Jan 2022",
    title: "Telegram Communities",
    desc: "Ruang kumpul pertama bagi anak muda yang ingin bertumbuh bareng.",
    tint: "from-sky-50 to-cyan-50/70 border-sky-200/80",
    badge: "bg-sky-100 text-sky-700",
  },
  {
    year: "Mar 2022",
    title: "Build Grow Bareng",
    desc: "Resmi hadir sebagai platform pengembangan diri #BeraniMulaiLagi.",
    tint: "from-amber-50 to-orange-50/70 border-amber-200/80",
    badge: "bg-amber-100 text-amber-700",
  },
  {
    year: "Feb 2024",
    title: "10.000 Followers Instagram",
    desc: "Ekosistem berkembang pesat secara organik melalui konten yang relate.",
    tint: "from-teal-50 to-emerald-50/70 border-teal-200/80",
    badge: "bg-teal-100 text-teal-700",
  },
  {
    year: "Des 2025",
    title: "Kolaborasi & Offline Activity",
    desc: "Menjalankan kampanye kolaborasi brand dan aktivitas tatap muka.",
    tint: "from-sky-50 to-indigo-50/70 border-sky-200/80",
    badge: "bg-sky-100 text-sky-700",
  },
  {
    year: "Saat Ini",
    title: "Ekosistem & Subscription",
    desc: "30 Days Challenge bulanan, 100+ alumni volunteer, rating kepuasan 4.8/5.",
    tint: "from-emerald-50 to-lime-50/70 border-emerald-200/80",
    badge: "bg-emerald-100 text-emerald-700",
  },
  {
    year: "2027",
    title: "Ekspansi & Festival",
    desc: "Hadir di Bandung & Yogyakarta, menyelenggarakan festival sendiri, dan berkembang menjadi social media agency.",
    tint: "from-amber-50 to-rose-50/70 border-amber-200/80",
    badge: "bg-amber-100 text-amber-700",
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

function PosterPlaceholderVisual({
  ip,
  accent,
  label,
}: {
  ip: PosterCollection["ip"];
  accent: AccentKey;
  label?: string;
}) {
  const ringColor =
    accent === "sky"
      ? "border-sky-400/40"
      : accent === "amber"
      ? "border-amber-400/45"
      : "border-emerald-400/40";

  const bgGradient =
    accent === "sky"
      ? "from-sky-100/95 via-cyan-50 to-indigo-50/85"
      : accent === "amber"
      ? "from-amber-100/90 via-orange-50 to-rose-50/80"
      : "from-emerald-100/90 via-teal-50 to-lime-50/80";

  const badgeClass =
    accent === "sky"
      ? "border-sky-200 bg-white/90 text-sky-700"
      : accent === "amber"
      ? "border-amber-200 bg-white/90 text-amber-700"
      : "border-emerald-200 bg-white/90 text-emerald-700";

  const dotClass =
    accent === "sky"
      ? "bg-sky-500"
      : accent === "amber"
      ? "bg-amber-500"
      : "bg-emerald-500";

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${bgGradient} p-6 text-center`}
    >
      <div className="animate-glow-a absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/60 blur-2xl" />
      <div className="animate-glow-b absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-white/50 blur-2xl" />
      <div className={`animate-spin-slow absolute w-48 h-48 rounded-full border border-dashed ${ringColor}`} />
      <div className={`absolute w-32 h-32 rounded-full border ${ringColor}`} />

      <div className="relative z-10 flex flex-col items-center">
        {ip === "bbc" && (
          <div className="scale-[1.05] mb-3 [&>*]:max-h-12 [&>*]:w-auto">
            <BacaBarengLogo size="md" />
          </div>
        )}
        {ip === "hm" && (
          <div className="scale-[1.2] mb-3 [&>*]:max-h-12 [&>*]:w-auto">
            <HoursAndMilesLogo size="md" />
          </div>
        )}
        {ip === "bmf" && (
          <div className="scale-[1.2] mb-3 [&>*]:max-h-12 [&>*]:w-auto">
            <BeraniMulaiLogo size="md" />
          </div>
        )}
        {ip === "talks" && (
          <div className="flex flex-col items-center mb-3">
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-amber-700">
              Belajar Bareng
            </span>
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-slate-600 mt-1">
              Talks
            </span>
          </div>
        )}

        <span
          className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full border shadow-sm ${badgeClass}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${dotClass} animate-pulse`} />
          Segera Hadir
        </span>
        {label && (
          <p className="text-[11px] text-slate-600 mt-2 font-medium">{label}</p>
        )}
      </div>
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
    const duration = 2000;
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
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  const [quotas, setQuotas] = useState<Record<string, QuotaInfo>>({});
  const [selectedId, setSelectedId] = useState<RuangTumbuh["id"]>("hm");
  const [activeCollection, setActiveCollection] = useState<PosterCollection | null>(null);
  const [modalSlideIndex, setModalSlideIndex] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const [statsTrigger, setStatsTrigger] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);

  const statsRef = useRef<HTMLDivElement | null>(null);
  const journeyScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(height > 0 ? Math.min(100, Math.max(0, (top / height) * 100)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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

  function openPosterModal(collection: PosterCollection) {
    setActiveCollection(collection);
    setModalSlideIndex(0);
  }

  function slideJourney(direction: "prev" | "next") {
    const el = journeyScrollRef.current;
    if (!el) return;
    const amount = 320;
    el.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  }

  return (
    <div
      className="relative min-h-screen bg-[#FFFFFF] text-slate-900 antialiased overflow-x-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[3px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-sky-400 to-amber-400 transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      <style jsx>{`
        @keyframes glowDriftA {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(3%, -2%, 0) scale(1.06); }
        }
        @keyframes glowDriftB {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-3%, 2%, 0) scale(1.05); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.45; transform: scale(0.95); }
          50% { opacity: 0.85; transform: scale(1.08); }
        }
        @keyframes fadeSlideIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-glow-a { animation: glowDriftA 18s ease-in-out infinite; }
        .animate-glow-b { animation: glowDriftB 22s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 28s linear infinite; }
        .animate-pulse-glow { animation: pulseGlow 4s ease-in-out infinite; }
        .animate-fade-in { animation: fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .btn-shine {
          position: relative;
          overflow: hidden;
        }
        .btn-shine::after {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 60%;
          height: 100%;
          background: linear-gradient(
            120deg,
            transparent,
            rgba(255, 255, 255, 0.45),
            transparent
          );
          transition: left 0.6s ease;
        }
        .btn-shine:hover::after {
          left: 140%;
        }
      `}</style>

      {/* ==================== LATAR BELAKANG SUPER CERAH, SOFT & FRESH ==================== */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 85% 55% at 10% -5%, rgba(167,243,208,0.48) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 92% 8%, rgba(186,230,253,0.48) 0%, transparent 62%), radial-gradient(ellipse 65% 45% at 50% 92%, rgba(254,240,138,0.40) 0%, transparent 65%), linear-gradient(180deg, #F8FFFC 0%, #FFFFFF 45%, #F8FBFF 100%)",
          }}
        />
        <div
          className="animate-glow-a absolute -top-24 left-[12%] h-[420px] w-[420px] rounded-full opacity-45 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(110,231,183,0.5) 0%, transparent 70%)" }}
        />
        <div
          className="animate-glow-b absolute top-[18%] right-[6%] h-[380px] w-[380px] rounded-full opacity-45 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(125,211,252,0.5) 0%, transparent 70%)" }}
        />
      </div>

      {/* ==================== KONTEN UTAMA ==================== */}
      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-16">
        {/* HERO SINGKAT */}
        <section className="mb-12 sm:mb-14 animate-fade-in">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/95 border border-emerald-200/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700 shadow-sm mb-3">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Sejak Des 2021 · #BeraniMulaiLagi
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-slate-900 leading-[1.12]">
              Tiga Ruang Tumbuh
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Platform pengembangan diri yang hangat untuk anak muda Indonesia. Mulai dari membangun kebiasaan baik, bergerak bersama, hingga berani mengambil langkah pertama.
            </p>
          </div>
        </section>

        {/* TIGA RUANG TUMBUH */}
        <section id="ruang-tumbuh" className="mb-16">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
              Pilih Ruang Tumbuh
            </p>
            <span className="text-[11px] text-slate-400">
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
                  ? "border-sky-300 bg-gradient-to-br from-sky-50/95 via-white to-cyan-50/50 shadow-[0_14px_34px_rgba(56,189,248,0.16)]"
                  : item.accent === "amber"
                  ? "border-amber-300 bg-gradient-to-br from-amber-50/95 via-white to-orange-50/50 shadow-[0_14px_34px_rgba(251,191,36,0.18)]"
                  : "border-emerald-300 bg-gradient-to-br from-emerald-50/95 via-white to-teal-50/50 shadow-[0_14px_34px_rgba(16,185,129,0.16)]";

              const idleCardStyles =
                "border-slate-200/80 bg-white/95 hover:border-slate-300 shadow-[0_6px_22px_rgba(15,23,42,0.04)]";

              const btnStyles =
                item.accent === "sky"
                  ? isSelected
                    ? "bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-md shadow-sky-200/80"
                    : "bg-sky-50 border border-sky-200 text-sky-700 hover:bg-sky-100"
                  : item.accent === "amber"
                  ? isSelected
                    ? "bg-gradient-to-r from-amber-500 to-orange-400 text-white shadow-md shadow-amber-200/80"
                    : "bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100"
                  : isSelected
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-200/80"
                  : "bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100";

              const accentText =
                item.accent === "sky"
                  ? "text-sky-700"
                  : item.accent === "amber"
                  ? "text-amber-700"
                  : "text-emerald-700";

              return (
                <ScrollReveal key={item.id} delay={idx * 70} className="h-full">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setSelectedId(item.id);
                    }}
                    className={`flex flex-col justify-between h-full rounded-3xl border p-6 transition-all duration-300 cursor-pointer hover:-translate-y-1 ${
                      isSelected ? activeCardStyles : idleCardStyles
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-5">
                        <RuangLogo id={item.id} />
                        <span
                          className={`shrink-0 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                            isSelected
                              ? "border-emerald-200 bg-white text-slate-800 shadow-sm"
                              : "border-slate-200 bg-slate-50 text-slate-500"
                          }`}
                        >
                          {q ? (isFull ? "Ditutup" : hasQuota ? `Sisa ${q.remaining}` : "Buka") : isSelected ? "Dipilih" : "Pilih"}
                        </span>
                      </div>

                      <p className={`text-[10px] font-bold uppercase tracking-[0.14em] mb-1 ${accentText}`}>
                        {item.badgeText}
                      </p>
                      <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-1">
                        {item.title}
                      </h2>
                      <p className="text-xs font-medium text-slate-500 mb-3">
                        {item.subtitle}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white border border-slate-200/80 text-slate-600"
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
                        className={`btn-shine flex items-center justify-center w-full py-3 rounded-2xl text-sm font-bold tracking-tight transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${btnStyles}`}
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

        {/* POSTER & PROGRAM PILIHAN (1 SAMPUL -> KLIK BUKA MODAL 5 SLIDE FOTO 4:5) */}
        <ScrollReveal>
          <section id="poster" className="mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600 mb-1">
                  Poster &amp; Program
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-slate-900">
                  Galeri Poster Kegiatan
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                Klik poster untuk melihat slide 1 sampai 5 &amp; detail program
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {POSTER_COLLECTIONS.map((col) => {
                const cover = col.slides[0];
                const hoverBorder =
                  col.accent === "sky"
                    ? "hover:border-sky-300"
                    : col.accent === "amber"
                    ? "hover:border-amber-300"
                    : "hover:border-emerald-300";

                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => openPosterModal(col)}
                    className={`group text-left flex flex-col rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-[0_6px_22px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)] cursor-pointer ${hoverBorder}`}
                  >
                    <div className="relative aspect-[4/5] w-full border-b border-slate-100 overflow-hidden">
                      {cover.imageUrl ? (
                        <img
                          src={cover.imageUrl}
                          alt={col.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <PosterPlaceholderVisual ip={col.ip} accent={col.accent} />
                      )}
                      <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-white text-slate-700 shadow-sm">
                        5 Slide
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        {col.tag}
                      </p>
                      <h3 className="text-sm font-bold text-slate-900 mt-0.5 line-clamp-1">
                        {col.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {col.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </ScrollReveal>

        {/* TRACTION / JUMLAH FOLLOWERS (ANIMASI KREATIF) */}
        <section ref={statsRef} className="mb-16">
          <div className="mb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700 mb-1">
              Dampak &amp; Pertumbuhan
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-slate-900">
              Bertumbuh Bersama Komunitas
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {TRACTION_STATS.map((stat) => {
              const orbClass =
                stat.accent === "sky"
                  ? "from-sky-300/60 to-cyan-200/40"
                  : stat.accent === "amber"
                  ? "from-amber-200/70 to-orange-200/40"
                  : "from-emerald-300/60 to-teal-200/40";

              const barClass =
                stat.accent === "sky"
                  ? "from-sky-400 to-cyan-500"
                  : stat.accent === "amber"
                  ? "from-amber-400 to-orange-400"
                  : "from-emerald-400 to-teal-500";

              const dotClass =
                stat.accent === "sky"
                  ? "bg-sky-500"
                  : stat.accent === "amber"
                  ? "bg-amber-500"
                  : "bg-emerald-500";

              return (
                <div
                  key={stat.id}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 p-5 shadow-[0_6px_22px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)]"
                >
                  <div
                    className={`pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-br ${orbClass} blur-xl animate-pulse-glow`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`h-2 w-2 rounded-full ${dotClass} animate-pulse`} />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {stat.label}
                      </span>
                    </div>

                    <p className="text-3xl font-extrabold tracking-tight text-slate-900">
                      <CountUpNumber
                        target={stat.target}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        decimals={stat.decimals}
                        active={statsVisible}
                        triggerKey={statsTrigger}
                      />
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">{stat.sub}</p>

                    <div className="mt-4 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${barClass} transition-all duration-1000 ease-out`}
                        style={{ width: statsVisible ? `${stat.progress}%` : "8%" }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SEJARAH GROW BARENG — SLIDER LANGSUNG DI BERANDA (TANPA MODAL / POPUP) */}
        <ScrollReveal>
          <section id="sejarah" className="mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-700 mb-1">
                  Perjalanan Kami
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-slate-900">
                  Jejak Grow Bareng (2021–2027)
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Geser ke samping untuk melihat perjalanan kami dari awal hingga 2027.
                </p>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => slideJourney("prev")}
                  className="btn-shine px-4 py-2 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 shadow-sm transition-all active:scale-95 cursor-pointer"
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => slideJourney("next")}
                  className="btn-shine px-4 py-2 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 shadow-sm transition-all active:scale-95 cursor-pointer"
                >
                  Berikutnya
                </button>
              </div>
            </div>

            <div
              ref={journeyScrollRef}
              className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory no-scrollbar"
            >
              {JOURNEY_ITEMS.map((item) => (
                <article
                  key={item.year}
                  className={`snap-start shrink-0 w-[260px] sm:w-[290px] rounded-3xl border bg-gradient-to-br ${item.tint} p-5 shadow-[0_6px_20px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)]`}
                >
                  <span
                    className={`inline-block text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${item.badge}`}
                  >
                    {item.year}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* KOLABORASI KAMI */}
        <ScrollReveal>
          <section id="kolaborasi" className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600 mb-1">
                  Kolaborasi
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-slate-900">
                  Kolaborasi Kami
                </h2>
              </div>
              <Link
                href="/volunteer"
                className="text-xs font-semibold text-slate-600 hover:text-emerald-700 transition-colors"
              >
                Info Volunteer (Ditutup)
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KOLABORASI_PARTNERS.map((partner) => (
                <div
                  key={partner}
                  className="flex items-center justify-center text-center rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3.5 text-xs sm:text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:text-emerald-700"
                >
                  {partner}
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* FOOTER */}
        <footer className="pt-8 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Grow Bareng. All rights reserved.</p>
          <div className="flex items-center gap-5 flex-wrap justify-center">
            <Link href="/baca-bareng-club" className="hover:text-emerald-700 transition-colors">
              Baca Bareng Club
            </Link>
            <Link href="/hours-and-miles" className="hover:text-emerald-700 transition-colors">
              Hours &amp; Miles
            </Link>
            <Link href="/berani-mulai-festival" className="hover:text-emerald-700 transition-colors">
              Berani Mulai Festival
            </Link>
            <Link href="/volunteer" className="hover:text-emerald-700 transition-colors">
              Volunteer
            </Link>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-700 transition-colors"
            >
              Instagram
            </a>
          </div>
        </footer>
      </main>

      {/* MODAL DETAIL POSTER (SLIDE 1–5, TANPA PANAH) */}
      {activeCollection && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-sm p-4"
          onClick={() => setActiveCollection(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  {activeCollection.slides[modalSlideIndex].imageUrl ? (
                    <img
                      src={activeCollection.slides[modalSlideIndex].imageUrl}
                      alt={activeCollection.slides[modalSlideIndex].caption}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <PosterPlaceholderVisual
                      ip={activeCollection.ip}
                      accent={activeCollection.accent}
                      label={`Slide ${modalSlideIndex + 1} / ${activeCollection.slides.length}`}
                    />
                  )}
                </div>

                {/* Navigasi Slide Bersih Tanpa Panah */}
                <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-slate-200 bg-white">
                  <button
                    type="button"
                    onClick={() =>
                      setModalSlideIndex(
                        (prev) =>
                          (prev - 1 + activeCollection.slides.length) %
                          activeCollection.slides.length
                      )
                    }
                    className="btn-shine text-xs font-semibold px-3.5 py-2 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-emerald-300 transition-all active:scale-95 cursor-pointer"
                  >
                    Sebelumnya
                  </button>

                  <div className="flex items-center gap-1.5">
                    {activeCollection.slides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setModalSlideIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === modalSlideIndex
                            ? "w-6 bg-emerald-500"
                            : "w-2 bg-slate-300 hover:bg-slate-400"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setModalSlideIndex((prev) => (prev + 1) % activeCollection.slides.length)
                    }
                    className="btn-shine text-xs font-semibold px-3.5 py-2 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-emerald-300 transition-all active:scale-95 cursor-pointer"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-3 py-1 rounded-full">
                      {activeCollection.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveCollection(null)}
                      className="text-xs font-semibold px-3.5 py-1.5 rounded-full border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all cursor-pointer"
                    >
                      Tutup
                    </button>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                    {activeCollection.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Slide {modalSlideIndex + 1} dari {activeCollection.slides.length} ·{" "}
                    {activeCollection.slides[modalSlideIndex].caption}
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed mt-5">
                    {activeCollection.fullDescription}
                  </p>

                  <div className="mt-6 space-y-2.5 text-xs border-t border-slate-200 pt-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Jadwal</span>
                      <span className="font-semibold text-slate-800">{activeCollection.date}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Lokasi</span>
                      <span className="font-semibold text-slate-800 text-right">
                        {activeCollection.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href={activeCollection.ctaHref}
                    onClick={() => setActiveCollection(null)}
                    className="btn-shine flex items-center justify-center w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold shadow-md shadow-emerald-200/70 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    {activeCollection.ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
