"use client";

import React from "react";
import Link from "next/link";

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
        Hours<span className="text-[#6EE7B7]">&amp;</span>Miles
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
    <>
      <style jsx global>{`
        @keyframes navAuraPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.35), 0 6px 16px rgba(5, 51, 38, 0.22);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(16, 185, 129, 0), 0 8px 22px rgba(16, 185, 129, 0.34);
          }
        }
        .animate-nav-aura {
          animation: navAuraPulse 2.8s ease-in-out infinite;
        }
      `}</style>

      <header className="fixed top-0 inset-x-0 z-40 border-b border-white/30 bg-white/35 backdrop-blur-xl transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* Logo Grow Bareng — ukuran pas di HP & laptop */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 border border-white/70 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white active:scale-95 shrink-0"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#059669] to-[#0D9488] shadow-sm animate-pulse" />
            <span className="text-[15px] sm:text-base font-extrabold tracking-tight text-[#053326] leading-none">
              Grow<span className="text-[#059669]">Bareng</span>
            </span>
          </Link>

          {/* Menu Navigasi Tengah (compact, khusus desktop) */}
          <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/50 border border-white/60 px-1.5 py-1 backdrop-blur-md shadow-sm">
            <Link
              href="/baca-bareng"
              className="px-3 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-white/90 hover:text-[#0369A1] transition-all"
            >
              Baca Bareng
            </Link>
            <Link
              href="/hours-and-miles"
              className="px-3 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-white/90 hover:text-[#047857] transition-all"
            >
              Hours &amp; Miles
            </Link>
            <Link
              href="/berani-mulai-festival"
              className="px-3 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-white/90 hover:text-[#B45309] transition-all"
            >
              Festival
            </Link>
            <Link
              href="/kolaborasi"
              className="px-3 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-white/90 hover:text-[#053326] transition-all"
            >
              Kolaborasi
            </Link>
          </nav>

          {/* Tombol Hubungi Kami — tertata, punya aura saat diam, panah bergerak saat hover */}
          <Link
            href="/kolaborasi"
            className="animate-nav-aura group inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#053326] via-[#065F46] to-[#047857] text-white px-4 py-2 text-xs sm:text-[13px] font-bold tracking-tight border border-emerald-200/35 transition-all duration-200 hover:-translate-y-0.5 hover:from-[#047857] hover:to-[#0D9488] active:scale-95 shrink-0"
          >
            <span>Hubungi Kami</span>
            <svg
              className="w-3.5 h-3.5 opacity-90 transition-transform duration-200 group-hover:translate-x-0.5"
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
    </>
  );
}
