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
      "Ruang untuk konsisten membaca setiap pagi lewat 30 Day Morning Reading Challenge atau rehat dari layar di sesi Digital Detox.",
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
  imageUrl: string; // Isi path gambar ukuran 4:5 (Feed IG), misal: "/posters/bbc-1.jpg"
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
      ? "border-sky-400/25"
      : accent === "amber"
      ? "border-amber-400/25"
      : "border-emerald-400/25";

  const glowBg =
    accent === "sky"
      ? "radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 70%)"
      : accent === "amber"
      ? "radial-gradient(circle, rgba(251,191,36,0.18) 0%, transparent 70%)"
      : "radial-gradient(circle, rgba(16,185,129,0.18) 0%, transparent 70%)";

  const badgeClass =
    accent === "sky"
      ? "border-sky-300/30 bg-sky-400/10 text-sky-200"
      : accent === "amber"
      ? "border-amber-300/30 bg-amber-400/10 text-amber-200"
      : "border-emerald-300/30 bg-emerald-400/10 text-emerald-200";

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#0b0f0d] p-6 text-center">
      <div className="animate-poster-glow absolute inset-0" style={{ background: glowBg }} />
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
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-amber-200">
              Belajar Bareng
            </span>
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-white/75 mt-1">
              Talks
            </span>
          </div>
        )}

        <span
          className={`inline-block text-[10px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full border ${badgeClass}`}
        >
          Segera Hadir
        </span>
        {label && (
          <p className="text-[11px] text-white/50 mt-2">{label}</p>
        )}
      </div>
    </div>
  );
}

function TractionBadgeIcon({ id, accent }: { id: TractionItem["id"]; accent: AccentKey }) {
  const wrapClass =
    accent === "sky"
      ? "from-sky-400/20 to-sky-500/5 border-sky-300/35 text-sky-300"
      : accent === "amber"
      ? "from-amber-400/20 to-amber-500/5 border-amber-300/35 text-amber-300"
      : "from-emerald-400/20 to-emerald-500/5 border-emerald-300/35 text-emerald-300";

  return (
    <div
      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br border transition-transform duration-300 group-hover:scale-110 ${wrapClass}`}
    >
      {id === "followers" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-3.866 0-7 2.239-7 5v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1c0-2.761-3.134-5-7-5Zm7.5-2.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm.5 2a6.47 6.47 0 0 1 2.25.4c1.61.62 2.75 1.84 2.75 3.35V18a1 1 0 0 1-1 1h-3.1a6.45 6.45 0 0 0 .1-1c0-2.06-.92-3.93-2.4-5.22.44-.18.91-.28 1.4-.28Z" />
        </svg>
      )}
      {id === "members" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.91 1.456 5.512 3.738 7.21V22l3.428-1.88c.91.252 1.875.388 2.834.388 5.523 0 10-4.145 10-9.265C22 6.145 17.523 2 12 2Zm-3 10.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm3 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm3 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z" />
        </svg>
      )}
      {id === "posts" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H5Zm4 5.5A1.5 1.5 0 1 1 7.5 10 1.5 1.5 0 0 1 9 8.5Zm9 9.5H6l3.5-4.5 2.5 3 3.5-4.5L18 18Z" />
        </svg>
      )}
      {id === "volunteer" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      )}
      {id === "rating" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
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

  return (
    <div
      className="relative min-h-screen bg-[#080d0b] text-white antialiased overflow-x-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[2px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#00B37E] via-[#6EE7B7] to-amber-300 transition-[width] duration-75"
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
        @keyframes posterGlow {
          0%, 100% { opacity: 0.65; }
          50% { opacity: 1; }
        }
        @keyframes fadeSlideIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-glow-a { animation: glowDriftA 18s ease-in-out infinite; }
        .animate-glow-b { animation: glowDriftB 22s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 28s linear infinite; }
        .animate-poster-glow { animation: posterGlow 5s ease-in-out infinite; }
        .animate-fade-in { animation: fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>

      {/* ==================== LATAR BELAKANG WARM OBSIDIAN + EMERALD + AMBER ==================== */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(16,185,129,0.18) 0%, transparent 60%), radial-gradient(ellipse 60% 42% at 88% 16%, rgba(217,119,6,0.14) 0%, transparent 62%), linear-gradient(180deg, #080d0b 0%, #0b100e 55%, #070a09 100%)",
          }}
        />
        <div
          className="animate-glow-a absolute -top-24 left-[15%] h-[460px] w-[460px] rounded-full opacity-[0.16]"
          style={{ background: "radial-gradient(circle, rgba(16,185,129,0.5) 0%, transparent 70%)" }}
        />
        <div
          className="animate-glow-b absolute top-[14%] right-[8%] h-[420px] w-[420px] rounded-full opacity-[0.14]"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.45) 0%, transparent 70%)" }}
        />
      </div>

      {/* ==================== KONTEN UTAMA (CLEAN, KOMPAK & PROFESIONAL) ==================== */}
      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-16">
        {/* HERO SINGKAT */}
        <section className="mb-12 sm:mb-14 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300 mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Sejak Des 2021 · #BeraniMulaiLagi
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-white leading-[1.1]">
                Tiga Ruang Tumbuh
              </h1>
              <p className="text-sm sm:text-base text-white/68 mt-3 leading-relaxed">
                Platform pengembangan diri untuk anak muda Indonesia. Mulai dari membangun kebiasaan baik, bergerak bersama, hingga berani mengambil langkah pertama.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              className="self-start md:self-auto shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-emerald-300/50 text-xs font-semibold tracking-wide text-white/85 hover:text-white transition-all duration-200 cursor-pointer"
            >
              Lihat Sejarah (2021–2027)
            </button>
          </div>
        </section>

        {/* TIGA RUANG TUMBUH */}
        <section id="ruang-tumbuh" className="mb-16">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/50">
              Pilih Ruang Tumbuh
            </p>
            <span className="text-[11px] text-white/40">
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
                  ? "border-sky-400/75 bg-gradient-to-b from-[#0b1e28]/95 to-[#0b100e]/95 shadow-[0_0_32px_rgba(56,189,248,0.14)]"
                  : item.accent === "amber"
                  ? "border-amber-400/80 bg-gradient-to-b from-[#21190b]/95 to-[#0b100e]/95 shadow-[0_0_32px_rgba(251,191,36,0.14)]"
                  : "border-emerald-400/80 bg-gradient-to-b from-[#092017]/95 to-[#0b100e]/95 shadow-[0_0_32px_rgba(16,185,129,0.16)]";

              const idleCardStyles =
                "border-white/[0.11] bg-gradient-to-b from-[#111614]/90 to-[#0b0f0d]/90 hover:border-white/25";

              const btnStyles =
                item.accent === "sky"
                  ? isSelected
                    ? "bg-gradient-to-r from-sky-400 to-cyan-300 text-[#04141c]"
                    : "bg-white/[0.05] border border-sky-300/30 text-sky-200 hover:bg-sky-400/12"
                  : item.accent === "amber"
                  ? isSelected
                    ? "bg-gradient-to-r from-amber-400 to-yellow-300 text-[#1c1303]"
                    : "bg-white/[0.05] border border-amber-300/30 text-amber-200 hover:bg-amber-400/12"
                  : isSelected
                  ? "bg-gradient-to-r from-[#00B37E] to-[#34D399] text-[#02140e]"
                  : "bg-white/[0.05] border border-emerald-300/30 text-emerald-200 hover:bg-emerald-400/12";

              const accentText =
                item.accent === "sky"
                  ? "text-sky-300"
                  : item.accent === "amber"
                  ? "text-amber-300"
                  : "text-emerald-300";

              return (
                <ScrollReveal key={item.id} delay={idx * 70} className="h-full">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setSelectedId(item.id);
                    }}
                    className={`flex flex-col justify-between h-full rounded-2xl border p-6 transition-all duration-300 cursor-pointer hover:-translate-y-0.5 ${
                      isSelected ? activeCardStyles : idleCardStyles
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-5">
                        <RuangLogo id={item.id} />
                        <span
                          className={`shrink-0 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border ${
                            isSelected
                              ? "border-white/20 bg-white/10 text-white"
                              : "border-white/10 bg-white/[0.03] text-white/55"
                          }`}
                        >
                          {q ? (isFull ? "Ditutup" : hasQuota ? `Sisa ${q.remaining}` : "Buka") : isSelected ? "Dipilih" : "Pilih"}
                        </span>
                      </div>

                      <p className={`text-[10px] font-bold uppercase tracking-[0.14em] mb-1 ${accentText}`}>
                        {item.badgeText}
                      </p>
                      <h2 className="text-xl font-bold tracking-tight text-white mb-1">
                        {item.title}
                      </h2>
                      <p className="text-xs font-medium text-white/50 mb-3">
                        {item.subtitle}
                      </p>
                      <p className="text-sm text-white/68 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="text-[10px] font-medium px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-white/75"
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
                        className={`flex items-center justify-center w-full py-3 rounded-xl text-sm font-bold tracking-tight transition-all duration-200 active:scale-[0.98] ${btnStyles}`}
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

        {/* POSTER & PROGRAM PILIHAN (KLIK = BUKA MODAL 5 SLIDE FOTO 4:5) */}
        <ScrollReveal>
          <section id="poster" className="mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300 mb-1">
                  Poster &amp; Program
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-white">
                  Galeri Poster Kegiatan
                </h2>
              </div>
              <p className="text-xs text-white/50">
                Klik poster untuk melihat 5 slide foto &amp; detail program
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {POSTER_COLLECTIONS.map((col) => {
                const cover = col.slides[0];
                const hoverBorder =
                  col.accent === "sky"
                    ? "hover:border-sky-300/50"
                    : col.accent === "amber"
                    ? "hover:border-amber-300/50"
                    : "hover:border-emerald-300/50";

                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => openPosterModal(col)}
                    className={`group text-left flex flex-col rounded-2xl border border-white/[0.11] bg-[#101513]/90 overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer ${hoverBorder}`}
                  >
                    <div className="relative aspect-[4/5] w-full border-b border-white/[0.08] overflow-hidden">
                      {cover.imageUrl ? (
                        <img
                          src={cover.imageUrl}
                          alt={col.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <PosterPlaceholderVisual ip={col.ip} accent={col.accent} />
                      )}
                      <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-md bg-black/65 border border-white/15 text-white/85">
                        5 Slide
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                          {col.tag}
                        </p>
                        <h3 className="text-sm font-bold text-white mt-1 line-clamp-1">
                          {col.title}
                        </h3>
                        <p className="text-[11px] text-white/55 mt-1 line-clamp-2 leading-relaxed">
                          {col.summary}
                        </p>
                      </div>
                      <span className="mt-3 text-[11px] font-semibold text-white/75 group-hover:text-white transition-colors">
                        Lihat Detail Poster
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </ScrollReveal>

        {/* TRACTION (KOMPAK, BERSIH, COUNT-UP LAMBAT) */}
        <section ref={statsRef} className="mb-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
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
                  className="group rounded-2xl border border-white/[0.1] bg-[#101513]/85 hover:border-white/25 px-5 py-5 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <TractionBadgeIcon id={stat.id} accent={stat.accent} />
                  <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-white mt-3.5">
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
                  <p className="text-[11px] text-white/48 mt-0.5">{stat.sub}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* KOLABORASI KAMI */}
        <ScrollReveal>
          <section id="kolaborasi" className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-white">
                  Kolaborasi Kami
                </h2>
                <p className="text-sm text-white/60 mt-1">
                  Brand dan komunitas yang pernah berkolaborasi bersama Grow Bareng.
                </p>
              </div>
              <Link
                href="/volunteer"
                className="text-xs font-semibold text-white/75 hover:text-emerald-300 transition-colors shrink-0"
              >
                Info Open Volunteer (Ditutup)
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KOLABORASI_PARTNERS.map((partner) => (
                <div
                  key={partner}
                  className="flex items-center justify-center text-center rounded-xl border border-white/[0.09] bg-[#101513]/80 hover:border-white/25 px-4 py-4 text-xs sm:text-sm font-semibold text-white/78 hover:text-white transition-all duration-200"
                >
                  {partner}
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* FOOTER MINIMAL & RAPI */}
        <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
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
              Volunteer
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

      {/* ==================== MODAL DETAIL POSTER (5 SLIDE 4:5 FEED IG) ==================== */}
      {activeCollection && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4"
          onClick={() => setActiveCollection(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/15 bg-gradient-to-br from-[#121815] to-[#0a0e0c] shadow-[0_28px_90px_rgba(0,0,0,0.7)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Kiri: Viewer Foto 4:5 (Feed IG) */}
              <div className="md:col-span-6 relative border-b md:border-b-0 md:border-r border-white/10 bg-[#080c0a]">
                <div className="aspect-[4/5] w-full relative overflow-hidden">
                  {activeCollection.slides[modalSlideIndex].imageUrl ? (
                    <img
                      src={activeCollection.slides[modalSlideIndex].imageUrl}
                      alt={activeCollection.slides[modalSlideIndex].caption}
                      className="w-full h-full object-cover animate-fade-in"
                    />
                  ) : (
                    <PosterPlaceholderVisual
                      ip={activeCollection.ip}
                      accent={activeCollection.accent}
                      label={`${activeCollection.slides[modalSlideIndex].label} · 4:5 Feed IG`}
                    />
                  )}
                </div>

                {/* Navigasi Slide Tanpa Panah */}
                <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-white/10 bg-[#0b0f0d]">
                  <button
                    type="button"
                    onClick={() =>
                      setModalSlideIndex(
                        (prev) =>
                          (prev - 1 + activeCollection.slides.length) %
                          activeCollection.slides.length
                      )
                    }
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-white/35 cursor-pointer"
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
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === modalSlideIndex
                            ? "w-6 bg-emerald-400"
                            : "w-1.5 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setModalSlideIndex(
                        (prev) => (prev + 1) % activeCollection.slides.length
                      )
                    }
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-white/35 cursor-pointer"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>

              {/* Kanan: Penjelasan & CTA Daftar */}
              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-300">
                      {activeCollection.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveCollection(null)}
                      className="text-xs font-semibold px-3 py-1 rounded-lg border border-white/15 text-white/70 hover:text-white hover:border-white/35 cursor-pointer"
                    >
                      Tutup
                    </button>
                  </div>

                  <h3 className="text-2xl font-extrabold tracking-tight text-white leading-snug">
                    {activeCollection.title}
                  </h3>
                  <p className="text-xs font-medium text-white/55 mt-1">
                    Slide 0{modalSlideIndex + 1} dari 0{activeCollection.slides.length} ·{" "}
                    {activeCollection.slides[modalSlideIndex].caption}
                  </p>

                  <p className="text-sm text-white/72 leading-relaxed mt-5">
                    {activeCollection.fullDescription}
                  </p>

                  <div className="mt-6 space-y-2 text-xs text-white/75 border-t border-white/10 pt-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-white/45">Jadwal</span>
                      <span className="font-semibold text-white/90">{activeCollection.date}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-white/45">Lokasi</span>
                      <span className="font-semibold text-white/90 text-right">{activeCollection.location}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href={activeCollection.ctaHref}
                    onClick={() => setActiveCollection(null)}
                    className="flex items-center justify-center w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00B37E] to-[#34D399] hover:brightness-110 text-[#02140e] text-sm font-bold transition-all active:scale-[0.98]"
                  >
                    {activeCollection.ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL SEJARAH GROW BARENG (2021 - 2027) ==================== */}
      {historyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setHistoryOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-gradient-to-b from-[#121815] to-[#0a0e0c] p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  Journey
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight text-white mt-1">
                  Sejarah Grow Bareng (2021–2027)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-white/35 cursor-pointer"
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
