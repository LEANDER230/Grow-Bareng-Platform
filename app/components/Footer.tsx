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
      {/* Aksen Cahaya Halus */}
      <div
        className="pointer-events-none absolute -top-16 -left-16 h-44 w-44 rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(167,243,208,0.85) 0%, transparent 72%)",
          filter: "blur(36px)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 -right-16 h-44 w-44 rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(125,211,252,0.85) 0%, transparent 72%)",
          filter: "blur(36px)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-6 pb-20 sm:pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-extrabold tracking-tight text-white">
            Ikuti keseharian &amp; keseruan kami.
          </p>

          <div className="flex flex-wrap gap-2">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.handle}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.label}
                className="inline-flex items-center justify-center rounded-full bg-white/95 hover:bg-white text-[#047857] px-3.5 py-1.5 text-[11px] sm:text-xs font-extrabold tracking-tight shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                {soc.handle}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-1 text-[11px] font-medium text-emerald-50/95">
          <p>© {new Date().getFullYear()} Grow Bareng Ecosystem. All rights reserved.</p>
          <p className="font-bold text-white">#BeraniMulaiLagi</p>
        </div>
      </div>
    </footer>
  );
}
