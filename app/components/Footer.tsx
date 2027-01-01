"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#004A5D] text-white py-6 px-4 sm:px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs">
        <a
          href="https://instagram.com/grow.bareng"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/80 hover:text-white font-semibold transition"
        >
          Instagram: @grow.bareng
        </a>
        <a
          href="https://instagram.com/bacabareng.club"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/80 hover:text-white font-semibold transition"
        >
          @bacabareng.club
        </a>
        <a
          href="https://instagram.com/hoursnmiles"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/80 hover:text-white font-semibold transition"
        >
          @hoursnmiles
        </a>
        <a
          href="https://instagram.com/beranimulaifest"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/80 hover:text-white font-semibold transition"
        >
          @beranimulaifest
        </a>
      </div>
    </footer>
  );
}
