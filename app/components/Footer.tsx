"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-gray-500">
        <a
          href="https://instagram.com/grow.bareng"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#00B37E] font-medium transition-colors"
        >
          @grow.bareng
        </a>
        <a
          href="https://instagram.com/bacabareng.club"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#00B37E] font-medium transition-colors"
        >
          @bacabareng.club
        </a>
        <a
          href="https://instagram.com/hoursnmiles"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#00B37E] font-medium transition-colors"
        >
          @hoursnmiles
        </a>
        <a
          href="https://instagram.com/beranimulaifest"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#00B37E] font-medium transition-colors"
        >
          @beranimulaifest
        </a>
      </div>
    </footer>
  );
}
