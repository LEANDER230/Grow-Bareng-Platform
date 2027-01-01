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
    <footer className="relative overflow-hidden bg-gradient-to-b from-transparent via-[#06291E]/90 to-[#041B14] pt-12 pb-6 px-5 sm:px-8">
      <div className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 w-[32rem] h-[14rem] rounded-full bg-[#00B37E]/25 blur-[100px] animate-orb" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pb-7 border-b border-white/[0.08]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6EE7B7] mb-1">
              Grow Bareng Ecosystem
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              Mulai dari satu langkah kecil hari ini.
            </h2>
            <p className="text-xs text-white/65 mt-1">
              Intip keseharian, jadwal terdekat, dan cerita seru kami langsung di Instagram.
            </p>
          </div>

          <a
            href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20ingin%20bertanya%20atau%20berkolaborasi."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine shrink-0 px-6 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold transition-all duration-300 shadow-lg shadow-[#00B37E]/30 hover:-translate-y-0.5 active:scale-95"
          >
            Ngobrol Bareng Tim
          </a>
        </div>

        <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            {LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative text-xs font-semibold text-white/70 hover:text-white transition-colors duration-200 py-0.5"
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

        <div className="pt-2 select-none pointer-events-none text-center overflow-hidden">
          <p className="text-4xl sm:text-7xl font-extrabold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white/[0.04] via-[#34D399]/30 to-white/[0.04] animate-shimmer-text">
            GROW BARENG
          </p>
        </div>
      </div>
    </footer>
  );
}
