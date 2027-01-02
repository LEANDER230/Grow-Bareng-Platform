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
    gradient: "from-[#10B981] via-[#059669] to-[#14B8A6]",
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
    gradient: "from-[#0EA5E9] via-[#0284C7] to-[#14B8A6]",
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
    gradient: "from-[#10B981] via-[#14B8A6] to-[#059669]",
    watermark: "1K",
  },
  {
    id: "volunteer",
    target: 100,
    suffix: "+",
    label: "Volunteer Alumni",
    sub: "Tim berdedikasi",
    chip: "Lintas Kota",
    gradient: "from-[#059669] via-[#10B981] to-[#0D9488]",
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
    gradient: "from-[#F97316] via-[#FB923C] to-[#F59E0B]",
    watermark: "4.8",
  },
];

const JOURNEY_ITEMS = [
  {
    year: "Des 2021",
    title: "TikTok Personal Account",
    desc: "Langkah awal berbagi cerita & insight self-development secara konsisten.",
    tint: "from-[#E1F7EB] to-[#EFFCF6] border-emerald-300",
    activeBorder: "border-[#10B981] shadow-[0_12px_26px_rgba(16,185,129,0.18)]",
    badge: "bg-[#059669] text-white",
  },
  {
    year: "Jan 2022",
    title: "Telegram Communities",
    desc: "Ruang kumpul pertama bagi anak muda yang ingin bertumbuh bareng.",
    tint: "from-[#E6F4FE] to-[#F0F9FF] border-sky-300",
    activeBorder: "border-[#0284C7] shadow-[0_12px_26px_rgba(2,132,199,0.18)]",
    badge: "bg-[#0284C7] text-white",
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
    badge: "bg-[#0D9488] text-white",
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
    activeBorder: "border-[#059669] shadow-[0_12px_26px_rgba(5,150,105,0.2)]",
    badge: "bg-[#059669] text-white",
  },
  {
    year: "2027",
    title: "Ekspansi & Festival",
    desc: "Hadir di Bandung & Yogyakarta, menyelenggarakan festival sendiri, dan berkembang menjadi social media agency.",
    tint: "from-[#FDEFC7] to-[#FFFBEB] border-amber-400",
    activeBorder: "border-[#D97706] shadow-[0_12px_26px_rgba(217,119,6,0.18)]",
    badge: "bg-[#B45309] text-white",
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
        <div className="origin-left scale-[1.08] flex items-center [&>*]:max-h-14 [&>*]:w-auto [&>*]:object-contain">
          <BacaBarengLogo size="md" />
        </div>
      </div>
    );
  }
  if (id === "hm") {
    return (
      <div className="h-14 w-[190px] flex items-center justify-start overflow-visible">
        <div className="origin-left scale-[1.24] flex items-center [&>*]:max-h-14 [&>*]:w-auto [&>*]:object-contain">
          <HoursAndMilesLogo size="md" />
        </div>
      </div>
    );
  }
  return (
    <div className="h-14 w-[190px] flex items-center justify-start overflow-visible">
      <div className="origin-left scale-[1.24] flex items-center [&>*]:max-h-14 [&>*]:w-auto [&>*]:object-contain">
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
              isHM ? "text-white/95" : "text-[#065F46]/75"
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
      className="relative min-h-screen text-[#065F46] antialiased overflow-x-hidden"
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
        @keyframes btnGradFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes floatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .bg-grow-animated {
          background: linear-gradient(
            125deg,
            #f0fdf7 0%,
            #d1fae5 28%,
            #ccfbf1 56%,
            #e0f2fe 82%,
            #dcfce7 100%
          );
          background-size: 300% 300%;
          animation: gradientShift 10s ease-in-out infinite;
        }
        .btn-grad-flow {
          background-size: 260% 260%;
          animation: btnGradFlow 4.5s ease-in-out infinite;
        }
        .animate-spin-slow { animation: spinSlow 28s linear infinite; }
        .animate-float-gentle { animation: floatGentle 5.5s ease-in-out infinite; }
        .animate-fade-up { animation: fadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[3px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#10B981] via-[#14B8A6] to-[#0EA5E9] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Latar Belakang Simpel: Murni Gradasi Warna Hijau Cerah yang Berubah Halus (Tanpa Bintang / Gunung) */}
      <div className="bg-grow-animated pointer-events-none fixed inset-0 z-0" />

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-10">
        {/* HERO + TOMBOL VOLUNTEER & PARTNERSHIP (Tanpa Ikon, Gradasi Berubah Halus) */}
        <section className="animate-fade-up mb-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#059669] leading-[1.08]">
              Tiga Ruang Tumbuh
            </h1>
            <p className="text-sm sm:text-base text-[#047857]/90 mt-2 leading-relaxed font-medium">
              Pilih ruang bertumbuhmu hari ini bersama GrowMates. Mulai dari membangun kebiasaan baik, bergerak bersama, hingga berani mengambil langkah pertama.
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                href="/volunteer"
                className="btn-grad-flow inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#10B981] via-[#14B8A6] to-[#0EA5E9] text-white px-6 py-2.5 text-xs sm:text-sm font-extrabold shadow-[0_8px_18px_rgba(16,185,129,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(16,185,129,0.34)] active:scale-95"
              >
                Daftar Volunteer
              </Link>

              <Link
                href="/kolaborasi"
                className="btn-grad-flow inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#ECFDF5] via-[#CCFBF1] to-[#E0F2FE] border-2 border-[#10B981]/35 text-[#047857] px-6 py-2.5 text-xs sm:text-sm font-extrabold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981]/65 active:scale-95"
              >
                Kolaborasi &amp; Partnership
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
                  ? "border-orange-500 bg-gradient-to-br from-[#FED7AA] via-[#FFEDD5] to-[#FFF7ED] text-[#7C2D12] shadow-[0_16px_32px_rgba(234,88,12,0.25)] scale-[1.015]"
                  : "border-orange-300 bg-gradient-to-br from-[#FFF7ED] via-[#FFEDD5] to-[#FEF3C7] text-[#7C2D12] hover:border-orange-400 shadow-[0_6px_18px_rgba(234,88,12,0.1)]"
                : isBBC
                ? isSelected
                  ? "border-sky-500 bg-gradient-to-br from-[#BAE6FD] via-[#E0F2FE] to-[#F0F9FF] text-[#0C4A6E] shadow-[0_16px_32px_rgba(2,132,199,0.25)] scale-[1.015]"
                  : "border-sky-300 bg-gradient-to-br from-[#E0F2FE] via-[#F0F9FF] to-[#E6F4FE] text-[#0C4A6E] hover:border-sky-400 shadow-[0_6px_18px_rgba(2,132,199,0.1)]"
                : isSelected
                ? "border-amber-500 bg-gradient-to-br from-[#FDE68A] via-[#FEF3C7] to-[#FFFBEB] text-[#78350F] shadow-[0_16px_32px_rgba(217,119,6,0.25)] scale-[1.015]"
                : "border-amber-300 bg-gradient-to-br from-[#FEF3C7] via-[#FFFBEB] to-[#FEF9C3] text-[#78350F] hover:border-amber-400 shadow-[0_6px_18px_rgba(217,119,6,0.1)]";

              const statusBadge = isHM
                ? isSelected
                  ? "bg-[#EA580C] text-white"
                  : "bg-orange-500/15 text-[#C2410C] border border-orange-400/50"
                : isBBC
                ? isSelected
                  ? "bg-[#0284C7] text-white"
                  : "bg-sky-500/15 text-[#0369A1] border border-sky-400/50"
                : isSelected
                ? "bg-[#D97706] text-white"
                : "bg-amber-500/15 text-[#B45309] border border-amber-400/50";

              const btnStyles = isHM
                ? "btn-grad-flow bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#F59E0B] text-white shadow-sm hover:shadow-[0_10px_20px_rgba(234,88,12,0.3)]"
                : isBBC
                ? "btn-grad-flow bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] text-white shadow-sm hover:shadow-[0_10px_20px_rgba(2,132,199,0.3)]"
                : "btn-grad-flow bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#EA580C] text-white shadow-sm hover:shadow-[0_10px_20px_rgba(217,119,6,0.3)]";

              const accentText = isHM
                ? "text-[#C2410C]"
                : isBBC
                ? "text-[#0369A1]"
                : "text-[#B45309]";

              const chipStyle = isHM
                ? "bg-white/90 border-orange-200 text-[#9A3412]"
                : isBBC
                ? "bg-white/90 border-sky-200 text-[#075985]"
                : "bg-white/90 border-amber-200 text-[#92400E]";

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
                    <p className="text-xs font-semibold mb-2 opacity-75">
                      {item.subtitle}
                    </p>
                    <p className="text-xs sm:text-[13px] leading-relaxed font-medium opacity-90">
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
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#059669] mb-0.5">
                Poster &amp; Program
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#059669]">
                Galeri Poster Kegiatan
              </h2>
            </div>
            <p className="text-[11px] font-medium text-[#047857]/80">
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
                  className={`group text-left flex flex-col rounded-3xl border bg-gradient-to-br ${cardBg} overflow-hidden shadow-[0_6px_18px_rgba(16,185,129,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_28px_rgba(16,185,129,0.14)] active:scale-[0.985] cursor-pointer`}
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <PosterPlaceholderVisual ip={col.ip} accent={col.accent} />
                  </div>
                  <div className="p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                      {col.tag}
                    </p>
                    <h3 className="text-sm font-extrabold text-[#065F46] mt-0.5 line-clamp-1">
                      {col.title}
                    </h3>
                    <p className="text-[11px] text-[#047857]/80 mt-0.5 line-clamp-2 leading-snug font-medium">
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
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#059669] mb-0.5">
              Dampak &amp; Pertumbuhan
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#059669]">
              Bertumbuh Bersama Komunitas
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {TRACTION_STATS.map((stat, i) => (
              <div
                key={stat.id}
                style={{ animationDelay: `${i * 0.35}s` }}
                className={`animate-float-gentle group relative overflow-hidden rounded-3xl bg-gradient-to-br ${stat.gradient} p-4 text-white shadow-[0_10px_24px_rgba(16,185,129,0.18)] transition-all duration-300 hover:-translate-y-1.5`}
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
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#059669] mb-0.5">
                Perjalanan Kami
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#059669]">
                Jejak Grow Bareng (2021–2027)
              </h2>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => slideJourney("prev")}
                className="px-3.5 py-1.5 rounded-full bg-[#10B981] hover:bg-[#059669] text-[11px] font-bold text-white shadow-sm cursor-pointer"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={() => slideJourney("next")}
                className="px-3.5 py-1.5 rounded-full bg-[#10B981] hover:bg-[#059669] text-[11px] font-bold text-white shadow-sm cursor-pointer"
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
                <h3 className="text-sm sm:text-base font-extrabold text-[#065F46] mt-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-[#047857]/85 mt-1 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* KOLABORASI */}
        <section id="kolaborasi">
          <div className="mb-3.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#059669] mb-0.5">
              Kolaborasi
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#059669]">
              Kolaborasi Kami
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {KOLABORASI_PARTNERS.map((partner) => (
              <div
                key={partner}
                className="flex items-center justify-center text-center rounded-2xl border border-emerald-200/90 bg-white/85 px-3 py-3 text-xs sm:text-sm font-bold text-[#059669] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#065F46]/45 backdrop-blur-sm p-4"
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
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] bg-[#10B981] text-white px-3 py-1 rounded-full">
                      {activeCollection.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveCollection(null)}
                      className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-[#059669] cursor-pointer"
                    >
                      Tutup
                    </button>
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#065F46]">
                    {activeCollection.title}
                  </h3>
                  <p className="text-sm text-[#047857]/90 leading-relaxed mt-3 font-medium">
                    {activeCollection.fullDescription}
                  </p>
                  <div className="mt-5 space-y-2 text-xs border-t border-emerald-200/80 pt-4">
                    <div className="flex justify-between">
                      <span className="text-[#047857]/75 font-medium">
                        Jadwal
                      </span>
                      <span className="font-bold text-[#065F46]">
                        {activeCollection.date}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#047857]/75 font-medium">
                        Lokasi
                      </span>
                      <span className="font-bold text-[#065F46]">
                        {activeCollection.location}
                      </span>
                    </div>
                  </div>
                </div>
                <Link
                  href={activeCollection.ctaHref}
                  onClick={() => setActiveCollection(null)}
                  className="btn-grad-flow mt-6 flex items-center justify-center w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] text-white text-sm font-extrabold shadow-sm transition-all hover:-translate-y-0.5"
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
