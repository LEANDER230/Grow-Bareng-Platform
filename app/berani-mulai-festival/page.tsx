"use client";

import React from "react";
import Link from "next/link";
import { BeraniMulaiLogo } from "../components/Navbar";

const HIGHLIGHTS = [
  { num: "1", title: "Talks & Insight", desc: "Sesi diskusi santai bareng praktisi inspiratif." },
  { num: "2", title: "Community Stage", desc: "Panggung cerita dan kolaborasi lintas komunitas." },
  { num: "3", title: "Expo & Activity", desc: "Ruang interaksi, aktivasi seru, dan kenalan baru." },
  { num: "4", title: "Self Development", desc: "Energi baru untuk berhenti overthinking & mulai." },
];

export default function BeraniMulaiFestivalPage() {
  return (
    <div
      className="relative min-h-screen text-[#78350F] antialiased overflow-x-hidden"
      style={{
        fontFamily: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap");

        @keyframes bmfWave {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes bmfOrb {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(20px, -24px, 0) scale(1.15); }
        }
        @keyframes bmfSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes bmfFloat {
          0%, 100% { transform: translateY(0px) rotate(-4deg); }
          50% { transform: translateY(-18px) rotate(5deg); }
        }
        @keyframes bmfSparkle {
          0%, 100% { transform: scale(0.8) rotate(0deg); opacity: 0.35; }
          50% { transform: scale(1.22) rotate(18deg); opacity: 0.9; }
        }
        @keyframes bmfFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bmfShimmer {
          0% { transform: translateX(-130%) skewX(-18deg); }
          100% { transform: translateX(260%) skewX(-18deg); }
        }

        .bmf-canvas {
          background: linear-gradient(
            125deg,
            #fffbeb 0%,
            #fef3c7 26%,
            #ffedd5 54%,
            #fde68a 82%,
            #fed7aa 100%
          );
          background-size: 300% 300%;
          animation: bmfWave 14s ease-in-out infinite;
        }
        .bmf-orb { animation: bmfOrb 11s ease-in-out infinite; }
        .bmf-spin { animation: bmfSpinSlow 36s linear infinite; }
        .bmf-spin-rev { animation: bmfSpinSlow 46s linear infinite reverse; }
        .bmf-float { animation: bmfFloat 7s ease-in-out infinite; }
        .bmf-sparkle { animation: bmfSparkle 3.6s ease-in-out infinite; }
        .bmf-fade-up { animation: bmfFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .bmf-shimmer { animation: bmfShimmer 4.8s ease-in-out infinite; }
      `}</style>

      {/* LATAR BELAKANG EMAS–KORAL–AMBER + ORNAMEN FESTIVAL BERGERAK */}
      <div className="bmf-canvas pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Aurora Hangat */}
        <div
          className="bmf-orb absolute -top-[18%] -left-[10%] h-[64vh] w-[64vw] rounded-full opacity-75"
          style={{
            background:
              "radial-gradient(circle, rgba(245,158,11,0.45) 0%, rgba(253,230,138,0.22) 50%, transparent 72%)",
            filter: "blur(68px)",
          }}
        />
        <div
          className="bmf-orb absolute bottom-[4%] -right-[12%] h-[62vh] w-[62vw] rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(249,115,22,0.34) 0%, rgba(254,215,170,0.22) 50%, transparent 72%)",
            filter: "blur(72px)",
            animationDelay: "2.4s",
          }}
        />

        {/* Cincin Orbital Berputar (Kanan Atas & Kiri Bawah) */}
        <svg
          className="bmf-spin absolute -top-24 -right-24 h-[380px] w-[380px] opacity-[0.16] text-[#B45309]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle
            cx="100"
            cy="100"
            r="88"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="0.7" />
        </svg>

        <svg
          className="bmf-spin-rev absolute -bottom-28 -left-24 h-[320px] w-[320px] opacity-[0.12] text-[#EA580C]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle
            cx="100"
            cy="100"
            r="84"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
        </svg>

        {/* Ornamen Bintang / Sparkle Berkedip */}
        <svg
          className="bmf-sparkle absolute top-[16%] right-[14%] h-9 w-9 text-[#D97706]"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" />
        </svg>
        <svg
          className="bmf-sparkle absolute top-[46%] left-[6%] h-7 w-7 text-[#EA580C]"
          style={{ animationDelay: "1.2s" }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" />
        </svg>
        <svg
          className="bmf-sparkle absolute bottom-[22%] right-[10%] h-8 w-8 text-[#F59E0B]"
          style={{ animationDelay: "2.1s" }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" />
        </svg>

        {/* Ornamen Tiket Festival Mengambang */}
        <svg
          className="bmf-float absolute top-[28%] right-[6%] h-20 w-20 text-[#B45309]/18 hidden sm:block"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.3}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 0 1 0 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 0 1 0-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375Z"
          />
        </svg>
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
        {/* TOMBOL KEMBALI KE BERANDA (Cukup 1 di Atas, Gaya Pil Chevron <) */}
        <div className="bmf-fade-up mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-amber-700/20 bg-[#78350F]/90 hover:bg-[#92400E] px-4 py-2 text-xs sm:text-[13px] font-semibold text-white shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            <svg
              className="w-3.5 h-3.5 text-amber-300"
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
        <section className="bmf-fade-up mb-10" style={{ animationDelay: "0.08s" }}>
          <div className="mb-4 [&>*]:max-h-16 [&>*]:w-auto">
            <BeraniMulaiLogo size="lg" />
          </div>
          <span className="inline-block rounded-full bg-white/85 border border-amber-300/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B45309] shadow-sm mb-3">
            Festival Tahunan · 2027
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#78350F] leading-[1.08] max-w-3xl">
            Berani Mulai Festival
          </h1>
          <p className="text-sm sm:text-base text-[#92400E]/90 mt-3 max-w-2xl leading-relaxed font-medium">
            Perayaan tahunan untuk berhenti overthinking dan akhirnya berani mengambil langkah pertama bersama ribuan anak muda lainnya.
          </p>
        </section>

        {/* CTA UTAMA: FOLLOW GROW BARENG DULU (+ EFEK KILAU SHIMMER) */}
        <section
          className="bmf-fade-up relative overflow-hidden rounded-3xl border border-amber-300/80 bg-gradient-to-br from-[#D97706] via-[#EA580C] to-[#B45309] p-6 sm:p-10 text-white shadow-[0_18px_40px_rgba(217,119,6,0.28)] mb-10"
          style={{ animationDelay: "0.14s" }}
        >
          <span className="bmf-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          <div className="relative z-10">
            <span className="inline-block rounded-full bg-white/20 border border-white/30 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-50 mb-4">
              Segera Hadir · 2027
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug max-w-xl">
              Jangan sampai ketinggalan kabar terbaru!
            </h2>
            <p className="text-xs sm:text-sm text-amber-50/95 mt-2.5 max-w-xl leading-relaxed font-medium">
              Pendaftaran dan pengumuman jadwal lengkap Berani Mulai Festival 2027 akan diumumkan lebih dulu lewat Instagram. Yuk follow Grow Bareng sekarang biar kamu jadi yang pertama tahu.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href="https://instagram.com/grow.bareng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-white hover:bg-amber-50 text-[#B45309] px-6 py-3.5 text-sm font-extrabold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                Follow @grow.bareng
              </a>
              <a
                href="https://instagram.com/beranimulaifestival"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-white/15 hover:bg-white/25 border border-white/35 text-white px-6 py-3.5 text-sm font-extrabold backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                Follow @beranimulaifestival
              </a>
            </div>
          </div>
        </section>

        {/* GAMBARAN SINGKAT 1-2-3-4 */}
        <section
          className="bmf-fade-up grid grid-cols-2 sm:grid-cols-4 gap-3.5"
          style={{ animationDelay: "0.2s" }}
        >
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.num}
              className="rounded-3xl border border-white/90 bg-white/75 backdrop-blur-xl p-4 sm:p-5 shadow-[0_8px_22px_rgba(180,83,9,0.08)] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_14px_28px_rgba(180,83,9,0.16)]"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#D97706] to-[#EA580C] text-[11px] font-extrabold text-white">
                {h.num}
              </span>
              <h3 className="text-sm font-extrabold text-[#78350F] mt-2.5">
                {h.title}
              </h3>
              <p className="text-[11px] text-[#92400E]/85 mt-1 leading-snug font-medium">
                {h.desc}
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
