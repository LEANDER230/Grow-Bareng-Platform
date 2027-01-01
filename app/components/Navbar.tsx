"use client";

import React from "react";
import Link from "next/link";

export function GrowBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-6" : size === "lg" ? "h-12" : "h-8";
  return (
    <img
      src="/logo-grow-bareng.png"
      alt="Grow Bareng"
      className={`${height} w-auto object-contain object-left`}
    />
  );
}

export function BacaBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-14" : "h-12";
  return (
    <img
      src="/logo-baca-bareng.png"
      alt="Baca Bareng Club"
      className={`${height} w-auto object-contain object-left`}
    />
  );
}

export function HoursAndMilesLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-14" : "h-12";
  return (
    <img
      src="/logo-hours-and-miles.png"
      alt="Hours & Miles"
      className={`${height} w-auto object-contain object-left`}
    />
  );
}

export function BeraniMulaiLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-14" : "h-12";
  return (
    <img
      src="/logo-berani-mulai.png"
      alt="Berani Mulai Festival"
      className={`${height} w-auto object-contain object-left`}
    />
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#06291E]/65 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-12 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0 flex items-center">
          <GrowBarengLogo size="sm" />
        </Link>

        <a
          href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20ingin%20bertanya%20atau%20mendaftar."
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shine px-4 py-1.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold transition-transform duration-200 active:scale-95"
        >
          Hubungi Kami
        </a>
      </div>
    </header>
  );
}
