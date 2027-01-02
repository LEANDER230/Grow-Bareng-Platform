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

type RuangTumbuh = {
  id: "bbc" | "hm" | "bmf";
  category: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  href: string;
  accent: "sky" | "emerald" | "amber";
};

const TIGA_RUANG_TUMBUH: RuangTumbuh[] = [
  {
    id: "bbc",
    category: "Literasi & Kenal Diri",
    title: "Baca Bareng Club",
    subtitle: "30-Day Reading · Digital Detox",
    description:
      "Ruang untuk konsisten membaca setiap pagi atau rehat sejenak dari layar bersama circle baca.",
    ctaLabel: "Buka Baca Bareng Club",
    href: "/baca-bareng-club",
    accent: "sky",
  },
  {
    id: "hm",
    category: "Fun, Sport & Networking",
    title: "Hours & Miles",
    subtitle: "Running · Back to Nature",
    description:
      "Lari santai pemula friendly sekaligus membangun koneksi baru lewat aktivitas olahraga dan alam.",
    ctaLabel: "Buka Hours & Miles",
    href: "/hours-and-miles",
    accent: "emerald",
  },
  {
    id: "bmf",
    category: "Festival Tahunan",
    title: "Berani Mulai Festival",
    subtitle: "Self Development Festival",
    description:
      "Perayaan tahunan untuk berhenti overthinking dan berani mengambil langkah pertama bersama.",
    ctaLabel: "Buka Festival",
    href: "/berani-mulai-festival",
    accent: "amber",
  },
];

type PosterSlide = {
  id: string;
  caption: string;
  imageUrl: string;
};

type PosterCollection = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  fullDescription: string;
  date: string;
  location: string;
  ctaLabel: string;
  ctaHref: string;
  slides: PosterSlide[];
};

/**
 * Langsung taruh file poster ukuran 4:5 (Feed IG) di folder public/posters/
 * Gambar pada slide[0] akan LANGSUNG tampil sebagai sampul kartu di beranda.
 */
const POSTER_COLLECTIONS: PosterCollection[] = [
  {
    id: "talks",
    tag: "Grow Bareng Talks",
    title: "Belajar Bareng Talks",
    summary: "Diskusi dan bedah perspektif bersama pembicara inspiratif.",
    fullDescription:
      "Sesi berbagi santai namun mendalam seputar karier, kebiasaan harian, dan keberanian mengambil langkah pertama bersama praktisi pilihan.",
    date: "Segera Hadir · 2027",
    location: "Online & Offline Session",
    ctaLabel: "Lihat Info Festival & Talks",
    ctaHref: "/berani-mulai-festival",
    slides: [
      { id: "t-1", caption: "Poster Utama Belajar Bareng Talks", imageUrl: "/posters/belajar-bareng-talks-1.jpg" },
      { id: "t-2", caption: "Highlight topik pembahasan", imageUrl: "/posters/belajar-bareng-talks-2.jpg" },
      { id: "t-3", caption: "Profil pembicara", imageUrl: "/posters/belajar-bareng-talks-3.jpg" },
      { id: "t-4", caption: "Rundown kegiatan", imageUrl: "/posters/belajar-bareng-talks-4.jpg" },
      { id: "t-5", caption: "Informasi pendaftaran", imageUrl: "/posters/belajar-bareng-talks-5.jpg" },
    ],
  },
  {
    id: "bbc-reading",
    tag: "Baca Bareng Club",
    title: "30-Day Morning Reading",
    summary: "Bangun habit baca buku setiap pukul 05.00 WIB.",
    fullDescription:
      "Program bulanan untuk menjaga konsistensi membaca buku bersama setiap pagi dalam suasana tenang dan saling mendukung.",
    date: "Batch Bulanan · 05.00 WIB",
    location: "Live Online Community",
    ctaLabel: "Daftar Baca Bareng Club",
    ctaHref: "/baca-bareng-club",
    slides: [
      { id: "br-1", caption: "Poster Utama 30-Day Morning Reading", imageUrl: "/posters/bbc-reading-1.jpg" },
      { id: "br-2", caption: "Jadwal rutin baca pagi", imageUrl: "/posters/bbc-reading-2.jpg" },
      { id: "br-3", caption: "Sistem check-in harian", imageUrl: "/posters/bbc-reading-3.jpg" },
      { id: "br-4", caption: "Manfaat bergabung", imageUrl: "/posters/bbc-reading-4.jpg" },
      { id: "br-5", caption: "Panduan pendaftaran", imageUrl: "/posters/bbc-reading-5.jpg" },
    ],
  },
  {
    id: "bbc-detox",
    tag: "Baca Bareng Club",
    title: "Digital Detox Offline",
    summary: "Rehat dari layar, baca buku, dan diskusi tatap muka.",
    fullDescription:
      "Sesi akhir pekan untuk meletakkan ponsel sejenak. Membaca buku favorit, journaling, dan ngobrol santai di ruang terbuka hijau.",
    date: "Weekend Session",
    location: "Taman Suropati, Jakarta Pusat",
    ctaLabel: "Daftar Digital Detox",
    ctaHref: "/baca-bareng-club",
    slides: [
      { id: "bd-1", caption: "Poster Utama Digital Detox", imageUrl: "/posters/bbc-detox-1.jpg" },
      { id: "bd-2", caption: "Alur kegiatan santai", imageUrl: "/posters/bbc-detox-2.jpg" },
      { id: "bd-3", caption: "Perlengkapan yang disarankan", imageUrl: "/posters/bbc-detox-3.jpg" },
      { id: "bd-4", caption: "Titik kumpul & akses", imageUrl: "/posters/bbc-detox-4.jpg" },
      { id: "bd-5", caption: "Dokumentasi sesi", imageUrl: "/posters/bbc-detox-5.jpg" },
    ],
  },
  {
    id: "hm-activities",
    tag: "Hours & Miles",
    title: "Running & Back to Nature",
    summary: "Lari santai easy pace & trip alam bareng circle baru.",
    fullDescription:
      "Kombinasi olahraga ringan dan suasana sosial yang hangat. Pilih lari santai di GBK atau perjalanan alam terkurasi di Bogor.",
    date: "Jadwal Terkurasi",
    location: "GBK Jakarta & Pamijahan, Bogor",
    ctaLabel: "Daftar Hours & Miles",
    ctaHref: "/hours-and-miles",
    slides: [
      { id: "hm-1", caption: "Poster Utama Hours & Miles", imageUrl: "/posters/hm-1.jpg" },
      { id: "hm-2", caption: "Rute lari easy pace", imageUrl: "/posters/hm-2.jpg" },
      { id: "hm-3", caption: "Back to Nature", imageUrl: "/posters/hm-3.jpg" },
      { id: "hm-4", caption: "Fasilitas kegiatan", imageUrl: "/posters/hm-4.jpg" },
      { id: "hm-5", caption: "Kuota & pendaftaran", imageUrl: "/posters/hm-5.jpg" },
    ],
  },
];

const TRACTION_STATS = [
  { prefix: ">", target: 45, suffix: "K", label: "Followers", sub: "Seluruh kanal" },
  { prefix: ">", target: 8, suffix: "K", label: "Active Members", sub: "Telegram & WhatsApp" },
  { prefix: ">", target: 1, suffix: "K", label: "Posts", sub: "Konten konsisten" },
  { prefix: "", target: 100, suffix: "+", label: "Volunteer Alumni", sub: "Tim berdedikasi" },
  { prefix: "", target: 4.8, decimals: 1, suffix: "/5", label: "Satisfaction", sub: "Rating peserta" },
];

const JOURNEY_ITEMS = [
  { year: "Des 2021", title: "TikTok Personal Account", desc: "Awal berbagi cerita & insight self-development." },
  { year: "Jan 2022", title: "Telegram Communities", desc: "Ruang kumpul pertama untuk bertumbuh bareng." },
  { year: "Mar 2022", title: "Build Grow Bareng", desc: "Resmi hadir sebagai platform #BeraniMulaiLagi." },
  { year: "Feb 2024", title: "10.000 Followers Instagram", desc: "Ekosistem berkembang secara organik." },
  { year: "Des 2025", title: "Kolaborasi & Offline Activity", desc: "Kampanye bersama brand dan kegiatan tatap muka." },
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
      <div className="h-14 w-[170px] flex items-center justify-start overflow-visible">
        <div className="origin-left scale-[0.95] flex items-center [&>*]:max-h-12 [&>*]:w-auto [&>*]:object-contain">
          <BacaBarengLogo size="md" />
        </div>
      </div>
    );
  }
  if (id === "hm") {
    return (
      <div className="h-14 w-[170px] flex items-center justify-start overflow-visible">
        <div className="origin-left scale-[1.18] flex items-center [&>*]:max-h-12 [&>*]:w-auto [&>*]:object-contain">
          <HoursAndMilesLogo size="md" />
        </div>
      </div>
    );
  }
  return (
    <div className="h-14 w-[170px] flex items-center justify-start overflow-visible">
      <div className="origin-left scale-[1.2] flex items-center [&>*]:max-h-12 [&>*]:w-auto [&>*]:object-contain">
        <BeraniMulaiLogo size="md" />
      </div>
    </div>
  );
}

/**
 * Menampilkan gambar poster secara langsung.
 * Jika file gambar belum ada di public/posters/, tampil fallback bersih "Segera Hadir".
 */
function PosterImage({
  src,
  alt,
  title,
  className = "",
}: {
  src: string;
  alt: string;
  title: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#121715] px-5 text-center">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45 mb-2">
          Segera Hadir
        </span>
        <p className="text-sm font-semibold text-white/80 leading-snug">{title}</p>
        <p className="text-[11px] text-white/40 mt-1">Poster 4:5</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

function CountUpNumber({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  active,
  triggerKey,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  active: boolean;
  triggerKey: number;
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
      const eased = 1 - Math.pow(1 - p, 3);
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
  const [quotas, setQuotas] = useState<Record<string, QuotaInfo>>({});
  const [activeCollection, setActiveCollection] = useState<PosterCollection | null>(null);
  const [modalSlideIndex, setModalSlideIndex] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const [statsTrigger, setStatsTrigger] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);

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
      className="min-h-screen bg-[#090C0B] text-white antialiased"
      style={{ fontFamily: "'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, sans-serif" }}
    >
      <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-16">
        {/* HERO COMPACT & TO THE POINT */}
        <section className="pb-12 border-b border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-400 mb-2.5">
                Sejak Desember 2021 · #BeraniMulaiLagi
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.1]">
                Tiga Ruang Tumbuh
              </h1>
              <p className="text-sm sm:text-base text-white/65 mt-3 leading-relaxed">
                Platform pengembangan diri untuk anak muda Indonesia. Pilih ruang bertumbuh sesuai kebutuhanmu.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              className="self-start md:self-auto shrink-0 px-4 py-2.5 rounded-lg border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/30 text-xs font-semibold text-white/85 transition-colors cursor-pointer"
            >
              Sejarah 2021–2027
            </button>
          </div>
        </section>

        {/* TIGA RUANG TUMBUH */}
        <section id="ruang-tumbuh" className="py-12 border-b border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {TIGA_RUANG_TUMBUH.map((item) => {
              const q = quotas[item.id];
              const statusText = q
                ? q.isFull
                  ? "Ditutup"
                  : q.total > 0
                  ? `Sisa ${q.remaining}`
                  : "Buka"
                : null;

              const btnColor =
                item.accent === "sky"
                  ? "bg-sky-400 text-[#04141c] hover:bg-sky-300"
                  : item.accent === "amber"
                  ? "bg-amber-400 text-[#1c1303] hover:bg-amber-300"
                  : "bg-emerald-400 text-[#02140e] hover:bg-emerald-300";

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#101513] p-6 transition-colors duration-200 hover:border-white/25"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <RuangLogo id={item.id} />
                      {statusText && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded border border-white/15 text-white/70">
                          {statusText}
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/45 mb-1">
                      {item.category}
                    </p>
                    <h2 className="text-xl font-bold tracking-tight text-white">
                      {item.title}
                    </h2>
                    <p className="text-xs text-white/50 mt-0.5 mb-3">
                      {item.subtitle}
                    </p>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7">
                    <Link
                      href={item.href}
                      className={`flex items-center justify-center w-full py-2.5 rounded-lg text-sm font-semibold transition-colors ${btnColor}`}
                    >
                      {item.ctaLabel}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* GALERI POSTER (LANGSUNG TAMPIL GAMBAR 4:5) */}
        <section id="poster" className="py-12 border-b border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-white">
                Poster Program
              </h2>
              <p className="text-sm text-white/55 mt-1">
                Klik poster untuk melihat 5 slide foto dan informasi lengkap.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {POSTER_COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => openPosterModal(col)}
                className="group text-left flex flex-col rounded-xl border border-white/10 bg-[#101513] overflow-hidden transition-colors duration-200 hover:border-white/30 cursor-pointer"
              >
                <div className="relative aspect-[4/5] w-full border-b border-white/10 overflow-hidden bg-[#121715]">
                  <PosterImage
                    src={col.slides[0].imageUrl}
                    alt={col.title}
                    title={col.title}
                    className="transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute top-2.5 right-2.5 text-[10px] font-semibold px-2 py-0.5 rounded bg-black/75 border border-white/15 text-white/90">
                    5 Slide
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                    {col.tag}
                  </p>
                  <h3 className="text-sm font-bold text-white mt-0.5 line-clamp-1">
                    {col.title}
                  </h3>
                  <p className="text-[11px] text-white/55 mt-1 line-clamp-2 leading-relaxed">
                    {col.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* TRACTION (TIPOGRAFI MURNI, BERSIH, PROFESIONAL) */}
        <section ref={statsRef} className="py-12 border-b border-white/10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {TRACTION_STATS.map((stat) => (
              <div key={stat.label} className="border-l border-white/15 pl-4">
                <p className="text-3xl font-bold tracking-tight text-white">
                  <CountUpNumber
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    active={statsVisible}
                    triggerKey={statsTrigger}
                  />
                </p>
                <p className="text-xs font-semibold text-emerald-400 mt-1">
                  {stat.label}
                </p>
                <p className="text-[11px] text-white/45 mt-0.5">{stat.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* KOLABORASI KAMI */}
        <section id="kolaborasi" className="py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-white">
                Kolaborasi Kami
              </h2>
              <p className="text-sm text-white/55 mt-1">
                Brand dan komunitas yang pernah berkolaborasi bersama Grow Bareng.
              </p>
            </div>
            <Link
              href="/volunteer"
              className="text-xs font-semibold text-white/70 hover:text-emerald-400 transition-colors shrink-0"
            >
              Info Volunteer (Ditutup)
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {KOLABORASI_PARTNERS.map((partner) => (
              <div
                key={partner}
                className="flex items-center justify-center text-center rounded-lg border border-white/10 bg-[#101513] px-4 py-3.5 text-xs sm:text-sm font-medium text-white/80"
              >
                {partner}
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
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

      {/* MODAL DETAIL POSTER (5 SLIDE FOTO 4:5) */}
      {activeCollection && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setActiveCollection(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#101513]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 border-b md:border-b-0 md:border-r border-white/10 bg-[#090C0B]">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <PosterImage
                    src={activeCollection.slides[modalSlideIndex].imageUrl}
                    alt={activeCollection.slides[modalSlideIndex].caption}
                    title={activeCollection.title}
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-white/10 bg-[#0c100e]">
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
                          idx === modalSlideIndex ? "w-5 bg-emerald-400" : "w-1.5 bg-white/25"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setModalSlideIndex((prev) => (prev + 1) % activeCollection.slides.length)
                    }
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-white/35 cursor-pointer"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-400">
                      {activeCollection.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveCollection(null)}
                      className="text-xs font-semibold px-3 py-1 rounded-lg border border-white/15 text-white/75 hover:text-white cursor-pointer"
                    >
                      Tutup
                    </button>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-white">
                    {activeCollection.title}
                  </h3>
                  <p className="text-xs text-white/50 mt-1">
                    Slide {modalSlideIndex + 1} dari {activeCollection.slides.length} ·{" "}
                    {activeCollection.slides[modalSlideIndex].caption}
                  </p>

                  <p className="text-sm text-white/75 leading-relaxed mt-5">
                    {activeCollection.fullDescription}
                  </p>

                  <div className="mt-6 space-y-2.5 text-xs border-t border-white/10 pt-5">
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
                    className="flex items-center justify-center w-full py-3 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-[#02140e] text-sm font-semibold transition-colors"
                  >
                    {activeCollection.ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL SEJARAH GROW BARENG (2021 - 2027) */}
      {historyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setHistoryOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#101513] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-400">
                  Journey
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-white mt-1">
                  Sejarah Grow Bareng (2021–2027)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/15 text-white/80 hover:text-white cursor-pointer"
              >
                Tutup
              </button>
            </div>

            <div className="space-y-4 border-l border-white/15 pl-5">
              {JOURNEY_ITEMS.map((item) => (
                <div key={item.year} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                    {item.year}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-0.5">{item.title}</h3>
                  <p className="text-xs text-white/65 mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
