"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";

// Ganti dengan URL Web App Google Apps Script kamu
const GOOGLE_SCRIPT_URL = "GANTI_DENGAN_URL_APPS_SCRIPT_KAMU";
const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Taman+Suropati+Jakarta+Pusat";
const DEFAULT_MAX_QUOTA = 40;
const DEFAULT_REMAINING = 40;

const SOURCE_OPTIONS = ["Instagram", "Telegram", "Teman", "Lainnya"];

const EVENT_DETAILS = [
  {
    label: "Hari & Tanggal",
    value: "Minggu, 10 Januari 2027",
    sub: "Sesi akhir pekan santai",
  },
  {
    label: "Biaya Komitmen",
    value: "Rp25.000",
    sub: "Termasuk aktivitas & komunitas",
  },
  {
    label: "Titik Kumpul",
    value: "Taman Suropati",
    sub: "Jakarta Pusat (Area Rumput / Tengah)",
  },
];

export default function DigitalDetoxPage() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [sumber, setSumber] = useState("Instagram");
  const [harapan, setHarapan] = useState("");
  const [donasiBuku, setDonasiBuku] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Kuota live dari Google Sheets
  const [maxQuota, setMaxQuota] = useState(DEFAULT_MAX_QUOTA);
  const [remainingQuota, setRemainingQuota] = useState(DEFAULT_REMAINING);
  const [quotaLoaded, setQuotaLoaded] = useState(false);

  useEffect(() => {
    if (!GOOGLE_SCRIPT_URL.startsWith("http")) return;
    fetch(`${GOOGLE_SCRIPT_URL}?action=digital_detox_quota`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.status === "ok") {
          const total = Number(data.max_quota || DEFAULT_MAX_QUOTA);
          const sisa = Math.max(
            0,
            Math.min(total, Number(data.remaining ?? DEFAULT_REMAINING))
          );
          setMaxQuota(total);
          setRemainingQuota(sisa);
          setQuotaLoaded(true);
        }
      })
      .catch(() => {
        // Fallback ke default jika API belum terhubung
      });
  }, []);

  const filledCount = Math.max(0, maxQuota - remainingQuota);
  const filledPercent =
    maxQuota > 0 ? Math.min(100, Math.round((filledCount / maxQuota) * 100)) : 0;
  const isFull = remainingQuota <= 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isFull) {
      setErrorMsg("Mohon maaf, kuota peserta untuk sesi ini sudah penuh.");
      return;
    }
    if (!nama.trim() || !email.trim() || !whatsapp.trim()) {
      setErrorMsg("Mohon lengkapi nama, email, dan nomor WhatsApp.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      if (GOOGLE_SCRIPT_URL.startsWith("http")) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "digital_detox",
            nama: nama.trim(),
            email: email.trim(),
            whatsapp: whatsapp.trim(),
            sumber,
            harapan: harapan.trim(),
            donasi_buku: donasiBuku.trim(),
          }),
        });
      }
      setIsSubmitted(true);
      setRemainingQuota((prev) => Math.max(0, prev - 1));
      setNama("");
      setEmail("");
      setWhatsapp("");
      setHarapan("");
      setDonasiBuku("");
    } catch {
      setErrorMsg("Gagal mengirim pendaftaran. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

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
        @keyframes cloudDriftLeft {
          0% { transform: translateX(-18vw); }
          100% { transform: translateX(115vw); }
        }
        @keyframes cloudDriftRight {
          0% { transform: translateX(115vw); }
          100% { transform: translateX(-22vw); }
        }
        @keyframes bbcFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes btnGradFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .bbc-canvas {
          background: linear-gradient(
            180deg,
            #bae6fd 0%,
            #e0f2fe 45%,
            #f0f9ff 78%,
            #dcfce7 100%
          );
          background-size: 200% 200%;
          animation: bbcWave 16s ease-in-out infinite;
        }
        .cloud-slow {
          animation: cloudDriftLeft 42s linear infinite;
        }
        .cloud-med {
          animation: cloudDriftLeft 30s linear infinite;
        }
        .cloud-rev {
          animation: cloudDriftRight 38s linear infinite;
        }
        .bbc-fade-up {
          animation: bbcFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .btn-grad-flow {
          background-size: 220% 220%;
          animation: btnGradFlow 5s ease-in-out infinite;
        }
      `}</style>

      {/* LATAR BELAKANG PIKNIK CERAH: LANGIT BIRU, AWAN MELAYANG, & RUMPUT LEMBUT */}
      <div className="bbc-canvas pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Awan 1 (Atas Kiri -> Kanan, Lambat) */}
        <svg
          className="cloud-slow absolute top-[10%] left-0 w-44 sm:w-56 text-white/75"
          viewBox="0 0 200 70"
          fill="currentColor"
        >
          <path d="M40,60 C20,60 10,48 16,35 C12,20 28,10 44,16 C56,4 82,4 94,18 C112,12 132,22 134,38 C148,38 158,48 152,60 Z" />
        </svg>

        {/* Awan 2 (Tengah Kanan -> Kiri) */}
        <svg
          className="cloud-rev absolute top-[26%] left-0 w-52 sm:w-64 text-white/65"
          viewBox="0 0 200 70"
          fill="currentColor"
          style={{ animationDelay: "-12s" }}
        >
          <path d="M36,60 C16,60 8,46 18,34 C14,18 32,8 48,15 C60,2 88,4 100,18 C118,10 140,22 140,38 C156,40 164,50 156,60 Z" />
        </svg>

        {/* Awan 3 (Kecil, Lebih Cepat) */}
        <svg
          className="cloud-med absolute top-[44%] left-0 w-32 sm:w-40 text-white/55"
          viewBox="0 0 200 70"
          fill="currentColor"
          style={{ animationDelay: "-18s" }}
        >
          <path d="M42,58 C24,58 16,46 22,35 C20,22 36,12 50,18 C62,8 84,8 94,20 C110,16 126,26 128,40 C140,40 146,50 140,58 Z" />
        </svg>

        {/* Bukti/Bukit Rumput Piknik Lembut di Bagian Bawah */}
        <svg
          className="absolute bottom-0 inset-x-0 w-full h-36 sm:h-48 text-[#86EFAC]/30"
          viewBox="0 0 1440 200"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,130 C260,70 540,170 840,115 C1120,65 1300,120 1440,90 L1440,200 L0,200 Z" />
        </svg>
        <svg
          className="absolute bottom-0 inset-x-0 w-full h-24 sm:h-32 text-[#4ADE80]/25"
          viewBox="0 0 1440 160"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,100 C320,150 640,40 980,95 C1200,130 1350,80 1440,105 L1440,160 L0,160 Z" />
        </svg>
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-24">
        {/* TOMBOL KEMBALI KE BERANDA (Cukup 1 di Atas, Gaya Pil Chevron <) */}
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
        <section className="bbc-fade-up mb-8" style={{ animationDelay: "0.08s" }}>
          <div className="mb-4 [&>*]:max-h-14 [&>*]:w-auto">
            <BacaBarengLogo size="md" />
          </div>
          <span className="inline-block rounded-full bg-white/85 border border-sky-300/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1] shadow-sm mb-3">
            Piknik &amp; Silent Reading
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0C4A6E] leading-[1.08] max-w-3xl">
            Digital Detox &amp; Silent Reading
          </h1>
          <p className="text-sm sm:text-base text-[#075985]/90 mt-3 max-w-2xl leading-relaxed font-medium">
            Rehat sejenak dari layar. Kita piknik santai di Taman Suropati, membaca buku favorit masing-masing di bawah awan, lalu berbagi cerita hangat bersama teman baru.
          </p>
        </section>

        {/* DETAIL ACARA (TANGGAL, BIAYA, TITIK KUMPUL) */}
        <section
          className="bbc-fade-up mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4"
          style={{ animationDelay: "0.14s" }}
        >
          {EVENT_DETAILS.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl p-5 shadow-[0_8px_22px_rgba(2,132,199,0.09)] transition-all duration-200 hover:-translate-y-1"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                {item.label}
              </p>
              <h2 className="text-lg font-extrabold text-[#0C4A6E] mt-1">
                {item.value}
              </h2>
              <p className="text-xs text-[#075985]/80 mt-0.5 font-medium">
                {item.sub}
              </p>
            </div>
          ))}
        </section>

        {/* KARTU KUOTA TERKONEKSI SPREADSHEET + TOMBOL GOOGLE MAPS */}
        <section
          className="bbc-fade-up mb-8 rounded-3xl border border-sky-300/80 bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#0C4A6E] p-6 sm:p-7 text-white shadow-[0_14px_34px_rgba(2,132,199,0.22)]"
          style={{ animationDelay: "0.18s" }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2 mb-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200">
                  Sisa Kuota Peserta {quotaLoaded ? "(Live)" : ""}
                </p>
                <span className="text-xs font-extrabold bg-white/20 border border-white/30 px-3 py-1 rounded-full">
                  {isFull ? "Penuh" : `Sisa ${remainingQuota} / ${maxQuota}`}
                </span>
              </div>

              {/* Indikator Progress Bar Visual */}
              <div className="h-3.5 w-full rounded-full bg-white/20 overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#BAE6FD] via-[#7DD3FC] to-[#FFFFFF] transition-all duration-700"
                  style={{ width: `${Math.max(8, filledPercent)}%` }}
                />
              </div>
              <p className="text-[11px] text-sky-100/90 mt-2 font-medium">
                {filledCount} peserta sudah terdaftar · Titik kumpul di{" "}
                <span className="font-bold text-white">
                  Taman Suropati, Jakarta Pusat
                </span>
                .
              </p>
            </div>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl bg-white hover:bg-sky-50 text-[#0369A1] px-5 py-3 text-xs sm:text-sm font-extrabold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                />
              </svg>
              <span>Buka Google Maps</span>
            </a>
          </div>
        </section>

        {/* FORM PENDAFTARAN */}
        <section
          className="bbc-fade-up rounded-3xl border border-sky-200/90 bg-white/85 backdrop-blur-xl p-6 sm:p-8 shadow-[0_14px_34px_rgba(2,132,199,0.12)] mb-8"
          style={{ animationDelay: "0.22s" }}
        >
          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#0284C7] to-[#0369A1] text-white text-2xl font-bold shadow-md">
                ✓
              </div>
              <h3 className="text-xl font-extrabold text-[#0C4A6E]">
                Pendaftaran Berhasil!
              </h3>
              <p className="text-sm text-[#075985]/85 mt-2 max-w-md mx-auto font-medium">
                Sampai jumpa pada Minggu, 10 Januari 2027 di Taman Suropati. Info pembayaran Rp25.000 &amp; koordinasi akan dikirim lewat WhatsApp/email.
              </p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="mt-6 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                Daftar Peserta Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#0C4A6E] mb-2">
                Form Pendaftaran
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0C4A6E] mb-1">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Nama lengkap kamu"
                    className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0C4A6E] mb-1">
                    Email Aktif *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C4A6E] mb-1">
                  Nomor WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C4A6E] mb-1.5">
                  Tahu Acara dari Mana?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SOURCE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSumber(opt)}
                      className={`rounded-xl border py-2.5 text-xs font-bold transition-all cursor-pointer ${
                        sumber === opt
                          ? "border-[#0284C7] bg-[#0284C7] text-white shadow-sm"
                          : "border-sky-200 bg-white text-[#0C4A6E] hover:border-sky-400"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C4A6E] mb-1">
                  Harapan Ikut Acara (Opsional)
                </label>
                <input
                  type="text"
                  value={harapan}
                  onChange={(e) => setHarapan(e.target.value)}
                  placeholder="Misal: ingin fokus baca dan cari teman"
                  className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C4A6E] mb-1">
                  Donasi Buku (Opsional)
                </label>
                <input
                  type="text"
                  value={donasiBuku}
                  onChange={(e) => setDonasiBuku(e.target.value)}
                  placeholder="Tulis judul buku jika ingin membawa donasi"
                  className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7]"
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-bold text-red-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting || isFull}
                className="btn-grad-flow w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] text-white text-sm font-extrabold shadow-md transition-all hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isFull
                  ? "Kuota Penuh"
                  : isSubmitting
                  ? "Mengirim..."
                  : "Daftar · Rp25.000"}
              </button>
            </form>
          )}
        </section>

        {/* INFO DONASI BUKU */}
        <section
          className="bbc-fade-up rounded-3xl border border-sky-200/90 bg-white/85 backdrop-blur-xl p-6 sm:p-8 shadow-[0_12px_30px_rgba(2,132,199,0.1)] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          style={{ animationDelay: "0.26s" }}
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
            href="https://wa.me/6285694057352?text=Halo%20Kak%2C%20saya%20ingin%20tanya%20info%20Donasi%20Buku%20Baca%20Bareng%20Club."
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
