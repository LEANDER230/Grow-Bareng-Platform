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
};

const TIGA_RUANG_TUMBUH: RuangTumbuh[] = [
  {
    id: "bbc",
    kicker: "Literasi & Kenal Diri",
    title: "Baca Bareng Club",
    description:
      "Ruang buat kamu yang pengin konsisten membaca lewat 30 Day Challenge atau rehat dari layar di Digital Detox.",
    ctaLabel: "Buka Baca Bareng",
    href: "/baca-bareng-club",
    accent: "sky",
  },
  {
    id: "hm",
    kicker: "Fun, Sport & Networking",
    title: "Hours & Miles",
    description:
      "Lari santai tanpa mikirin kecepatan sekaligus kenalan sama circle baru lewat Running & Back to Nature.",
    ctaLabel: "Buka Hours & Miles",
    href: "/hours-and-miles",
    accent: "emerald",
  },
  {
    id: "bmf",
    kicker: "Festival Tahunan",
    title: "Berani Mulai Festival",
    description:
      "Perayaan tahunan buat kamu yang pengin berhenti overthinking dan akhirnya berani ngambil langkah pertama.",
    ctaLabel: "Lihat Festival",
    href: "/berani-mulai-festival",
    accent: "amber",
  },
];

const POSTERS_SHOWCASE = [
  {
    id: "belajar-bareng-talks",
    tag: "Grow Bareng Talks",
    title: "Belajar Bareng Talks",
    subtitle: "Sesi diskusi & insight bersama pembicara inspiratif",
    imageUrl: "", // Isi path poster kamu, misal: "/posters/belajar-bareng-talks.jpg"
    href: "/berani-mulai-festival",
  },
  {
    id: "30-day-reading",
    tag: "Baca Bareng Club",
    title: "30-Day Morning Reading",
    subtitle: "Bangun habit baca buku setiap jam 05.00 WIB",
    imageUrl: "", // Isi path poster kamu, misal: "/posters/30-day-reading.jpg"
    href: "/baca-bareng-club",
  },
  {
    id: "digital-detox",
    tag: "Baca Bareng Club",
    title: "Digital Detox Offline",
    subtitle: "Lepas dari layar, baca bareng & diskusi tatap muka",
    imageUrl: "", // Isi path poster kamu, misal: "/posters/digital-detox.jpg"
    href: "/baca-bareng-club",
  },
  {
    id: "hours-and-miles",
    tag: "Hours & Miles",
    title: "Running & Back to Nature",
    subtitle: "Lari santai & eksplorasi alam bareng circle baru",
    imageUrl: "", // Isi path poster kamu, misal: "/posters/running-nature.jpg"
    href: "/hours-and-miles",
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
  colorClass: string;
  ringClass: string;
};

const TRACTION_STATS: TractionItem[] = [
  {
    id: "followers",
    prefix: ">",
    target: 45,
    suffix: "K",
    label: "Followers",
    sub: "Seluruh kanal media sosial",
    colorClass: "text-[#6EE7B7]",
    ringClass: "border-[#34D399]/35 bg-[#00B37E]/10",
  },
  {
    id: "members",
    prefix: ">",
    target: 8,
    suffix: "K",
    label: "Active Members",
    sub: "Telegram & WhatsApp",
    colorClass: "text-sky-300",
    ringClass: "border-sky-300/35 bg-sky-400/10",
  },
  {
    id: "posts",
    prefix: ">",
    target: 1,
    suffix: "K",
    label: "Posts",
    sub: "Konten konsisten & relate",
    colorClass: "text-amber-300",
    ringClass: "border-amber-300/35 bg-amber-400/10",
  },
  {
    id: "volunteer",
    target: 100,
    suffix: "+",
    label: "Volunteer Alumni",
    sub: "Tim berdedikasi",
    colorClass: "text-[#6EE7B7]",
    ringClass: "border-[#34D399]/35 bg-[#00B37E]/10",
  },
  {
    id: "rating",
    target: 4.8,
    decimals: 1,
    suffix: "/5",
    label: "Satisfaction",
    sub: "Umpan balik peserta",
    colorClass: "text-amber-300",
    ringClass: "border-amber-300/35 bg-amber-400/10",
  },
];

const JOURNEY_ITEMS = [
  { year: "Des 2021", title: "TikTok Personal Account", desc: "Awal berbagi cerita & insight self-development." },
  { year: "Jan 2022", title: "Telegram Communities", desc: "Wadah kumpul pertama untuk bertumbuh bareng." },
  { year: "Mar 2022", title: "Build Grow Bareng", desc: "Resmi hadir sebagai platform #BeraniMulaiLagi." },
  { year: "Feb 2024", title: "10.000 Followers IG", desc: "Komunitas berkembang pesat secara organik." },
  { year: "Des 2025", title: "Kolaborasi & Offline Event", desc: "Kampanye bersama brand & aktivitas tatap muka." },
  { year: "Saat Ini", title: "Ekosistem & Subscription", desc: "30 Days Challenge bulanan, 100+ alumni volunteer, rating 4.8/5." },
  { year: "2027", title: "Ekspansi & Festival", desc: "Hadir di Bandung & Yogyakarta, festival tahunan, dan agency." },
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
      <div className="h-16 w-[180px] flex items-center justify-start overflow-visible">
        <div className="origin-left scale-[1.0] flex items-center [&>*]:max-h-14 [&>*]:w-auto [&>*]:object-contain">
          <BacaBarengLogo size="md" />
        </div>
      </div>
    );
  }
  if (id === "hm") {
    return (
      <div className="h-16 w-[180px] flex items-center justify-start overflow-visible">
        <div className="origin-left scale-[1.22] flex items-center [&>*]:max-h-14 [&>*]:w-auto [&>*]:object-contain">
          <HoursAndMilesLogo size="md" />
        </div>
      </div>
    );
  }
  return (
    <div className="h-16 w-[180px] flex items-center justify-start overflow-visible">
      <div className="origin-left scale-[1.25] flex items-center [&>*]:max-h-14 [&>*]:w-auto [&>*]:object-contain">
        <BeraniMulaiLogo size="md" />
      </div>
    </div>
  );
}

function PremiumTractionIcon({ id, className }: { id: TractionItem["id"]; className: string }) {
  if (id === "followers") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  if (id === "members") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        <path d="M8 12h.01" />
        <path d="M12 12h.01" />
        <path d="M16 12h.01" />
      </svg>
    );
  }
  if (id === "posts") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="3" rx="4" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      </svg>
    );
  }
  if (id === "volunteer") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.25l2.917 5.91 6.523.948-4.72 4.6 1.114 6.496L12 17.136l-5.834 3.068 1.114-6.496-4.72-4.6 6.523-.948L12 2.25z" />
    </svg>
  );
}

/**
 * Animasi count-up lebih lambat (3,2 detik) dan ter-reset otomatis
 * setiap kali bagian ini kembali masuk ke layar saat di-scroll.
 */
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
    const duration = 3200; // Lebih lambat & elegan
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      // Ease out quartic agar sangat halus saat mendekati angka akhir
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
      { threshold: 0.12 }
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

  const waUrl = (text: string) =>
    `https://wa.me/${CP_WA_NUMBER}?text=${encodeURIComponent(text)}`;

  return (
    <div
      className="relative min-h-screen bg-[#041d15] text-white antialiased overflow-x-hidden"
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
        @keyframes ambientDrift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(3%, -2%, 0) scale(1.06); }
        }
        @keyframes ambientDriftAlt {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-3%, 2.5%, 0) scale(1.05); }
        }
        @keyframes floatDot {
          0%, 100% { transform: translateY(0px); opacity: 0.25; }
          50% { transform: translateY(-14px); opacity: 0.8; }
        }
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-ambient-1 { animation: ambientDrift 16s ease-in-out infinite; }
        .animate-ambient-2 { animation: ambientDriftAlt 20s ease-in-out infinite; }
        .animate-float-dot { animation: floatDot 6s ease-in-out infinite; }
        .animate-fade-up { animation: fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>

      {/* ==================== LATAR BELAKANG GROW BARENG (BERSIH, EDITORIAL, HIDUP) ==================== */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #05251a 0%, #041d15 55%, #02120d 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #6EE7B7 1px, transparent 1px), linear-gradient(to bottom, #6EE7B7 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div
          className="animate-ambient-1 absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full opacity-[0.18]"
          style={{ background: "radial-gradient(circle, #00B37E 0%, transparent 70%)" }}
        />
        <div
          className="animate-ambient-2 absolute top-1/3 -right-24 h-[460px] w-[460px] rounded-full opacity-[0.12]"
          style={{ background: "radial-gradient(circle, #34D399 0%, transparent 70%)" }}
        />
        {/* Partikel Cahaya Halus */}
        <span className="animate-float-dot absolute top-[18%] left-[12%] h-1.5 w-1.5 rounded-full bg-[#6EE7B7]" />
        <span className="animate-float-dot absolute top-[32%] left-[78%] h-1.5 w-1.5 rounded-full bg-amber-300" style={{ animationDelay: "1.4s" }} />
        <span className="animate-float-dot absolute top-[58%] left-[24%] h-1 w-1 rounded-full bg-sky-300" style={{ animationDelay: "2.3s" }} />
        <span className="animate-float-dot absolute top-[72%] left-[86%] h-1.5 w-1.5 rounded-full bg-[#6EE7B7]" style={{ animationDelay: "0.8s" }} />
      </div>

      {/* ==================== KONTEN UTAMA ==================== */}
      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-20">
        {/* HERO SINGKAT & TO THE POINT */}
        <section className="mb-12 sm:mb-14 animate-fade-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-3">
                Sejak Des 2021 · #BeraniMulaiLagi
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                Tiga Ruang Tumbuh
              </h1>
              <p className="text-sm sm:text-base text-white/70 mt-3 leading-relaxed">
                Platform pengembangan diri untuk anak muda Indonesia. Mulai dari membangun kebiasaan baik, bergerak bareng, hingga berani mengambil langkah pertama.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              className="self-start md:self-auto shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 hover:border-[#6EE7B7]/60 bg-transparent text-xs font-semibold text-white/85 hover:text-white transition-all duration-200 cursor-pointer"
            >
              <span>Lihat Sejarah (2021–2027)</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </section>

        {/* TIGA RUANG TUMBUH (SIMETRIS & PROPORSIONAL) */}
        <section id="ruang-tumbuh" className="mb-16 sm:mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {TIGA_RUANG_TUMBUH.map((item, idx) => {
              const q = quotas[item.id];
              const isFull = q ? q.isFull : false;
              const hasQuota = q && q.total > 0;

              const hoverBorder =
                item.accent === "sky"
                  ? "hover:border-sky-300/45"
                  : item.accent === "amber"
                  ? "hover:border-amber-300/45"
                  : "hover:border-[#34D399]/50";

              const btnStyle =
                item.accent === "sky"
                  ? "border-sky-300/35 text-sky-200 hover:border-sky-300 hover:text-white"
                  : item.accent === "amber"
                  ? "border-amber-300/35 text-amber-200 hover:border-amber-300 hover:text-white"
                  : "border-[#34D399]/40 text-[#6EE7B7] hover:border-[#6EE7B7] hover:text-white";

              return (
                <ScrollReveal key={item.id} delay={idx * 90} className="h-full">
                  <div
                    className={`flex flex-col justify-between h-full rounded-2xl border border-white/[0.11] bg-[#041d15]/60 p-6 transition-all duration-300 hover:-translate-y-1 ${hoverBorder}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-6">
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
                    </div>

                    <div className="mt-8">
                      <Link
                        href={item.href}
                        className={`flex items-center justify-center w-full py-3 rounded-xl border bg-transparent text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${btnStyle}`}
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

        {/* POSTER BELAJAR BARENG TALKS & AGENDA UTAMA */}
        <ScrollReveal>
          <section id="poster" className="mb-16 sm:mb-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Poster &amp; Program Pilihan
                </h2>
                <p className="text-sm text-white/65 mt-1">
                  Termasuk Belajar Bareng Talks, Digital Detox, 30-Day Challenge, dan Hours &amp; Miles.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {POSTERS_SHOWCASE.map((poster) => (
                <Link
                  key={poster.id}
                  href={poster.href}
                  className="group flex flex-col rounded-2xl border border-white/[0.11] bg-[#041d15]/55 hover:border-[#34D399]/45 overflow-hidden transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/5] w-full bg-black/25 border-b border-white/[0.08] overflow-hidden flex items-center justify-center">
                    {poster.imageUrl ? (
                      <img
                        src={poster.imageUrl}
                        alt={poster.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="p-4 text-center">
                        <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/15 text-white/60 mb-2">
                          Poster 4:5
                        </span>
                        <p className="text-[11px] font-semibold text-white/80">
                          {poster.title}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6EE7B7]">
                      {poster.tag}
                    </p>
                    <h3 className="text-sm font-bold text-white mt-1 line-clamp-1">
                      {poster.title}
                    </h3>
                    <p className="text-[11px] text-white/55 mt-1 line-clamp-2">
                      {poster.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* TRACTION (IKON PREMIUM & COUNT-UP LAMBAT SETIAP KALI TERLIHAT) */}
        <section ref={statsRef} className="mb-16 sm:mb-20">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {TRACTION_STATS.map((stat) => (
              <div
                key={stat.id}
                className="group rounded-2xl border border-white/[0.1] bg-[#041d15]/55 hover:border-white/25 px-5 py-5 transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${stat.ringClass} mb-4 transition-transform duration-300 group-hover:scale-110`}
                >
                  <PremiumTractionIcon id={stat.id} className={`w-5 h-5 ${stat.colorClass}`} />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  <CountUpNumber
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    active={statsVisible}
                    triggerKey={statsTrigger}
                  />
                </p>
                <p className={`text-xs font-semibold mt-1 ${stat.colorClass}`}>
                  {stat.label}
                </p>
                <p className="text-[11px] text-white/50 mt-0.5">{stat.sub}</p>
              </div>
            ))}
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
                className="text-xs font-semibold text-[#6EE7B7] hover:text-white underline underline-offset-4 transition-colors shrink-0"
              >
                Ajak Kolaborasi
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KOLABORASI_PARTNERS.map((partner) => (
                <div
                  key={partner}
                  className="flex items-center justify-center text-center rounded-xl border border-white/[0.1] bg-[#041d15]/50 hover:border-white/25 px-4 py-5 text-xs sm:text-sm font-semibold text-white/80 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  {partner}
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* OPEN VOLUNTEER & KONTAK RINGKAS (DENGAN IKON PROFESIONAL) */}
        <ScrollReveal>
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
            <Link
              href="/volunteer"
              className="group rounded-2xl border border-white/[0.11] bg-[#041d15]/55 hover:border-amber-300/45 p-5 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/35 bg-amber-400/10 text-amber-300 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M19 8v6M22 11h-6" />
                  </svg>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-200">
                    Open Volunteer · Ditutup
                  </span>
                  <p className="text-sm font-bold text-white mt-1">Info Divisi &amp; Waitlist</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-white/65 group-hover:text-white mt-4 transition-colors">
                Buka halaman &rarr;
              </span>
            </Link>

            <a
              href={waUrl("Halo Admin Grow Bareng, saya ingin bertanya tentang program & jadwal kegiatan terdekat.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/[0.11] bg-[#041d15]/55 hover:border-[#34D399]/50 p-5 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#34D399]/35 bg-[#00B37E]/10 text-[#6EE7B7] transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.37-.15-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6EE7B7]">
                    WhatsApp Admin
                  </span>
                  <p className="text-sm font-bold text-white mt-1">Tanya Admin Grow Bareng</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-white/65 group-hover:text-white mt-4 transition-colors">
                Chat sekarang &rarr;
              </span>
            </a>

            <a
              href={WA_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/[0.11] bg-[#041d15]/55 hover:border-sky-300/45 p-5 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-300/35 bg-sky-400/10 text-sky-300 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                    Komunitas
                  </span>
                  <p className="text-sm font-bold text-white mt-1">Gabung Grup WhatsApp</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-white/65 group-hover:text-white mt-4 transition-colors">
                Gabung &rarr;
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setHistoryOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#041d15] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6EE7B7]">
                  Journey
                </p>
                <h2 className="text-2xl font-extrabold text-white mt-1">
                  Sejarah Grow Bareng (2021–2027)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/15 text-white/75 hover:text-white hover:border-white/35 cursor-pointer"
              >
                Tutup
              </button>
            </div>

            <div className="space-y-4 border-l border-white/15 pl-5">
              {JOURNEY_ITEMS.map((item) => (
                <div key={item.year} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#34D399]" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7]">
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
