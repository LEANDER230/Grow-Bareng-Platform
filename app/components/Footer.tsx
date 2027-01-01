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
    <footer className="bg-[#041B14]/80 text-white/60 py-4 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs">
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#34D399] transition-colors duration-200"
          >
            {item.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
