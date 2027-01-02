"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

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
    href: "/baca-bareng",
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
    ctaHref: "/30-day-challenge",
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
    ctaHref: "/digital-detox",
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
    gradient: "from-[#075985] via-[#0369A1] to-[#0F766E]",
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
    gradient: "from-[#047857] via-[#0F766E] to-[#059669]",
    watermark: "1K",
  },
  {
    id: "volunteer",
    target: 100,
    suffix: "+",
    label: "Volunteer Alumni",
    sub: "Tim berdedikasi",
    chip: "Lintas Kota",
    gradient: "from-[#064E3B] via-[#065F46] to-[#047857]",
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
    gradient: "from-[#0F766E] via-[#B45309] to-[#D97706]",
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
    tint: "from-[#FEF6E0] to-[#FFFBEB] border-amber-300",
    activeBorder: "border-[#D97706] shadow-[0_12px_26px_rgba(217,119,6,0.18)]",
    badge: "bg-[#B45309] text-white",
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
    tint: "from-[#FDEFC7] to-[#ECFDF5] border-amber-400",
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

function getUploadedSlides(col: PosterCollection): PosterPhotoSlide[] {
  return col.slides
    .filter((s) => s.imageUrl && s.imageUrl.trim() !== "")
    .slice(0, 5);
}

function RuangLogo({ id }: { id: "bbc" | "hm" | "bmf" }) {
  if (id === "bbc") {
    return (
      <div className="h-14 w-[180px] flex items-center justify-start overflow-visible">
        <div className="origin-left scale-[0.98] flex items-center [&>*]:max-h-12 [&>*]:w-auto [&>*]:object-contain">
          <BacaBarengLogo size="md" />
        </div>
      </div>
    );
  }
  if (id === "hm") {
    return (
      <div className="h-14 w-[180px] flex items-center justify-start overflow-visible">
        <div className="origin-left scale-[1.18] flex items-center [&>*]:max-h-12 [&>*]:w-auto [&>*]:object-contain">
          <HoursAndMilesLogo size="md" />
        </div>
      </div>
    );
  }
  return (
    <div className="h-14 w-[180px] flex items-center justify-start overflow-visible">
      <div className="origin-left scale-[1.22] flex items-center [&>*]:max-h-12 [&>*]:w-auto [&>*]:object-contain">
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
    ? "border-white/25"
    : accent === "sky"
    ? "border-sky-600/25"
    : accent === "amber"
    ? "border-amber-600/25"
    : "border-emerald-700/25";

  const bgGradient = isHM
    ? "from-[#064E3B] via-[#065F46] to-[#0D9488]"
    : accent === "sky"
    ? "from-[#CBEAFE] via-[#E6F4FE] to-[#D1FAE5]"
    : accent === "amber"
    ? "from-[#FDE9B8] via-[#FEF5DC] to-[#DCFCE7]"
    : "from-[#B7F0D3] via-[#D6F7E7] to-[#D9F2FB]";

  const badgeClass = isHM
    ? "bg-white/20 text-white border border-white/30"
    : accent === "sky"
    ? "bg-[#075985] text-white"
    : accent === "amber"
    ? "bg-[#B45309] text-white"
    : "bg-[#065F46] text-white";

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${bgGradient} p-6 text-center`}
    >
      <div className={`animate-spin-slow absolute w-48 h-48 rounded-full border border-dashed ${ringColor}`} />
      <div className={`absolute w-32 h-32 rounded-full border ${ringColor}`} />

      <div className="relative z-10 flex flex-col items-center">
        {ip === "bbc" && (
          <div className="scale-[1.02] mb-3 [&>*]:max-h-12 [&>*]:w-auto">
            <BacaBarengLogo size="md" />
          </div>
        )}
        {ip === "hm" && (
          <div className="scale-[1.16] mb-3 [&>*]:max-h-12 [&>*]:w-auto">
            <HoursAndMilesLogo size="md" />
          </div>
        )}
        {ip === "bmf" && (
          <div className="scale-[1.16] mb-3 [&>*]:max-h-12 [&>*]:w-auto">
            <BeraniMulaiLogo size="md" />
          </div>
        )}
        {ip === "talks" && (
          <div className="flex flex-col items-center mb-3">
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#92400E]">
              Belajar Bareng
            </span>
            <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-[#064E3B]/80 mt-1">
              Talks
            </span>
          </div>
        )}

        <span
          className={`inline-block text-[10px] font-bold uppercase tracking-[0.16em] px-3.5 py-1 rounded-full shadow-sm ${badgeClass}`}
        >
          Segera Hadir
        </span>
        {label && (
          <p className={`text-[11px] mt-2 font-semibold ${isHM ? "text-emerald-100" : "text-[#064E3B]/75"}`}>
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
  const [selectedId, setSelectedId] = useState<RuangTumbuh["id"]>("hm");
  const [activeCollection, setActiveCollection] = useState<PosterCollection | null>(null);
  const [modalSlideIndex, setModalSlideIndex] = useState(0);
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

  function handleJourneyScroll() {
    const el = journeyScrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setJourneyIndex(0);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    const idx = Math.min(
      JOURNEY_ITEMS.length - 1,
      Math.max(0, Math.round(ratio * (JOURNEY_ITEMS.length - 1)))
    );
    setJourneyIndex(idx);
  }

  function scrollToJourneyIndex(idx: number) {
    const el = journeyScrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const target = (idx / (JOURNEY_ITEMS.length - 1)) * maxScroll;
    el.scrollTo({ left: target, behavior: "smooth" });
    setJourneyIndex(idx);
  }

  const activeUploadedSlides = activeCollection ? getUploadedSlides(activeCollection) : [];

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
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes floatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes shapeFloatA {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(32px, -40px, 0) rotate(14deg); }
        }
        @keyframes shapeFloatB {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(-28px, 34px, 0) rotate(-12deg); }
        }
        @keyframes auraEmerald {
          0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.35), 0 8px 20px rgba(4, 120, 87, 0.25); }
          50% { box-shadow: 0 0 0 6px rgba(16, 185, 129, 0), 0 10px 24px rgba(16, 185, 129, 0.38); }
        }
        @keyframes auraSky {
          0%, 100% { box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.35), 0 8px 20px rgba(2, 132, 199, 0.22); }
          50% { box-shadow: 0 0 0 6px rgba(14, 165, 233, 0), 0 10px 24px rgba(14, 165, 233, 0.35); }
        }
        @keyframes auraAmber {
          0%, 100% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.38), 0 8px 20px rgba(217, 119, 6, 0.24); }
          50% { box-shadow: 0 0 0 6px rgba(245, 158, 11, 0), 0 10px 24px rgba(245, 158, 11, 0.38); }
        }
        @keyframes fadeSlideIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes watermarkShift {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(-6deg); }
          50% { transform: translate3d(-6px, 3px, 0) rotate(-3deg); }
        }
        .bg-grow-animated {
          background: linear-gradient(
            135deg,
            #c6edd9 0%,
            #b7e5d2 28%,
            #ccebf4 62%,
            #d7f1dc 100%
          );
          background-size: 240% 240%;
          animation: gradientShift 15s ease-in-out infinite;
        }
        .bg-dot-pattern {
          background-image: radial-gradient(rgba(6, 95, 70, 0.085) 1.2px, transparent 1.2px);
          background-size: 26px 26px;
        }
        .animate-shape-a { animation: shapeFloatA 16s ease-in-out infinite; }
        .animate-shape-b { animation: shapeFloatB 20s ease-in-out infinite; }
        .animate-aura-emerald { animation: auraEmerald 2.8s ease-in-out infinite; }
        .animate-aura-sky { animation: auraSky 2.8s ease-in-out infinite; }
        .animate-aura-amber { animation: auraAmber 2.8s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 28s linear infinite; }
        .animate-float-gentle { animation: floatGentle 6s ease-in-out infinite; }
        .animate-fade-in { animation: fadeSlideIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .animate-watermark { animation: watermarkShift 8s ease-in-out infinite; }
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

      {/* Latar Belakang Hijau Fun & Hidup + Pola Titik + Bentuk Melayang */}
      <div className="bg-grow-animated pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="bg-dot-pattern absolute inset-0 opacity-70" />
        <div className="animate-shape-a absolute top-[6%] left-[3%] h-44 w-44 rounded-full border-2 border-emerald-600/15 bg-emerald-400/14" />
        <div className="animate-shape-b absolute top-[18%] right-[4%] h-56 w-56 rounded-[46px] border-2 border-sky-600/12 bg-sky-300/14" />
        <div className="animate-shape-a absolute top-[46%] left-[44%] h-36 w-36 rounded-full border-2 border-teal-600/12 bg-teal-300/14" />
        <div className="animate-shape-b absolute bottom-[22%] left-[8%] h-40 w-40 rounded-[36px] border-2 border-emerald-700/12 bg-emerald-300/16" />
        <div className="animate-shape-a absolute bottom-[8%] right-[10%] h-48 w-48 rounded-full border-2 border-amber-500/14 bg-amber-300/14" />
        <div className="animate-spin-slow absolute top-[62%] right-[24%] h-24 w-24 rounded-full border-2 border-dashed border-emerald-700/20" />
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-10">
        {/* HERO */}
        <section className="mb-9 sm:mb-10 animate-fade-in">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#053326] leading-[1.1]">
              Tiga Ruang Tumbuh
            </h1>
            <p className="text-sm sm:text-base text-[#134E3A]/85 mt-2.5 leading-relaxed font-medium">
              Pilih ruang bertumbuhmu hari ini bersama GrowMates. Mulai dari membangun kebiasaan baik, bergerak bersama, hingga berani mengambil langkah pertama.
            </p>
          </div>
        </section>

        {/* TIGA RUANG TUMBUH */}
        <section id="ruang-tumbuh" className="mb-12 sm:mb-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {TIGA_RUANG_TUMBUH.map((item, idx) => {
              const isSelected = selectedId === item.id;
              const isHM = item.id === "hm";

              // Hours & Miles selalu hijau emerald gelap agar logo & teks putih kontras sejak awal (idle & selected)
              const cardStyles = isHM
                ? isSelected
                  ? "border-[#6EE7B7] bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#0D9488] text-white shadow-[0_20px_38px_rgba(6,78,59,0.34)] scale-[1.018]"
                  : "border-[#047857]/80 bg-gradient-to-br from-[#065F46] via-[#047857] to-[#0F766E] text-white shadow-[0_10px_24px_rgba(6,78,59,0.2)] hover:border-[#6EE7B7]"
                : item.accent === "sky"
                ? isSelected
                  ? "border-[#0284C7] bg-gradient-to-br from-[#CDE9FE] via-[#E6F4FE] to-[#D1F5E8] text-[#062C22] shadow-[0_20px_36px_rgba(2,132,199,0.24)] scale-[1.018]"
                  : "border-sky-300/90 bg-gradient-to-br from-[#E2F3FE] via-[#EFF9FF] to-[#E1F7EE] text-[#062C22] shadow-[0_8px_20px_rgba(6,78,59,0.08)] hover:border-[#0284C7]"
                : isSelected
                ? "border-[#D97706] bg-gradient-to-br from-[#FDE8B5] via-[#FFF4D6] to-[#D8F5E7] text-[#062C22] shadow-[0_20px_36px_rgba(217,119,6,0.24)] scale-[1.018]"
                : "border-amber-300/90 bg-gradient-to-br from-[#FEF4D6] via-[#FFF9E8] to-[#E2F7EC] text-[#062C22] shadow-[0_8px_20px_rgba(6,78,59,0.08)] hover:border-[#D97706]";

              // Lencana Dipilih / Pilih disesuaikan dengan warna masing-masing IP
              const statusBadge =
                item.accent === "sky"
                  ? isSelected
                    ? "bg-[#0284C7] text-white shadow-[0_4px_12px_rgba(2,132,199,0.35)] scale-105"
                    : "bg-sky-500/15 text-[#0369A1] border border-sky-400/50"
                  : item.accent === "amber"
                  ? isSelected
                    ? "bg-[#D97706] text-white shadow-[0_4px_12px_rgba(217,119,6,0.35)] scale-105"
                    : "bg-amber-500/18 text-[#B45309] border border-amber-400/55"
                  : isSelected
                  ? "bg-[#6EE7B7] text-[#053326] shadow-[0_4px_12px_rgba(110,231,183,0.4)] scale-105"
                  : "bg-white/18 text-emerald-50 border border-emerald-300/45";

              // Tombol transparan bergradasi dengan aura hidup meski diam
              const btnStyles =
                item.accent === "sky"
                  ? "animate-aura-sky bg-gradient-to-r from-[#0284C7]/20 via-[#38BDF8]/25 to-[#0D9488]/20 border border-[#0284C7]/55 text-[#0369A1] hover:from-[#0284C7] hover:to-[#0369A1] hover:text-white"
                  : item.accent === "amber"
                  ? "animate-aura-amber bg-gradient-to-r from-[#D97706]/20 via-[#F59E0B]/25 to-[#059669]/18 border border-[#D97706]/55 text-[#92400E] hover:from-[#D97706] hover:to-[#B45309] hover:text-white"
                  : "animate-aura-emerald bg-gradient-to-r from-white/18 via-emerald-300/22 to-teal-300/22 border border-emerald-200/70 text-white hover:from-[#6EE7B7] hover:to-[#34D399] hover:text-[#053326]";

              const accentText = isHM
                ? "text-emerald-200"
                : item.accent === "sky"
                ? "text-[#0369A1]"
                : "text-[#B45309]";

              const titleColor = isHM ? "text-white" : "text-[#053326]";
              const subColor = isHM ? "text-emerald-100/85" : "text-[#134E3A]/70";
              const descColor = isHM ? "text-emerald-50/90" : "text-[#064E3B]/85";
              const chipStyle = isHM
                ? "bg-white/15 border-white/25 text-white"
                : "bg-white/75 border-emerald-900/10 text-[#064E3B]";

              return (
                <ScrollReveal key={item.id} delay={idx * 70} className="h-full">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setSelectedId(item.id);
                    }}
                    className={`flex flex-col justify-between h-full rounded-3xl border-2 p-6 transition-all duration-300 cursor-pointer hover:-translate-y-1.5 active:scale-[0.985] ${cardStyles}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-4">
                        <RuangLogo id={item.id} />
                        <span
                          className={`shrink-0 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full transition-all duration-200 ${statusBadge}`}
                        >
                          {isSelected ? "Dipilih" : "Pilih"}
                        </span>
                      </div>

                      <p className={`text-[10px] font-bold uppercase tracking-[0.14em] mb-1 ${accentText}`}>
                        {item.badgeText}
                      </p>
                      <h2 className={`text-xl font-extrabold tracking-tight mb-1 ${titleColor}`}>
                        {item.title}
                      </h2>
                      <p className={`text-xs font-semibold mb-2.5 ${subColor}`}>
                        {item.subtitle}
                      </p>
                      <p className={`text-sm leading-relaxed font-medium ${descColor}`}>
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${chipStyle}`}
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6">
                      <Link
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        className={`flex items-center justify-center w-full py-3 rounded-2xl text-sm font-extrabold tracking-tight backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] ${btnStyles}`}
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

        {/* GALERI POSTER */}
        <ScrollReveal>
          <section id="poster" className="mb-12 sm:mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857] mb-1">
                  Poster &amp; Program
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#053326]">
                  Galeri Poster Kegiatan
                </h2>
              </div>
              <p className="text-xs font-medium text-[#134E3A]/75">
                Klik poster untuk melihat detail &amp; slide foto program
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {POSTER_COLLECTIONS.map((col) => {
                const uploaded = getUploadedSlides(col);
                const cover = uploaded[0];
                const badgeText =
                  uploaded.length === 0
                    ? "Segera Hadir"
                    : uploaded.length === 1
                    ? "1 Poster"
                    : `${uploaded.length} Slide`;

                const cardBg =
                  col.accent === "sky"
                    ? "from-[#E6F4FE] to-[#E1F7EE] border-sky-200/80"
                    : col.accent === "amber"
                    ? "from-[#FEF6DF] to-[#E1F7EE] border-amber-200/80"
                    : "from-[#CEF5E2] to-[#E2F3FA] border-emerald-200/90";

                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => openPosterModal(col)}
                    className={`group text-left flex flex-col rounded-3xl border bg-gradient-to-br ${cardBg} overflow-hidden shadow-[0_6px_18px_rgba(6,78,59,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(6,78,59,0.14)] active:scale-[0.985] cursor-pointer`}
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      {cover ? (
                        <img
                          src={cover.imageUrl}
                          alt={col.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <PosterPlaceholderVisual ip={col.ip} accent={col.accent} />
                      )}
                      <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#064E3B]/85 backdrop-blur-sm text-white">
                        {badgeText}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                        {col.tag}
                      </p>
                      <h3 className="text-sm font-bold text-[#053326] mt-0.5 line-clamp-1">
                        {col.title}
                      </h3>
                      <p className="text-[11px] text-[#134E3A]/80 mt-1 line-clamp-2 leading-relaxed font-medium">
                        {col.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </ScrollReveal>

        {/* TRACTION / DAMPAK */}
        <section ref={statsRef} className="mb-12 sm:mb-14">
          <div className="mb-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857] mb-1">
              Dampak &amp; Pertumbuhan
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#053326]">
              Bertumbuh Bersama Komunitas
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {TRACTION_STATS.map((stat, i) => (
              <div
                key={stat.id}
                style={{ animationDelay: `${i * 0.35}s` }}
                className={`animate-float-gentle group relative overflow-hidden rounded-3xl bg-gradient-to-br ${stat.gradient} p-5 text-white shadow-[0_10px_24px_rgba(6,78,59,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(6,78,59,0.24)]`}
              >
                <span className="animate-watermark pointer-events-none select-none absolute -bottom-3 -right-2 text-5xl font-extrabold text-white/12 leading-none transition-transform duration-500 group-hover:scale-110">
                  {stat.watermark}
                </span>

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-white/18 border border-white/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white mb-2.5">
                      {stat.chip}
                    </span>
                    <p className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none">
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

                  <div className="mt-4">
                    <p className="text-sm font-bold text-white leading-tight">{stat.label}</p>
                    <p className="text-[11px] text-white/80 mt-0.5 font-medium">
                      {stat.sub}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SEJARAH GROW BARENG — SLIDER RAPI + CTA VOLUNTEER */}
        <ScrollReveal>
          <section id="sejarah" className="mb-12 sm:mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1] mb-1">
                  Perjalanan Kami
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#053326]">
                  Jejak Grow Bareng (2021–2027)
                </h2>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => slideJourney("prev")}
                  className="animate-aura-emerald px-4 py-2 rounded-full bg-gradient-to-r from-[#047857] to-[#065F46] text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => slideJourney("next")}
                  className="animate-aura-emerald px-4 py-2 rounded-full bg-gradient-to-r from-[#047857] to-[#065F46] text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  Berikutnya
                </button>
              </div>
            </div>

            <div
              ref={journeyScrollRef}
              onScroll={handleJourneyScroll}
              className="flex gap-4 overflow-x-auto pt-2 pb-4 px-1 -mx-1 snap-x snap-mandatory no-scrollbar"
            >
              {JOURNEY_ITEMS.map((item, idx) => (
                <article
                  key={item.year}
                  className={`snap-start shrink-0 w-[260px] sm:w-[285px] rounded-3xl border-2 bg-gradient-to-br ${item.tint} p-5 transition-all duration-300 hover:-translate-y-1 ${
                    idx === journeyIndex
                      ? item.activeBorder
                      : "border-emerald-200/70 shadow-[0_6px_16px_rgba(6,78,59,0.05)]"
                  }`}
                >
                  <span
                    className={`inline-block text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${item.badge}`}
                  >
                    {item.year}
                  </span>
                  <h3 className="text-base font-extrabold text-[#053326] mt-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#134E3A]/85 mt-1.5 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-1 flex items-center justify-center gap-1.5">
              {JOURNEY_ITEMS.map((item, idx) => (
                <button
                  key={item.year}
                  type="button"
                  aria-label={`Lihat ${item.year}`}
                  onClick={() => scrollToJourneyIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === journeyIndex
                      ? "w-7 bg-[#047857]"
                      : "w-2 bg-emerald-400/50 hover:bg-emerald-500/70"
                  }`}
                />
              ))}
            </div>

            {/* CTA Volunteer */}
            <div className="mt-5 rounded-3xl bg-gradient-to-r from-[#047857] via-[#059669] to-[#0D9488] px-6 py-5 text-white shadow-[0_10px_26px_rgba(5,150,105,0.2)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-100">
                  Gabung Jadi Bagian dari Tim
                </p>
                <h3 className="text-lg sm:text-xl font-extrabold tracking-tight mt-0.5">
                  Ingin ikut menulis bab berikutnya bersama Grow Bareng?
                </h3>
                <p className="text-xs text-emerald-50/90 mt-1 font-medium">
                  Kenali peran volunteer, budaya tim, dan peluang berkontribusi di program kami.
                </p>
              </div>
              <Link
                href="/volunteer"
                className="animate-aura-emerald shrink-0 inline-flex items-center justify-center rounded-2xl bg-white text-[#064E3B] px-5 py-3 text-sm font-extrabold transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50 active:scale-95"
              >
                Lihat Info Volunteer
              </Link>
            </div>
          </section>
        </ScrollReveal>

        {/* KOLABORASI KAMI + CTA PARTNERSHIP */}
        <ScrollReveal>
          <section id="kolaborasi">
            <div className="mb-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B45309] mb-1">
                Kolaborasi
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#053326]">
                Kolaborasi Kami
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KOLABORASI_PARTNERS.map((partner) => (
                <div
                  key={partner}
                  className="flex items-center justify-center text-center rounded-2xl border border-emerald-200/90 bg-gradient-to-br from-[#F0FDF4] to-[#E6F4FE] px-4 py-3.5 text-xs sm:text-sm font-bold text-[#064E3B] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md"
                >
                  {partner}
                </div>
              ))}
            </div>

            {/* CTA Partnership */}
            <div className="mt-5 rounded-3xl border border-emerald-300/80 bg-gradient-to-r from-[#064E3B] via-[#065F46] to-[#0F766E] px-6 py-5 text-white shadow-[0_10px_26px_rgba(6,78,59,0.2)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-200">
                  Open Partnership
                </p>
                <h3 className="text-lg sm:text-xl font-extrabold tracking-tight mt-0.5">
                  Tertarik berkolaborasi dengan Grow Bareng?
                </h3>
                <p className="text-xs text-emerald-50/90 mt-1 font-medium">
                  Lihat pilihan paket partnership, aktivasi komunitas, dan peluang kampanye bersama kami.
                </p>
              </div>
              <Link
                href="/kolaborasi"
                className="animate-aura-amber shrink-0 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 text-[#053326] px-5 py-3 text-sm font-extrabold transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                Lihat Paket Partnership
              </Link>
            </div>
          </section>
        </ScrollReveal>
      </main>

      {/* MODAL DETAIL POSTER */}
      {activeCollection && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#053326]/50 backdrop-blur-sm p-4"
          onClick={() => setActiveCollection(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-emerald-300/80 bg-gradient-to-br from-[#ECFDF5] via-[#F4FCF7] to-[#E6F4FE] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 border-b md:border-b-0 md:border-r border-emerald-200/80">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  {activeUploadedSlides.length > 0 ? (
                    <img
                      src={activeUploadedSlides[modalSlideIndex].imageUrl}
                      alt={activeUploadedSlides[modalSlideIndex].caption}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <PosterPlaceholderVisual
                      ip={activeCollection.ip}
                      accent={activeCollection.accent}
                      label="Poster segera diunggah"
                    />
                  )}
                </div>

                {activeUploadedSlides.length > 1 && (
                  <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-emerald-200/80 bg-[#D6F5E5]/70">
                    <button
                      type="button"
                      onClick={() =>
                        setModalSlideIndex(
                          (prev) =>
                            (prev - 1 + activeUploadedSlides.length) %
                            activeUploadedSlides.length
                        )
                      }
                      className="text-xs font-bold px-3.5 py-2 rounded-full bg-[#047857] text-white hover:bg-[#065F46] transition-all active:scale-95 cursor-pointer"
                    >
                      Sebelumnya
                    </button>

                    <div className="flex items-center gap-1.5">
                      {activeUploadedSlides.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          aria-label={`Slide ${idx + 1}`}
                          onClick={() => setModalSlideIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === modalSlideIndex
                              ? "w-6 bg-[#047857]"
                              : "w-2 bg-emerald-300 hover:bg-emerald-400"
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setModalSlideIndex(
                          (prev) => (prev + 1) % activeUploadedSlides.length
                        )
                      }
                      className="text-xs font-bold px-3.5 py-2 rounded-full bg-[#047857] text-white hover:bg-[#065F46] transition-all active:scale-95 cursor-pointer"
                    >
                      Berikutnya
                    </button>
                  </div>
                )}
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] bg-[#047857] text-white px-3 py-1 rounded-full">
                      {activeCollection.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveCollection(null)}
                      className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white/80 border border-emerald-200 text-[#064E3B] hover:bg-white transition-all cursor-pointer"
                    >
                      Tutup
                    </button>
                  </div>

                  <h3 className="text-2xl font-extrabold tracking-tight text-[#053326]">
                    {activeCollection.title}
                  </h3>
                  {activeUploadedSlides.length > 0 ? (
                    <p className="text-xs font-semibold text-[#047857] mt-1">
                      Slide {modalSlideIndex + 1} dari {activeUploadedSlides.length} ·{" "}
                      {activeUploadedSlides[modalSlideIndex].caption}
                    </p>
                  ) : (
                    <p className="text-xs font-semibold text-[#047857] mt-1">
                      Segera Hadir · Poster sedang disiapkan
                    </p>
                  )}

                  <p className="text-sm text-[#134E3A]/90 leading-relaxed mt-5 font-medium">
                    {activeCollection.fullDescription}
                  </p>

                  <div className="mt-6 space-y-2.5 text-xs border-t border-emerald-200/80 pt-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#134E3A]/70 font-medium">Jadwal</span>
                      <span className="font-bold text-[#053326]">{activeCollection.date}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#134E3A]/70 font-medium">Lokasi</span>
                      <span className="font-bold text-[#053326] text-right">
                        {activeCollection.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href={activeCollection.ctaHref}
                    onClick={() => setActiveCollection(null)}
                    className="animate-aura-emerald flex items-center justify-center w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#047857] to-[#065F46] text-white text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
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
