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
  chip: string;
  gradient: string;
  glow: string;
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
    gradient: "from-[#065F46] via-[#047857] to-[#10B981]",
    glow: "hover:shadow-[0_22px_44px_rgba(5,150,105,0.4)]",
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
    gradient: "from-[#075985] via-[#0284C7] to-[#0D9488]",
    glow: "hover:shadow-[0_22px_44px_rgba(2,132,199,0.38)]",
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
    gradient: "from-[#047857] via-[#0F766E] to-[#14B8A6]",
    glow: "hover:shadow-[0_22px_44px_rgba(13,148,136,0.38)]",
    watermark: "1K",
  },
  {
    id: "volunteer",
    target: 100,
    suffix: "+",
    label: "Volunteer Alumni",
    sub: "Tim berdedikasi",
    chip: "Lintas Kota",
    gradient: "from-[#064E3B] via-[#047857] to-[#059669]",
    glow: "hover:shadow-[0_22px_44px_rgba(4,120,87,0.4)]",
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
    gradient: "from-[#0F766E] via-[#D97706] to-[#F59E0B]",
    glow: "hover:shadow-[0_22px_44px_rgba(217,119,6,0.38)]",
    watermark: "4.8",
  },
];

const JOURNEY_ITEMS = [
  {
    year: "Des 2021",
    title: "TikTok Personal Account",
    desc: "Langkah awal berbagi cerita & insight self-development secara konsisten.",
    tint: "from-[#D1FAE5] via-[#ECFDF5] to-[#CCFBF1] border-emerald-300/80",
    badge: "bg-emerald-700 text-white",
  },
  {
    year: "Jan 2022",
    title: "Telegram Communities",
    desc: "Ruang kumpul pertama bagi anak muda yang ingin bertumbuh bareng.",
    tint: "from-[#E0F2FE] via-[#F0F9FF] to-[#CCFBF1] border-sky-300/80",
    badge: "bg-sky-700 text-white",
  },
  {
    year: "Mar 2022",
    title: "Build Grow Bareng",
    desc: "Resmi hadir sebagai platform pengembangan diri #BeraniMulaiLagi.",
    tint: "from-[#FEF3C7] via-[#FFFBEB] to-[#D1FAE5] border-amber-300/80",
    badge: "bg-amber-600 text-white",
  },
  {
    year: "Feb 2024",
    title: "10.000 Followers Instagram",
    desc: "Ekosistem berkembang pesat secara organik melalui konten yang relate.",
    tint: "from-[#CCFBF1] via-[#E6FFFA] to-[#D1FAE5] border-teal-300/80",
    badge: "bg-teal-700 text-white",
  },
  {
    year: "Des 2025",
    title: "Kolaborasi & Offline Activity",
    desc: "Menjalankan kampanye kolaborasi brand dan aktivitas tatap muka.",
    tint: "from-[#E0F2FE] via-[#ECFDF5] to-[#DBEAFE] border-sky-300/80",
    badge: "bg-sky-700 text-white",
  },
  {
    year: "Saat Ini",
    title: "Ekosistem & Subscription",
    desc: "30 Days Challenge bulanan, 100+ alumni volunteer, rating kepuasan 4.8/5.",
    tint: "from-[#A7F3D0] via-[#D1FAE5] to-[#ECFDF5] border-emerald-400/70",
    badge: "bg-emerald-800 text-white",
  },
  {
    year: "2027",
    title: "Ekspansi & Festival",
    desc: "Hadir di Bandung & Yogyakarta, menyelenggarakan festival sendiri, dan berkembang menjadi social media agency.",
    tint: "from-[#FDE68A] via-[#FEF3C7] to-[#D1FAE5] border-amber-300/90",
    badge: "bg-amber-700 text-white",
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
      ? "border-sky-500/35"
      : accent === "amber"
      ? "border-amber-500/40"
      : "border-emerald-600/35";

  const bgGradient =
    accent === "sky"
      ? "from-[#BAE6FD] via-[#E0F2FE] to-[#A7F3D0]"
      : accent === "amber"
      ? "from-[#FDE68A] via-[#FEF3C7] to-[#CCFBF1]"
      : "from-[#6EE7B7] via-[#A7F3D0] to-[#BAE6FD]";

  const badgeClass =
    accent === "sky"
      ? "bg-sky-700 text-white"
      : accent === "amber"
      ? "bg-amber-600 text-white"
      : "bg-emerald-700 text-white";

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${bgGradient} p-6 text-center`}
    >
      <div className="animate-glow-a absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/45 blur-2xl" />
      <div className="animate-glow-b absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-white/35 blur-2xl" />
      <div className={`animate-spin-slow absolute w-48 h-48 rounded-full border-2 border-dashed ${ringColor}`} />
      <div className={`animate-pulse-ring absolute w-32 h-32 rounded-full border ${ringColor}`} />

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
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-amber-800">
              Belajar Bareng
            </span>
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-emerald-900/80 mt-1">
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
          <p className="text-[11px] text-emerald-950/75 mt-2 font-semibold">{label}</p>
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
        background:
          "linear-gradient(155deg, #D8F3E5 0%, #C6ECE0 32%, #D4F0F7 65%, #E3F5E1 100%)",
      }}
    >
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap");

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
        @keyframes pulseRing {
          0%, 100% { transform: scale(0.95); opacity: 0.55; }
          50% { transform: scale(1.08); opacity: 1; }
        }
        @keyframes floatCard {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes fadeSlideIn {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes watermarkDrift {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(-6deg); }
          50% { transform: translate3d(-8px, 4px, 0) rotate(-2deg); }
        }
        @keyframes cardSweep {
          0% { transform: translateX(-140%) skewX(-18deg); }
          22%, 100% { transform: translateX(260%) skewX(-18deg); }
        }
        .animate-glow-a { animation: glowDriftA 16s ease-in-out infinite; }
        .animate-glow-b { animation: glowDriftB 20s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 24s linear infinite; }
        .animate-pulse-ring { animation: pulseRing 3.8s ease-in-out infinite; }
        .animate-float-subtle { animation: floatCard 6s ease-in-out infinite; }
        .animate-fade-in { animation: fadeSlideIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .animate-watermark { animation: watermarkDrift 7s ease-in-out infinite; }
        .stat-sweep::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 45%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.28),
            transparent
          );
          animation: cardSweep 5.5s ease-in-out infinite;
          pointer-events: none;
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .btn-shine {
          position: relative;
          overflow: hidden;
        }
        .btn-shine::after {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 65%;
          height: 100%;
          background: linear-gradient(
            120deg,
            transparent,
            rgba(255, 255, 255, 0.48),
            transparent
          );
          transition: left 0.55s ease;
        }
        .btn-shine:hover::after {
          left: 140%;
        }
      `}</style>

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[3px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#059669] via-[#0EA5E9] to-[#F59E0B] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* ==================== LATAR BELAKANG HIJAU GROW BARENG HIDUP & BERGERAK ==================== */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="animate-glow-a absolute -top-24 -left-16 h-[480px] w-[480px] rounded-full opacity-55 blur-3xl"
          style={{ background: "radial-gradient(circle, #34D399 0%, transparent 70%)" }}
        />
        <div
          className="animate-glow-b absolute top-[14%] -right-20 h-[440px] w-[440px] rounded-full opacity-50 blur-3xl"
          style={{ background: "radial-gradient(circle, #38BDF8 0%, transparent 70%)" }}
        />
        <div
          className="animate-glow-a absolute bottom-0 left-[25%] h-[380px] w-[380px] rounded-full opacity-45 blur-3xl"
          style={{ background: "radial-gradient(circle, #6EE7B7 0%, transparent 70%)" }}
        />
        <div
          className="animate-glow-b absolute top-[55%] right-[18%] h-[300px] w-[300px] rounded-full opacity-35 blur-3xl"
          style={{ background: "radial-gradient(circle, #FDE68A 0%, transparent 70%)" }}
        />
      </div>

      {/* ==================== KONTEN UTAMA ==================== */}
      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-12">
        {/* HERO LANGSUNG KE POIN UNTUK GROWMATES */}
        <section className="mb-10 sm:mb-12 animate-fade-in">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-[#053326] leading-[1.08]">
              Tiga Ruang Tumbuh
            </h1>
            <p className="text-sm sm:text-base text-[#134E3A]/85 mt-3 leading-relaxed font-medium">
              Pilih ruang bertumbuhmu hari ini bersama GrowMates. Mulai dari membangun kebiasaan baik, bergerak bersama, hingga berani mengambil langkah pertama.
            </p>
          </div>
        </section>

        {/* TIGA RUANG TUMBUH */}
        <section id="ruang-tumbuh" className="mb-16">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#065F46]">
              Pilih Ruang Tumbuh
            </p>
            <span className="text-[11px] font-semibold text-[#0F766E]/80">
              Klik kartu untuk menyorot
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TIGA_RUANG_TUMBUH.map((item, idx) => {
              const isSelected = selectedId === item.id;
              const q = quotas[item.id];
              const isFull = q ? q.isFull : false;
              const hasQuota = q && q.total > 0;

              const activeCardStyles =
                item.accent === "sky"
                  ? "border-sky-400 ring-4 ring-sky-300/35 bg-gradient-to-br from-[#BAE6FD] via-[#E0F2FE] to-[#A7F3D0] shadow-[0_20px_44px_rgba(2,132,199,0.25)] scale-[1.015]"
                  : item.accent === "amber"
                  ? "border-amber-400 ring-4 ring-amber-300/35 bg-gradient-to-br from-[#FDE68A] via-[#FEF3C7] to-[#CCFBF1] shadow-[0_20px_44px_rgba(217,119,6,0.25)] scale-[1.015]"
                  : "border-emerald-500 ring-4 ring-emerald-400/35 bg-gradient-to-br from-[#6EE7B7] via-[#A7F3D0] to-[#CCFBF1] shadow-[0_20px_44px_rgba(5,150,105,0.28)] scale-[1.015]";

              const idleCardStyles =
                item.accent === "sky"
                  ? "border-sky-300/70 bg-gradient-to-br from-[#E0F2FE]/90 via-[#ECFEFF]/85 to-[#D1FAE5]/85 hover:border-sky-400 shadow-[0_8px_24px_rgba(6,78,59,0.08)]"
                  : item.accent === "amber"
                  ? "border-amber-300/70 bg-gradient-to-br from-[#FEF3C7]/90 via-[#FFFBEB]/85 to-[#D1FAE5]/85 hover:border-amber-400 shadow-[0_8px_24px_rgba(6,78,59,0.08)]"
                  : "border-emerald-300/80 bg-gradient-to-br from-[#A7F3D0]/85 via-[#D1FAE5]/90 to-[#E0F2FE]/80 hover:border-emerald-500 shadow-[0_8px_24px_rgba(6,78,59,0.08)]";

              const btnStyles =
                item.accent === "sky"
                  ? "bg-gradient-to-r from-[#0284C7] to-[#0D9488] text-white shadow-lg shadow-sky-700/20"
                  : item.accent === "amber"
                  ? "bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-white shadow-lg shadow-amber-700/20"
                  : "bg-gradient-to-r from-[#047857] to-[#10B981] text-white shadow-lg shadow-emerald-700/25";

              const accentText =
                item.accent === "sky"
                  ? "text-sky-800"
                  : item.accent === "amber"
                  ? "text-amber-800"
                  : "text-emerald-900";

              return (
                <ScrollReveal key={item.id} delay={idx * 80} className="h-full">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setSelectedId(item.id);
                    }}
                    className={`flex flex-col justify-between h-full rounded-3xl border-2 p-6 transition-all duration-300 cursor-pointer hover:-translate-y-1.5 active:scale-[0.985] ${
                      isSelected ? activeCardStyles : idleCardStyles
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-5">
                        <RuangLogo id={item.id} />
                        <span
                          className={`shrink-0 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full transition-colors ${
                            isSelected
                              ? "bg-[#064E3B] text-white shadow-sm"
                              : "bg-white/75 text-[#065F46] border border-emerald-200/80"
                          }`}
                        >
                          {q ? (isFull ? "Ditutup" : hasQuota ? `Sisa ${q.remaining}` : "Buka") : isSelected ? "Dipilih" : "Pilih"}
                        </span>
                      </div>

                      <p className={`text-[10px] font-bold uppercase tracking-[0.14em] mb-1 ${accentText}`}>
                        {item.badgeText}
                      </p>
                      <h2 className="text-2xl font-extrabold tracking-tight text-[#053326] mb-1">
                        {item.title}
                      </h2>
                      <p className="text-xs font-semibold text-[#134E3A]/70 mb-3">
                        {item.subtitle}
                      </p>
                      <p className="text-sm text-[#064E3B]/85 leading-relaxed font-medium">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/75 border border-emerald-900/10 text-[#064E3B]"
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
                        className={`btn-shine flex items-center justify-center w-full py-3.5 rounded-2xl text-sm font-bold tracking-tight transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] ${btnStyles}`}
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
          <section id="poster" className="mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#047857] mb-1">
                  Poster &amp; Program
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#053326]">
                  Galeri Poster Kegiatan
                </h2>
              </div>
              <p className="text-xs font-semibold text-[#134E3A]/75">
                Klik poster untuk melihat detail &amp; slide foto program
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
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
                    ? "from-[#E0F2FE] to-[#D1FAE5] border-sky-300/70"
                    : col.accent === "amber"
                    ? "from-[#FEF3C7] to-[#D1FAE5] border-amber-300/70"
                    : "from-[#A7F3D0] to-[#CCFBF1] border-emerald-300/80";

                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => openPosterModal(col)}
                    className={`group text-left flex flex-col rounded-3xl border-2 bg-gradient-to-br ${cardBg} overflow-hidden shadow-[0_8px_24px_rgba(6,78,59,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(6,78,59,0.16)] active:scale-[0.98] cursor-pointer`}
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      {cover ? (
                        <img
                          src={cover.imageUrl}
                          alt={col.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                        />
                      ) : (
                        <PosterPlaceholderVisual ip={col.ip} accent={col.accent} />
                      )}
                      <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#064E3B]/85 backdrop-blur-sm text-white shadow-sm">
                        {badgeText}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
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

        {/* TRACTION / DAMPAK — EFEK SHIMMER SWEEP + COUNT-UP + WATERMARK */}
        <section ref={statsRef} className="mb-16">
          <div className="mb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#047857] mb-1">
              Dampak &amp; Pertumbuhan
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#053326]">
              Bertumbuh Bersama Komunitas
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {TRACTION_STATS.map((stat, i) => (
              <div
                key={stat.id}
                style={{ animationDelay: `${i * 0.45}s` }}
                className={`stat-sweep animate-float-subtle group relative overflow-hidden rounded-3xl bg-gradient-to-br ${stat.gradient} p-5 text-white shadow-[0_14px_30px_rgba(6,78,59,0.22)] transition-all duration-300 hover:-translate-y-2.5 hover:scale-[1.03] ${stat.glow} active:scale-95`}
              >
                <span className="animate-watermark pointer-events-none select-none absolute -bottom-3 -right-2 text-6xl font-extrabold text-white/15 leading-none transition-transform duration-500 group-hover:scale-110">
                  {stat.watermark}
                </span>

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-white/20 backdrop-blur-sm border border-white/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white mb-3">
                      {stat.chip}
                    </span>
                    <p className="text-4xl font-extrabold tracking-tight leading-none drop-shadow-sm">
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

                  <div className="mt-5">
                    <p className="text-sm font-extrabold text-white leading-tight">{stat.label}</p>
                    <p className="text-[11px] text-white/85 mt-0.5 font-medium">
                      {stat.sub}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SEJARAH GROW BARENG — SLIDER + INDIKATOR POSISI + CTA VOLUNTEER */}
        <ScrollReveal>
          <section id="sejarah" className="mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0369A1] mb-1">
                  Perjalanan Kami
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#053326]">
                  Jejak Grow Bareng (2021–2027)
                </h2>
                <p className="text-xs font-medium text-[#134E3A]/75 mt-1">
                  Geser ke samping untuk melihat perjalanan kami dari awal hingga 2027.
                </p>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => slideJourney("prev")}
                  className="btn-shine px-4 py-2 rounded-full bg-[#047857] hover:bg-[#065F46] text-xs font-bold text-white shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => slideJourney("next")}
                  className="btn-shine px-4 py-2 rounded-full bg-[#047857] hover:bg-[#065F46] text-xs font-bold text-white shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  Berikutnya
                </button>
              </div>
            </div>

            <div
              ref={journeyScrollRef}
              onScroll={handleJourneyScroll}
              className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory no-scrollbar"
            >
              {JOURNEY_ITEMS.map((item, idx) => (
                <article
                  key={item.year}
                  className={`snap-start shrink-0 w-[260px] sm:w-[290px] rounded-3xl border-2 bg-gradient-to-br ${item.tint} p-5 shadow-[0_8px_22px_rgba(6,78,59,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(6,78,59,0.14)] ${
                    idx === journeyIndex ? "ring-2 ring-emerald-500/40" : ""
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

            {/* Indikator posisi slider */}
            <div className="mt-2 flex items-center justify-center gap-1.5">
              {JOURNEY_ITEMS.map((item, idx) => (
                <button
                  key={item.year}
                  type="button"
                  aria-label={`Lihat ${item.year}`}
                  onClick={() => scrollToJourneyIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === journeyIndex
                      ? "w-8 bg-[#047857]"
                      : "w-2 bg-emerald-400/50 hover:bg-emerald-500/70"
                  }`}
                />
              ))}
            </div>

            {/* CTA Volunteer menyatu dengan Perjalanan Grow Bareng */}
            <div className="mt-7 rounded-3xl border border-emerald-400/50 bg-gradient-to-r from-[#047857] via-[#059669] to-[#0D9488] p-6 sm:p-7 text-white shadow-[0_16px_36px_rgba(5,150,105,0.24)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-100">
                  Gabung Jadi Bagian dari Tim
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-1">
                  Ingin ikut menulis bab berikutnya bersama Grow Bareng?
                </h3>
                <p className="text-xs sm:text-sm text-emerald-50/90 mt-1 font-medium">
                  Kenali peran volunteer, budaya tim, dan peluang berkontribusi di program kami.
                </p>
              </div>
              <Link
                href="/volunteer"
                className="btn-shine shrink-0 inline-flex items-center justify-center rounded-2xl bg-white text-[#064E3B] px-6 py-3.5 text-sm font-extrabold shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50 active:scale-95"
              >
                Lihat Info Volunteer
              </Link>
            </div>
          </section>
        </ScrollReveal>

        {/* KOLABORASI KAMI */}
        <ScrollReveal>
          <section id="kolaborasi" className="mb-12">
            <div className="mb-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B45309] mb-1">
                Kolaborasi
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#053326]">
                Kolaborasi Kami
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {KOLABORASI_PARTNERS.map((partner) => (
                <div
                  key={partner}
                  className="btn-shine flex items-center justify-center text-center rounded-2xl border border-emerald-300/80 bg-gradient-to-br from-[#ECFDF5] via-[#D1FAE5]/80 to-[#E0F2FE]/80 px-4 py-4 text-xs sm:text-sm font-extrabold text-[#064E3B] shadow-[0_6px_16px_rgba(6,78,59,0.06)] transition-all duration-250 hover:-translate-y-1.5 hover:border-emerald-500 hover:shadow-[0_12px_24px_rgba(5,150,105,0.16)] active:scale-95"
                >
                  {partner}
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* FOOTER MINI MENYATU */}
        <footer className="pt-6 border-t border-emerald-800/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-[#065F46]/80">
          <p>&copy; {new Date().getFullYear()} Grow Bareng. All rights reserved.</p>
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#047857] hover:text-[#053326] transition-colors"
          >
            @grow.bareng
          </a>
        </footer>
      </main>

      {/* MODAL DETAIL POSTER */}
      {activeCollection && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#053326]/55 backdrop-blur-sm p-4"
          onClick={() => setActiveCollection(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border-2 border-emerald-300/80 bg-gradient-to-br from-[#ECFDF5] via-[#F0FDF4] to-[#E0F2FE] shadow-2xl"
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
                  <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-emerald-200/80 bg-[#D1FAE5]/70">
                    <button
                      type="button"
                      onClick={() =>
                        setModalSlideIndex(
                          (prev) =>
                            (prev - 1 + activeUploadedSlides.length) %
                            activeUploadedSlides.length
                        )
                      }
                      className="btn-shine text-xs font-bold px-3.5 py-2 rounded-full bg-[#047857] text-white hover:bg-[#065F46] transition-all active:scale-95 cursor-pointer"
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
                      className="btn-shine text-xs font-bold px-3.5 py-2 rounded-full bg-[#047857] text-white hover:bg-[#065F46] transition-all active:scale-95 cursor-pointer"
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
                    className="btn-shine flex items-center justify-center w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#047857] to-[#10B981] text-white text-sm font-bold shadow-lg shadow-emerald-700/20 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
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
