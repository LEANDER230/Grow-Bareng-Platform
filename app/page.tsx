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
    logo: <BacaBarengLogo size="md" />,
    title: "Baca Bareng Club",
    tagline: "Literasi & Kebiasaan Membaca",
    desc: "Ruang nyaman untuk membangun kebiasaan membaca lewat 30 Day Morning Reading Challenge dan sesi Digital Detox: Silent Reading.",
    href: "/baca-bareng",
    cta: "Buka Baca Bareng Club",
    accent: "text-[#0099EE]",
  },
  {
    id: "hours-and-miles",
    number: "02",
    logo: <HoursAndMilesLogo size="md" />,
    title: "Hours & Miles",
    tagline: "Olahraga Santai & Eksplorasi Alam",
    desc: "10% sport, 10% networking, 80% have fun. Lari santai bareng tanpa mikirin pace dan trip Back to Nature ke berbagai destinasi seru.",
    href: "/hours-and-miles",
    cta: "Buka Hours & Miles",
    accent: "text-[#FF5C1A]",
  },
  {
    id: "berani-mulai-festival",
    number: "03",
    logo: <BeraniMulaiLogo size="md" />,
    title: "Berani Mulai Festival",
    tagline: "Festival Tahunan & Aktivasi",
    desc: "Menutup jarak antara niat dan aksi. Rangkaian booth experience, kolaborasi, dan perayaan keberanian untuk mulai bergerak.",
    href: "/berani-mulai-festival",
    cta: "Buka Berani Mulai Fest",
    accent: "text-[#1E2146]",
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
    <div className="bg-white text-[#141414]">
      {/* HERO - Clean Editorial, Tanpa Ornamen Berlebih */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 pt-16 pb-16 sm:pt-24 sm:pb-24 border-b border-slate-200">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00B37E] mb-6">
          Grow Bareng Ecosystem
        </p>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] max-w-3xl text-[#141414]">
          Berani mulai,
          <br />
          tumbuh bareng,
          <br />
          <span className="text-[#00B37E]">berdampak bersama.</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
          Satu pintu untuk seluruh ruang tumbuh Grow Bareng. Mulai dari membangun kebiasaan
          membaca, olahraga santai dan eksplor alam, hingga festival keberanian tahunan.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#ekosistem"
            className="px-6 py-3.5 bg-[#00B37E] hover:bg-[#00996B] text-white text-sm font-bold rounded-lg transition"
          >
            Jelajahi Program
          </a>
          <Link
            href="/volunteer"
            className="px-6 py-3.5 border border-[#141414] hover:bg-[#141414] hover:text-white text-[#141414] text-sm font-bold rounded-lg transition"
          >
            Gabung Volunteer
          </Link>
        </div>

        {/* Statistik Ringkas - Garis Tipis, Bukan Kartu Mengambang */}
        <div className="mt-16 pt-8 border-t border-slate-200 grid grid-cols-3 gap-6 max-w-lg">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#141414]">15K+</p>
            <p className="text-xs text-slate-500 mt-1">Followers IG</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#141414]">4.8/5</p>
            <p className="text-xs text-slate-500 mt-1">Rating Peserta</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#141414]">100+</p>
            <p className="text-xs text-slate-500 mt-1">Alumni Tim</p>
          </div>
        </div>
      </section>

      {/* DIREKTORI PROGRAM - Format List Minimalis & Tegas */}
      <section id="ekosistem" className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-24">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Tiga Ruang Tumbuh
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Pilih komunitas yang paling sesuai dengan kebutuhanmu saat ini.
          </p>
        </div>

        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {PROGRAMS.map((item) => (
            <div
              key={item.id}
              className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-4 flex flex-col items-start gap-3">
                <span className="text-xs font-bold text-slate-400">
                  {item.number}
                </span>
                {item.logo}
              </div>

              <div className="md:col-span-5">
                <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${item.accent}`}>
                  {item.tagline}
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <Link
                  href={item.href}
                  className="inline-block text-sm font-bold text-[#141414] border-b-2 border-[#141414] pb-1 hover:text-[#00B37E] hover:border-[#00B37E] transition"
                >
                  {item.cta} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BINGUNG PILIH - Kuis Bersih Tanpa Warna Mencolok */}
      <section id="pilih-mana" className="bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00B37E] mb-3">
              Panduan Singkat
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
              Bingung mau mulai dari mana?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-8">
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
                    className={`w-full text-left px-5 py-4 rounded-lg border text-sm font-semibold transition ${
                      isSelected
                        ? "border-[#141414] bg-[#141414] text-white"
                        : "border-slate-300 bg-white text-[#141414] hover:border-[#141414]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {selectedQuiz !== null && (
              <div className="mt-8 pt-6 border-t border-slate-300">
                <p className="text-xs font-bold uppercase tracking-wider text-[#00B37E] mb-1">
                  Rekomendasi Untukmu
                </p>
                <h3 className="text-xl font-extrabold text-[#141414]">
                  {QUIZ_OPTIONS[selectedQuiz].resultTitle}
                </h3>
                <p className="text-sm text-slate-600 mt-2 mb-5 leading-relaxed">
                  {QUIZ_OPTIONS[selectedQuiz].resultDesc}
                </p>
                <Link
                  href={QUIZ_OPTIONS[selectedQuiz].href}
                  className="inline-block px-5 py-3 bg-[#00B37E] hover:bg-[#00996B] text-white text-sm font-bold rounded-lg transition"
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
