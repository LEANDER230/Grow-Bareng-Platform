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
    <footer className="bg-[#041B14] border-t border-white/[0.06] py-5 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
        <p className="font-semibold text-white/80">Grow Bareng</p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#34D399] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
