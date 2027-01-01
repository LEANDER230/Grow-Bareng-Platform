"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type BrandTheme = "grow" | "baca" | "hours" | "festival";

function getTheme(pathname: string): BrandTheme {
  if (
    pathname.startsWith("/baca-bareng") ||
    pathname.startsWith("/30-day-challenge") ||
    pathname.startsWith("/digital-detox")
  ) {
    return "baca";
  }
  if (pathname.startsWith("/hours-and-miles")) {
    return "hours";
  }
  if (pathname.startsWith("/berani-mulai-festival")) {
    return "festival";
  }
  return "grow";
}

export function GrowBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-16" : "h-10";
  return (
    <img
      src="/logo-grow-bareng.png"
      alt="Grow Bareng"
      className={`${height} w-auto object-contain`}
    />
  );
}

export function BacaBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-16" : "h-10";
  return (
    <img
      src="/logo-baca-bareng.png"
      alt="Baca Bareng Club"
      className={`${height} w-auto object-contain`}
    />
  );
}

export function HoursAndMilesLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-16" : "h-10";
  return (
    <img
      src="/logo-hours-and-miles.png"
      alt="Hours & Miles"
      className={`${height} w-auto object-contain`}
    />
  );
}

export function BeraniMulaiLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-16" : "h-10";
  return (
    <img
      src="/logo-berani-mulai.png"
      alt="Berani Mulai Festival"
      className={`${height} w-auto object-contain`}
    />
  );
}

const THEME_CONFIG: Record<
  BrandTheme,
  {
    headerBg: string;
    border: string;
    linkText: string;
    linkActive: string;
    ctaBg: string;
    ctaHref: string;
    ctaLabel: string;
    homeHref: string;
    logo: React.ReactNode;
    links: { href: string; label: string }[];
    mobileBtn: string;
    mobileBg: string;
  }
> = {
  grow: {
    headerBg: "bg-white/95",
    border: "border-slate-200",
    linkText: "text-[#141414]/75 hover:text-[#00B37E]",
    linkActive: "text-[#00996B] bg-[#00B37E]/12",
    ctaBg: "bg-[#00B37E] hover:bg-[#00996B] text-white",
    ctaHref: "/#pilih-mana",
    ctaLabel: "Bingung Pilih?",
    homeHref: "/",
    logo: <GrowBarengLogo />,
    links: [
      { href: "/baca-bareng", label: "Baca Bareng" },
      { href: "/hours-and-miles", label: "Hours & Miles" },
      { href: "/berani-mulai-festival", label: "Berani Mulai" },
      { href: "/volunteer", label: "Volunteer" },
    ],
    mobileBtn: "text-[#141414] border-slate-300 bg-white",
    mobileBg: "bg-white border-slate-200",
  },
  baca: {
    headerBg: "bg-[#E6F6FE]/95",
    border: "border-[#0099EE]/25",
    linkText: "text-[#0A2B4C]/80 hover:text-[#0099EE]",
    linkActive: "text-[#0A2B4C] bg-[#0099EE]/20",
    ctaBg: "bg-[#0A2B4C] hover:bg-[#0099EE] text-white",
    ctaHref: "/30-day-challenge",
    ctaLabel: "Daftar",
    homeHref: "/baca-bareng",
    logo: <BacaBarengLogo />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/30-day-challenge", label: "30 Day Challenge" },
      { href: "/digital-detox", label: "Digital Detox" },
    ],
    mobileBtn: "text-[#0A2B4C] border-[#0099EE]/40 bg-white",
    mobileBg: "bg-[#E6F6FE] border-[#0099EE]/25",
  },
  hours: {
    headerBg: "bg-white/95",
    border: "border-[#FF5C1A]/25",
    linkText: "text-[#1F1F1F]/80 hover:text-[#FF5C1A]",
    linkActive: "text-[#FF5C1A] bg-[#FF5C1A]/12",
    ctaBg: "bg-[#FF5C1A] hover:bg-[#E04A0D] text-white",
    ctaHref: "/hours-and-miles#daftar",
    ctaLabel: "Daftar Event",
    homeHref: "/hours-and-miles",
    logo: <HoursAndMilesLogo />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/hours-and-miles#program", label: "Program" },
      { href: "/hours-and-miles#back-to-nature", label: "Back to Nature" },
    ],
    mobileBtn: "text-[#1F1F1F] border-[#FF5C1A]/35 bg-white",
    mobileBg: "bg-white border-[#FF5C1A]/25",
  },
  festival: {
    headerBg: "bg-[#1E2146]/95",
    border: "border-white/15",
    linkText: "text-white/85 hover:text-[#FFD600]",
    linkActive: "text-[#FFD600] bg-white/15",
    ctaBg: "bg-[#FFD600] hover:bg-[#F2C700] text-[#1E2146]",
    ctaHref: "https://instagram.com/beranimulaifest",
    ctaLabel: "Pantau IG",
    homeHref: "/berani-mulai-festival",
    logo: <BeraniMulaiLogo />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/berani-mulai-festival#experience", label: "Experience" },
      { href: "/volunteer", label: "Volunteer" },
    ],
    mobileBtn: "text-white border-white/25 bg-white/10",
    mobileBg: "bg-[#1E2146] border-white/15",
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = getTheme(pathname);
  const config = THEME_CONFIG[theme];
  const isExternalCta = config.ctaHref.startsWith("http");

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 ${config.headerBg} ${config.border}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href={config.homeHref}
          onClick={() => setMenuOpen(false)}
          className="shrink-0 flex items-center"
        >
          {config.logo}
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {config.links.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${
                  isActive ? config.linkActive : config.linkText
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {isExternalCta ? (
            <a
              href={config.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`ml-3 px-4 py-2 rounded-xl text-sm font-extrabold whitespace-nowrap transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </a>
          ) : (
            <Link
              href={config.ctaHref}
              className={`ml-3 px-4 py-2 rounded-xl text-sm font-extrabold whitespace-nowrap transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </Link>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Menu"
          className={`md:hidden w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition ${config.mobileBtn}`}
        >
          {menuOpen ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          className={`md:hidden border-t px-4 py-3 space-y-1 shadow-lg ${config.mobileBg}`}
        >
          {config.links.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-bold transition ${
                  isActive ? config.linkActive : config.linkText
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {isExternalCta ? (
            <a
              href={config.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className={`block mt-2 px-4 py-3 rounded-xl text-sm font-extrabold text-center transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </a>
          ) : (
            <Link
              href={config.ctaHref}
              onClick={() => setMenuOpen(false)}
              className={`block mt-2 px-4 py-3 rounded-xl text-sm font-extrabold text-center transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
