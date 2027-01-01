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
  { value: "6K+", label: "Anggota Telegram" },
  { value: "4.8/5", label: "Rating Kepuasan" },
  { value: "100+", label: "Alumni Tim" },
];

const PROGRAMS = [
  {
    id: "baca-bareng",
    logo: <BacaBarengLogo size="lg" />,
    title: "Baca Bareng Club",
    tagline: "Literasi & Kenal Diri",
    desc: "Biar membaca nggak cuma jadi wacana. Mulai bareng dari 30 Day Challenge jam 5 pagi atau santai bareng di Digital Detox.",
    points: [
      "30 Day Challenge setiap jam 5 pagi via Zoom",
      "Digital Detox: silent reading & games di taman",
    ],
    href: "/baca-bareng",
    cta: "Ikut Baca Bareng",
  },
  {
    id: "hours-and-miles",
    logo: <HoursAndMilesLogo size="lg" />,
    title: "Hours & Miles",
    tagline: "Fun, Sport & Networking",
    desc: "10% sport, 10% networking, 80% have fun. Lari santai tanpa mikirin pace sekaligus kenalan sama circle baru.",
    points: [
      "Running & Networking mingguan sepulang kerja",
      "Back to Nature: trip bulanan ke alam terbuka",
    ],
    href: "/hours-and-miles",
    cta: "Ikut Hours & Miles",
  },
  {
    id: "berani-mulai-festival",
    logo: <BeraniMulaiLogo size="lg" />,
    title: "Berani Mulai Festival",
    tagline: "Festival Tahunan",
    desc: "Perayaan tahunan buat kamu yang pengin berhenti overthinking dan akhirnya berani ngambil langkah pertama.",
    points: [
      "Tembok Keberanian & booth experience interaktif",
      "Ruang ketemu peluang karier & kolaborasi",
    ],
    href: "/berani-mulai-festival",
    cta: "Lihat Festival",
  },
];

const GUIDE_OPTIONS = [
  {
    label: "Mau rutin baca & kurangi screen time",
    recommendation: "Baca Bareng Club",
    desc: "Cocok buat kamu yang pengin bangun kebiasaan baca dari lingkungan yang suportif.",
    href: "/baca-bareng",
    cta: "Gas ke Baca Bareng",
  },
  {
    label: "Mau olahraga santai & cari teman baru",
    recommendation: "Hours & Miles",
    desc: "Lari santai bareng tanpa tekanan kecepatan, lanjut ngobrol atau trip ke alam.",
    href: "/hours-and-miles",
    cta: "Gas ke Hours & Miles",
  },
  {
    label: "Mau bantu di balik layar sebagai tim",
    recommendation: "Volunteer Grow Bareng",
    desc: "Gabung bareng 100+ alumni tim untuk ikut ngerancang event dan program seru lainnya.",
    href: "/volunteer",
    cta: "Daftar Volunteer",
  },
];

// Upload file logo PNG transparan ke folder public/collab/
const COLLABORATORS = [
  { name: "Gramedia Digital", logo: "/collab/gramedia.png" },
  { name: "MySkill", logo: "/collab/myskill.png" },
  { name: "Lemonilo", logo: "/collab/lemonilo.png" },
  { name: "Ruangguru", logo: "/collab/ruangguru.png" },
  { name: "English Academy", logo: "/collab/english-academy.png" },
  { name: "GNFI", logo: "/collab/gnfi.png" },
  { name: "Finetiks", logo: "/collab/finetiks.png" },
  { name: "Cressida", logo: "/collab/cressida.png" },
  { name: "PetaScholar", logo: "/collab/petascholar.png" },
  { name: "Beauvrys", logo: "/collab/beauvrys.png" },
  { name: "Kawan", logo: "/collab/kawan.png" },
  { name: "Students CEOs", logo: "/collab/students-ceos.png" },
];

export default function HomePage() {
  const [selectedGuide, setSelectedGuide] = useState(0);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#06291E] via-[#0B4A38] to-[#041B14] text-white overflow-x-hidden">
      {/* Ambient cahaya halus di latar belakang */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-28 -left-24 w-[30rem] h-[30rem] rounded-full bg-[#00B37E]/15 blur-[130px] animate-float-slow" />
        <div className="absolute top-[40%] -right-28 w-[32rem] h-[32rem] rounded-full bg-[#00657F]/20 blur-[140px] animate-float-reverse" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        {/* 1. HERO */}
        <section className="pt-10 pb-10 sm:pt-16 sm:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-left">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Berani mulai,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#A7F3D0]">
                tumbuh bareng
              </span>
              , bangun masa depan.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
              Satu ruang nyaman buat anak muda Indonesia belajar hal baru, cari
              circle positif, dan berani ambil langkah pertama.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#program"
                className="px-6 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold transition-all duration-200 active:scale-95"
              >
                Lihat Program
              </a>
              <Link
                href="/volunteer"
                className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-all duration-200 active:scale-95"
              >
                Jadi Volunteer
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {METRICS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/[0.06] backdrop-blur-md rounded-2xl p-4 sm:p-5 text-left"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-white">
                  {stat.value}
                </p>
                <p className="text-xs text-white/65 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. TIGA RUANG TUMBUH */}
        <section id="program" className="py-8 sm:py-10 scroll-mt-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-5">
            Tiga Ruang Tumbuh
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {PROGRAMS.map((item) => (
              <div
                key={item.id}
                className="group bg-white/[0.07] hover:bg-white/[0.11] backdrop-blur-xl rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="h-14 w-full flex items-center justify-start mb-4">
                    {item.logo}
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7] mb-1">
                    {item.tagline}
                  </p>
                  <h3 className="text-lg font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed mt-2">
                    {item.desc}
                  </p>

                  <ul className="mt-4 space-y-1.5">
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
                  className="mt-6 block w-full py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold text-center transition-all duration-200 active:scale-95"
                >
                  {item.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 3. PILIHAN CEPAT (FRIENDLY, TO THE POINT) */}
        <section className="py-8 sm:py-10">
          <div className="bg-white/[0.06] backdrop-blur-xl rounded-3xl p-6 sm:p-7">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-4">
              Lagi nyari yang mana?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
              {GUIDE_OPTIONS.map((opt, idx) => {
                const isSelected = selectedGuide === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setSelectedGuide(idx)}
                    className={`text-left px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      isSelected
                        ? "bg-[#00B37E] text-white"
                        : "bg-white/[0.08] text-white/80 hover:bg-white/[0.14]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="bg-[#041B14]/70 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-extrabold text-white">
                  {GUIDE_OPTIONS[selectedGuide].recommendation}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-xl">
                  {GUIDE_OPTIONS[selectedGuide].desc}
                </p>
              </div>
              <Link
                href={GUIDE_OPTIONS[selectedGuide].href}
                className="shrink-0 px-6 py-2.5 rounded-full bg-white text-[#06291E] hover:bg-[#D1FAE5] text-xs sm:text-sm font-extrabold transition-all duration-200 active:scale-95"
              >
                {GUIDE_OPTIONS[selectedGuide].cta}
              </Link>
            </div>
          </div>
        </section>

        {/* 4. KOLABORASI — HIGHLIGHT LOGO */}
        <section className="pt-6 pb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Kolaborasi Kami
              </h2>
              <p className="text-xs sm:text-sm text-white/65 mt-1">
                Beberapa brand dan komunitas yang pernah jalan bareng Grow Bareng.
              </p>
            </div>
            <a
              href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20tertarik%20untuk%20berkolaborasi."
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#6EE7B7] hover:text-white transition-colors"
            >
              Ajak Kolaborasi
            </a>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {COLLABORATORS.map((brand) => (
              <div
                key={brand.name}
                className="bg-white/[0.06] hover:bg-white/[0.12] rounded-2xl h-20 px-4 flex items-center justify-center transition-all duration-200"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-10 max-w-full object-contain opacity-90 hover:opacity-100 transition"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
