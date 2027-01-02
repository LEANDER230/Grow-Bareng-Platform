"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";
import { fileToPayload, submitToSheet } from "../lib/submitRegistration";

const ADMIN_WA = "6285694057352";
// Opsional: ganti dengan URL Web App Google Apps Script kamu untuk kuota live
const GOOGLE_SCRIPT_URL = "GANTI_DENGAN_URL_APPS_SCRIPT_KAMU";
const MAX_EARLY_BIRD_QUOTA = 30;
// Angka awal sebelum API terhubung (ubah sesuai jumlah pendaftar asli saat ini)
const INITIAL_REGISTERED = 21;

const HIGHLIGHTS = [
  { num: "1", title: "05.00 WIB", desc: "Sesi baca pagi rutin setiap hari." },
  { num: "2", title: "30 Hari", desc: "Bangun habit membaca tanpa putus." },
  { num: "3", title: "Refleksi", desc: "Berbagi insight singkat di akhir sesi." },
  { num: "4", title: "Sertifikat", desc: "Apresiasi kelulusan peserta aktif." },
];

const BENEFITS = [
  "Akses grup komunitas & sesi baca pagi via Zoom",
  "Reading Kit (sticker & workbook)",
  "4x sesi Book Review bersama",
  "Bonus Belajar Bareng Talks 1 & 2",
];

export default function ThirtyDayChallengePage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [reason, setReason] = useState("");
  const [tagFile, setTagFile] = useState<File | null>(null);
  const [donationFile, setDonationFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // State kuota & animasi count-up real-time
  const [targetRegistered, setTargetRegistered] = useState(INITIAL_REGISTERED);
  const [displayRegistered, setDisplayRegistered] = useState(0);
  const [isLiveApi, setIsLiveApi] = useState(false);

  // Ambil kuota live dari Google Sheets (jika URL sudah diisi)
  useEffect(() => {
    if (!GOOGLE_SCRIPT_URL.startsWith("http")) return;
    fetch(`${GOOGLE_SCRIPT_URL}?action=30_day_quota`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.status === "ok" && typeof data.registered === "number") {
          setTargetRegistered(
            Math.max(0, Math.min(MAX_EARLY_BIRD_QUOTA, data.registered))
          );
          setIsLiveApi(true);
        }
      })
      .catch(() => {
        // Tetap gunakan fallback default
      });
  }, []);

  // Animasi count-up angka pendaftar
  useEffect(() => {
    let raf = 0;
    const duration = 1600;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayRegistered(Math.round(targetRegistered * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplayRegistered(targetRegistered);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [targetRegistered]);

  const remainingQuota = Math.max(0, MAX_EARLY_BIRD_QUOTA - targetRegistered);
  const displayRemaining = Math.max(0, MAX_EARLY_BIRD_QUOTA - displayRegistered);
  const filledPercent = Math.min(
    100,
    Math.round((targetRegistered / MAX_EARLY_BIRD_QUOTA) * 100)
  );
  const isFull = remainingQuota <= 0;

  function goToStep2(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (
      !fullName.trim() ||
      !email.trim() ||
      !whatsapp.trim() ||
      !reason.trim()
    ) {
      setErrorMsg(
        "Lengkapi nama lengkap, email, nomor WhatsApp, dan tujuan mengikuti program."
      );
      return;
    }
    setStep(2);
  }

  async function handleFinalSubmit() {
    setErrorMsg("");
    if (!tagFile || !donationFile) {
      setErrorMsg(
        "Unggah kedua bukti (screenshot tag Instagram dan bukti transfer QRIS)."
      );
      return;
    }

    try {
      setLoading(true);
      const tagPayload = await fileToPayload(tagFile);
      const donationPayload = await fileToPayload(donationFile);

      await submitToSheet({
        program: "30-day-challenge",
        nama: fullName.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        tujuan: reason.trim(),
        tagFile: tagPayload,
        donationFile: donationPayload,
      });

      setSubmitted(true);
      setTargetRegistered((prev) => Math.min(MAX_EARLY_BIRD_QUOTA, prev + 1));
    } catch (err) {
      const detail =
        err instanceof Error
          ? err.message
          : "Koneksi terputus. Silakan coba kirim ulang.";
      setErrorMsg(`Pendaftaran belum terkirim: ${detail}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="relative min-h-screen text-[#0C4A6E] antialiased overflow-x-hidden pb-16"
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
        @keyframes btnGradFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes bbcFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes urgencyPulse {
          0%, 100% { box-shadow: 0 14px 34px rgba(2, 132, 199, 0.24), 0 0 0 0 rgba(56, 189, 248, 0.45); }
          50% { box-shadow: 0 18px 40px rgba(2, 132, 199, 0.34), 0 0 0 10px rgba(56, 189, 248, 0); }
        }
        @keyframes shimmerMove {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(220%); }
        }
        @keyframes popScale {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.03); }
        }

        .bbc-canvas {
          background: linear-gradient(
            125deg,
            #f0f9ff 0%,
            #e0f2fe 30%,
            #bae6fd 65%,
            #dbeafe 100%
          );
          background-size: 260% 260%;
          animation: bbcWave 12s ease-in-out infinite;
        }
        .btn-grad-flow {
          background-size: 240% 240%;
          animation: btnGradFlow 4.2s ease-in-out infinite;
        }
        .bbc-fade-up {
          animation: bbcFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .urgency-card {
          animation: urgencyPulse 2.6s ease-in-out infinite;
        }
        .shimmer-bar::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 45%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.65),
            transparent
          );
          animation: shimmerMove 2s infinite;
        }
        .price-pop {
          animation: popScale 2.4s ease-in-out infinite;
        }
      `}</style>

      {/* Latar Belakang Simpel Biru Langit */}
      <div className="bbc-canvas pointer-events-none fixed inset-0 z-0" />

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 bg-[#0C4A6E]/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-sky-200 rounded-3xl p-7 max-w-xs w-full text-center shadow-2xl">
            <div className="w-10 h-10 mx-auto mb-4 rounded-full border-4 border-sky-100 border-t-[#0284C7] animate-spin" />
            <p className="text-sm font-extrabold text-[#0C4A6E]">
              Mengirim Pendaftaran
            </p>
            <p className="text-xs text-[#075985]/80 mt-1">
              Jangan tutup halaman ini dulu.
            </p>
          </div>
        </div>
      )}

      {/* LAYOUT SATU KOLOM VERTIKAL (RAPI, FOKUS, TIDAK SEBELAH-SEBELAHAN) */}
      <main className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 pt-24 sm:pt-28 pb-20 space-y-6">
        {/* Tombol Kembali */}
        <div className="bbc-fade-up">
          <Link
            href="/baca-bareng"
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
            <span>Kembali ke Baca Bareng</span>
          </Link>
        </div>

        {/* 1. HERO */}
        <section className="bbc-fade-up" style={{ animationDelay: "0.05s" }}>
          <div className="mb-4 [&>*]:max-h-14 [&>*]:w-auto">
            <BacaBarengLogo size="md" />
          </div>
          <span className="inline-block rounded-full bg-white/85 border border-sky-300/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1] shadow-sm mb-3">
            Habit &amp; Literasi · Online
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0C4A6E] leading-[1.08]">
            30-Day Morning Reading Challenge
          </h1>
          <p className="text-sm sm:text-base text-[#075985]/90 mt-3 leading-relaxed font-medium">
            Bangun kebiasaan membaca dan journaling setiap pagi pukul 05.00 WIB
            melalui Zoom bersama mentor dan komunitas.
          </p>
        </section>

        {/* 2. KARTU EARLY BIRD + URGENSI + REAL-TIME KUOTA */}
        <section
          className="urgency-card bbc-fade-up rounded-3xl border border-sky-300/80 bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#0C4A6E] p-6 sm:p-7 text-white"
          style={{ animationDelay: "0.1s" }}
        >
          {/* Baris Atas: Badge LIVE berkedip */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-85" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
              </span>
              {isLiveApi ? "Kuota Live · Berjalan" : "Early Bird · Terbatas"}
            </span>
            <span className="text-[11px] font-bold text-sky-100">
              {isFull
                ? "Kuota Early Bird Penuh"
                : `Tinggal ${displayRemaining} slot tersisa!`}
            </span>
          </div>

          {/* Harga & Penjelasan Kenapa Harus Sekarang */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                Daftar sekarang sebelum naik ke Rp30.000!
              </h2>
              <p className="text-xs sm:text-sm text-sky-100/95 mt-1 font-medium max-w-md">
                Khusus 30 pendaftar pertama cukup bayar setengah harga. Begitu
                kuota penuh, biaya langsung kembali normal.
              </p>
            </div>
            <div className="price-pop shrink-0 bg-white/15 border border-white/30 rounded-2xl px-5 py-3 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-sky-100">
                Harga Early Bird
              </p>
              <p className="text-3xl font-extrabold text-white leading-tight tabular-nums">
                Rp15.000
              </p>
              <p className="text-[11px] line-through text-sky-200/80">
                Normal Rp30.000
              </p>
            </div>
          </div>

          {/* Counter Real-Time & Progress Bar Shimmer */}
          <div className="bg-white/10 border border-white/20 rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="text-sky-100">Peserta Terdaftar</span>
              <span className="text-white text-sm font-extrabold tabular-nums">
                {displayRegistered} / {MAX_EARLY_BIRD_QUOTA} orang ({filledPercent}%)
              </span>
            </div>
            <div className="relative h-4 w-full rounded-full bg-white/20 overflow-hidden p-0.5">
              <div
                className="shimmer-bar relative h-full rounded-full bg-gradient-to-r from-[#BAE6FD] via-[#FFFFFF] to-[#7DD3FC] transition-all duration-1000 overflow-hidden"
                style={{ width: `${Math.max(8, filledPercent)}%` }}
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-sky-100/90 font-medium">
              <span>Segera amankan slotmu hari ini</span>
              <a
                href="#form-pendaftaran"
                className="inline-flex items-center gap-1 rounded-full bg-white text-[#0369A1] hover:bg-sky-50 px-3.5 py-1 text-[11px] font-extrabold transition active:scale-95"
              >
                Amankan Slot Sekarang
              </a>
            </div>
          </div>
        </section>

        {/* 3. 4 POIN RINGKAS */}
        <section
          className="bbc-fade-up grid grid-cols-2 sm:grid-cols-4 gap-3"
          style={{ animationDelay: "0.14s" }}
        >
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.num}
              className="rounded-3xl border border-white/90 bg-white/82 backdrop-blur-xl p-4 shadow-[0_8px_22px_rgba(2,132,199,0.08)]"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0284C7] text-[11px] font-extrabold text-white">
                {h.num}
              </span>
              <h2 className="text-sm font-extrabold text-[#0C4A6E] mt-2">
                {h.title}
              </h2>
              <p className="text-[11px] text-[#075985]/80 mt-0.5 leading-snug font-medium">
                {h.desc}
              </p>
            </div>
          ))}
        </section>

        {/* 4. BENEFIT & RINGKASAN PROGRAM (Memanjang Rapi) */}
        <section
          className="bbc-fade-up rounded-3xl border border-sky-200/90 bg-white/85 backdrop-blur-xl p-6 shadow-[0_12px_30px_rgba(2,132,199,0.09)]"
          style={{ animationDelay: "0.18s" }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-sky-100">
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-white bg-[#0284C7] px-2.5 py-1 rounded-full mb-1.5">
                Benefit Peserta
              </span>
              <h2 className="text-lg font-extrabold text-[#0C4A6E]">
                Apa saja yang kamu dapatkan?
              </h2>
            </div>
            <a
              href={`https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(
                "Halo Admin Baca Bareng Club, saya ingin bertanya tentang 30 Day Reading Challenge."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[#0369A1] px-4 py-2 text-xs font-bold transition active:scale-95"
            >
              Tanya Admin via WhatsApp
            </a>
          </div>

          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#075985]/90 font-medium">
            {BENEFITS.map((b) => (
              <li
                key={b}
                className="flex items-center gap-2.5 rounded-2xl bg-sky-50/75 border border-sky-100 px-3.5 py-2.5"
              >
                <span className="w-2 h-2 rounded-full bg-[#0284C7] shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. FORM PENDAFTARAN 2 LANGKAH (FULL WIDTH, FOKUS & MUDAH DIISI) */}
        <section
          id="form-pendaftaran"
          className="bbc-fade-up rounded-3xl border border-sky-200/90 bg-white/90 backdrop-blur-xl p-6 sm:p-8 shadow-[0_14px_34px_rgba(2,132,199,0.12)]"
          style={{ animationDelay: "0.22s" }}
        >
          {submitted ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#0284C7] to-[#0369A1] text-white flex items-center justify-center mx-auto mb-4 shadow-md text-2xl font-bold">
                ✓
              </div>
              <h2 className="text-xl font-extrabold text-[#0C4A6E]">
                Pendaftaran Berhasil, {fullName}!
              </h2>
              <p className="text-xs sm:text-sm text-[#075985]/85 mt-2 max-w-md mx-auto leading-relaxed font-medium">
                Data dan bukti pendaftaran kamu sudah tersimpan di sistem. Admin
                akan segera menghubungi lewat WhatsApp.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
                <Link
                  href="/baca-bareng"
                  className="btn-grad-flow flex-1 py-3 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] text-white text-xs font-extrabold transition active:scale-[0.98]"
                >
                  Kembali ke Baca Bareng
                </Link>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="flex-1 py-3 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[#0369A1] text-xs font-bold transition cursor-pointer"
                >
                  Daftar Peserta Lain
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-sky-100">
                <div>
                  <p className="text-[11px] font-bold text-[#0284C7]">
                    Langkah {step} dari 2 · Early Bird Rp15.000
                  </p>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0C4A6E]">
                    {step === 1
                      ? "Form Data Diri Peserta"
                      : "Upload Bukti & Donasi"}
                  </h2>
                </div>
                <div className="flex gap-1.5">
                  <span
                    className={`h-2 w-8 rounded-full transition-colors duration-300 ${
                      step >= 1 ? "bg-[#0284C7]" : "bg-sky-200"
                    }`}
                  />
                  <span
                    className={`h-2 w-8 rounded-full transition-colors duration-300 ${
                      step >= 2 ? "bg-[#0284C7]" : "bg-sky-200"
                    }`}
                  />
                </div>
              </div>

              {step === 1 && (
                <form onSubmit={goToStep2} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0C4A6E] mb-1">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nama lengkap kamu"
                      className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0C4A6E] mb-1">
                      Tujuan Mengikuti 30 Day Challenge *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Ceritakan singkat target atau alasanmu ikut..."
                      className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7] resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-grad-flow w-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-md transition hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                  >
                    Lanjut ke Upload Bukti
                  </button>
                </form>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="bg-sky-50/90 border border-sky-200 rounded-2xl p-4 text-center">
                    <p className="text-xs font-extrabold text-[#0369A1] mb-1">
                      QRIS Grow Bareng Payments
                    </p>
                    <p className="text-xs text-[#075985]/85 max-w-sm mx-auto font-medium">
                      Scan QRIS untuk komitmen Early Bird{" "}
                      <span className="font-extrabold text-[#0C4A6E]">
                        Rp15.000
                      </span>{" "}
                      (normal Rp30.000), lalu unggah kedua bukti di bawah ini.
                    </p>
                    <div className="max-w-[190px] mx-auto mt-3 bg-white p-2 rounded-xl border border-sky-200 shadow-sm">
                      <img
                        src="/qris.jpeg"
                        alt="QRIS Grow Bareng Payments"
                        className="w-full h-auto rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/60 hover:bg-sky-50 p-4 text-center cursor-pointer transition">
                      {tagFile ? (
                        <div>
                          <p className="text-[11px] font-extrabold text-[#0284C7]">
                            Bukti Tag IG Siap
                          </p>
                          <p className="text-[11px] text-[#0C4A6E] truncate mt-0.5 font-medium">
                            {tagFile.name}
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs font-extrabold text-[#0C4A6E]">
                            Screenshot Tag IG
                          </p>
                          <p className="text-[10px] text-[#075985]/70 mt-0.5">
                            JPG, PNG, PDF
                          </p>
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) =>
                          setTagFile(e.target.files?.[0] || null)
                        }
                        className="hidden"
                      />
                    </label>

                    <label className="block rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/60 hover:bg-sky-50 p-4 text-center cursor-pointer transition">
                      {donationFile ? (
                        <div>
                          <p className="text-[11px] font-extrabold text-[#0284C7]">
                            Bukti QRIS Siap
                          </p>
                          <p className="text-[11px] text-[#0C4A6E] truncate mt-0.5 font-medium">
                            {donationFile.name}
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs font-extrabold text-[#0C4A6E]">
                            Bukti Transfer QRIS
                          </p>
                          <p className="text-[10px] text-[#075985]/70 mt-0.5">
                            JPG, PNG, PDF
                          </p>
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) =>
                          setDonationFile(e.target.files?.[0] || null)
                        }
                        className="hidden"
                      />
                    </label>
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
                      {errorMsg}
                    </p>
                  )}

                  <div className="grid grid-cols-3 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg("");
                        setStep(1);
                      }}
                      className="col-span-1 bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[#0369A1] text-xs font-bold py-3.5 rounded-2xl transition active:scale-[0.98] cursor-pointer"
                    >
                      Kembali
                    </button>
                    <button
                      type="button"
                      onClick={handleFinalSubmit}
                      className="btn-grad-flow col-span-2 bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] text-white text-sm font-extrabold py-3.5 rounded-2xl shadow-md transition hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                    >
                      Kirim Pendaftaran
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
