"use client";

import React from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

const PROGRAMS = [
  {
    id: "baca-bareng",
    logo: <BacaBarengLogo size="lg" />,
    title: "Baca Bareng Club",
    tagline: "Literasi & Kenal Diri",
    desc: "Ruang nyaman untuk membangun kebiasaan membaca lewat 30 Day Challenge setiap jam 5 pagi dan sesi Digital Detox: Silent Reading.",
    href: "/baca-bareng",
    cta: "Kunjungi Baca Bareng",
  },
  {
    id: "hours-and-miles",
    logo: <HoursAndMilesLogo size="lg" />,
    title: "Hours & Miles",
    tagline: "Fun & Sport Activities",
    desc: "10% sport, 10% networking, 80% have fun. Lari santai setelah jam kerja dan trip Back to Nature ke berbagai destinasi alam.",
    href: "/hours-and-miles",
    cta: "Kunjungi Hours & Miles",
  },
  {
    id: "berani-mulai-festival",
    logo: <BeraniMulaiLogo size="lg" />,
    title: "Berani Mulai Festival",
    tagline: "Festival Tahunan Grow Bareng",
    desc: "Menjembatani jarak antara keinginan dan tindakan melalui booth experience, kolaborasi, dan perayaan keberanian untuk mulai.",
    href: "/berani-mulai-festival",
    cta: "Kunjungi Festival",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#00657F] via-[#5A9A77] to-[#EAF4EF] text-[#353838] overflow-x-hidden">
      {/* HERO — Gradasi Lembut Sesuai Guideline Grow Bareng */}
      <section className="relative text-white overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 24px 24px, rgba(255,255,255,0.5) 14px, transparent 15px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/85 mb-4">
              Grow Bareng Ecosystem
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Berani mulai, bertumbuh bareng, membangun masa depan.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
              Satu ruang suportif untuk anak muda Indonesia menemukan potensi,
              membangun kebiasaan positif, dan berani mengambil langkah pertama.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#program"
                className="px-7 py-3.5 rounded-full bg-white text-[#00657F] hover:bg-[#EAF4EF] text-sm font-extrabold transition-all shadow-lg"
              >
                Jelajahi Ekosistem
              </a>
              <a
                href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20ingin%20bertanya."
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full border border-white/45 bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-all"
              >
                Ada pertanyaan? Hubungi kami
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-3xl p-6 sm:p-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/85">
                Perjalanan Grow Bareng
              </p>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-white/15 rounded-2xl py-4 px-2">
                  <p className="text-xl sm:text-2xl font-extrabold">15K+</p>
                  <p className="text-[11px] text-white/80 mt-1">Followers IG</p>
                </div>
                <div className="bg-white/15 rounded-2xl py-4 px-2">
                  <p className="text-xl sm:text-2xl font-extrabold">4.8/5</p>
                  <p className="text-[11px] text-white/80 mt-1">Kepuasan</p>
                </div>
                <div className="bg-white/15 rounded-2xl py-4 px-2">
                  <p className="text-xl sm:text-2xl font-extrabold">100+</p>
                  <p className="text-[11px] text-white/80 mt-1">Alumni Tim</p>
                </div>
              </div>
              <p className="text-xs text-white/85 leading-relaxed">
                Tumbuh sejak 2022 bersama komunitas 6.000+ anggota Telegram dan
                berbagai kolaborasi brand serta komunitas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION PROGRAM — Satu Kesatuan Warna dengan Gradasi Grow Bareng */}
      <section id="program" className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 sm:pb-24">
        <div className="max-w-2xl mb-10 text-white">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Tiga Ruang Tumbuh
          </h2>
          <p className="text-base text-white/90 mt-2.5 leading-relaxed">
            Seluruh program berada dalam satu ekosistem Grow Bareng yang hangat
            dan saling terhubung.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROGRAMS.map((item) => (
            <div
              key={item.id}
              className="bg-white/95 backdrop-blur-sm rounded-3xl p-7 border border-white/60 shadow-xl shadow-[#00657F]/10 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="rounded-2xl bg-[#F4FAF7] h-24 px-5 flex items-center justify-center mb-6">
                  {item.logo}
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#5A9A77] mb-1.5">
                  {item.tagline}
                </p>
                <h3 className="text-xl font-extrabold text-[#353838] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#353838]/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <Link
                href={item.href}
                className="mt-7 block w-full py-3 rounded-full bg-gradient-to-r from-[#00657F] to-[#5A9A77] hover:opacity-90 text-white text-sm font-bold text-center transition-all"
              >
                {item.cta} →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
