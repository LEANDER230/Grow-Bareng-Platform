"use client";

import React from "react";
import Link from "next/link";

export function GrowBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-14" : "h-10";
  return (
    <img
      src="/logo-grow-bareng.png"
      alt="Grow Bareng"
      className={`${height} w-auto object-contain`}
    />
  );
}

export function BacaBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-9" : size === "lg" ? "h-16" : "h-14";
  return (
    <img
      src="/logo-baca-bareng.png"
      alt="Baca Bareng Club"
      className={`${height} w-auto object-contain`}
    />
  );
}

export function HoursAndMilesLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-9" : size === "lg" ? "h-16" : "h-14";
  return (
    <img
      src="/logo-hours-and-miles.png"
      alt="Hours & Miles"
      className={`${height} w-auto object-contain`}
    />
  );
}

export function BeraniMulaiLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-9" : size === "lg" ? "h-16" : "h-14";
  return (
    <img
      src="/logo-berani-mulai.png"
      alt="Berani Mulai Festival"
      className={`${height} w-auto object-contain`}
    />
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#06291E]/85 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0 flex items-center">
          <GrowBarengLogo size="sm" />
        </Link>

        <a
          href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20ingin%20bertanya."
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold transition-all duration-300 shadow-lg shadow-[#00B37E]/25 active:scale-95"
        >
          Hubungi Kami
        </a>
      </div>
    </header>
  );
}
