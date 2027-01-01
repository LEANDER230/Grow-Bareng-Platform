"use client";

import React from "react";

const LINKS = [
  { href: "https://instagram.com/grow.bareng", label: "@grow.bareng" },
  { href: "https://instagram.com/bacabareng.club", label: "@bacabareng.club" },
  { href: "https://instagram.com/hoursnmiles", label: "@hoursnmiles" },
  { href: "https://instagram.com/beranimulaifest", label: "@beranimulaifest" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-transparent via-[#06291E]/90 to-[#041B14] pt-14 pb-6 px-5 sm:px-8">
      {/* Cahaya ambient di bawah */}
      <div className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[36rem] h-[18rem] rounded-full bg-[#00B37E]/25 blur-[110px] animate-orb" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Bagian Utama: Ajakan Penutup */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
          <div className="max-w-md">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6EE7B7] mb-2">
              Ekosistem Grow Bareng
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-white">
              Mulai dari satu langkah kecil hari ini.
            </h2>
          </div>

          <a
            href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20ingin%20bertanya%20atau%20berkolaborasi."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine shrink-0 px-7 py-3 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold transition-all duration-300 shadow-lg shadow-[#00B37E]/30 hover:-translate-y-0.5 active:scale-95"
          >
            Ngobrol Bareng Tim
          </a>
        </div>

        {/* Baris Link Sosial Media */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2">
            {LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative text-xs font-semibold text-white/70 hover:text-white transition-colors duration-200 py-1"
              >
                {item.label}
                <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-[#34D399] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <p className="text-[11px] text-white/45">
            © 2027 Grow Bareng. All rights reserved.
          </p>
        </div>

        {/* Watermark Besar dengan Animasi Shimmer */}
        <div className="pt-4 select-none pointer-events-none text-center overflow-hidden">
          <p className="text-5xl sm:text-8xl font-extrabold tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-r from-white/[0.04] via-[#34D399]/25 to-white/[0.04] animate-shimmer-text">
            GROW BARENG
          </p>
        </div>
      </div>
    </footer>
  );
}
