import React from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";

const BOOK_DONATION_URL =
  "https://wa.me/6285694057352?text=Halo%20Admin%20Baca%20Bareng%20Club,%20saya%20ingin%20berpartisipasi%20dalam%20program%20Donasi%20Buku";

export default function DonasiPage() {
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

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24 animate-pop-in">
        {/* Navigasi Kembali */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#6EE7B7] hover:text-white transition-colors mb-6"
        >
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none">
            <path
              d="M12.5 15L7.5 10L12.5 5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Kembali ke Beranda</span>
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="h-10 flex items-center justify-start mb-4 [&>*]:h-9 [&>*]:w-auto [&>*]:object-contain">
            <BacaBarengLogo size="lg" />
          </div>
          <span className="inline-block text-[#6EE7B7] font-bold text-xs uppercase tracking-widest">
            Gerakan Literasi Komunitas
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-2 mb-4">
            Donasi{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] via-[#A7F3D0] to-[#34D399] animate-shimmer-text">
              Buku
            </span>
          </h1>
          <p className="text-white/75 text-sm sm:text-lg leading-relaxed max-w-2xl">
            Punya buku bacaan yang sudah selesai dibaca dan ingin berbagi
            manfaatnya? Salurkan bukumu agar bisa terus dibaca bersama dan
            menjadi hadiah apresiasi bagi para GrowMates.
          </p>
        </div>

        {/* Card Utama */}
        <div className="card-glow bg-white/[0.07] border border-white/[0.1] backdrop-blur-xl rounded-3xl p-7 sm:p-12">
          <span className="inline-block bg-[#00B37E]/25 border border-[#34D399]/35 text-[#A7F3D0] text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-5">
            Program Donasi Buku
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 leading-snug">
            Salurkan Buku Terbaikmu untuk Komunitas
          </h2>

          <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-7">
            Kami menerima donasi buku fisik layak baca dalam berbagai kategori,
            mulai dari buku pengembangan diri (<em>self-improvement</em>),
            psikologi populer, biografi, bisnis, hingga novel fiksi inspiratif.
          </p>

          <ul className="space-y-3.5 text-sm sm:text-base text-white/90 mb-9 bg-white/[0.05] border border-white/10 rounded-2xl p-5 sm:p-6">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-[#00B37E]/30 text-[#6EE7B7] font-extrabold text-xs flex items-center justify-center shrink-0">
                ✓
              </span>
              <span>
                Buku dalam kondisi bersih, halaman lengkap, dan layak baca.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-[#00B37E]/30 text-[#6EE7B7] font-extrabold text-xs flex items-center justify-center shrink-0">
                ✓
              </span>
              <span>
                Akan disalurkan untuk sesi baca bersama saat Digital Detox dan
                apresiasi peserta 30 Day Challenge.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-[#00B37E]/30 text-[#6EE7B7] font-extrabold text-xs flex items-center justify-center shrink-0">
                ✓
              </span>
              <span>
                Konfirmasi judul buku dan alamat pengiriman langsung melalui
                WhatsApp admin kami.
              </span>
            </li>
          </ul>

          <a
            href={BOOK_DONATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center justify-center gap-2 w-full sm:w-auto text-center bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-extrabold px-8 py-4 rounded-full shadow-lg shadow-[#00B37E]/25 transition active:scale-[0.98]"
          >
            <span>Konfirmasi Donasi Buku via WhatsApp</span>
            <span>&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
}
