import React from "react";
import Link from "next/link";

const BRAND_CONTACT_URL =
  "https://wa.me/6285694057352?text=Halo%20Tim%20Grow%20Bareng,%20kami%20tertarik%20kolaborasi%20brand%20dengan%20Baca%20Bareng%20Club";

export default function KolaborasiPage() {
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

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24 animate-pop-in">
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
        <div className="mb-12">
          <span className="inline-block text-[#6EE7B7] font-bold text-xs uppercase tracking-widest mb-2">
            Brand &amp; Media Partnership
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-1 mb-4 leading-tight max-w-3xl">
            Hi, Brand! Let&apos;s Make{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] via-[#A7F3D0] to-[#34D399] animate-shimmer-text">
              Something Matter.
            </span>
          </h1>
          <p className="text-white/75 text-sm sm:text-lg max-w-2xl leading-relaxed">
            Jangkau audiens anak muda aktif berusia 18–30 tahun (68,4% perempuan)
            yang peduli pada literasi, kesehatan mental, dan pengembangan diri.
          </p>
        </div>

        {/* Grid 3 Paket Kolaborasi */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 items-stretch">
          {/* Paket 01 */}
          <div className="card-glow bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] hover:border-[#34D399]/40 backdrop-blur-xl rounded-3xl p-7 flex flex-col justify-between transition-all duration-300">
            <div>
              <span className="inline-block text-[11px] font-bold text-[#6EE7B7] bg-[#00B37E]/20 border border-[#34D399]/25 px-3 py-1 rounded-full">
                Paket 01
              </span>
              <h3 className="text-xl font-extrabold text-white mt-4 mb-2 leading-snug">
                Collaboration Post / Logo Placement
              </h3>
              <p className="text-2xl font-extrabold text-[#34D399] mb-4">
                Rp 300.000
              </p>
              <p className="text-sm text-white/75 leading-relaxed">
                Publikasi bersama di media sosial Baca Bareng Club dan
                penempatan logo brand pada materi promosi acara.
              </p>
            </div>
          </div>

          {/* Paket 02 (Populer) */}
          <div className="card-glow relative bg-gradient-to-b from-[#00B37E]/20 to-white/[0.07] border-2 border-[#34D399]/60 backdrop-blur-xl rounded-3xl p-7 flex flex-col justify-between shadow-xl shadow-[#00B37E]/15 transition-all duration-300">
            <div>
              <span className="inline-block text-[11px] font-extrabold text-[#052118] bg-[#34D399] px-3 py-1 rounded-full">
                Populer &bull; Paket 02
              </span>
              <h3 className="text-xl font-extrabold text-white mt-4 mb-2 leading-snug">
                Reels Activity Product
              </h3>
              <p className="text-2xl font-extrabold text-[#6EE7B7] mb-4">
                Rp 500.000
              </p>
              <p className="text-sm text-white/85 leading-relaxed">
                Konten video Reels kreatif memperkenalkan produk atau layanan
                brand, sudah termasuk <em>logo placement</em> di poster promosi
                &amp; event.
              </p>
            </div>
          </div>

          {/* Paket 03 */}
          <div className="card-glow bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] hover:border-[#34D399]/40 backdrop-blur-xl rounded-3xl p-7 flex flex-col justify-between transition-all duration-300">
            <div>
              <span className="inline-block text-[11px] font-bold text-[#6EE7B7] bg-[#00B37E]/20 border border-[#34D399]/25 px-3 py-1 rounded-full">
                Paket 03
              </span>
              <h3 className="text-xl font-extrabold text-white mt-4 mb-2 leading-snug">
                Product Experience &amp; Voucher
              </h3>
              <p className="text-2xl font-extrabold text-[#34D399] mb-4">
                Rp 600.000
              </p>
              <p className="text-sm text-white/75 leading-relaxed">
                Aktivasi produk langsung kepada peserta Digital Detox / 30-Day
                Challenge serta distribusi voucher hadiah pemenang.
              </p>
            </div>
          </div>
        </div>

        {/* Banner CTA */}
        <div className="card-glow bg-white/[0.07] border border-white/[0.12] backdrop-blur-xl rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-2xl font-extrabold text-white mb-2">
              Siap Berkolaborasi Bersama Kami?
            </h2>
            <p className="text-white/75 text-sm leading-relaxed max-w-xl">
              Terbuka juga untuk diskusi paket kolaborasi khusus sesuai
              kebutuhan kampanye brand kamu.
            </p>
          </div>
          <a
            href={BRAND_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine shrink-0 inline-flex items-center justify-center gap-2 bg-[#00B37E] hover:bg-[#00CA8E] text-white font-extrabold text-sm px-7 py-4 rounded-full shadow-lg shadow-[#00B37E]/25 transition active:scale-[0.98] whitespace-nowrap"
          >
            <span>Hubungi Tim Partnership</span>
            <span>&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
}
