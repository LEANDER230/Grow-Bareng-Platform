"use client";

import React from "react";

const SOCIAL_ACCOUNTS = [
  {
    href: "https://instagram.com/grow.bareng",
    handle: "@grow.bareng",
    desc: "Info utama, oprec & kolaborasi",
  },
  {
    href: "https://instagram.com/bacabareng.club",
    handle: "@bacabareng.club",
    desc: "30 Day Challenge & Digital Detox",
  },
  {
    href: "https://instagram.com/hoursnmiles",
    handle: "@hoursnmiles",
    desc: "Jadwal lari santai & Back to Nature",
  },
  {
    href: "https://instagram.com/beranimulaifest",
    handle: "@beranimulaifest",
    desc: "Update festival & speaker tahunan",
  },
];

function InstagramIcon() {
  return (
    <svg
      className="w-5 h-5 text-[#6EE7B7] group-hover:text-white transition-colors shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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
    <footer className="relative overflow-hidden bg-gradient-to-b from-transparent via-[#06291E]/95 to-[#03140F] pt-10 pb-6 px-5 sm:px-8">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#34D399]/60 to-transparent animate-shimmer-text" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Ikuti keseharian &amp; jadwal terbaru kami.
            </h2>
            <p className="text-xs text-white/65 mt-1">
              Biar nggak ketinggalan slot program, buka akun Instagram sesuai ruang yang kamu minati.
            </p>
          </div>
          <a
            href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20ingin%20bertanya."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine shrink-0 px-5 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold transition-transform duration-200 active:scale-95"
          >
            Chat Tim via WhatsApp
          </a>
        </div>

        {/* Grid 4 kolom sejajar dengan ikon Instagram di sebelah kanan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pb-7 border-b border-white/[0.08]">
          {SOCIAL_ACCOUNTS.map((acc) => (
            <a
              key={acc.href}
              href={acc.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.07] hover:border-[#34D399]/50 rounded-2xl p-4 flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#6EE7B7] group-hover:text-white transition-colors truncate">
                  {acc.handle}
                </p>
                <p className="text-[11px] text-white/60 mt-1 leading-snug">
                  {acc.desc}
                </p>
              </div>
              <InstagramIcon />
            </a>
          ))}
        </div>

        <p className="pt-5 text-center text-[11px] text-white/45">
          © 2027 Grow Bareng. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
