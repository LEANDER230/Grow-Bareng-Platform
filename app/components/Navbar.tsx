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
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-14" : "h-10";
  return (
    <img
      src="/logo-baca-bareng.png"
      alt="Baca Bareng Club"
      className={`${height} w-auto object-contain`}
    />
  );
}

export function HoursAndMilesLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-14" : "h-10";
  return (
    <img
      src="/logo-hours-and-miles.png"
      alt="Hours & Miles"
      className={`${height} w-auto object-contain`}
    />
  );
}

export function BeraniMulaiLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const height = size === "sm" ? "h-8" : size === "lg" ? "h-14" : "h-10";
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
    wrapper: string;
    barClass: string;
    linkText: string;
    linkActive: string;
    ctaBg: string;
    ctaHref: string;
    ctaLabel: string;
    homeHref: string;
    logo: React.ReactNode;
    links: { href: string; label: string }[];
    menuBtn: string;
    dropdownBg: string;
  }
> = {
  grow: {
    wrapper: "fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-3 sm:pt-4",
    barClass:
      "bg-white/95 backdrop-blur-md rounded-full px-4 sm:px-7 py-2 shadow-lg shadow-[#06291E]/15 border border-white/80",
    linkText: "text-[#06291E]/85 hover:text-[#00B37E]",
    linkActive: "text-[#00B37E]",
    ctaBg: "bg-[#00B37E] hover:bg-[#00996B] text-white",
    ctaHref:
      "https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20ingin%20bertanya.",
    ctaLabel: "Hubungi Kami",
    homeHref: "/",
    logo: <GrowBarengLogo size="md" />,
    links: [
      { href: "/baca-bareng", label: "Baca Bareng" },
      { href: "/hours-and-miles", label: "Hours & Miles" },
      { href: "/berani-mulai-festival", label: "Berani Mulai" },
      { href: "/volunteer", label: "Volunteer" },
    ],
    menuBtn: "bg-[#00B37E]/10 text-[#06291E] hover:bg-[#00B37E]/20",
    dropdownBg: "bg-[#06291E] text-white border border-white/15",
  },
  baca: {
    wrapper:
      "sticky top-0 z-50 bg-[#E6F6FE]/95 backdrop-blur-md border-b border-[#0099EE]/20 px-4 sm:px-8 py-3",
    barClass: "",
    linkText: "text-[#0A2B4C]/80 hover:text-[#0099EE]",
    linkActive: "text-[#0099EE]",
    ctaBg: "bg-[#0A2B4C] hover:bg-[#0099EE] text-white",
    ctaHref: "/30-day-challenge",
    ctaLabel: "Daftar",
    homeHref: "/baca-bareng",
    logo: <BacaBarengLogo size="md" />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/30-day-challenge", label: "30 Day Challenge" },
      { href: "/digital-detox", label: "Digital Detox" },
    ],
    menuBtn: "bg-white text-[#0A2B4C] border border-[#0099EE]/30",
    dropdownBg: "bg-white text-[#0A2B4C] border border-[#0099EE]/20",
  },
  hours: {
    wrapper:
      "sticky top-0 z-50 bg-[#1A1D1B]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3",
    barClass: "",
    linkText: "text-white/80 hover:text-[#FF5C1A]",
    linkActive: "text-[#FF5C1A]",
    ctaBg: "bg-[#FF5C1A] hover:bg-[#E04A0D] text-white",
    ctaHref: "/hours-and-miles#daftar",
    ctaLabel: "Daftar Event",
    homeHref: "/hours-and-miles",
    logo: <HoursAndMilesLogo size="md" />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/hours-and-miles#program", label: "Program" },
      { href: "/hours-and-miles#back-to-nature", label: "Back to Nature" },
    ],
    menuBtn: "bg-white/10 text-white border border-white/20",
    dropdownBg: "bg-[#1A1D1B] text-white border border-white/15",
  },
  festival: {
    wrapper:
      "sticky top-0 z-50 bg-[#1E2146]/95 backdrop-blur-md border-b border-white/15 px-4 sm:px-8 py-3",
    barClass: "",
    linkText: "text-white/85 hover:text-[#FFD600]",
    linkActive: "text-[#FFD600]",
    ctaBg: "bg-[#FFD600] hover:bg-[#F2C700] text-[#1E2146]",
    ctaHref: "https://instagram.com/beranimulaifest",
    ctaLabel: "Pantau IG",
    homeHref: "/berani-mulai-festival",
    logo: <BeraniMulaiLogo size="md" />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/berani-mulai-festival#experience", label: "Experience" },
      { href: "/volunteer", label: "Volunteer" },
    ],
    menuBtn: "bg-white/10 text-white border border-white/20",
    dropdownBg: "bg-[#1E2146] text-white border border-white/15",
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = getTheme(pathname);
  const config = THEME_CONFIG[theme];
  const isExternalCta = config.ctaHref.startsWith("http");

  return (
    <header className={config.wrapper}>
      <div
        className={`max-w-6xl mx-auto flex items-center justify-between gap-4 ${config.barClass}`}
      >
        <Link
          href={config.homeHref}
          onClick={() => setMenuOpen(false)}
          className="shrink-0 flex items-center"
        >
          {config.logo}
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {config.links.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-bold whitespace-nowrap transition-colors ${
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
              className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </a>
          ) : (
            <Link
              href={config.ctaHref}
              className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </Link>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Menu"
          className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition ${config.menuBtn}`}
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
          className={`md:hidden max-w-6xl mx-auto mt-2.5 rounded-3xl p-4 space-y-1 shadow-2xl ${config.dropdownBg}`}
        >
          {config.links.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 rounded-2xl text-sm font-bold transition ${
                  theme === "grow"
                    ? isActive
                      ? "bg-[#00B37E] text-white"
                      : "text-white/85 hover:bg-white/10"
                    : isActive
                    ? config.linkActive
                    : config.linkText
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
              className={`block mt-2 px-4 py-3 rounded-full text-sm font-bold text-center transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </a>
          ) : (
            <Link
              href={config.ctaHref}
              onClick={() => setMenuOpen(false)}
              className={`block mt-2 px-4 py-3 rounded-full text-sm font-bold text-center transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
