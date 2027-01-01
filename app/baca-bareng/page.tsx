"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchQuota } from "../lib/submitRegistration";
import { BacaBarengLogo } from "../components/Navbar";

export default function BacaBarengPage() {
  const [quota, setQuota] = useState({
    online: { total: 50, remaining: 50, isFull: false },
    offline: { total: 20, remaining: 20, isFull: false },
  });
  const [loadingQuota, setLoadingQuota] = useState(true);

  useEffect(() => {
    fetchQuota()
      .then((data) => {
        if (data?.online && data?.offline) {
          setQuota(data);
        }
      })
      .finally(() => {
        setLoadingQuota(false);
      });
  }, []);

  return (
    <div className="relative min-h-screen bg-animated-gradient text-white overflow-x-hidden pb-24">
      {/* Ambient cahaya gradasi (sinkron dengan halaman utama) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#00B37E]/20 blur-[120px] animate-orb" />
        <div
          className="absolute top-[45%] -right-24 w-[30rem] h-[30rem] rounded-full bg-[#00657F]/25 blur-[130px] animate-orb"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        {/* Hero Section */}
        <section className="pt-20 pb-10 sm:pt-24 sm:pb-14 animate-pop-in">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#6EE7B7] hover:text-white transition-colors mb-6"
          >
            &larr; Kembali ke Beranda
          </Link>

          <div className="h-14 flex items-center justify-start mb-5 [&>*]:h-12 [&>*]:w-auto [&>*]:object-contain">
            <BacaBarengLogo size="lg" />
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] max-w-3xl">
            Making Reading{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] via-[#A7F3D0] to-[#34D399] animate-shimmer-text">
              Cool, Accessible
            </span>
            , and Meaningful.
          </h1>
          <p className="text-white/75 text-sm sm:text-base leading-relaxed max-w-xl mt-4">
            Bukan sekadar mengajak membaca, tetapi membantu memahami dan
            merefleksikan apa yang dibaca bersama komunitas yang suportif.
          </p>
        </section>

        {/* Dua Program Utama */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: 30 Day Morning Reading Challenge */}
          <div className="card-glow border border-white/[0.08] hover:border-[#34D399]/50 bg-white/[0.07] hover:bg-white/[0.11] backdrop-blur-xl rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300">
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="shrink-0 whitespace-nowrap px-3 py-1 rounded-full bg-[#00B37E]/25 text-[#6EE7B7] text-[11px] font-bold uppercase tracking-wider">
                  Online &bull; Zoom
                </span>
                {loadingQuota ? (
                  <span className="text-xs font-semibold text-white/50 animate-pulse">
                    Memuat kuota...
                  </span>
                ) : quota.online.isFull ? (
                  <span className="text-xs font-bold bg-white/10 text-white/60 px-3 py-1 rounded-full">
                    Penuh
                  </span>
                ) : (
                  <span className="text-xs font-bold bg-[#34D399]/20 border border-[#34D399]/35 text-[#A7F3D0] px-3 py-1 rounded-full">
                    Sisa {quota.online.remaining} Slot
                  </span>
                )}
              </div>

              <h2 className="text-2xl font-extrabold text-white leading-snug">
                30 Day Morning Reading Challenge
              </h2>
              <p className="text-sm text-white/75 leading-relaxed mt-3">
                Membaca dan journaling setiap jam 05.00 WIB bareng mentor selama
                30 hari dengan sistem leaderboard.
              </p>

              <ul className="mt-5 pt-4 border-t border-white/10 space-y-2 text-xs text-white/80">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  Sesi rutin pagi jam 05.00 WIB via Zoom
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  Pendampingan mentor &amp; leaderboard harian
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  Cocok untuk bangun kebiasaan baca konsisten
                </li>
              </ul>
            </div>

            <Link
              href="/30-day-challenge"
              className="btn-shine mt-8 block w-full py-3.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold text-center transition-transform duration-200 active:scale-95"
            >
              Daftar 30 Day Challenge
            </Link>
          </div>

          {/* Card 2: Digital Detox: Silent Reading */}
          <div className="card-glow border border-white/[0.08] hover:border-[#34D399]/50 bg-white/[0.07] hover:bg-white/[0.11] backdrop-blur-xl rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300">
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="shrink-0 whitespace-nowrap px-3 py-1 rounded-full bg-amber-400/15 text-amber-200 text-[11px] font-bold uppercase tracking-wider">
                  Offline &bull; 2x / Bulan
                </span>
                {loadingQuota ? (
                  <span className="text-xs font-semibold text-white/50 animate-pulse">
                    Memuat kuota...
                  </span>
                ) : quota.offline.isFull ? (
                  <span className="text-xs font-bold bg-white/10 text-white/60 px-3 py-1 rounded-full">
                    Penuh
                  </span>
                ) : (
                  <span className="text-xs font-bold bg-amber-300/20 border border-amber-300/35 text-amber-100 px-3 py-1 rounded-full">
                    Sisa {quota.offline.remaining} Kursi
                  </span>
                )}
              </div>

              <h2 className="text-2xl font-extrabold text-white leading-snug">
                Digital Detox: Silent Reading
              </h2>
              <p className="text-sm text-white/75 leading-relaxed mt-3">
                Membaca buku fisik di Taman Suropati, Jakarta Pusat, lengkap
                dengan refleksi dan obrolan santai tanpa gadget.
              </p>

              <ul className="mt-5 pt-4 border-t border-white/10 space-y-2 text-xs text-white/80">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  Taman Suropati, Jakarta Pusat
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  Sesi baca tenang &amp; bebas distraksi HP
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  Refleksi dan kenalan dengan GrowMates baru
                </li>
              </ul>
            </div>

            <Link
              href="/digital-detox"
              className="btn-shine mt-8 block w-full py-3.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold text-center transition-transform duration-200 active:scale-95"
            >
              Daftar Digital Detox
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
