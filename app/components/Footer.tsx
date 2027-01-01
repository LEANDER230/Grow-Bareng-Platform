"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#052118] text-white/75 py-8 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm font-medium">
        <a
          href="https://instagram.com/grow.bareng"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#34D399] transition-colors"
        >
          @grow.bareng
        </a>
        <a
          href="https://instagram.com/bacabareng.club"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#34D399] transition-colors"
        >
          @bacabareng.club
        </a>
        <a
          href="https://instagram.com/hoursnmiles"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#34D399] transition-colors"
        >
          @hoursnmiles
        </a>
        <a
          href="https://instagram.com/beranimulaifest"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#34D399] transition-colors"
        >
          @beranimulaifest
        </a>
      </div>
    </footer>
  );
}
