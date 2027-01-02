"use client";

import React from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";

const PROGRAMS = [
  {
    id: "30-day-challenge",
    badge: "Online • Setiap Pagi",
    title: "30 Day Reading Challenge",
    desc: "Bangun kebiasaan baca dan journaling setiap pagi jam 05.00 WIB lewat Zoom bersama mentor dan komunitas yang suportif.",
    highlights: ["Reading Kit & Workbook", "4x Book Review", "Belajar Bareng Talks 1 & 2"],
    href: "/30-day-challenge",
    cta: "Daftar 30 Day Challenge",
  },
  {
    id: "digital-detox",
    badge: "Offline • 2x / Bulan",
    title: "Digital Detox: Silent Reading",
    desc: "Rehat sejenak dari layar HP di taman. Baca buku bareng, main games seru, dan kenalan dengan teman baru secara langsung.",
    highlights: ["Sesi Silent Reading", "Fun Games & Networking", "Apresiasi Donasi Buku"],
    href: "/digital-detox",
    cta: "Daftar Digital Detox",
  },
];

export default function BacaBarengPage() {
  return (
    <div className="relative min-h-screen bg-animated-gradient text-white antialiased overflow-x-hidden pb-16">
      {/* Ambient cahaya halus */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-[#00B37E]/15 blur-[120px]" />
        <div className="absolute top-[50%] -right-24 w-[26rem] h-[26rem] rounded-full bg-[#00657F]/20 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 pt-20 sm:pt-24">
        <Link
          href="/"
          className="inline-flex items-center text-xs font-semibold text-[#6EE7B7] hover:text-white transition-colors mb-5"
        >
          Kembali ke Beranda
        </Link>

        {/* Header Compact */}
        <header className="mb-8">
          <div className="h-12 flex items-center mb-3 [&>*]:h-10 [&>*]:w-auto [&>*]:object-contain">
            <BacaBarengLogo size="lg" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Baca Bareng Club
          </h1>
          <p className="text-sm text-white/70 mt-1.5 max-w-xl leading-relaxed">
            Pilih program literasi yang paling sesuai dengan ritme harianmu—konsisten baca online setiap pagi atau rehat offline di taman.
          </p>
        </header>

        {/* 2 Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {PROGRAMS.map((item) => (
            <div
              key={item.id}
              className="bg-white/[0.06] hover:bg-white/[0.09] border border-white/[0.1] backdrop-blur-xl rounded-3xl p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#6EE7B7] bg-[#00B37E]/20 border border-[#34D399]/25 px-3 py-1 rounded-full mb-3">
                  {item.badge}
                </span>
                <h2 className="text-xl font-bold text-white leading-snug">
                  {item.title}
                </h2>
                <p className="text-sm text-white/70 leading-relaxed mt-2">
                  {item.desc}
                </p>

                <ul className="mt-4 pt-4 border-t border-white/10 space-y-2 text-xs text-white/85">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={item.href}
                className="mt-6 block w-full py-3 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold text-center transition active:scale-[0.99]"
              >
                {item.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Strip Donasi Buku Compact */}
        <div className="mt-5 bg-white/[0.05] border border-white/10 rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-white">Punya buku layak baca?</p>
            <p className="text-xs text-white/65">
              Salurkan lewat program Donasi Buku untuk sesi baca bersama dan apresiasi peserta.
            </p>
          </div>
          <Link
            href="/donasi"
            className="shrink-0 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold text-center transition"
          >
            Info Donasi Buku
          </Link>
        </div>
      </div>
    </div>
  );
}
