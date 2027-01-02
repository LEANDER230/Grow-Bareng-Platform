"use client";

import React from "react";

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
    <footer className="relative z-20 overflow-hidden bg-gradient-to-r from-[#059669] via-[#047857] to-[#0D9488] text-white border-t border-white/25">
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col items-center text-center gap-2.5">
        <p className="text-xs sm:text-sm font-extrabold tracking-tight text-white">
          Ikuti keseharian &amp; keseruan kami.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {SOCIAL_LINKS.map((soc) => (
            <a
              key={soc.handle}
              href={soc.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={soc.label}
              className="inline-flex items-center justify-center rounded-full bg-white/95 hover:bg-white text-[#047857] px-3 py-1 text-[10px] sm:text-[11px] font-extrabold tracking-tight shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              {soc.handle}
            </a>
          ))}
        </div>

        <p className="text-[10px] sm:text-[11px] font-medium text-emerald-50/90 pt-1">
          © {new Date().getFullYear()} Grow Bareng Ecosystem. All rights reserved. ·{" "}
          <span className="font-bold text-white">#BeraniMulaiLagi</span>
        </p>
      </div>
    </footer>
  );
}
