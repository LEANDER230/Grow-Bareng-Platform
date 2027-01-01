"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

const PROGRAMS = [
  {
    id: "baca-bareng",
    number: "01",
    logo: <BacaBarengLogo size="lg" />,
    logoBg: "bg-[#E8F6FE]",
    title: "Baca Bareng Club",
    tagline: "Literasi & Kebiasaan Membaca",
    desc: "Ruang nyaman untuk membangun kebiasaan membaca lewat 30 Day Morning Reading Challenge dan sesi Digital Detox: Silent Reading.",
    href: "/baca-bareng",
    cta: "Buka Baca Bareng Club",
    btnClass: "bg-[#0099EE] hover:bg-[#007EC7] text-white",
    tagColor: "text-[#007EC7]",
  },
  {
    id: "hours-and-miles",
    number: "02",
    logo: <HoursAndMilesLogo size="lg" />,
    logoBg: "bg-[#1A1D1B]",
    title: "Hours & Miles",
    tagline: "Olahraga Santai & Eksplorasi Alam",
    desc: "10% sport, 10% networking, 80% have fun. Lari santai bareng tanpa mikirin pace dan trip Back to Nature ke berbagai destinasi seru.",
    href: "/hours-and-miles",
    cta: "Buka Hours & Miles",
    btnClass: "bg-[#FF5C1A] hover:bg-[#E04A0D] text-white",
    tagColor: "text-[#FF5C1A]",
  },
  {
    id: "berani-mulai-festival",
    number: "03",
    logo: <BeraniMulaiLogo size="lg" />,
    logoBg: "bg-[#F4F2FA]",
    title: "Berani Mulai Festival",
    tagline: "Festival Tahunan & Aktivasi",
    desc: "Menutup jarak antara niat dan aksi. Rangkaian booth experience, kolaborasi, dan perayaan keberanian untuk mulai bergerak.",
    href: "/berani-mulai-festival",
    cta: "Buka Berani Mulai Fest",
    btnClass: "bg-[#1E2146] hover:bg-[#131530] text-white",
    tagColor: "text-[#1E2146]",
  },
];

const QUIZ_OPTIONS = [
  {
    label: "Ingin mulai rutin baca buku & kurangi screen time",
    resultTitle: "Baca Bareng Club",
    resultDesc:
      "Cocok untuk kamu yang ingin membangun kebiasaan membaca secara konsisten dalam lingkungan yang suportif.",
    href: "/baca-bareng",
    cta: "Lihat Program Baca Bareng",
  },
  {
    label: "Ingin gerak bareng, lari santai, atau liburan ke alam",
    resultTitle: "Hours & Miles",
    resultDesc:
      "Pas untuk kamu yang ingin berolahraga tanpa tekanan pace sekaligus dapat circle baru.",
    href: "/hours-and-miles",
    cta: "Lihat Jadwal Hours & Miles",
  },
  {
    label: "Ingin ikut event besar, kolaborasi, atau jadi volunteer",
    resultTitle: "Berani Mulai Festival & Tim",
    resultDesc:
      "Mulai dari bergabung sebagai volunteer atau pantau terus rangkaian Berani Mulai Festival.",
    href: "/volunteer",
    cta: "Daftar Jadi Volunteer",
  },
];

export default function HomePage() {
  const [selectedQuiz, setSelectedQuiz] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#06291E] via-[#0B3D2E] to-[#EBF7F2] text-[#141414]">
      {/* HERO — Nuansa Hijau Grow Bareng dengan Gradasi Elegan */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#6EE7B7] mb-5">
          Grow Bareng Ecosystem
        </p>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] max-w-3xl">
          Berani mulai,
          <br />
          tumbuh bareng,
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#A7F3D0]">
            berdampak bersama.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
          Satu pintu untuk seluruh ruang tumbuh Grow Bareng. Mulai dari membangun
          kebiasaan membaca, olahraga santai dan eksplor alam, hingga festival
          keberanian tahunan.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#ekosistem"
            className="px-7 py-3.5 rounded-full bg-[#00B37E] hover:bg-[#00C98D] text-white text-sm font-bold transition-all duration-300 shadow-lg shadow-[#00B37E]/25"
          >
            Jelajahi Program
          </a>
          <Link
            href="/volunteer"
            className="px-7 py-3.5 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white text-sm font-bold transition-all duration-300"
          >
            Gabung Volunteer
          </Link>
        </div>

        {/* Statistik Ringkas — Menyatu Halus di Atas Gradasi */}
        <div className="mt-16 pt-8 border-t border-white/15 grid grid-cols-3 gap-6 max-w-lg">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">15K+</p>
            <p className="text-xs text-white/65 mt-1">Followers IG</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">4.8/5</p>
            <p className="text-xs text-white/65 mt-1">Rating Peserta</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">100+</p>
            <p className="text-xs text-white/65 mt-1">Alumni Tim</p>
          </div>
        </div>
      </section>

      {/* DIREKTORI PROGRAM — Transisi ke Hijau Mint Lembut */}
      <section
        id="ekosistem"
        className="max-w-5xl mx-auto px-5 sm:px-6 pb-20 sm:pb-24"
      >
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Tiga Ruang Tumbuh
          </h2>
          <p className="text-sm sm:text-base text-white/75 mt-2">
            Pilih komunitas yang paling sesuai dengan kebutuhanmu saat ini.
          </p>
        </div>

        <div className="space-y-5">
          {PROGRAMS.map((item) => (
            <div
              key={item.id}
              className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/60 shadow-xl shadow-black/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="md:col-span-4 flex items-center gap-4">
                <span className="text-xs font-extrabold text-slate-400">
                  {item.number}
                </span>
                <div
                  className={`${item.logoBg} rounded-2xl px-5 py-3 flex items-center justify-center`}
                >
                  {item.logo}
                </div>
              </div>

              <div className="md:col-span-5">
                <p
                  className={`text-xs font-bold uppercase tracking-wider mb-1 ${item.tagColor}`}
                >
                  {item.tagline}
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <Link
                  href={item.href}
                  className={`inline-block px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 whitespace-nowrap ${item.btnClass}`}
                >
                  {item.cta} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BINGUNG PILIH — Smooth di Atas Gradasi Mint */}
      <section id="pilih-mana" className="max-w-5xl mx-auto px-5 sm:px-6 pb-24">
        <div className="bg-gradient-to-br from-[#0B3D2E] to-[#06291E] text-white rounded-3xl p-8 sm:p-12 shadow-xl shadow-[#06291E]/15">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-3">
              Panduan Singkat
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
              Bingung mau mulai dari mana?
            </h2>
            <p className="text-sm sm:text-base text-white/75 mb-8">
              Pilih satu tujuan yang paling dekat denganmu saat ini.
            </p>

            <div className="space-y-3">
              {QUIZ_OPTIONS.map((opt, idx) => {
                const isSelected = selectedQuiz === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setSelectedQuiz(idx)}
                    className={`w-full text-left px-6 py-4 rounded-2xl border text-sm font-semibold transition-all duration-300 ${
                      isSelected
                        ? "border-[#34D399] bg-[#00B37E] text-white shadow-lg shadow-[#00B37E]/25"
                        : "border-white/20 bg-white/10 text-white/90 hover:bg-white/20"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {selectedQuiz !== null && (
              <div className="mt-8 pt-6 border-t border-white/15">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6EE7B7] mb-1">
                  Rekomendasi Untukmu
                </p>
                <h3 className="text-xl font-extrabold text-white">
                  {QUIZ_OPTIONS[selectedQuiz].resultTitle}
                </h3>
                <p className="text-sm text-white/80 mt-2 mb-6 leading-relaxed">
                  {QUIZ_OPTIONS[selectedQuiz].resultDesc}
                </p>
                <Link
                  href={QUIZ_OPTIONS[selectedQuiz].href}
                  className="inline-block px-7 py-3.5 rounded-full bg-white text-[#06291E] hover:bg-[#D1FAE5] text-sm font-extrabold transition-all duration-300"
                >
                  {QUIZ_OPTIONS[selectedQuiz].cta} →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
