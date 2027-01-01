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
    logo: <BacaBarengLogo size="md" />,
    title: "Baca Bareng Club",
    tagline: "Literasi & Kenal Diri",
    desc: "30 Day Challenge setiap jam 5 pagi dan Digital Detox: Silent Reading.",
    href: "/baca-bareng",
    cta: "Masuk →",
  },
  {
    id: "hours-and-miles",
    logo: <HoursAndMilesLogo size="md" />,
    title: "Hours & Miles",
    tagline: "Fun & Sport Activities",
    desc: "10% sport, 10% networking, 80% have fun. Lari santai & Back to Nature.",
    href: "/hours-and-miles",
    cta: "Masuk →",
  },
  {
    id: "berani-mulai-festival",
    logo: <BeraniMulaiLogo size="md" />,
    title: "Berani Mulai Festival",
    tagline: "Festival Tahunan",
    desc: "Menjembatani niat dan tindakan lewat booth experience & kolaborasi.",
    href: "/berani-mulai-festival",
    cta: "Masuk →",
  },
];

const POSTERS = [
  "/posters/1.jpg",
  "/posters/2.jpg",
  "/posters/3.jpg",
  "/posters/4.jpg",
  "/posters/5.jpg",
  "/posters/6.jpg",
];

export default function HomePage() {
  return (
    <div className="bg-gradient-to-b from-[#005B72] via-[#3A7D6B] to-[#004A5D] text-white overflow-x-hidden">
      {/* HERO COMPACT */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-10 sm:pt-14 sm:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
            Berani mulai, bertumbuh bareng, membangun masa depan.
          </h1>
          <p className="mt-3.5 text-sm sm:text-base text-white/85 leading-relaxed max-w-lg">
            Satu pintu untuk seluruh ruang tumbuh anak muda Indonesia — mulai
            dari literasi, olahraga santai, hingga festival keberanian.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#program"
              className="px-6 py-2.5 rounded-full bg-white text-[#005B72] hover:bg-[#EAF4EF] text-sm font-bold transition-all"
            >
              Pilih Program
            </a>
            <Link
              href="/volunteer"
              className="px-6 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold transition-all"
            >
              Gabung Volunteer
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-3 gap-3 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl py-4 px-2">
            <p className="text-xl sm:text-2xl font-extrabold">15K+</p>
            <p className="text-[11px] text-white/75 mt-0.5">Followers IG</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl py-4 px-2">
            <p className="text-xl sm:text-2xl font-extrabold">4.8/5</p>
            <p className="text-[11px] text-white/75 mt-0.5">Kepuasan</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl py-4 px-2">
            <p className="text-xl sm:text-2xl font-extrabold">100+</p>
            <p className="text-[11px] text-white/75 mt-0.5">Alumni Tim</p>
          </div>
        </div>
      </section>

      {/* TIGA RUANG TUMBUH */}
      <section id="program" className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROGRAMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group bg-white text-[#353838] rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-black/10"
            >
              <div>
                <div className="h-14 flex items-center mb-3">{item.logo}</div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5A9A77]">
                  {item.tagline}
                </p>
                <h2 className="text-lg font-extrabold text-[#141414] mt-0.5">
                  {item.title}
                </h2>
                <p className="text-xs text-[#353838]/75 leading-relaxed mt-1.5">
                  {item.desc}
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-[#005B72] group-hover:translate-x-1 transition-transform inline-block">
                {item.cta}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* GALERI POSTER ACARA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
            Dokumentasi &amp; Acara
          </h2>
          <Link
            href="/baca-bareng"
            className="text-xs font-semibold text-white/80 hover:text-white transition"
          >
            Lihat selengkapnya →
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {POSTERS.map((src, i) => (
            <div
              key={src}
              className="aspect-[4/5] rounded-xl overflow-hidden bg-white/10"
            >
              <img
                src={src}
                alt={`Poster acara Baca Bareng ${i + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
