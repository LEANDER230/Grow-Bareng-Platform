"use client";

import React from "react";

const SOCIAL_ACCOUNTS = [
  { href: "https://instagram.com/grow.bareng", handle: "@grow.bareng" },
  { href: "https://instagram.com/bacabareng.club", handle: "@bacabareng.club" },
  { href: "https://instagram.com/hoursnmiles", handle: "@hoursnmiles" },
  { href: "https://instagram.com/beranimulaifest", handle: "@beranimulaifest" },
];

function InstagramIcon() {
  return (
    <svg
      className="w-3.5 h-3.5 text-[#6EE7B7] group-hover:text-white transition-transform duration-300 group-hover:rotate-6 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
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
    <footer className="relative overflow-hidden bg-gradient-to-b from-transparent via-[#06291E]/90 to-[#03140F] pt-10 pb-6 px-5 sm:px-8">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#34D399]/60 to-transparent animate-shimmer-text" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-4">
        <div className="max-w-lg">
          <h2 className="text-sm sm:text-base font-extrabold text-white">
            Ikuti keseharian &amp; jadwal terbaru kami.
          </h2>
          <p className="text-[11px] sm:text-xs text-white/60 mt-1">
            Biar nggak ketinggalan slot program, follow akun Instagram sesuai ruang yang kamu minati.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {SOCIAL_ACCOUNTS.map((acc) => (
            <a
              key={acc.href}
              href={acc.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-[#00B37E]/20 border border-white/[0.08] hover:border-[#34D399]/50 transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
            >
              <InstagramIcon />
              <span className="text-[11px] sm:text-xs font-semibold text-white/75 group-hover:text-white transition-colors">
                {acc.handle}
              </span>
            </a>
          ))}
        </div>

        <p className="pt-2 text-[11px] text-white/45 tracking-wide">
          © 2027 Grow Bareng. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
