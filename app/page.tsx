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
    accent: "text-[#0099EE]",
    cta: "Pelajari lebih lanjut →",
  },
  {
    id: "hours-and-miles",
    logo: <HoursAndMilesLogo size="md" />,
    title: "Hours & Miles",
    tagline: "Fun & Sport Activities",
    desc: "10% sport, 10% networking, 80% have fun. Lari santai & Back to Nature.",
    href: "/hours-and-miles",
    accent: "text-[#FF5C1A]",
    cta: "Pelajari lebih lanjut →",
  },
  {
    id: "berani-mulai-festival",
    logo: <BeraniMulaiLogo size="md" />,
    title: "Berani Mulai Festival",
    tagline: "Festival Tahunan",
    desc: "Menjembatani niat dan tindakan lewat booth experience & kolaborasi.",
    href: "/berani-mulai-festival",
    accent: "text-[#1E2146]",
    cta: "Pelajari lebih lanjut →",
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
    <div className="bg-white text-[#111827] overflow-x-hidden">
      {/* HERO — Bersih, Tegas, Standar Global */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#111827]">
            Berani mulai,{" "}
            <span className="text-[#00B37E]">bertumbuh bareng</span>, membangun
            masa depan.
          </h1>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-2xl">
            Satu pintu untuk seluruh ruang tumbuh anak muda Indonesia — mulai
            dari literasi, olahraga santai, hingga festival keberanian.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#program"
              className="px-7 py-3.5 rounded-full bg-[#00B37E] hover:bg-[#00996B] text-white text-sm font-semibold transition-colors"
            >
              Pilih Program
            </a>
            <Link
              href="/volunteer"
              className="px-7 py-3.5 rounded-full border border-gray-300 hover:border-gray-900 text-gray-900 text-sm font-semibold transition-colors"
            >
              Gabung Volunteer
            </Link>
          </div>
        </div>

        {/* Statistik Ringkas — Garis Halus */}
        <div className="mt-16 pt-10 border-t border-gray-100 grid grid-cols-3 gap-8 max-w-xl">
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#111827]">
              15K+
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Followers IG</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#111827]">
              4.8/5
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Kepuasan</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#111827]">
              100+
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Alumni Tim</p>
          </div>
        </div>
      </section>

      {/* TIGA RUANG TUMBUH */}
      <section id="program" className="bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827]">
              Tiga Ruang Tumbuh
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-2">
              Pilih komunitas yang paling sesuai dengan tujuanmu saat ini.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROGRAMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group bg-white rounded-2xl p-7 border border-gray-200/80 hover:border-gray-300 flex flex-col justify-between transition-all hover:shadow-md"
              >
                <div>
                  <div className="h-12 flex items-center mb-6">{item.logo}</div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider mb-1.5 ${item.accent}`}
                  >
                    {item.tagline}
                  </p>
                  <h3 className="text-xl font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mt-2">
                    {item.desc}
                  </p>
                </div>
                <span className="mt-6 text-sm font-semibold text-[#111827] group-hover:text-[#00B37E] transition-colors">
                  {item.cta}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DOKUMENTASI & ACARA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111827]">
            Dokumentasi &amp; Acara
          </h2>
          <Link
            href="/baca-bareng"
            className="text-sm font-semibold text-gray-600 hover:text-[#00B37E] transition-colors"
          >
            Lihat semua →
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {POSTERS.map((src, i) => (
            <div
              key={src}
              className="aspect-[4/5] rounded-xl overflow-hidden bg-gray-100"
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
