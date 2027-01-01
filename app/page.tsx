"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

const METRICS = [
  { value: "15K+", label: "Followers IG" },
  { value: "6K+", label: "Telegram" },
  { value: "4.8/5", label: "Kepuasan" },
  { value: "100+", label: "Alumni Tim" },
];

const OPEN_NOW = [
  {
    id: "poster-baca-bareng",
    status: "Sedang Dibuka",
    isOpen: true,
    category: "Baca Bareng Club",
    title: "30 Day Reading Challenge",
    desc: "Bangun kebiasaan membaca & journaling setiap jam 5 pagi bersama mentor.",
    image: "/posters/baca-bareng.jpg",
    href: "/baca-bareng",
    cta: "Daftar Sekarang",
  },
  {
    id: "poster-digital-detox",
    status: "Sedang Dibuka",
    isOpen: true,
    category: "Baca Bareng Club",
    title: "Digital Detox: Silent Reading",
    desc: "Lepas HP sejenak, baca buku santai di taman, dan kenalan dengan teman baru.",
    image: "/posters/digital-detox.jpg",
    href: "/digital-detox",
    cta: "Daftar Sekarang",
  },
  {
    id: "poster-hours-and-miles",
    status: "Sedang Dibuka",
    isOpen: true,
    category: "Hours & Miles",
    title: "Running & Back to Nature",
    desc: "Lari santai tanpa tekanan pace dan trip seru bareng komunitas.",
    image: "/posters/hours-and-miles.jpg",
    href: "/hours-and-miles",
    cta: "Ikut Kegiatannya",
  },
  {
    id: "poster-berani-mulai",
    status: "Segera Hadir",
    isOpen: false,
    category: "Berani Mulai Festival",
    title: "Oprec & Pendaftaran Festival",
    desc: "Saat ini belum dibuka. Pantau terus informasi terbaru di halaman festival.",
    image: "",
    href: "/berani-mulai-festival",
    cta: "Lihat Preview",
  },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Self Awareness",
    tag: "Refleksi & Journaling",
    desc: "Berhenti sejenak untuk memahami diri, kebutuhan, serta hal-hal yang selama ini menahanmu untuk berani memulai.",
  },
  {
    step: "02",
    title: "Self Knowledge",
    tag: "Baca Bareng Club",
    desc: "Membangun wawasan dan pola pikir bertumbuh lewat bacaan bermakna serta diskusi hangat bersama komunitas.",
  },
  {
    step: "03",
    title: "Turn Skill to Income",
    tag: "Aksi & Eksplorasi Skill",
    desc: "Menghubungkan pengetahuan dengan keterampilan nyata yang bernilai bagi karier dan masa depanmu.",
  },
  {
    step: "04",
    title: "Healthy Lifestyle",
    tag: "Hours & Miles",
    desc: "Menumbuhkan kepercayaan diri lewat tubuh yang aktif, alam terbuka, dan lingkaran pertemanan tanpa tekanan.",
  },
  {
    step: "05",
    title: "Personal Project",
    tag: "Berani Mulai Festival",
    desc: "Menutup jarak antara niat dan tindakan dengan melahirkan karya, proyek, atau langkah besar pertamamu.",
  },
];

const PROGRAMS = [
  {
    id: "baca-bareng",
    logo: <BacaBarengLogo size="lg" />,
    title: "Baca Bareng Club",
    tagline: "Literasi & Kenal Diri",
    desc: "Membaca bukan sekadar menyelesaikan buku, melainkan memahami dan merefleksikan apa yang berubah setelahnya.",
    points: [
      "30 Day Challenge setiap jam 5 pagi via Zoom",
      "Digital Detox: silent reading & games di taman",
    ],
    href: "/baca-bareng",
    cta: "Daftar Baca Bareng",
  },
  {
    id: "hours-and-miles",
    logo: <HoursAndMilesLogo size="lg" />,
    title: "Hours & Miles",
    tagline: "Fun, Sport & Networking",
    desc: "10% sport, 10% networking, 80% have fun. Olahraga santai tanpa tekanan kecepatan untuk membangun koneksi baru.",
    points: [
      "Running & Networking mingguan sepulang kerja",
      "Back to Nature: trip bulanan ke alam terbuka",
    ],
    href: "/hours-and-miles",
    cta: "Daftar Hours & Miles",
  },
  {
    id: "berani-mulai-festival",
    logo: <BeraniMulaiLogo size="lg" />,
    title: "Berani Mulai Festival",
    tagline: "Festival Tahunan",
    desc: "Closing the gap between intention and action untuk membantu anak muda berhenti menunda dan mulai bergerak.",
    points: [
      "Tembok Keberanian & booth experience interaktif",
      "Ruang bertemu peluang karier dan kolaborasi",
    ],
    href: "/berani-mulai-festival",
    cta: "Lihat Info Festival",
  },
];

const GUIDE_OPTIONS = [
  {
    label: "Rutin membaca & kurangi screen time",
    recommendation: "Baca Bareng Club",
    desc: "Bangun kebiasaan membaca secara konsisten lewat tantangan pagi atau sesi santai di taman.",
    href: "/baca-bareng",
    cta: "Daftar Sekarang",
  },
  {
    label: "Olahraga santai & cari circle baru",
    recommendation: "Hours & Miles",
    desc: "Nikmati lari santai bareng tanpa mikirin pace sekaligus eksplor alam bareng teman baru.",
    href: "/hours-and-miles",
    cta: "Daftar Sekarang",
  },
  {
    label: "Ikut event besar & tantangan baru",
    recommendation: "Berani Mulai Festival",
    desc: "Saat ini belum buka oprec. Lihat gambaran kegiatannya terlebih dahulu.",
    href: "/berani-mulai-festival",
    cta: "Lihat Festival",
  },
  {
    label: "Gabung di balik layar sebagai tim",
    recommendation: "Volunteer Grow Bareng",
    desc: "Bergabung bersama 100+ alumni tim untuk ikut merancang program dan dampak nyata.",
    href: "/volunteer",
    cta: "Daftar Volunteer",
  },
];

const COLLABORATORS = [
  "Gramedia Digital",
  "MySkill",
  "Lemonilo",
  "Ruangguru",
  "English Academy",
  "GNFI",
  "Finetiks",
  "Cressida",
  "PetaScholar",
  "Beauvrys",
  "Kawan",
  "Students CEOs",
];

export default function HomePage() {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedGuide, setSelectedGuide] = useState(0);
  const [selectedPoster, setSelectedPoster] = useState<{
    title: string;
    image: string;
    href: string;
    cta: string;
  } | null>(null);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#06291E] via-[#0B4A38] to-[#052118] text-white overflow-x-hidden">
      {/* Ambient Animated Orbs — Lebih Hidup & Mengalir */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 w-[34rem] h-[34rem] rounded-full bg-[#00B37E]/20 blur-[130px] animate-float-slow" />
        <div className="absolute top-[30%] -right-32 w-[36rem] h-[36rem] rounded-full bg-[#00657F]/25 blur-[140px] animate-float-reverse" />
        <div className="absolute bottom-[5%] left-[20%] w-[28rem] h-[28rem] rounded-full bg-[#34D399]/15 blur-[130px] animate-float-slow" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* 1. HERO */}
        <section className="pt-8 pb-10 sm:pt-14 sm:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-up">
          <div className="lg:col-span-7 text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6EE7B7] mb-3">
              Grow Bareng Ecosystem
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
              Berani mulai,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] via-[#A7F3D0] to-[#34D399] animate-shimmer-text">
                bertumbuh bareng
              </span>
              , membangun masa depan.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
              Pilih program sesuai tujuanmu, ikuti kegiatannya, atau bergabung
              langsung bersama tim volunteer Grow Bareng.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#sedang-dibuka"
                className="px-6 py-3 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold transition-all duration-300 shadow-lg shadow-[#00B37E]/30 hover:-translate-y-0.5 active:scale-95"
              >
                Lihat Yang Sedang Dibuka
              </a>
              <a
                href="#panduan"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
              >
                Bingung Mulai?
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {METRICS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/[0.06] hover:bg-white/[0.11] backdrop-blur-md rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-white">
                  {stat.value}
                </p>
                <p className="text-xs text-white/65 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. POSTER & OPREC TERBARU (INTERAKTIF) */}
        <section id="sedang-dibuka" className="py-8 sm:py-10 scroll-mt-14">
          <div className="mb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-1">
              Info Pendaftaran &amp; Oprec
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Sedang Dibuka Saat Ini
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {OPEN_NOW.map((item) => (
              <div
                key={item.id}
                className="group bg-white/[0.07] hover:bg-white/[0.12] backdrop-blur-xl rounded-3xl p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/25"
              >
                <div>
                  {item.image ? (
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedPoster({
                          title: item.title,
                          image: item.image,
                          href: item.href,
                          cta: item.cta,
                        })
                      }
                      className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-white/5 mb-4 block cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  ) : (
                    <div className="w-full aspect-[4/5] rounded-2xl bg-[#041B14]/60 mb-4 flex flex-col items-center justify-center p-5 text-center">
                      <BeraniMulaiLogo size="md" />
                      <p className="text-xs text-white/60 mt-4 leading-relaxed">
                        Belum buka oprec &amp; pendaftaran. Nantikan pengumuman resminya.
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        item.isOpen
                          ? "bg-[#00B37E]/25 text-[#6EE7B7]"
                          : "bg-white/10 text-white/65"
                      }`}
                    >
                      {item.isOpen && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                      )}
                      {item.status}
                    </span>
                  </div>

                  <p className="text-[11px] font-semibold text-white/60">
                    {item.category}
                  </p>
                  <h3 className="text-base font-extrabold text-white mt-0.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/70 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className={`mt-4 block w-full py-2.5 rounded-full text-xs font-bold text-center transition-all duration-300 active:scale-95 ${
                    item.isOpen
                      ? "bg-[#00B37E] hover:bg-[#00CA8E] text-white shadow-md shadow-[#00B37E]/25"
                      : "bg-white/10 hover:bg-white/20 text-white/85"
                  }`}
                >
                  {item.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 3. TIGA RUANG TUMBUH — Logo Rata Kiri Presisi */}
        <section id="program" className="py-8 sm:py-10 scroll-mt-14">
          <div className="mb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-1">
              Pendaftaran &amp; Program
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Tiga Ruang Tumbuh
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {PROGRAMS.map((item) => (
              <div
                key={item.id}
                className="group bg-white/[0.07] hover:bg-white/[0.11] backdrop-blur-xl rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/20"
              >
                <div>
                  <div className="h-16 w-full flex items-center justify-start mb-4 transition-transform duration-300 group-hover:scale-105 origin-left">
                    {item.logo}
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7] mb-1">
                    {item.tagline}
                  </p>
                  <h3 className="text-lg font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed mt-1.5">
                    {item.desc}
                  </p>

                  <ul className="mt-3.5 space-y-1.5">
                    {item.points.map((pt) => (
                      <li
                        key={pt}
                        className="text-xs text-white/75 flex items-start gap-2"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={item.href}
                  className="mt-6 block w-full py-2.5 rounded-full bg-white/10 group-hover:bg-[#00B37E] text-white text-xs sm:text-sm font-bold text-center transition-all duration-300 active:scale-95"
                >
                  {item.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 4. PANDUAN INTERAKTIF */}
        <section id="panduan" className="py-8 sm:py-10 scroll-mt-14">
          <div className="bg-white/[0.07] backdrop-blur-xl rounded-3xl p-6 sm:p-8">
            <div className="mb-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-1">
                Panduan Cepat
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Bingung mau mulai dari mana?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-5">
              {GUIDE_OPTIONS.map((opt, idx) => {
                const isSelected = selectedGuide === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setSelectedGuide(idx)}
                    className={`text-left px-4 py-3.5 rounded-2xl text-xs font-semibold transition-all duration-300 ${
                      isSelected
                        ? "bg-[#00B37E] text-white shadow-lg shadow-[#00B37E]/30 -translate-y-0.5"
                        : "bg-white/[0.08] text-white/80 hover:bg-white/[0.14]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="bg-[#041B14]/70 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-300">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                  Rekomendasi Untukmu
                </p>
                <h3 className="text-lg font-extrabold text-white mt-0.5">
                  {GUIDE_OPTIONS[selectedGuide].recommendation}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-xl">
                  {GUIDE_OPTIONS[selectedGuide].desc}
                </p>
              </div>
              <Link
                href={GUIDE_OPTIONS[selectedGuide].href}
                className="shrink-0 px-6 py-2.5 rounded-full bg-white text-[#06291E] hover:bg-[#D1FAE5] text-xs sm:text-sm font-extrabold transition-all duration-200 hover:scale-[1.03] active:scale-95"
              >
                {GUIDE_OPTIONS[selectedGuide].cta}
              </Link>
            </div>
          </div>
        </section>

        {/* 5. PETA PERTUMBUHAN — Angka 01-05 Presisi di Tengah */}
        <section className="py-8 sm:py-10">
          <div className="bg-white/[0.06] backdrop-blur-xl rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-1">
                  Peta Pertumbuhan
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  5 Tahap Bertumbuh Bersama
                </h2>
              </div>
              <span className="text-xs font-bold text-[#6EE7B7]">
                {JOURNEY_STEPS[activeStep].tag}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-4">
              {JOURNEY_STEPS.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`rounded-2xl py-3 px-1.5 sm:px-3 flex flex-col items-center justify-center text-center transition-all duration-300 ${
                      isActive
                        ? "bg-[#00B37E] text-white shadow-lg shadow-[#00B37E]/30 -translate-y-0.5"
                        : "bg-white/[0.06] text-white/65 hover:bg-white/[0.12]"
                    }`}
                  >
                    <span className="text-sm font-extrabold leading-none">
                      {item.step}
                    </span>
                    <span className="hidden sm:block text-[11px] font-semibold mt-1.5 leading-tight">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-[#041B14]/65 rounded-2xl p-5 transition-all duration-300">
              <h3 className="text-lg font-extrabold text-white">
                {JOURNEY_STEPS[activeStep].title}
              </h3>
              <p className="text-xs sm:text-sm text-white/80 mt-1 leading-relaxed max-w-2xl">
                {JOURNEY_STEPS[activeStep].desc}
              </p>
            </div>
          </div>
        </section>

        {/* 6. KOLABORASI RINGKAS */}
        <section className="pt-4 pb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50 mb-3">
            Pernah Berkolaborasi Bersama
          </p>
          <div className="flex flex-wrap gap-2">
            {COLLABORATORS.map((brand) => (
              <span
                key={brand}
                className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-white/75 hover:text-white text-xs font-medium transition-all duration-300"
              >
                {brand}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Modal Preview Poster Saat Diklik */}
      {selectedPoster && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPoster(null)}
        >
          <div
            className="bg-[#06291E] rounded-3xl p-4 sm:p-5 max-w-sm w-full shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-black/20 mb-4">
              <img
                src={selectedPoster.image}
                alt={selectedPoster.title}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg font-extrabold text-white mb-3">
              {selectedPoster.title}
            </h3>
            <div className="flex items-center gap-2.5">
              <Link
                href={selectedPoster.href}
                className="flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold text-center transition"
              >
                {selectedPoster.cta}
              </Link>
              <button
                type="button"
                onClick={() => setSelectedPoster(null)}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
