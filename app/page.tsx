"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

type AccentKey = "sky" | "orange" | "amber";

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
      "Ruang hangat untuk konsisten membaca setiap pagi lewat 30 Day Morning Reading Challenge, rehat di Digital Detox, dan diskusi di Belajar Bareng Talks.",
    ctaLabel: "Buka Baca Bareng",
    href: "/baca-bareng",
    accent: "sky",
    badgeText: "HABIT & LITERASI",
    highlights: [
      "30 Day Reading",
      "Digital Detox",
      "Sharing Session",
      "Belajar Bareng Talks",
    ],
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
    accent: "orange",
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
    summary:
      "Sesi diskusi, bedah perspektif, dan insight bersama praktisi inspiratif.",
    fullDescription:
      "Belajar Bareng Talks hadir sebagai ruang bertukar pikiran yang santai namun mendalam. Mulai dari karier, kebiasaan harian, kesehatan mental, hingga keberanian mengambil langkah pertama bersama pembicara pilihan.",
    date: "Segera Hadir · 2027",
    location: "Online & Offline Session",
    ctaLabel: "Daftar Baca Bareng Club",
    ctaHref: "/baca-bareng",
    accent: "sky",
    slides: [
      {
        id: "t-1",
        label: "Poster Utama",
        caption: "Teaser Belajar Bareng Talks 2027",
        imageUrl: "",
      },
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
    ctaHref: "/30-day-challenge",
    accent: "sky",
    slides: [
      {
        id: "br-1",
        label: "Poster Utama",
        caption: "30-Day Morning Reading Challenge",
        imageUrl: "",
      },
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
    ctaHref: "/digital-detox",
    accent: "sky",
    slides: [
      {
        id: "bd-1",
        label: "Poster Utama",
        caption: "Digital Detox Offline Session",
        imageUrl: "",
      },
    ],
  },
  {
    id: "hm-activities",
    ip: "hm",
    tag: "Hours & Miles",
    title: "Running & Back to Nature",
    summary:
      "Lari santai pemula friendly serta eksplorasi alam bareng circle baru.",
    fullDescription:
      "Hours & Miles menggabungkan olahraga ringan dengan suasana sosial yang hangat. Pilih lari santai di kawasan GBK untuk memperluas koneksi atau trip alam terkurasi untuk mengisi ulang energi.",
    date: "Jadwal Terkurasi",
    location: "GBK Jakarta & Bogor",
    ctaLabel: "Daftar Hours & Miles",
    ctaHref: "/hours-and-miles",
    accent: "orange",
    slides: [
      {
        id: "hm-1",
        label: "Poster Utama",
        caption: "Hours & Miles Running & Networking",
        imageUrl: "",
      },
    ],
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
  chip: string;
  gradient: string;
  watermark: string;
};

const TRACTION_STATS: TractionItem[] = [
  {
    id: "followers",
    prefix: ">",
    target: 45,
    suffix: "K",
    label: "Followers",
    sub: "Aktif di seluruh kanal",
    chip: "Tumbuh Organik",
    gradient: "from-[#065F46] via-[#047857] to-[#0D9488]",
    watermark: "45K",
  },
  {
    id: "members",
    prefix: ">",
    target: 8,
    suffix: "K",
    label: "Active Members",
    sub: "Telegram & WhatsApp",
    chip: "Komunitas Aktif",
    gradient: "from-[#0284C7] via-[#0369A1] to-[#0F766E]",
    watermark: "8K",
  },
  {
    id: "posts",
    prefix: ">",
    target: 1,
    suffix: "K",
    label: "Posts",
    sub: "Konten konsisten",
    chip: "Edukasi Rutin",
    gradient: "from-[#059669] via-[#0F766E] to-[#047857]",
    watermark: "1K",
  },
  {
    id: "volunteer",
    target: 100,
    suffix: "+",
    label: "Volunteer Alumni",
    sub: "Tim berdedikasi",
    chip: "Lintas Kota",
    gradient: "from-[#064E3B] via-[#065F46] to-[#0D9488]",
    watermark: "100+",
  },
  {
    id: "rating",
    target: 4.8,
    decimals: 1,
    suffix: "/5",
    label: "Satisfaction",
    sub: "Rating peserta",
    chip: "Sangat Puas",
    gradient: "from-[#EA580C] via-[#F97316] to-[#F59E0B]",
    watermark: "4.8",
  },
];

const JOURNEY_ITEMS = [
  {
    year: "Des 2021",
    title: "TikTok Personal Account",
    desc: "Langkah awal berbagi cerita & insight self-development secara konsisten.",
    tint: "from-[#E1F7EB] to-[#EFFCF6] border-emerald-300",
    activeBorder: "border-[#059669] shadow-[0_12px_26px_rgba(5,150,105,0.18)]",
    badge: "bg-[#065F46] text-white",
  },
  {
    year: "Jan 2022",
    title: "Telegram Communities",
    desc: "Ruang kumpul pertama bagi anak muda yang ingin bertumbuh bareng.",
    tint: "from-[#E6F4FE] to-[#F0F9FF] border-sky-300",
    activeBorder: "border-[#0284C7] shadow-[0_12px_26px_rgba(2,132,199,0.18)]",
    badge: "bg-[#075985] text-white",
  },
  {
    year: "Mar 2022",
    title: "Build Grow Bareng",
    desc: "Resmi hadir sebagai platform pengembangan diri #BeraniMulaiLagi.",
    tint: "from-[#FFF1E6] to-[#FFF7ED] border-orange-300",
    activeBorder: "border-[#EA580C] shadow-[0_12px_26px_rgba(234,88,12,0.18)]",
    badge: "bg-[#EA580C] text-white",
  },
  {
    year: "Feb 2024",
    title: "10.000 Followers Instagram",
    desc: "Ekosistem berkembang pesat secara organik melalui konten yang relate.",
    tint: "from-[#E0F7F4] to-[#ECFDF5] border-teal-300",
    activeBorder: "border-[#0D9488] shadow-[0_12px_26px_rgba(13,148,136,0.18)]",
    badge: "bg-[#0F766E] text-white",
  },
  {
    year: "Des 2025",
    title: "Kolaborasi & Offline Activity",
    desc: "Menjalankan kampanye kolaborasi brand dan aktivitas tatap muka.",
    tint: "from-[#E6F4FE] to-[#ECFDF5] border-sky-300",
    activeBorder: "border-[#0284C7] shadow-[0_12px_26px_rgba(2,132,199,0.18)]",
    badge: "bg-[#0369A1] text-white",
  },
  {
    year: "Saat Ini",
    title: "Ekosistem & Subscription",
    desc: "30 Days Challenge bulanan, 100+ alumni volunteer, rating kepuasan 4.8/5.",
    tint: "from-[#D7F5E5] to-[#ECFDF5] border-emerald-400",
    activeBorder: "border-[#047857] shadow-[0_12px_26px_rgba(4,120,87,0.2)]",
    badge: "bg-[#064E3B] text-white",
  },
  {
    year: "2027",
    title: "Ekspansi & Festival",
    desc: "Hadir di Bandung & Yogyakarta, menyelenggarakan festival sendiri, dan berkembang menjadi social media agency.",
    tint: "from-[#FDEFC7] to-[#FFFBEB] border-amber-400",
    activeBorder: "border-[#B45309] shadow-[0_12px_26px_rgba(180,83,9,0.18)]",
    badge: "bg-[#92400E] text-white",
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
      <div className="h-14 w-[190px] flex items-center justify-start overflow-visible">
        <div className="origin-left scale-[1.08] flex items-center [&>*]:max-h-13 [&>*]:w-auto [&>*]:object-contain">
          <BacaBarengLogo size="md" />
        </div>
      </div>
    );
  }
  if (id === "hm") {
    return (
      <div className="h-14 w-[190px] flex items-center justify-start overflow-visible">
        <div className="origin-left scale-[1.24] flex items-center [&>*]:max-h-13 [&>*]:w-auto [&>*]:object-contain">
          <HoursAndMilesLogo size="md" />
        </div>
      </div>
    );
  }
  return (
    <div className="h-14 w-[190px] flex items-center justify-start overflow-visible">
      <div className="origin-left scale-[1.24] flex items-center [&>*]:max-h-13 [&>*]:w-auto [&>*]:object-contain">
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
  const isHM = ip === "hm";
  const ringColor = isHM
    ? "border-white/30"
    : accent === "sky"
    ? "border-sky-600/25"
    : "border-amber-600/25";

  const bgGradient = isHM
    ? "from-[#C2410C] via-[#EA580C] to-[#F59E0B]"
    : accent === "sky"
    ? "from-[#BAE6FD] via-[#E0F2FE] to-[#F0F9FF]"
    : "from-[#FDE68A] via-[#FEF3C7] to-[#FFFBEB]";

  const badgeClass = isHM
    ? "bg-white/25 text-white border border-white/35"
    : accent === "sky"
    ? "bg-[#0369A1] text-white"
    : "bg-[#B45309] text-white";

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${bgGradient} p-5 text-center`}
    >
      <div
        className={`animate-spin-slow absolute w-44 h-44 rounded-full border border-dashed ${ringColor}`}
      />
      <div className={`absolute w-28 h-28 rounded-full border ${ringColor}`} />

      <div className="relative z-10 flex flex-col items-center">
        {ip === "bbc" && (
          <div className="scale-[1.04] mb-2.5 [&>*]:max-h-12 [&>*]:w-auto">
            <BacaBarengLogo size="md" />
          </div>
        )}
        {ip === "hm" && (
          <div className="scale-[1.16] mb-2.5 [&>*]:max-h-12 [&>*]:w-auto">
            <HoursAndMilesLogo size="md" />
          </div>
        )}
        {ip === "bmf" && (
          <div className="scale-[1.16] mb-2.5 [&>*]:max-h-12 [&>*]:w-auto">
            <BeraniMulaiLogo size="md" />
          </div>
        )}
        {ip === "talks" && (
          <div className="flex flex-col items-center mb-2.5">
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#0369A1]">
              Belajar Bareng
            </span>
            <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-[#0C4A6E]/80 mt-0.5">
              Talks
            </span>
          </div>
        )}

        <span
          className={`inline-block text-[10px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full shadow-sm ${badgeClass}`}
        >
          Segera Hadir
        </span>
        {label && (
          <p
            className={`text-[11px] mt-1.5 font-semibold ${
              isHM ? "text-white/95" : "text-[#064E3B]/75"
            }`}
          >
            {label}
          </p>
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

export default function HomePage() {
  const [selectedId, setSelectedId] = useState<RuangTumbuh["id"]>("hm");
  const [activeCollection, setActiveCollection] =
    useState<PosterCollection | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [statsTrigger, setStatsTrigger] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [journeyIndex, setJourneyIndex] = useState(0);

  const statsRef = useRef<HTMLDivElement | null>(null);
  const journeyScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(
        height > 0 ? Math.min(100, Math.max(0, (top / height) * 100)) : 0
      );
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

  function slideJourney(direction: "prev" | "next") {
    const el = journeyScrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === "next" ? 320 : -320,
      behavior: "smooth",
    });
  }

  function handleJourneyScroll() {
    const el = journeyScrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setJourneyIndex(0);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    setJourneyIndex(
      Math.min(
        JOURNEY_ITEMS.length - 1,
        Math.max(0, Math.round(ratio * (JOURNEY_ITEMS.length - 1)))
      )
    );
  }

  return (
    <div
      className="relative min-h-screen text-[#062C22] antialiased overflow-x-hidden"
      style={{
        fontFamily: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap");

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes auroraMove1 {
          0%, 100% { transform: translate3d(-10%, -8%, 0) scale(1); }
          50% { transform: translate3d(12%, 10%, 0) scale(1.16); }
        }
        @keyframes auroraMove2 {
          0%, 100% { transform: translate3d(10%, 6%, 0) scale(1.06); }
          50% { transform: translate3d(-12%, -10%, 0) scale(1.18); }
        }
        @keyframes auroraMove3 {
          0%, 100% { transform: translate3d(0%, 12%, 0) scale(0.96); }
          50% { transform: translate3d(8%, -12%, 0) scale(1.14); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes floatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes cardShimmer {
          0% { transform: translateX(-120%) skewX(-18deg); }
          100% { transform: translateX(240%) skewX(-18deg); }
        }
        @keyframes btnShimmer {
          0% { transform: translateX(-140%) skewX(-20deg); }
          100% { transform: translateX(260%) skewX(-20deg); }
        }
        @keyframes orbFloat {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(22px, -28px, 0) scale(1.15); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .bg-grow-animated {
          background: linear-gradient(
            130deg,
            #c7f5dd 0%,
            #a6ebd0 26%,
            #c2eef4 54%,
            #dcf7ea 80%,
            #b8eed9 100%
          );
          background-size: 280% 280%;
          animation: gradientShift 13s ease-in-out infinite;
        }
        .animate-aurora-1 { animation: auroraMove1 14s ease-in-out infinite; }
        .animate-aurora-2 { animation: auroraMove2 17s ease-in-out infinite; }
        .animate-aurora-3 { animation: auroraMove3 20s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 28s linear infinite; }
        .animate-spin-rev { animation: spinSlow 38s linear infinite reverse; }
        .animate-float-gentle { animation: floatGentle 5.5s ease-in-out infinite; }
        .animate-card-shimmer { animation: cardShimmer 0.9s ease-out forwards; }
        .animate-btn-shimmer { animation: btnShimmer 4s ease-in-out infinite; }
        .animate-orb-float { animation: orbFloat 9.5s ease-in-out infinite; }
        .animate-fade-up { animation: fadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[3px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#047857] via-[#0D9488] to-[#0284C7] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Latar Belakang Hijau Terang Grow Bareng + Animasi Lebih Hidup */}
      <div className="bg-grow-animated pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="animate-aurora-1 absolute -top-[18%] -left-[12%] h-[66vh] w-[66vw] rounded-full opacity-75"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.42) 0%, rgba(52,211,153,0.2) 45%, transparent 72%)",
            filter: "blur(64px)",
          }}
        />
        <div
          className="animate-aurora-2 absolute top-[14%] -right-[14%] h-[68vh] w-[62vw] rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(14,165,233,0.26) 0%, rgba(13,148,136,0.22) 48%, transparent 74%)",
            filter: "blur(72px)",
          }}
        />
        <div
          className="animate-aurora-3 absolute -bottom-[18%] left-[18%] h-[62vh] w-[62vw] rounded-full opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(5,150,105,0.28) 0%, rgba(167,243,208,0.24) 50%, transparent 74%)",
            filter: "blur(70px)",
          }}
        />
        <div className="animate-orb-float absolute top-[20%] left-[6%] h-28 w-28 rounded-full bg-emerald-400/25 blur-xl" />
        <div
          className="animate-orb-float absolute top-[52%] right-[10%] h-36 w-36 rounded-full bg-teal-400/25 blur-2xl"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="animate-orb-float absolute bottom-[12%] left-[28%] h-24 w-24 rounded-full bg-sky-400/22 blur-xl"
          style={{ animationDelay: "3.8s" }}
        />
        <div
          className="animate-orb-float absolute top-[36%] left-[48%] h-20 w-20 rounded-full bg-emerald-300/25 blur-xl"
          style={{ animationDelay: "5s" }}
        />
        <div className="animate-spin-slow absolute -top-24 -right-24 h-80 w-80 rounded-full border border-dashed border-emerald-700/18" />
        <div className="animate-spin-rev absolute -bottom-28 -left-24 h-72 w-72 rounded-full border border-dashed border-teal-700/15" />
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-10">
        {/* HERO + AKSES CEPAT VOLUNTEER & PARTNERSHIP (COMPACT & BERANIMASI) */}
        <section className="animate-fade-up mb-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#053326] leading-[1.08]">
              Tiga Ruang Tumbuh
            </h1>
            <p className="text-sm sm:text-base text-[#134E3A]/85 mt-2 leading-relaxed font-medium">
              Pilih ruang bertumbuhmu hari ini bersama GrowMates. Mulai dari membangun kebiasaan baik, bergerak bersama, hingga berani mengambil langkah pertama.
            </p>

            {/* Tombol Akses Cepat Beranimasi & Berwarna */}
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                href="/volunteer"
                className="relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#059669] via-[#047857] to-[#0D9488] hover:from-[#065F46] hover:to-[#0F766E] text-white px-5 py-2.5 text-xs sm:text-sm font-extrabold shadow-[0_8px_20px_rgba(4,120,87,0.28)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                <span className="animate-btn-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                <svg
                  className="w-4 h-4 relative z-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
                  />
                </svg>
                <span className="relative z-10">Daftar Volunteer</span>
              </Link>

              <Link
                href="/kolaborasi"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-emerald-500/35 bg-white/85 hover:bg-white text-[#053326] px-5 py-2.5 text-xs sm:text-sm font-extrabold shadow-[0_6px_16px_rgba(4,120,87,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60 active:scale-95"
              >
                <svg
                  className="w-4 h-4 text-[#047857]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0"
                  />
                </svg>
                <span>Kolaborasi &amp; Partnership</span>
              </Link>
            </div>
          </div>
        </section>

        {/* TIGA RUANG TUMBUH */}
        <section id="ruang-tumbuh" className="mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {TIGA_RUANG_TUMBUH.map((item) => {
              const isSelected = selectedId === item.id;
              const isHM = item.id === "hm";
              const isBBC = item.id === "bbc";

              const cardStyles = isHM
                ? isSelected
                  ? "border-orange-300 bg-gradient-to-br from-[#C2410C] via-[#EA580C] to-[#F59E0B] text-white shadow-[0_18px_36px_rgba(234,88,12,0.34)] scale-[1.015]"
                  : "border-orange-400/60 bg-gradient-to-br from-[#EA580C]/92 via-[#F97316]/90 to-[#F59E0B]/92 text-white shadow-[0_8px_22px_rgba(234,88,12,0.22)] hover:border-orange-200"
                : isBBC
                ? isSelected
                  ? "border-sky-500 bg-gradient-to-br from-[#BAE6FD] via-[#E0F2FE] to-[#F0F9FF] text-[#0C4A6E] shadow-[0_16px_32px_rgba(2,132,199,0.25)] scale-[1.015]"
                  : "border-sky-300/90 bg-gradient-to-br from-[#E0F2FE]/95 via-[#F0F9FF]/95 to-[#E6F4FE]/95 text-[#0C4A6E] hover:border-sky-400 shadow-[0_6px_18px_rgba(2,132,199,0.1)]"
                : isSelected
                ? "border-amber-500 bg-gradient-to-br from-[#FDE68A] via-[#FEF3C7] to-[#FFFBEB] text-[#78350F] shadow-[0_16px_32px_rgba(217,119,6,0.25)] scale-[1.015]"
                : "border-amber-300/90 bg-gradient-to-br from-[#FEF3C7]/95 via-[#FFFBEB]/95 to-[#FEF9C3]/95 text-[#78350F] hover:border-amber-400 shadow-[0_6px_18px_rgba(217,119,6,0.1)]";

              const statusBadge = isHM
                ? isSelected
                  ? "bg-white text-[#C2410C]"
                  : "bg-white/25 text-white border border-white/40"
                : isBBC
                ? isSelected
                  ? "bg-[#0284C7] text-white"
                  : "bg-sky-500/15 text-[#0369A1] border border-sky-400/50"
                : isSelected
                ? "bg-[#D97706] text-white"
                : "bg-amber-500/15 text-[#B45309] border border-amber-400/50";

              const btnStyles = isHM
                ? "bg-white/95 text-[#C2410C] hover:bg-white shadow-sm"
                : isBBC
                ? "bg-[#0284C7] text-white hover:bg-[#0369A1] shadow-sm"
                : "bg-[#D97706] text-white hover:bg-[#B45309] shadow-sm";

              const accentText = isHM
                ? "text-orange-100"
                : isBBC
                ? "text-[#0369A1]"
                : "text-[#B45309]";

              const subColor = isHM ? "text-orange-50/90" : "opacity-75";
              const descColor = isHM ? "text-white/95" : "opacity-90";
              const chipStyle = isHM
                ? "bg-white/18 border-white/35 text-white"
                : isBBC
                ? "bg-white/85 border-sky-200 text-[#075985]"
                : "bg-white/85 border-amber-200 text-[#92400E]";

              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedId(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ")
                      setSelectedId(item.id);
                  }}
                  className={`relative overflow-hidden flex flex-col justify-between h-full rounded-3xl border-2 p-5 backdrop-blur-sm transition-all duration-300 cursor-pointer hover:-translate-y-1.5 active:scale-[0.985] ${cardStyles}`}
                >
                  {isSelected && (
                    <span
                      key={`${item.id}-${selectedId}`}
                      className="animate-card-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    />
                  )}

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <RuangLogo id={item.id} />
                      <span
                        className={`shrink-0 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full transition-all duration-200 ${statusBadge}`}
                      >
                        {isSelected ? "Dipilih" : "Pilih"}
                      </span>
                    </div>

                    <p
                      className={`text-[10px] font-bold uppercase tracking-[0.14em] mb-0.5 ${accentText}`}
                    >
                      {item.badgeText}
                    </p>
                    <h2 className="text-xl font-extrabold tracking-tight mb-0.5">
                      {item.title}
                    </h2>
                    <p className={`text-xs font-semibold mb-2 ${subColor}`}>
                      {item.subtitle}
                    </p>
                    <p
                      className={`text-xs sm:text-[13px] leading-relaxed font-medium ${descColor}`}
                    >
                      {item.description}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {item.highlights.map((h) => (
                        <span
                          key={h}
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${chipStyle}`}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 mt-5">
                    <Link
                      href={item.href}
                      onClick={(e) => e.stopPropagation()}
                      className={`flex items-center justify-center w-full py-2.5 rounded-2xl text-sm font-extrabold tracking-tight transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${btnStyles}`}
                    >
                      {item.ctaLabel}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* GALERI POSTER */}
        <section id="poster" className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 mb-3.5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#047857] mb-0.5">
                Poster &amp; Program
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#053326]">
                Galeri Poster Kegiatan
              </h2>
            </div>
            <p className="text-[11px] font-medium text-[#134E3A]/75">
              Klik poster untuk melihat detail program
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {POSTER_COLLECTIONS.map((col) => {
              const cardBg =
                col.accent === "sky"
                  ? "from-[#E0F2FE] to-[#F0F9FF] border-sky-300/90"
                  : col.accent === "orange"
                  ? "from-[#FFF7ED] to-[#FFEDD5] border-orange-300/90"
                  : "from-[#FEF3C7] to-[#FFFBEB] border-amber-300/90";

              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setActiveCollection(col)}
                  className={`group text-left flex flex-col rounded-3xl border bg-gradient-to-br ${cardBg} overflow-hidden shadow-[0_6px_18px_rgba(6,78,59,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_28px_rgba(6,78,59,0.14)] active:scale-[0.985] cursor-pointer`}
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <PosterPlaceholderVisual ip={col.ip} accent={col.accent} />
                  </div>
                  <div className="p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                      {col.tag}
                    </p>
                    <h3 className="text-sm font-extrabold text-[#053326] mt-0.5 line-clamp-1">
                      {col.title}
                    </h3>
                    <p className="text-[11px] text-[#134E3A]/80 mt-0.5 line-clamp-2 leading-snug font-medium">
                      {col.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* TRACTION / DAMPAK */}
        <section ref={statsRef} className="mb-10">
          <div className="mb-3.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#047857] mb-0.5">
              Dampak &amp; Pertumbuhan
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#053326]">
              Bertumbuh Bersama Komunitas
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {TRACTION_STATS.map((stat, i) => (
              <div
                key={stat.id}
                style={{ animationDelay: `${i * 0.35}s` }}
                className={`animate-float-gentle group relative overflow-hidden rounded-3xl bg-gradient-to-br ${stat.gradient} p-4 text-white shadow-[0_10px_24px_rgba(6,78,59,0.18)] transition-all duration-300 hover:-translate-y-1.5`}
              >
                <span className="pointer-events-none select-none absolute -bottom-2 -right-1 text-4xl font-extrabold text-white/12 leading-none">
                  {stat.watermark}
                </span>

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-white/18 border border-white/15 px-2 py-0.5 text-[9px] font-semibold tracking-wide text-white mb-2">
                      {stat.chip}
                    </span>
                    <p className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
                      <CountUpNumber
                        target={stat.target}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        decimals={stat.decimals}
                        active={statsVisible}
                        triggerKey={statsTrigger}
                      />
                    </p>
                  </div>

                  <div className="mt-3">
                    <p className="text-xs sm:text-sm font-bold text-white leading-tight">
                      {stat.label}
                    </p>
                    <p className="text-[10px] text-white/80 mt-0.5 font-medium">
                      {stat.sub}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SEJARAH */}
        <section id="sejarah" className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-3.5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#047857] mb-0.5">
                Perjalanan Kami
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#053326]">
                Jejak Grow Bareng (2021–2027)
              </h2>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => slideJourney("prev")}
                className="px-3.5 py-1.5 rounded-full bg-[#047857] hover:bg-[#065F46] text-[11px] font-bold text-white shadow-sm cursor-pointer"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={() => slideJourney("next")}
                className="px-3.5 py-1.5 rounded-full bg-[#047857] hover:bg-[#065F46] text-[11px] font-bold text-white shadow-sm cursor-pointer"
              >
                Berikutnya
              </button>
            </div>
          </div>

          <div
            ref={journeyScrollRef}
            onScroll={handleJourneyScroll}
            className="flex gap-3.5 overflow-x-auto pt-1 pb-3 px-1 -mx-1 snap-x snap-mandatory no-scrollbar"
          >
            {JOURNEY_ITEMS.map((item, idx) => (
              <article
                key={item.year}
                className={`snap-start shrink-0 w-[250px] sm:w-[270px] rounded-3xl border-2 bg-gradient-to-br ${item.tint} p-4 transition-all duration-300 hover:-translate-y-1 ${
                  idx === journeyIndex ? item.activeBorder : "border-emerald-200/70"
                }`}
              >
                <span
                  className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${item.badge}`}
                >
                  {item.year}
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-[#053326] mt-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-[#134E3A]/85 mt-1 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* KOLABORASI */}
        <section id="kolaborasi">
          <div className="mb-3.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#047857] mb-0.5">
              Kolaborasi
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#053326]">
              Kolaborasi Kami
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {KOLABORASI_PARTNERS.map((partner) => (
              <div
                key={partner}
                className="flex items-center justify-center text-center rounded-2xl border border-emerald-200/90 bg-white/85 px-3 py-3 text-xs sm:text-sm font-bold text-[#064E3B] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400"
              >
                {partner}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* MODAL DETAIL POSTER */}
      {activeCollection && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#053326]/50 backdrop-blur-sm p-4"
          onClick={() => setActiveCollection(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-emerald-300/80 bg-gradient-to-br from-[#ECFDF5] via-[#F7FCFA] to-[#E6F4FE] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-emerald-200/80">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <PosterPlaceholderVisual
                    ip={activeCollection.ip}
                    accent={activeCollection.accent}
                    label="Poster segera diunggah"
                  />
                </div>
              </div>
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] bg-[#047857] text-white px-3 py-1 rounded-full">
                      {activeCollection.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveCollection(null)}
                      className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-[#064E3B] cursor-pointer"
                    >
                      Tutup
                    </button>
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#053326]">
                    {activeCollection.title}
                  </h3>
                  <p className="text-sm text-[#134E3A]/90 leading-relaxed mt-3 font-medium">
                    {activeCollection.fullDescription}
                  </p>
                  <div className="mt-5 space-y-2 text-xs border-t border-emerald-200/80 pt-4">
                    <div className="flex justify-between">
                      <span className="text-[#134E3A]/70 font-medium">
                        Jadwal
                      </span>
                      <span className="font-bold text-[#053326]">
                        {activeCollection.date}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#134E3A]/70 font-medium">
                        Lokasi
                      </span>
                      <span className="font-bold text-[#053326]">
                        {activeCollection.location}
                      </span>
                    </div>
                  </div>
                </div>
                <Link
                  href={activeCollection.ctaHref}
                  onClick={() => setActiveCollection(null)}
                  className="mt-6 flex items-center justify-center w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#0369A1] hover:from-[#0369A1] hover:to-[#0C4A6E] text-white text-sm font-extrabold shadow-sm transition-all hover:-translate-y-0.5"
                >
                  {activeCollection.ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
