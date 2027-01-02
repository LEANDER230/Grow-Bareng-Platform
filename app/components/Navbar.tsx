"use client";

import React from "react";
import Link from "next/link";

// Jika sebelumnya memakai <img> atau <svg> logo asli, pertahankan tag tersebut di sini
export function BacaBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10";
  return (
    <div className={`inline-flex items-center ${height} select-none`}>
      <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0369A1] leading-none">
        BacaBareng<span className="text-[#0284C7] font-bold">.club</span>
      </span>
    </div>
  );
}

export function HoursAndMilesLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10";
  return (
    <div className={`inline-flex items-center ${height} select-none`}>
      <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white leading-none drop-shadow-sm">
        Hours<span className="text-emerald-200">&amp;</span>Miles
      </span>
    </div>
  );
}

export function BeraniMulaiLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10";
  return (
    <div className={`inline-flex items-center ${height} select-none`}>
      <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#B45309] leading-none">
        Berani<span className="text-[#D97706]">Mulai</span>
      </span>
    </div>
  );
}

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-black/5 bg-white/10 backdrop-blur-xl transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
        {/* Logo Grow Bareng — langsung di atas navbar transparan (ukuran pas di HP & laptop) */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 py-1 transition-transform duration-200 hover:scale-[1.03] active:scale-95 shrink-0"
        >
          {/* Ganti bagian <span> ini dengan <img> logo Grow Bareng aslimu jika ada */}
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#059669] to-[#34D399]" />
          <span className="text-[17px] sm:text-lg font-extrabold tracking-tight text-[#053326] leading-none">
            Grow<span className="text-[#059669]">Bareng</span>
          </span>
        </Link>

        {/* Menu Navigasi Tengah (Desktop) */}
        <nav className="hidden md:flex items-center gap-1">
          <Link
            href="/baca-bareng"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-black/5 hover:text-[#0369A1] transition-colors"
          >
            Baca Bareng
          </Link>
          <Link
            href="/hours-and-miles"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-black/5 hover:text-[#047857] transition-colors"
          >
            Hours &amp; Miles
          </Link>
          <Link
            href="/berani-mulai-festival"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-black/5 hover:text-[#B45309] transition-colors"
          >
            Festival
          </Link>
          <Link
            href="/kolaborasi"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-black/5 hover:text-[#053326] transition-colors"
          >
            Kolaborasi
          </Link>
        </nav>

        {/* Tombol Hubungi Kami — bersih, modern, panah bergerak saat hover */}
        <Link
          href="/kolaborasi"
          className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#047857] via-[#059669] to-[#0D9488] hover:from-[#065F46] hover:to-[#0F766E] text-white px-4 py-2 text-xs sm:text-[13px] font-bold tracking-tight shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shrink-0"
        >
          <span>Hubungi Kami</span>
          <svg
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
            />
          </svg>
        </Link>
      </div>
    </header>
  );
}
