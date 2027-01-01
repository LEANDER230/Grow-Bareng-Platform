"use client";

import React from "react";

const SOCIAL_LINKS = [
  { href: "https://instagram.com/grow.bareng", label: "@grow.bareng" },
  { href: "https://instagram.com/bacabareng.club", label: "@bacabareng.club" },
  { href: "https://instagram.com/hoursnmiles", label: "@hoursnmiles" },
  { href: "https://instagram.com/beranimulaifest", label: "@beranimulaifest" },
];

export default function Footer() {
  return (
    <footer className="bg-[#041B14]/90 border-t border-white/[0.06] py-6 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-3">
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-[#00B37E]/20 border border-white/[0.08] hover:border-[#34D399]/50 text-xs font-medium text-white/75 hover:text-white transition-all duration-300 hover:-translate-y-0.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]/60 group-hover:bg-[#34D399] group-hover:animate-ping" />
            {item.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
