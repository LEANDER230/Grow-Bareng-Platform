"use client";

import React from "react";

const IG_ACCOUNTS = [
  { handle: "@grow.bareng", url: "https://instagram.com/grow.bareng" },
  { handle: "@bacabareng.club", url: "https://instagram.com/bacabareng.club" },
  { handle: "@hoursnmiles", url: "https://instagram.com/hoursnmiles" },
  { handle: "@beranimulaifest", url: "https://instagram.com/beranimulaifest" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-black/5 bg-white/10 backdrop-blur-xl text-[#053326]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 text-center">
        <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-[#053326]">
          Ikuti keseharian &amp; jadwal terbaru kami.
        </h3>
        <p className="text-xs sm:text-sm text-[#064E3B]/80 mt-1.5 font-medium">
          Biar nggak ketinggalan slot program, follow akun Instagram sesuai ruang yang kamu minati.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {IG_ACCOUNTS.map((acc) => (
            <a
              key={acc.handle}
              href={acc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/15 bg-white/35 px-4 py-2 text-xs font-bold text-[#053326] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-gradient-to-r hover:from-[#047857] hover:to-[#0D9488] hover:text-white hover:border-transparent"
            >
              <span>{acc.handle}</span>
            </a>
          ))}
        </div>

        <p className="mt-7 text-[11px] font-semibold text-[#064E3B]/65">
          © 2027 Grow Bareng. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
