"use client";

import React from "react";
import Link from "next/link";

export function BacaBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10";
  return (
    <div className={`inline-flex items-center ${height} select-none`}>
      <span className="text-lg font-extrabold tracking-tight text-[#0369A1] leading-none">
        BacaBareng
        <span className="text-[#0284C7] font-bold">.club</span>
      </span>
    </div>
  );
}

export function HoursAndMilesLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10";
  return (
    <div className={`inline-flex items-center ${height} select-none`}>
      <span className="text-lg font-extrabold tracking-tight text-white leading-none drop-shadow-sm">
        Hours<span className="text-[#6EE7B7]">&amp;</span>Miles
      </span>
    </div>
  );
}

export function BeraniMulaiLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10";
  return (
    <div className={`inline-flex items-center ${height} select-none`}>
      <span className="text-lg font-extrabold tracking-tight text-[#B45309] leading-none">
        Berani<span className="text-[#D97706]">Mulai</span>
      </span>
    </div>
  );
}

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/30 bg-white/20 backdrop-blur-xl transition-all duration-300">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo Grow Bareng dengan pill glass lembut agar selalu terbaca di warna IP apa pun */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-white/75 px-3.5 py-1.5 border border-white/60 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90"
        >
          <span className="text-sm sm:text-base font-extrabold tracking-tight text-[#053326]">
            Grow<span className="text-[#059669]">Bareng</span>
          </span>
        </Link>

        {/* Menu Navigasi Tengah (Opsional tampil di desktop) */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/40 border border-white/50 p-1 backdrop-blur-md">
          <Link
            href="/baca-bareng"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-white/80 hover:text-[#0369A1] transition-all"
          >
            Baca Bareng
          </Link>
          <Link
            href="/hours-and-miles"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-white/80 hover:text-[#047857] transition-all"
          >
            Hours &amp; Miles
          </Link>
          <Link
            href="/berani-mulai-festival"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-white/80 hover:text-[#B45309] transition-all"
          >
            Festival
          </Link>
          <Link
            href="/kolaborasi"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-white/80 hover:text-[#053326] transition-all"
          >
            Kolaborasi
          </Link>
        </nav>

        {/* Tombol Hubungi Kami — Aura hidup, kontras di semua warna IP */}
        <Link
          href="/kolaborasi"
          className="inline-flex items-center justify-center rounded-full bg-[#064E3B]/90 hover:bg-[#047857] text-white px-4 py-2 text-xs font-extrabold border border-white/25 shadow-[0_6px_18px_rgba(6,78,59,0.28)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(16,185,129,0.38)] active:scale-95"
        >
          Hubungi Kami
        </Link>
      </div>
    </header>
  );
}
