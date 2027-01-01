"use client";

import React from "react";
import {
  GrowBarengLogo,
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./Navbar";

const SOCIAL_ACCOUNTS = [
  {
    href: "https://instagram.com/grow.bareng",
    handle: "@grow.bareng",
    desc: "Info utama, oprec & kolaborasi",
    logo: <GrowBarengLogo size="sm" />,
  },
  {
    href: "https://instagram.com/bacabareng.club",
    handle: "@bacabareng.club",
    desc: "30 Day Challenge & Digital Detox",
    logo: <BacaBarengLogo size="sm" />,
  },
  {
    href: "https://instagram.com/hoursnmiles",
    handle: "@hoursnmiles",
    desc: "Jadwal lari santai & Back to Nature",
    logo: <HoursAndMilesLogo size="sm" />,
  },
  {
    href: "https://instagram.com/beranimulaifest",
    handle: "@beranimulaifest",
    desc: "Update festival & speaker tahunan",
    logo: <BeraniMulaiLogo size="sm" />,
  },
];

function InstagramIcon() {
  return (
    <svg
      className="w-4 h-4 text-[#6EE7B7] group-hover:text-white transition-colors shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-transparent via-[#06291E]/95 to-[#03140F] pt-12 pb-7 px-5 sm:px-8">
      {/* Garis cahaya shimmer di atas footer */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#34D399]/80 to-transparent animate-shimmer-text" />

      {/* Cahaya ambient bersinar lembut di belakang kartu */}
      <div className="pointer-events-none absolute -bottom-20 left-1/2 -translate-x-1/2 w-[38rem] h-[16rem] rounded-full bg-[#00B37E]/25 blur-[110px] animate-orb" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading terpusat tanpa tombol WhatsApp */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6EE7B7] mb-1.5">
            Ikuti Ekosistem Kami
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            Jangan lewatkan jadwal &amp; keseruan terbaru kami di Instagram.
          </h2>
        </div>

        {/* Grid 4 kartu logo asli + ikon Instagram + animasi kilap bersinar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-8 border-b border-white/[0.08]">
          {SOCIAL_ACCOUNTS.map((acc, idx) => (
            <a
              key={acc.href}
              href={acc.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ animationDelay: `${idx * 80}ms` }}
              className="btn-shine card-glow animate-pop-in group relative bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] hover:border-[#34D399]/70 backdrop-blur-xl rounded-2xl p-4 flex flex-col justify-between gap-4 shadow-lg shadow-black/20 hover:shadow-[#00B37E]/25"
            >
              {/* Baris atas: Logo masing-masing + ikon Instagram */}
              <div className="flex items-center justify-between gap-3">
                <div className="h-8 flex items-center justify-start overflow-hidden">
                  {acc.logo}
                </div>
                <div className="w-8 h-8 rounded-full bg-white/[0.06] group-hover:bg-[#00B37E]/30 border border-white/[0.08] flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                  <InstagramIcon />
                </div>
              </div>

              {/* Baris bawah: Handle + keterangan singkat */}
              <div>
                <p className="text-xs font-extrabold text-[#6EE7B7] group-hover:text-white transition-colors">
                  {acc.handle}
                </p>
                <p className="text-[11px] text-white/65 mt-0.5 leading-snug">
                  {acc.desc}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Copyright rata tengah paling bawah */}
        <p className="pt-6 text-center text-[11px] text-white/50 tracking-wide">
          © 2027 Grow Bareng. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
