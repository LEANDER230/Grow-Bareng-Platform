"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

const METRICS = [
  { value: "15K+", label: "Followers Instagram" },
  { value: "6K+", label: "Anggota Telegram" },
  { value: "4.8/5", label: "Tingkat Kepuasan" },
  { value: "100+", label: "Alumni Tim & Volunteer" },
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
      "Digital Detox: silent reading & games interaktif di taman",
    ],
    href: "/baca-bareng",
    cta: "Buka Baca Bareng Club",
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
    cta: "Buka Hours & Miles",
  },
  {
    id: "berani-mulai-festival",
    logo: <BeraniMulaiLogo size="lg" />,
    title: "Berani Mulai Festival",
    tagline: "Festival Tahunan",
    desc: "Closing the gap between intention and action untuk membantu anak muda berhenti menunda dan mulai bergerak.",
    points: [
      "Tembok Keberanian & booth experience interaktif",
      "Ruang bertemu peluang karier, beasiswa, dan kolaborasi",
    ],
    href: "/berani-mulai-festival",
    cta: "Buka Berani Mulai Fest",
  },
];

const GUIDE_OPTIONS = [
  {
    label: "Ingin rutin membaca & kurangi screen time",
    recommendation: "Baca Bareng Club",
    desc: "Bangun kebiasaan membaca secara konsisten lewat tantangan pagi atau sesi santai di taman.",
    href: "/baca-bareng",
    cta: "Mulai di Baca Bareng",
  },
  {
    label: "Ingin olahraga santai & cari circle baru",
    recommendation: "Hours & Miles",
    desc: "Nikmati lari santai bareng tanpa mikirin pace sekaligus eksplor alam bareng teman baru.",
    href: "/hours-and-miles",
    cta: "Mulai di Hours & Miles",
  },
  {
    label: "Ingin ikut event besar & tantangan baru",
    recommendation: "Berani Mulai Festival",
    desc: "Rasakan energi festival tahunan Grow Bareng yang mendorong keberanian untuk mengambil langkah pertama.",
    href: "/berani-mulai-festival",
    cta: "Lihat Festival",
  },
  {
    label: "Ingin berkontribusi di balik layar sebagai tim",
    recommendation: "Volunteer Grow Bareng",
    desc: "Bergabung bersama 100+ alumni tim untuk ikut merancang program, kampanye, dan dampak nyata.",
    href: "/volunteer",
    cta: "Daftar Volunteer",
  },
];

const MILESTONES = [
  {
    date: "Des 2021",
    title: "TikTok Personal Account",
    desc: "Awal mula berbagi keresahan dan refleksi pengembangan diri anak muda.",
  },
  {
    date: "Jan 2022",
    title: "Telegram Communities",
    desc: "Ruang diskusi hangat yang kini tumbuh menjadi 6.000+ anggota.",
  },
  {
    date: "Mar 2022",
    title: "Build Grow Bareng",
    desc: "Resmi membentuk identitas Grow Bareng sebagai ekosistem bertumbuh bersama.",
  },
  {
    date: "Feb 2024",
    title: "10K Followers Instagram",
    desc: "Menjangkau lebih banyak anak muda lewat konten reflektif dan program rutin.",
  },
  {
    date: "Des 2025+",
    title: "Kolaborasi & Aktivitas Offline",
    desc: "15K+ followers IG, kolaborasi lintas brand, dan hadirnya tiga IP utama.",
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

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#06291E] via-[#0B4A38] to-[#052118] text-white overflow-x-hidden">
      {/* Animasi cahaya gradasi lembut di latar belakang */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -top-36 -left-24 w-[34rem] h-[34rem] rounded-full bg-[#00B37E]/20 blur-[140px] animate-pulse"
          style={{ animationDuration: "6s" }}
        />
        <div
          className="absolute top-[30%] -right-36 w-[36rem] h-[36rem] rounded-full bg-[#00657F]/25 blur-[150px] animate-pulse"
          style={{ animationDuration: "9s" }}
        />
        <div
          className="absolute bottom-[5%] left-[18%] w-[30rem] h-[30rem] rounded-full bg-[#34D399]/15 blur-[140px] animate-pulse"
          style={{ animationDuration: "8s" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* 1. HERO — Rata Kiri Rapi + Metrik di Kanan */}
        <section className="pt-14 pb-16 sm:pt-24 sm:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-left">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#6EE7B7] mb-4">
              Grow Bareng Ecosystem
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
              Berani mulai,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#A7F3D0]">
                bertumbuh bareng
              </span>
              , membangun masa depan.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
              Satu ruang suportif bagi anak muda Indonesia untuk menemukan arah
              pengembangan diri, membangun kebiasaan baik, dan melangkah bersama.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#panduan"
                className="px-7 py-3.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold transition-all duration-300 shadow-lg shadow-[#00B37E]/25 hover:-translate-y-0.5 active:scale-95"
              >
                Bingung Mulai dari Mana?
              </a>
              <Link
                href="/volunteer"
                className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
              >
                Gabung Volunteer
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            {METRICS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/[0.07] hover:bg-white/[0.12] backdrop-blur-xl rounded-3xl p-6 text-left transition-all duration-300 hover:-translate-y-1 shadow-xl shadow-black/15"
              >
                <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  {stat.value}
                </p>
                <p className="text-xs text-white/70 mt-1.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. TENTANG KAMI */}
        <section className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-2">
              Tentang Kami
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              Self-development bukan tentang menjadi sempurna.
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/[0.06] hover:bg-white/[0.1] backdrop-blur-md rounded-3xl p-6 transition-all duration-300">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6EE7B7] mb-2">
                Visi
              </p>
              <p className="text-sm text-white/80 leading-relaxed">
                Membantu anak muda Indonesia menemukan potensi, passion, dan
                arah pengembangan diri yang nyata.
              </p>
            </div>
            <div className="bg-white/[0.06] hover:bg-white/[0.1] backdrop-blur-md rounded-3xl p-6 transition-all duration-300">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6EE7B7] mb-2">
                Misi
              </p>
              <p className="text-sm text-white/80 leading-relaxed">
                Menyebarkan growth mindset dan memfasilitasi ruang berkembang
                yang suportif sejak 2021.
              </p>
            </div>
          </div>
        </section>

        {/* 3. TIGA RUANG TUMBUH — Logo Besar & Tanpa Tanda Panah */}
        <section id="program" className="py-14 scroll-mt-20">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-2">
              Program Utama
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Tiga Ruang Tumbuh
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {PROGRAMS.map((item) => (
              <div
                key={item.id}
                className="group bg-white/[0.07] hover:bg-white/[0.12] backdrop-blur-xl rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-xl shadow-black/15"
              >
                <div>
                  <div className="h-20 flex items-center mb-5 transition-transform duration-300 group-hover:scale-105 origin-left">
                    {item.logo}
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7] mb-1">
                    {item.tagline}
                  </p>
                  <h3 className="text-xl font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed mt-2">
                    {item.desc}
                  </p>

                  <ul className="mt-4 space-y-2">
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
                  className="mt-7 block w-full py-3 rounded-full bg-white/10 group-hover:bg-[#00B37E] text-white text-sm font-bold text-center transition-all duration-300 active:scale-95"
                >
                  {item.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 4. PETA PERTUMBUHAN (Compact Interactive) */}
        <section className="py-14">
          <div className="bg-white/[0.06] backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-xl shadow-black/15">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-1.5">
                  Peta Pertumbuhan
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  5 Tahap Bertumbuh Bersama
                </h2>
              </div>
              <span className="text-xs font-bold text-[#6EE7B7]">
                {JOURNEY_STEPS[activeStep].tag}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-5">
              {JOURNEY_STEPS.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`rounded-2xl py-3 px-2 sm:px-4 text-left transition-all duration-300 ${
                      isActive
                        ? "bg-[#00B37E] text-white shadow-lg shadow-[#00B37E]/30 -translate-y-0.5"
                        : "bg-white/[0.06] text-white/65 hover:bg-white/[0.12]"
                    }`}
                  >
                    <p className="text-xs font-extrabold">{item.step}</p>
                    <p className="hidden sm:block text-[11px] font-semibold mt-1 truncate">
                      {item.title}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="bg-[#041B14]/65 rounded-2xl p-5 sm:p-6 transition-all duration-300">
              <h3 className="text-xl font-extrabold text-white">
                {JOURNEY_STEPS[activeStep].title}
              </h3>
              <p className="text-sm text-white/80 mt-1.5 leading-relaxed max-w-2xl">
                {JOURNEY_STEPS[activeStep].desc}
              </p>
            </div>
          </div>
        </section>

        {/* 5. PANDUAN INTERAKTIF UNTUK GROWMATES */}
        <section id="panduan" className="py-14 scroll-mt-20">
          <div className="bg-gradient-to-br from-white/[0.1] to-white/[0.04] backdrop-blur-xl rounded-3xl p-6 sm:p-10 shadow-2xl shadow-black/20">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-1.5">
                Panduan Cepat
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Bingung mau mulai dari mana?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {GUIDE_OPTIONS.map((opt, idx) => {
                const isSelected = selectedGuide === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setSelectedGuide(idx)}
                    className={`text-left px-5 py-4 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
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

            <div className="bg-[#041B14]/70 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                  Rekomendasi Untukmu
                </p>
                <h3 className="text-xl font-extrabold text-white mt-0.5">
                  {GUIDE_OPTIONS[selectedGuide].recommendation}
                </h3>
                <p className="text-sm text-white/75 mt-1 max-w-xl">
                  {GUIDE_OPTIONS[selectedGuide].desc}
                </p>
              </div>
              <Link
                href={GUIDE_OPTIONS[selectedGuide].href}
                className="shrink-0 px-7 py-3 rounded-full bg-white text-[#06291E] hover:bg-[#D1FAE5] text-sm font-extrabold transition-all duration-300 hover:scale-[1.03] active:scale-95"
              >
                {GUIDE_OPTIONS[selectedGuide].cta}
              </Link>
            </div>
          </div>
        </section>

        {/* 6. JEJAK LANGKAH (COMPACT TIMELINE) */}
        <section className="py-14">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-1.5">
              Jejak Langkah
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Bertumbuh Sejak 2021
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {MILESTONES.map((item) => (
              <div
                key={item.date}
                className="bg-white/[0.06] hover:bg-white/[0.1] backdrop-blur-md rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                  {item.date}
                </p>
                <h3 className="text-sm font-extrabold text-white mt-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-white/70 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. KOLABORASI & CTA PENUTUP */}
        <section className="pt-8 pb-20">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 mb-4">
            Pernah Berkolaborasi Bersama
          </p>
          <div className="flex flex-wrap gap-2.5 mb-12">
            {COLLABORATORS.map((brand) => (
              <span
                key={brand}
                className="px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-white/75 hover:text-white text-xs font-semibold transition-all duration-300"
              >
                {brand}
              </span>
            ))}
          </div>

          <div className="bg-gradient-to-r from-[#00B37E]/25 via-[#00657F]/30 to-[#00B37E]/25 backdrop-blur-xl rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Kenapa tidak mulai sekarang?
              </h2>
              <p className="text-sm text-white/80 mt-1.5 max-w-lg">
                Ingin berkolaborasi atau bergabung menjadi bagian dari Grow
                Bareng? Mari ngobrol langsung dengan tim kami.
              </p>
            </div>
            <a
              href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20ingin%20bertanya%20atau%20berkolaborasi."
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 px-8 py-3.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold transition-all duration-300 shadow-lg shadow-[#00B37E]/25 hover:-translate-y-0.5 active:scale-95"
            >
              Hubungi Tim
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
