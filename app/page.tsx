"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Self Awareness",
    subtitle: "Mengenali Diri & Arah Awal",
    desc: "Langkah pertama bukan berlari kencang, melainkan berhenti sejenak untuk memahami siapa dirimu, apa yang kamu butuhkan, dan apa yang selama ini menahanmu untuk mulai.",
    highlight: "Fondasi: Refleksi & Journaling",
  },
  {
    step: "02",
    title: "Self Knowledge",
    subtitle: "Membangun Wawasan & Pola Pikir",
    desc: "Mengisi kepala dengan bacaan berkualitas, diskusi bermakna, dan sudut pandang baru bersama komunitas yang mendukung pertumbuhanmu setiap hari.",
    highlight: "Ruang Tumbuh: Baca Bareng Club",
  },
  {
    step: "03",
    title: "Turn Skill to Income",
    subtitle: "Mengubah Potensi Menjadi Nilai",
    desc: "Menghubungkan pengetahuan dengan keterampilan nyata yang bisa memberikan dampak sekaligus peluang baru bagi karier dan masa depanmu.",
    highlight: "Fokus: Aksi & Eksplorasi Skill",
  },
  {
    step: "04",
    title: "Confidence & Healthy Lifestyle",
    subtitle: "Energi Tubuh & Lingkaran Positif",
    desc: "Kepercayaan diri tumbuh saat tubuh bergerak dan kamu berada di lingkungan yang tepat. Lari santai, alam terbuka, dan pertemanan tanpa tekanan.",
    highlight: "Ruang Tumbuh: Hours & Miles",
  },
  {
    step: "05",
    title: "Creating Personal Project",
    subtitle: "Berani Melahirkan Karya Nyata",
    desc: "Menutup jarak antara keinginan dan tindakan. Saatnya mewujudkan ide yang selama ini kamu simpan menjadi proyek, karya, atau langkah besar pertamamu.",
    highlight: "Puncak: Berani Mulai Festival",
  },
];

const PROGRAMS = [
  {
    id: "baca-bareng",
    logo: <BacaBarengLogo size="md" />,
    title: "Baca Bareng Club",
    tagline: "Literasi & Kenal Diri",
    desc: "Hadir menjawab tantangan literasi Indonesia agar membaca bukan sekadar menyelesaikan buku, melainkan memahami dan merefleksikan apa yang berubah setelah membacanya.",
    features: [
      "30 Day Challenge: Membaca & journaling setiap jam 5 pagi via Zoom bersama mentor & leaderboard.",
      "Digital Detox: Acara 2x/bulan silent reading di taman, journaling, dan games interaktif.",
    ],
    href: "/baca-bareng",
    cta: "Eksplorasi Baca Bareng Club",
  },
  {
    id: "hours-and-miles",
    logo: <HoursAndMilesLogo size="md" />,
    title: "Hours & Miles",
    tagline: "Fun, Sport & Networking",
    desc: "10% sport, 10% networking, 80% have fun. Olahraga bukan soal siapa yang paling cepat, melainkan keberanian mencoba dan siapa yang kamu temui di sepanjang perjalanan.",
    features: [
      "Running & Networking: Agenda mingguan lari santai sepulang kerja untuk gerak & koneksi.",
      "Back to Nature: One day trip bulanan ke curug, sungai, dan alam terbuka untuk recharge.",
    ],
    href: "/hours-and-miles",
    cta: "Eksplorasi Hours & Miles",
  },
  {
    id: "berani-mulai-festival",
    logo: <BeraniMulaiLogo size="md" />,
    title: "Berani Mulai Festival",
    tagline: "Perayaan Tahunan Grow Bareng",
    desc: "Closing the gap between intention and action. Dirancang untuk membantu sebanyak mungkin anak muda berhenti overthinking dan berani mengambil langkah pertama hari ini.",
    features: [
      "Tembok Keberanian & Booth Experience: Berani Bicara, Berani Bercerita, Berani Lepas HP.",
      "Berani Bermimpi & Berkolaborasi: Ruang bertemu peluang beasiswa, karier, dan circle baru.",
    ],
    href: "/berani-mulai-festival",
    cta: "Eksplorasi Festival",
  },
];

const GUIDE_OPTIONS = [
  {
    label: "Ingin rutin membaca buku & kurangi screen time",
    recommendation: "Baca Bareng Club",
    desc: "Mulai kebiasaan membaca dari lingkungan suportif lewat 30 Day Challenge jam 5 pagi atau sesi Digital Detox di taman.",
    href: "/baca-bareng",
    cta: "Masuk ke Baca Bareng Club",
  },
  {
    label: "Ingin olahraga santai, eksplor alam & cari circle baru",
    recommendation: "Hours & Miles",
    desc: "Nikmati lari santai sepulang kerja tanpa tekanan pace dan trip Back to Nature bersama teman-teman baru.",
    href: "/hours-and-miles",
    cta: "Masuk ke Hours & Miles",
  },
  {
    label: "Ingin ikut event besar & tantangan keberanian",
    recommendation: "Berani Mulai Festival",
    desc: "Rasakan energi festival tahunan Grow Bareng yang mempertemukan ide, kolaborasi, dan langkah pertama.",
    href: "/berani-mulai-festival",
    cta: "Masuk ke Berani Mulai Festival",
  },
  {
    label: "Ingin berkontribusi di balik layar bersama tim",
    recommendation: "Volunteer Grow Bareng",
    desc: "Bergabung bersama 100+ alumni tim untuk ikut merancang program, kampanye, dan dampak nyata bagi anak muda.",
    href: "/volunteer",
    cta: "Daftar Jadi Volunteer",
  },
];

const MILESTONES = [
  {
    date: "Desember 2021",
    title: "TikTok Personal Account",
    desc: "Awal mula berbagi keresahan dan refleksi seputar pengembangan diri anak muda.",
  },
  {
    date: "Januari 2022",
    title: "Telegram Communities",
    desc: "Membangun ruang diskusi hangat yang kini telah berkembang menjadi 6.000+ anggota.",
  },
  {
    date: "Maret 2022",
    title: "Build Grow Bareng",
    desc: "Resmi membentuk identitas Grow Bareng sebagai ekosistem bertumbuh bersama.",
  },
  {
    date: "Februari 2024",
    title: "10.000 Followers di Instagram",
    desc: "Menjangkau lebih banyak anak muda Indonesia lewat konten reflektif dan program rutin.",
  },
  {
    date: "Desember 2025 – Sekarang",
    title: "Kampanye, Kolaborasi & Aktivitas Offline",
    desc: "15K+ followers IG, 100+ alumni tim, kolaborasi lintas brand, serta hadirnya tiga IP utama.",
  },
];

const COLLABORATORS = [
  "Gramedia Digital",
  "MySkill",
  "Lemonilo",
  "Ruangguru",
  "English Academy",
  "Good News From Indonesia",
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
    <div className="relative min-h-screen bg-gradient-to-b from-[#06291E] via-[#0B3F30] to-[#041B14] text-white overflow-x-hidden">
      {/* Ambient Animated Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-[#00B37E]/20 blur-[140px] animate-pulse"
          style={{ animationDuration: "7s" }}
        />
        <div
          className="absolute top-[28%] -right-40 w-[36rem] h-[36rem] rounded-full bg-[#00657F]/25 blur-[150px] animate-pulse"
          style={{ animationDuration: "9s" }}
        />
        <div
          className="absolute bottom-[10%] left-[15%] w-[30rem] h-[30rem] rounded-full bg-[#5A9A77]/20 blur-[140px] animate-pulse"
          style={{ animationDuration: "11s" }}
        />
      </div>

      <div className="relative z-10">
        {/* 1. HERO SINEMATIK */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#6EE7B7] mb-6">
              Grow Bareng Ecosystem
            </p>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06]">
              Berani mulai,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] via-[#6EE7B7] to-[#A7F3D0]">
                bertumbuh bareng
              </span>
              , membangun masa depan.
            </h1>
            <p className="mt-7 text-base sm:text-xl text-white/75 leading-relaxed max-w-2xl mx-auto">
              Satu rumah bagi anak muda Indonesia yang ingin berhenti menunda,
              menemukan arah pengembangan diri, dan melangkah bersama lingkungan
              yang suportif.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#panduan"
                className="px-8 py-4 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold transition-all duration-300 shadow-xl shadow-[#00B37E]/25 hover:-translate-y-0.5"
              >
                Bingung Mulai dari Mana?
              </a>
              <Link
                href="/volunteer"
                className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
              >
                Gabung Jadi Volunteer
              </Link>
            </div>
          </div>

          {/* Metrik Dampak */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { value: "15K+", label: "Followers Instagram" },
              { value: "6K+", label: "Anggota Telegram" },
              { value: "4.8/5", label: "Tingkat Kepuasan" },
              { value: "100+", label: "Alumni Tim & Volunteer" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/[0.06] hover:bg-white/[0.1] backdrop-blur-xl rounded-3xl p-6 text-center transition-all duration-300"
              >
                <p className="text-3xl sm:text-4xl font-extrabold text-white">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-white/65 mt-1.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. MANIFESTO: KENAPA GROW BARENG HADIR */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#6EE7B7] mb-3">
                Tentang Kami
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Self-development bukan tentang menjadi sempurna.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 text-white/80 text-base sm:text-lg leading-relaxed">
              <p>
                Grow Bareng lahir dari keresahan sederhana: banyak anak muda
                Indonesia bingung harus memulai dari mana, kehilangan arah, dan
                meragukan potensi dirinya sendiri.
              </p>
              <p>
                Kami percaya bertumbuh adalah tentang{" "}
                <strong className="text-white">
                  berani memulai, berani berkembang, dan berani membangun masa
                  depan
                </strong>{" "}
                dengan versi terbaik diri masing-masing.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="bg-white/[0.06] backdrop-blur-md rounded-3xl p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6EE7B7] mb-2">
                    Visi Kami
                  </p>
                  <p className="text-sm text-white/85 leading-relaxed">
                    Membantu anak muda Indonesia menemukan potensi, passion, dan
                    arah pengembangan diri yang nyata.
                  </p>
                </div>
                <div className="bg-white/[0.06] backdrop-blur-md rounded-3xl p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6EE7B7] mb-2">
                    Misi Kami
                  </p>
                  <p className="text-sm text-white/85 leading-relaxed">
                    Mengubah cara pandang anak muda, menyebarkan growth mindset,
                    dan memfasilitasi ruang berkembang yang suportif.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE STEPPER: 5 TAHAP PERJALANAN */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#6EE7B7] mb-3">
              Peta Pertumbuhan
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Perjalanan Jadi Versi Terbaik Diri
            </h2>
            <p className="text-sm sm:text-base text-white/70 mt-3">
              Klik setiap tahap untuk melihat bagaimana fondasi ini saling
              terhubung di dalam ekosistem Grow Bareng.
            </p>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:gap-3 mb-6">
            {JOURNEY_STEPS.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`rounded-2xl p-3 sm:p-5 text-left transition-all duration-300 ${
                    isActive
                      ? "bg-[#00B37E] text-white shadow-lg shadow-[#00B37E]/30 -translate-y-1"
                      : "bg-white/[0.06] text-white/70 hover:bg-white/[0.12]"
                  }`}
                >
                  <p className="text-xs sm:text-sm font-extrabold opacity-80">
                    {item.step}
                  </p>
                  <p className="hidden sm:block text-xs font-bold mt-2 leading-snug">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="bg-white/[0.07] backdrop-blur-xl rounded-3xl p-7 sm:p-10 transition-all duration-300">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6EE7B7]">
              Tahap {JOURNEY_STEPS[activeStep].step} ·{" "}
              {JOURNEY_STEPS[activeStep].highlight}
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold mt-2">
              {JOURNEY_STEPS[activeStep].title}
            </h3>
            <p className="text-sm font-semibold text-white/65 mt-1">
              {JOURNEY_STEPS[activeStep].subtitle}
            </p>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed mt-4 max-w-3xl">
              {JOURNEY_STEPS[activeStep].desc}
            </p>
          </div>
        </section>

        {/* 4. TIGA RUANG TUMBUH */}
        <section id="program" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#6EE7B7] mb-3">
              Ekosistem Terintegrasi
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Tiga Ruang Tumbuh
            </h2>
            <p className="text-sm sm:text-base text-white/75 mt-3">
              Seluruh program dirancang saling melengkapi dalam satu semangat
              yang sama: berani mulai bersama.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROGRAMS.map((item) => (
              <div
                key={item.id}
                className="group bg-white/[0.07] hover:bg-white/[0.11] backdrop-blur-xl rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-xl shadow-black/15"
              >
                <div>
                  <div className="h-14 flex items-center mb-6">{item.logo}</div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6EE7B7] mb-1.5">
                    {item.tagline}
                  </p>
                  <h3 className="text-2xl font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed mt-3">
                    {item.desc}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {item.features.map((feat) => (
                      <li
                        key={feat}
                        className="text-xs sm:text-sm text-white/80 leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={item.href}
                  className="mt-8 block w-full py-3.5 rounded-full bg-white/10 group-hover:bg-[#00B37E] text-white text-sm font-bold text-center transition-all duration-300"
                >
                  {item.cta} →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 5. PANDUAN INTERAKTIF UNTUK GROWMATES */}
        <section id="panduan" className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="bg-gradient-to-br from-white/[0.1] to-white/[0.04] backdrop-blur-xl rounded-[2rem] p-7 sm:p-12 shadow-2xl shadow-black/25">
            <div className="text-center max-w-xl mx-auto mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#6EE7B7] mb-3">
                Panduan Cepat
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Bingung mau mulai dari mana?
              </h2>
              <p className="text-sm sm:text-base text-white/75 mt-2.5">
                Pilih tujuan yang paling dekat denganmu hari ini, kami arahkan
                ke langkah pertamamu.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {GUIDE_OPTIONS.map((opt, idx) => {
                const isSelected = selectedGuide === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setSelectedGuide(idx)}
                    className={`text-left px-6 py-4 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                      isSelected
                        ? "bg-[#00B37E] text-white shadow-lg shadow-[#00B37E]/30 scale-[1.01]"
                        : "bg-white/[0.08] text-white/80 hover:bg-white/[0.14]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="bg-[#041B14]/70 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#6EE7B7]">
                  Langkah Terbaik Untukmu
                </p>
                <h3 className="text-2xl font-extrabold text-white mt-1">
                  {GUIDE_OPTIONS[selectedGuide].recommendation}
                </h3>
                <p className="text-sm text-white/75 mt-2 max-w-xl leading-relaxed">
                  {GUIDE_OPTIONS[selectedGuide].desc}
                </p>
              </div>
              <Link
                href={GUIDE_OPTIONS[selectedGuide].href}
                className="shrink-0 px-7 py-3.5 rounded-full bg-white text-[#06291E] hover:bg-[#D1FAE5] text-sm font-extrabold transition-all duration-300 hover:scale-[1.03]"
              >
                {GUIDE_OPTIONS[selectedGuide].cta}
              </Link>
            </div>
          </div>
        </section>

        {/* 6. JEJAK LANGKAH (TIMELINE) */}
        <section className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#6EE7B7] mb-3">
              Jejak Langkah
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Bertumbuh Sejak 2021
            </h2>
          </div>

          <div className="space-y-4">
            {MILESTONES.map((item, idx) => (
              <div
                key={item.date}
                className="bg-white/[0.05] hover:bg-white/[0.09] backdrop-blur-md rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-center transition-all duration-300"
              >
                <div className="sm:col-span-3 flex items-center gap-3">
                  <span className="text-xs font-extrabold text-[#6EE7B7]">
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-white/60">
                    {item.date}
                  </span>
                </div>
                <div className="sm:col-span-4">
                  <h3 className="text-lg font-extrabold text-white">
                    {item.title}
                  </h3>
                </div>
                <div className="sm:col-span-5">
                  <p className="text-sm text-white/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. KOLABORASI */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <p className="text-center text-xs font-bold uppercase tracking-[0.24em] text-white/50 mb-8">
            Pernah Berkolaborasi Bersama
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {COLLABORATORS.map((brand) => (
              <span
                key={brand}
                className="px-5 py-2.5 rounded-full bg-white/[0.06] text-white/75 hover:text-white hover:bg-white/[0.12] text-xs sm:text-sm font-semibold transition-all duration-300"
              >
                {brand}
              </span>
            ))}
          </div>
        </section>

        {/* 8. CTA PENUTUP */}
        <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-24 text-center">
          <div className="bg-gradient-to-r from-[#00B37E]/25 via-[#00657F]/30 to-[#00B37E]/25 backdrop-blur-xl rounded-[2.5rem] p-10 sm:p-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-2xl mx-auto">
              Kenapa tidak mulai sekarang?
            </h2>
            <p className="mt-4 text-sm sm:text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
              Ingin berkolaborasi, mengundang Grow Bareng, atau bergabung jadi
              bagian dari perjalanan ini? Mari ngobrol langsung dengan tim kami.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20tertarik%20untuk%20berkolaborasi%20atau%20bertanya%20tentang%20programnya."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold transition-all duration-300 shadow-xl shadow-[#00B37E]/25 hover:scale-[1.02]"
              >
                Hubungi Tim Grow Bareng
              </a>
              <Link
                href="/volunteer"
                className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-all duration-300"
              >
                Daftar Volunteer
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
