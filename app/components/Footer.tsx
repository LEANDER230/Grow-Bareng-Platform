"use client";

import React from "react";
import Link from "next/link";

const SOCIAL_LINKS = [
  {
    handle: "@grow.bareng",
    href: "https://instagram.com/grow.bareng",
    label: "Instagram Grow Bareng",
  },
  {
    handle: "@bacabareng.club",
    href: "https://instagram.com/bacabareng.club",
    label: "Instagram Baca Bareng Club",
  },
  {
    handle: "@hoursnmiles",
    href: "https://instagram.com/hoursnmiles",
    label: "Instagram Hours & Miles",
  },
  {
    handle: "@beranimulaifestival",
    href: "https://instagram.com/beranimulaifestival",
    label: "Instagram Berani Mulai Festival",
  },
];

export default function Footer() {
  return (
    <footer className="relative z-20 overflow-hidden bg-gradient-to-br from-[#059669] via-[#047857] to-[#0D9488] text-white border-t border-white/25 shadow-[0_-10px_30px_rgba(4,120,87,0.18)]">
      {/* Aksen Cahaya Halus agar Gradasinya Terlihat Hidup & Cerah */}
      <div
        className="pointer-events-none absolute -top-24 -left-20 h-64 w-64 rounded-full opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(167,243,208,0.8) 0%, rgba(52,211,153,0.2) 55%, transparent 75%)",
          filter: "blur(48px)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(125,211,252,0.75) 0%, rgba(45,212,191,0.2) 55%, transparent 75%)",
          filter: "blur(52px)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-20 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Kolom Kiri: Brand & Tagline */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center bg-white/95 rounded-2xl px-3.5 py-2 shadow-sm transition-transform duration-200 hover:scale-[1.03]"
            >
              <img
                src="/logo-grow-bareng.png"
                alt="Grow Bareng"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-white mt-4">
              Ikuti keseharian &amp; jadwal terbaru kami.
            </h3>
            <p className="text-xs sm:text-sm text-emerald-50/90 mt-1.5 leading-relaxed font-medium max-w-sm">
              Ekosistem pengembangan diri untuk anak muda Indonesia agar berani memulai, bertumbuh, dan saling mendukung.
            </p>
          </div>

          {/* Kolom Tengah: Navigasi Cepat */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-100/90 mb-3">
              Navigasi
            </p>
            <div className="flex flex-col gap-2 text-xs sm:text-sm font-semibold text-white/95">
              <Link href="/" className="hover:text-emerald-200 transition-colors w-fit">
                Beranda
              </Link>
              <Link href="/baca-bareng" className="hover:text-emerald-200 transition-colors w-fit">
                Baca Bareng Club
              </Link>
              <Link href="/hours-and-miles" className="hover:text-emerald-200 transition-colors w-fit">
                Hours &amp; Miles
              </Link>
              <Link href="/volunteer" className="hover:text-emerald-200 transition-colors w-fit">
                Daftar Volunteer
              </Link>
              <Link href="/kolaborasi" className="hover:text-emerald-200 transition-colors w-fit">
                Kolaborasi &amp; Partnership
              </Link>
            </div>
          </div>

          {/* Kolom Kanan: Sosial Media (Pil Cerah) */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-100/90 mb-3">
              Kanal Komunitas
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.handle}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className="inline-flex items-center justify-center rounded-2xl bg-white/95 hover:bg-white text-[#047857] px-3.5 py-2.5 text-xs font-extrabold tracking-tight shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                >
                  {soc.handle}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Garis Bawah & Copyright */}
        <div className="mt-10 pt-5 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs font-medium text-emerald-50/90">
          <p>© {new Date().getFullYear()} Grow Bareng Ecosystem. All rights reserved.</p>
          <p className="font-semibold text-white">#BeraniMulaiLagi</p>
        </div>
      </div>
    </footer>
  );
}
