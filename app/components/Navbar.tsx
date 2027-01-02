"use client";

import React from "react";
import Link from "next/link";

const PERSONAL_WA_URL =
  "https://wa.me/6285694057352?text=Halo%20Kak%2C%20saya%20ingin%20bertanya%20tentang%20Grow%20Bareng.";

export function BacaBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-9" : size === "lg" ? "h-16" : "h-14";
  return (
    <div className={`inline-flex items-center ${height} select-none`}>
      <img
        src="/logo-baca-bareng.png"
        alt="Baca Bareng Club"
        className="h-full w-auto object-contain"
      />
    </div>
  );
}

export function HoursAndMilesLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-9" : size === "lg" ? "h-16" : "h-14";
  return (
    <div className={`inline-flex items-center ${height} select-none`}>
      <img
        src="/logo-hours-and-miles.png"
        alt="Hours & Miles"
        className="h-full w-auto object-contain"
      />
    </div>
  );
}

export function BeraniMulaiLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-9" : size === "lg" ? "h-16" : "h-14";
  return (
    <div className={`inline-flex items-center ${height} select-none`}>
      <img
        src="/logo-berani-mulai-festival.png"
        alt="Berani Mulai Festival"
        className="h-full w-auto object-contain"
      />
    </div>
  );
}

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-emerald-900/5 bg-white/35 backdrop-blur-xl transition-all duration-300">
      <style jsx>{`
        @keyframes phoneRing {
          0%, 100% { transform: rotate(0deg); }
          15% { transform: rotate(14deg); }
          30% { transform: rotate(-12deg); }
          45% { transform: rotate(10deg); }
          60% { transform: rotate(-8deg); }
          75% { transform: rotate(0deg); }
        }
        .animate-phone-ring {
          animation: phoneRing 2.6s ease-in-out infinite;
          transform-origin: center;
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        {/* Logo Grow Bareng Asli */}
        <Link
          href="/"
          className="inline-flex items-center py-1 transition-transform duration-200 hover:scale-[1.04] active:scale-95 shrink-0"
        >
          <img
            src="/logo-grow-bareng.png"
            alt="Grow Bareng"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </Link>

        {/* Menu Navigasi Tengah (Desktop) */}
        <nav className="hidden md:flex items-center gap-1">
          <Link
            href="/baca-bareng"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-emerald-900/5 hover:text-[#0369A1] transition-colors"
          >
            Baca Bareng
          </Link>
          <Link
            href="/hours-and-miles"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-emerald-900/5 hover:text-[#EA580C] transition-colors"
          >
            Hours &amp; Miles
          </Link>
          <Link
            href="/berani-mulai-festival"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-emerald-900/5 hover:text-[#B45309] transition-colors"
          >
            Festival
          </Link>
          <Link
            href="/volunteer"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-emerald-900/5 hover:text-[#047857] transition-colors"
          >
            Volunteer
          </Link>
          <Link
            href="/kolaborasi"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#053326]/85 hover:bg-emerald-900/5 hover:text-[#053326] transition-colors"
          >
            Kolaborasi
          </Link>
        </nav>

        {/* Tombol Hubungi Kami (Ikon Telepon Berdering -> WA Pribadi) */}
        <a
          href={PERSONAL_WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#047857] via-[#059669] to-[#0D9488] hover:from-[#065F46] hover:to-[#0F766E] text-white px-4 py-2 text-xs sm:text-[13px] font-bold tracking-tight shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shrink-0"
        >
          <svg
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-phone-ring"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
            />
          </svg>
          <span>Hubungi Kami</span>
        </a>
      </div>
    </header>
  );
}
