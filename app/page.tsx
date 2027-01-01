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
    logoBg: "bg-[#E8F6FE]",
    title: "Baca Bareng Club",
    tagline: "Literasi & Kebiasaan Membaca",
    desc: "Ruang nyaman untuk membangun kebiasaan membaca lewat 30 Day Morning Reading Challenge dan sesi Digital Detox: Silent Reading.",
    href: "/baca-bareng",
    cta: "Kunjungi Baca Bareng",
    btn: "bg-[#0099EE] hover:bg-[#007EC7] text-white",
    accent: "text-[#007EC7]",
  },
  {
    id: "hours-and-miles",
    logo: <HoursAndMilesLogo size="lg" />,
    logoBg: "bg-[#1A1D1B]",
    title: "Hours & Miles",
    tagline: "Olahraga Santai & Back to Nature",
    desc: "10% sport, 10% networking, 80% have fun. Lari santai bareng tanpa tekanan pace dan trip Back to Nature ke berbagai destinasi alam.",
    href: "/hours-and-miles",
    cta: "Kunjungi Hours & Miles",
    btn: "bg-[#FF5C1A] hover:bg-[#E04A0D] text-white",
    accent: "text-[#FF5C1A]",
  },
  {
    id: "berani-mulai-festival",
    logo: <BeraniMulaiLogo size="lg" />,
    logoBg: "bg-[#F4F2FA]",
    title: "Berani Mulai Festival",
    tagline: "Festival Tahunan & Aktivasi",
    desc: "Menutup jarak antara niat dan aksi melalui booth experience, kolaborasi komunitas, dan perayaan keberanian untuk mulai bergerak.",
    href: "/berani-mulai-festival",
    cta: "Kunjungi Festival",
    btn: "bg-[#1E2146] hover:bg-[#131530] text-white",
    accent: "text-[#1E2146]",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F4FAF7] text-[#141414] overflow-x-hidden">
      {/* HERO BANNER — Membulat di Bawah dengan Pola Lingkaran Halus Ala Korporat */}
      <section className="relative bg-gradient-to-br from-[#06291E] via-[#0B5A42] to-[#00B37E] text-white rounded-b-[2.5rem] sm:rounded-b-[3.5rem] overflow-hidden shadow-xl shadow-[#06291E]/15">
        {/* Ornamen pola lingkaran halus di background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20px 20px, rgba(255,255,255,0.45) 18px, transparent 19px)",
            backgroundSize: "52px 52px",
          }}
        />
        <div className="pointer-events-none absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-[#34D399]/25 blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-20 sm:pt-36 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A7F3D0] mb-4">
              Ekosistem Komunitas Grow Bareng
            </p>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08]">
              Berkarya &amp; Tumbuh Bersama Indonesia.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              Satu rumah untuk seluruh ruang tumbuh Grow Bareng — mulai dari
              literasi, olahraga santai &amp; eksplor alam, hingga festival
              keberanian tahunan.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#program"
                className="px-7 py-3.5 rounded-full bg-white text-[#06291E] hover:bg-[#D1FAE5] text-sm font-extrabold transition-all shadow-lg"
              >
                Jelajahi Ekosistem
              </a>
              <a
                href="https://wa.me/6285694057352"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-all"
              >
                Tanya via WhatsApp
              </a>
            </div>
          </div>

          {/* Highlight Card di Kanan — Rapi & Terstruktur */}
          <div className="lg:col-span-5">
            <div className="bg-white/12 backdrop-blur-md border border-white/25 rounded-3xl p-6 sm:p-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A7F3D0]">
                Ringkasan Ekosistem
              </p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-white/10 rounded-2xl py-4 px-2">
                  <p className="text-xl sm:text-2xl font-extrabold">15K+</p>
                  <p className="text-[11px] text-white/75 mt-1">Followers</p>
                </div>
                <div className="bg-white/10 rounded-2xl py-4 px-2">
                  <p className="text-xl sm:text-2xl font-extrabold">4.8/5</p>
                  <p className="text-[11px] text-white/75 mt-1">Rating</p>
                </div>
                <div className="bg-white/10 rounded-2xl py-4 px-2">
                  <p className="text-xl sm:text-2xl font-extrabold">100+</p>
                  <p className="text-[11px] text-white/75 mt-1">Alumni Tim</p>
                </div>
              </div>
              <p className="text-xs text-white/80 leading-relaxed">
                Mau berkolaborasi, jadi volunteer, atau sekadar tanya jadwal
                kegiatan terdekat? Langsung klik tombol WhatsApp di atas atau
                bagian bawah halaman.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION PROGRAM — Background Pola Halus */}
      <section
        id="program"
        className="relative py-16 sm:py-24"
        style={{
          backgroundImage:
            "radial-gradient(#00B37E18 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#06291E]">
              Tiga Ruang Tumbuh
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Setiap program punya karakter dan komunitasnya sendiri, semuanya
              terhubung dalam semangat berani mulai bersama.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROGRAMS.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-7 border border-[#00B37E]/15 shadow-lg shadow-[#06291E]/5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div
                    className={`${item.logoBg} rounded-2xl h-24 px-5 flex items-center justify-center mb-6`}
                  >
                    {item.logo}
                  </div>
                  <p
                    className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${item.accent}`}
                  >
                    {item.tagline}
                  </p>
                  <h3 className="text-xl font-extrabold text-[#141414] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className={`mt-7 block w-full py-3 rounded-full text-sm font-bold text-center transition-all ${item.btn}`}
                >
                  {item.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
