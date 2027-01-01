"use client";

import React from "react";
import Link from "next/link";

type LogoProps = {
  size?: "sm" | "md" | "lg";
};

export function GrowBarengLogo({ size = "md" }: LogoProps) {
  const height = size === "sm" ? "h-6" : size === "lg" ? "h-12" : "h-8";
  return (
    <img
      src="/logo-grow-bareng.png"
      alt="Grow Bareng"
      className={`${height} w-auto object-contain object-left`}
    />
  );
}

export function BacaBarengLogo({ size = "md" }: LogoProps) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-10" : "h-10";
  return (
    <img
      src="/logo-baca-bareng.png"
      alt="Baca Bareng Club"
      className={`${height} w-auto max-w-[155px] object-contain object-left`}
    />
  );
}

export function HoursAndMilesLogo({ size = "md" }: LogoProps) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-10" : "h-10";
  return (
    <img
      src="/logo-hours-and-miles.png"
      alt="Hours & Miles"
      className={`${height} w-auto max-w-[155px] object-contain object-left`}
    />
  );
}

export function BeraniMulaiLogo({ size = "md" }: LogoProps) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-10" : "h-10";
  return (
    <img
      src="/logo-berani-mulai.png"
      alt="Berani Mulai Festival"
      className={`${height} w-auto max-w-[165px] object-contain object-left`}
    />
  );
}

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-[#06291E]/85 via-[#06291E]/35 to-transparent backdrop-blur-[2px]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0 flex items-center">
          <GrowBarengLogo size="sm" />
        </Link>

        <a
          href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20ingin%20bertanya%20atau%20mendaftar."
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shine px-4 py-1.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold transition-all duration-200 active:scale-95 shadow-lg shadow-[#00B37E]/25"
        >
          Hubungi Kami
        </a>
      </div>
    </header>
  );
}
