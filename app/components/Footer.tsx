"use client";

import React from "react";

const ITEMS = [
  { href: "https://instagram.com/grow.bareng", label: "@grow.bareng" },
  { href: "https://instagram.com/bacabareng.club", label: "@bacabareng.club" },
  { href: "https://instagram.com/hoursnmiles", label: "@hoursnmiles" },
  { href: "https://instagram.com/beranimulaifest", label: "@beranimulaifest" },
  { href: "https://bit.ly/DaftarBacaBarengClubGB", label: "Daftar 30 Day Challenge" },
];

export default function Footer() {
  const loopItems = [...ITEMS, ...ITEMS];

  return (
    <footer className="bg-[#041B14] py-5 overflow-hidden">
      <div className="animate-marquee flex items-center gap-4">
        {loopItems.map((item, idx) => (
          <a
            key={`${item.href}-${idx}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.06] hover:bg-[#00B37E] text-xs font-semibold text-white/80 hover:text-white transition-all duration-300"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
            {item.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
