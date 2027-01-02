"use client";

import React from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";

const PROGRAMS = [
  {
    id: "30-day",
    badge: "Online · Rutin Harian",
    title: "30-Day Morning Reading Challenge",
    subtitle: "Bangun habit membaca & bangun pagi pukul 05.00 WIB",
    description:
      "Program bulanan untuk membantu kamu konsisten membaca buku tanpa merasa sendirian. Setiap pagi kita hadir bersama, membaca tenang, lalu berbagi insight singkat.",
    highlights: ["05.00 WIB", "30 Hari", "Refleksi Pagi", "Sertifikat"],
    ctaLabel: "Daftar 30-Day Challenge",
    href: "/30-day-challenge",
    cardClass:
      "border-sky-300/90 bg-gradient-to-br from-white/90 via-[#F0F9FF]/90 to-[#E0F2FE]/90 text-[#0C4A6E]",
    badgeClass: "bg-[#0284C7] text-white",
    btnClass:
      "bg-gradient-to-r from-[#0284C7] via-[#0369A1] to-[#0EA5E9] hover:from-[#0369A1] hover:to-[#0284C7] text-white",
  },
  {
    id: "digital-detox",
    badge: "Offline · Weekend",
    title: "Digital Detox & Silent Reading",
    subtitle: "Rehat dari layar, membaca buku bareng di ruang terbuka",
    description:
      "Sesi tatap muka akhir pekan untuk meletakkan ponsel sejenak. Membaca buku favorit masing-masing dengan tenang, journaling, lalu berdiskusi hangat bareng teman baru.",
    highlights: ["Silent Reading", "Journaling", "Fun Games", "Donasi Buku"],
    ctaLabel: "Daftar Digital Detox",
    href: "/digital-detox",
    cardClass:
      "border-sky-400/60 bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#0C4A6E] text-white",
    badgeClass: "bg-white/20 border border-white/30 text-white",
    btnClass: "bg-white hover:bg-sky-50 text-[#0369A1]",
  },
];

export default function BacaBarengHubPage() {
  return (
    <div
      className="relative min-h-screen text-[#0C4A6E] antialiased overflow-x-hidden"
      style={{
        fontFamily: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap");

        @keyframes bbcWave {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes bbcFloat {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-16px) rotate(3deg); }
        }
        @keyframes bbcOrb {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(18px, -22px, 0) scale(1.14); }
        }
        @keyframes bbcFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bbcShimmer {
          0% { transform: translateX(-120%) skewX(-18deg); }
          100% { transform: translateX(240%) skewX(-18deg); }
        }

        .bbc-canvas {
          background: linear-gradient(
            125deg,
            #e0f2fe 0%,
            #bae6fd 28%,
            #f0f9ff 58%,
            #dbeafe 100%
          );
          background-size: 280% 280%;
          animation: bbcWave 15s ease-in-out infinite;
        }
        .bbc-float { animation: bbcFloat 7s ease-in-out infinite; }
        .bbc-orb { animation: bbcOrb 11s ease-in-out infinite; }
        .bbc-fade-up { animation: bbcFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .group:hover .bbc-shimmer { animation: bbcShimmer 0.9s ease-out forwards; }
      `}</style>

      {/* LATAR BELAKANG BIRU LANGIT BACA BARENG CLUB + ORNAMEN BUKU */}
      <div className="bbc-canvas pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="bbc-orb absolute -top-[18%] -left-[10%] h-[64vh] w-[64vw] rounded-full opacity-75"
          style={{
            background:
              "radial-gradient(circle, rgba(56,189,248,0.44) 0%, rgba(186,230,253,0.18) 50%, transparent 72%)",
            filter: "blur(68px)",
          }}
        />
        <div
          className="bbc-orb absolute bottom-[4%] -right-[12%] h-[62vh] w-[62vw] rounded-full opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(2,132,199,0.30) 0%, rgba(125,211,252,0.18) 50%, transparent 72%)",
            filter: "blur(72px)",
            animationDelay: "2.5s",
          }}
        />

        {/* Ornamen Buku Terbuka Melayang */}
        <svg
          className="bbc-float absolute top-[18%] right-[8%] h-28 w-28 text-[#0284C7]/20"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
          />
        </svg>
        <svg
          className="bbc-float absolute bottom-[22%] left-[5%] h-20 w-20 text-[#0369A1]/18"
          style={{ animationDelay: "1.9s" }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
          />
        </svg>
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
        {/* TOMBOL KEMBALI KE BERANDA (Gaya Pil Chevron < Sama Seperti Hours & Miles) */}
        <div className="bbc-fade-up mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-sky-700/20 bg-[#0C4A6E]/90 hover:bg-[#075985] px-4 py-2 text-xs sm:text-[13px] font-semibold text-white shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            <svg
              className="w-3.5 h-3.5 text-sky-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.6}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5 8.25 12l7.5-7.5"
              />
            </svg>
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        {/* HERO */}
        <section className="bbc-fade-up mb-10" style={{ animationDelay: "0.08s" }}>
          <div className="mb-4 [&>*]:max-h-16 [&>*]:w-auto">
            <BacaBarengLogo size="lg" />
          </div>
          <span className="inline-block rounded-full bg-white/85 border border-sky-300/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1] shadow-sm mb-3">
            Habit &amp; Literasi
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0C4A6E] leading-[1.08] max-w-3xl">
            Baca Bareng Club
          </h1>
          <p className="text-sm sm:text-base text-[#075985]/90 mt-3 max-w-2xl leading-relaxed font-medium">
            Ruang hangat untuk membangun kebiasaan membaca setiap hari. Pilih program yang paling cocok untuk ritmemu saat ini.
          </p>
        </section>

        {/* DUA PILIHAN PROGRAM */}
        <section
          className="bbc-fade-up grid grid-cols-1 md:grid-cols-2 gap-6 mb-10"
          style={{ animationDelay: "0.14s" }}
        >
          {PROGRAMS.map((prog) => {
            const isDark = prog.id === "digital-detox";
            return (
              <div
                key={prog.id}
                className={`group relative overflow-hidden flex flex-col justify-between rounded-3xl border-2 p-6 sm:p-8 shadow-[0_14px_34px_rgba(2,132,199,0.14)] transition-all duration-300 hover:-translate-y-1.5 ${prog.cardClass}`}
              >
                <span className="bbc-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100" />

                <div className="relative z-10">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider mb-4 ${prog.badgeClass}`}
                  >
                    {prog.badge}
                  </span>
                  <h2 className="text-2xl font-extrabold tracking-tight leading-snug">
                    {prog.title}
                  </h2>
                  <p
                    className={`text-xs sm:text-sm font-semibold mt-1.5 ${
                      isDark ? "text-sky-100/90" : "text-[#0369A1]"
                    }`}
                  >
                    {prog.subtitle}
                  </p>
                  <p
                    className={`text-xs sm:text-sm mt-3 leading-relaxed font-medium ${
                      isDark ? "text-sky-50/95" : "text-[#075985]/85"
                    }`}
                  >
                    {prog.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {prog.highlights.map((item) => (
                      <span
                        key={item}
                        className={`rounded-full px-3 py-1 text-[10px] font-bold border ${
                          isDark
                            ? "bg-white/15 border-white/25 text-white"
                            : "bg-white/85 border-sky-200 text-[#0369A1]"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-7">
                  <Link
                    href={prog.href}
                    className={`flex items-center justify-center w-full py-3.5 rounded-2xl text-sm font-extrabold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${prog.btnClass}`}
                  >
                    {prog.ctaLabel}
                  </Link>
                </div>
              </div>
            );
          })}
        </section>

        {/* INFO DONASI BUKU */}
        <section
          className="bbc-fade-up rounded-3xl border border-sky-200/90 bg-white/82 backdrop-blur-xl p-6 sm:p-8 shadow-[0_12px_30px_rgba(2,132,199,0.1)] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          style={{ animationDelay: "0.2s" }}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0284C7] mb-1">
              Program Apresiasi
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0C4A6E]">
              Punya buku layak baca?
            </h2>
            <p className="text-xs sm:text-sm text-[#075985]/85 mt-1.5 max-w-xl leading-relaxed font-medium">
              Salurkan lewat program Donasi Buku Baca Bareng Club untuk sesi baca bersama dan apresiasi peserta di acara berikutnya.
            </p>
          </div>
          <a
            href="https://wa.me/628569057352?text=Halo%20Kak%2C%20saya%20ingin%20tanya%20info%20Donasi%20Buku%20Baca%20Bareng%20Club."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#0369A1] hover:from-[#0369A1] hover:to-[#0C4A6E] text-white px-6 py-3.5 text-xs sm:text-sm font-extrabold shadow-sm transition-all hover:-translate-y-0.5 active:scale-95"
          >
            Info Donasi Buku
          </a>
        </section>
      </main>
    </div>
  );
}
