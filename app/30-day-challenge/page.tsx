"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";
import { fileToPayload, submitToSheet } from "../lib/submitRegistration";

const ADMIN_WA = "6285694057352";
// Opsional: ganti dengan URL Web App Google Apps Script kamu untuk kuota live
const GOOGLE_SCRIPT_URL = "GANTI_DENGAN_URL_APPS_SCRIPT_KAMU";
const MAX_QUOTA = 30;
// Angka awal sebelum API terhubung (ubah sesuai jumlah pendaftar asli saat ini)
const INITIAL_REGISTERED = 21;

const HIGHLIGHTS = [
  {
    id: "time",
    title: "05.00 WIB",
    desc: "Sesi baca pagi rutin setiap hari.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    id: "days",
    title: "30 Hari",
    desc: "Bangun habit membaca konsisten.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
      </svg>
    ),
  },
  {
    id: "reflect",
    title: "Refleksi",
    desc: "Berbagi insight singkat tiap sesi.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
      </svg>
    ),
  },
  {
    id: "cert",
    title: "Sertifikat",
    desc: "Apresiasi untuk peserta aktif.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
      </svg>
    ),
  },
];

const BENEFITS = [
  "Akses grup komunitas & sesi baca pagi via Zoom",
  "Reading Kit (sticker & workbook digital)",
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

  useEffect(() => {
    if (!GOOGLE_SCRIPT_URL.startsWith("http")) return;
    fetch(`${GOOGLE_SCRIPT_URL}?action=30_day_quota`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.status === "ok" && typeof data.registered === "number") {
          setTargetRegistered(
            Math.max(0, Math.min(MAX_QUOTA, data.registered))
          );
          setIsLiveApi(true);
        }
      })
      .catch(() => {
        // Tetap gunakan fallback default
      });
  }, []);

  useEffect(() => {
    let raf = 0;
    const duration = 1400;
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

  const remainingQuota = Math.max(0, MAX_QUOTA - targetRegistered);
  const displayRemaining = Math.max(0, MAX_QUOTA - displayRegistered);
  const filledPercent = Math.min(
    100,
    Math.round((targetRegistered / MAX_QUOTA) * 100)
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
      setTargetRegistered((prev) => Math.min(MAX_QUOTA, prev + 1));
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
        @keyframes borderFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(-3deg); }
          50% { transform: translateY(-20px) rotate(3deg); }
        }
        @keyframes floatReverse {
          0%, 100% { transform: translateY(0px) rotate(2deg); }
          50% { transform: translateY(18px) rotate(-4deg); }
        }
        @keyframes orbDrift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(24px, -22px, 0) scale(1.1); }
        }
        @keyframes bbcFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmerMove {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(220%); }
        }
        @keyframes glowSoft {
          0%, 100% { box-shadow: 0 12px 32px rgba(2, 132, 199, 0.14), 0 0 18px rgba(56, 189, 248, 0.22); }
          50% { box-shadow: 0 16px 40px rgba(2, 132, 199, 0.24), 0 0 28px rgba(14, 165, 233, 0.36); }
        }

        /* Latar belakang biru senada logo Baca Bareng Club */
        .bbc-canvas {
          background: linear-gradient(
            130deg,
            #f0f9ff 0%,
            #e0f2fe 30%,
            #dbeafe 65%,
            #f0f9ff 100%
          );
          background-size: 280% 280%;
          animation: bbcWave 14s ease-in-out infinite;
        }

        /* Ornamen garis pinggir gradasi menyala */
        .glow-border {
          background: linear-gradient(
            120deg,
            #38bdf8,
            #0284c7,
            #93c5fd,
            #0369a1,
            #38bdf8
          );
          background-size: 280% 280%;
          animation: borderFlow 5.5s ease-in-out infinite;
          padding: 1.5px;
        }
        .glow-card-shadow {
          animation: glowSoft 4.2s ease-in-out infinite;
        }

        .btn-grad-flow {
          background: linear-gradient(110deg, #0284c7, #0ea5e9, #0369a1, #0284c7);
          background-size: 240% 240%;
          animation: borderFlow 4.2s ease-in-out infinite;
        }

        .float-slow { animation: floatSlow 8.5s ease-in-out infinite; }
        .float-rev { animation: floatReverse 9.5s ease-in-out infinite; }
        .orb-drift { animation: orbDrift 12s ease-in-out infinite; }
        .bbc-fade-up { animation: bbcFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }

        .shimmer-bar::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 45%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.78),
            transparent
          );
          animation: shimmerMove 2s infinite;
        }
      `}</style>

      {/* LATAR BELAKANG BIRU SENADA + ORNAMEN BUKU MELAYANG */}
      <div className="bbc-canvas pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="orb-drift absolute -top-[14%] -left-[10%] h-[58vh] w-[58vw] rounded-full opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(56,189,248,0.34) 0%, rgba(186,230,253,0.14) 52%, transparent 74%)",
            filter: "blur(64px)",
          }}
        />
        <div
          className="orb-drift absolute bottom-[4%] -right-[12%] h-[60vh] w-[60vw] rounded-full opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(2,132,199,0.28) 0%, rgba(147,197,253,0.16) 52%, transparent 74%)",
            filter: "blur(70px)",
            animationDelay: "3s",
          }}
        />

        {/* Ornamen 1: Buku Terbuka */}
        <svg
          className="float-slow absolute top-[14%] right-[7%] h-24 w-24 sm:h-28 sm:w-28 text-[#0284C7]/18"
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

        {/* Ornamen 2: Buku Terbuka Kiri */}
        <svg
          className="float-rev absolute top-[46%] left-[5%] h-20 w-20 sm:h-24 sm:w-24 text-[#0369A1]/16"
          style={{ animationDelay: "1.4s" }}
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

        {/* Ornamen 3: Bookmark */}
        <svg
          className="float-slow absolute bottom-[18%] right-[9%] h-16 w-16 sm:h-20 sm:w-20 text-[#0284C7]/18"
          style={{ animationDelay: "2.2s" }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
          />
        </svg>
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 bg-[#0C4A6E]/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glow-border rounded-3xl max-w-xs w-full shadow-2xl">
            <div className="bg-white rounded-[22px] p-7 text-center">
              <div className="w-10 h-10 mx-auto mb-4 rounded-full border-4 border-sky-100 border-t-[#0284C7] animate-spin" />
              <p className="text-sm font-extrabold text-[#0C4A6E]">
                Mengirim Pendaftaran
              </p>
              <p className="text-xs text-[#075985]/80 mt-1">
                Jangan tutup halaman ini dulu.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* LAYOUT SATU KOLOM VERTIKAL RAPI */}
      <main className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 pt-24 sm:pt-28 pb-20 space-y-6">
        {/* Tombol Kembali */}
        <div className="bbc-fade-up">
          <Link
            href="/baca-bareng"
            className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-white/85 hover:bg-white px-4 py-2 text-xs sm:text-[13px] font-bold text-[#0369A1] shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            <svg
              className="w-3.5 h-3.5 text-[#0284C7]"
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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-sky-300/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0369A1] shadow-sm mb-3">
            <svg className="w-3.5 h-3.5 text-[#0284C7]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
            </svg>
            Habit &amp; Literacy · Online
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0C4A6E] leading-[1.08]">
            30-Day Morning Reading Challenge
          </h1>
          <p className="text-sm sm:text-base text-[#075985]/90 mt-3 leading-relaxed font-medium">
            Bangun kebiasaan membaca dan journaling setiap pagi pukul 05.00 WIB
            melalui Zoom bersama mentor dan komunitas.
          </p>
        </section>

        {/* 2. KARTU SPECIAL PRICE (GARIS PINGGIR GRADASI MENYALA) */}
        <section
          className="glow-border glow-card-shadow bbc-fade-up rounded-3xl"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="rounded-[22px] bg-gradient-to-br from-white/95 via-[#F0F9FF]/95 to-[#E0F2FE]/95 backdrop-blur-xl p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E0F2FE] border border-[#7DD3FC] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0369A1]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0EA5E9] opacity-80" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0284C7]" />
                </span>
                {isLiveApi ? "Live Quota · First 30 Slots" : "Special Price · First 30 Slots"}
              </span>
              <span className="text-[11px] font-extrabold text-[#0284C7]">
                {isFull
                  ? "Kuota Spesial Penuh"
                  : `Tersisa ${displayRemaining} slot lagi`}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0C4A6E] leading-snug">
                  Join now before it returns to Rp30.000
                </h2>
                <p className="text-xs sm:text-sm text-[#075985]/85 mt-1 font-medium max-w-md">
                  Harga spesial khusus 30 pendaftar pertama. Setelah kuota penuh,
                  biaya pendaftaran kembali ke harga normal Rp30.000.
                </p>
              </div>
              <div className="shrink-0 glow-border rounded-2xl">
                <div className="bg-white rounded-[14px] px-5 py-3 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#0284C7]">
                    Special Price
                  </p>
                  <p className="text-3xl font-extrabold text-[#0C4A6E] leading-tight tabular-nums">
                    Rp15.000
                  </p>
                  <p className="text-[11px] line-through text-[#075985]/55">
                    Normal Rp30.000
                  </p>
                </div>
              </div>
            </div>

            {/* Progress Bar dengan garis tipis menyala */}
            <div className="rounded-2xl border border-sky-200/90 bg-white/80 p-4">
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className="text-[#075985]">Registered Members</span>
                <span className="text-[#0C4A6E] text-sm font-extrabold tabular-nums">
                  {displayRegistered} / {MAX_QUOTA} ({filledPercent}%)
                </span>
              </div>
              <div className="relative h-3.5 w-full rounded-full bg-sky-100 border border-sky-200/70 overflow-hidden p-[2px]">
                <div
                  className="shimmer-bar relative h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#0284C7] to-[#0369A1] transition-all duration-1000 overflow-hidden"
                  style={{ width: `${Math.max(8, filledPercent)}%` }}
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#075985]/80 font-medium">
                <span>Segera amankan slotmu hari ini</span>
                <a
                  href="#form-pendaftaran"
                  className="btn-grad-flow inline-flex items-center gap-1.5 rounded-full text-white px-4 py-1.5 text-[11px] font-extrabold shadow-sm transition hover:-translate-y-0.5 active:scale-95"
                >
                  <span>Register Now</span>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 4 POIN RINGKAS (GARIS PINGGIR GRADASI MENYALA + IKON RAPI) */}
        <section
          className="bbc-fade-up grid grid-cols-2 sm:grid-cols-4 gap-3.5"
          style={{ animationDelay: "0.15s" }}
        >
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.id}
              className="glow-border rounded-3xl transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="h-full rounded-[22px] bg-white/90 backdrop-blur-xl p-4 flex flex-col">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E0F2FE] border border-[#7DD3FC]/70 text-[#0284C7] mb-3">
                  {h.icon}
                </div>
                <h2 className="text-sm font-extrabold text-[#0C4A6E]">
                  {h.title}
                </h2>
                <p className="text-[11px] text-[#075985]/80 mt-0.5 leading-snug font-medium">
                  {h.desc}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* 4. BENEFIT PESERTA (GARIS PINGGIR GRADASI MENYALA) */}
        <section
          className="glow-border bbc-fade-up rounded-3xl"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="rounded-[22px] bg-white/92 backdrop-blur-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-sky-200/70">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0284C7] mb-0.5">
                  Member Benefits
                </p>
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
                className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F0F9FF] hover:bg-[#E0F2FE] border border-sky-300 text-[#0369A1] px-4 py-2 text-xs font-bold transition active:scale-95"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
                </svg>
                <span>Tanya Admin</span>
              </a>
            </div>

            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#075985]/90 font-medium">
              {BENEFITS.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-2.5 rounded-2xl border border-sky-200/80 bg-[#F8FCFF] px-3.5 py-2.5 transition hover:border-[#38BDF8]"
                >
                  <svg className="w-4 h-4 text-[#0284C7] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. FORM PENDAFTARAN (GARIS PINGGIR GRADASI MENYALA) */}
        <section
          id="form-pendaftaran"
          className="glow-border glow-card-shadow bbc-fade-up rounded-3xl"
          style={{ animationDelay: "0.24s" }}
        >
          <div className="rounded-[22px] bg-white/95 backdrop-blur-xl p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#0284C7] to-[#0369A1] text-white flex items-center justify-center mx-auto mb-4 shadow-md">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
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
                    className="btn-grad-flow flex-1 py-3 rounded-2xl text-white text-xs font-extrabold transition active:scale-[0.98]"
                  >
                    Kembali ke Baca Bareng
                  </Link>
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="flex-1 py-3 rounded-2xl bg-[#F0F9FF] hover:bg-[#E0F2FE] border border-sky-300 text-[#0369A1] text-xs font-bold transition cursor-pointer"
                  >
                    Daftar Peserta Lain
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-5 pb-4 border-b border-sky-200/70">
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0C4A6E]">
                    {step === 1 ? "Isi Data Diri" : "Upload Bukti Pembayaran"}
                  </h2>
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
                        className="w-full rounded-xl border border-sky-200 bg-[#F8FCFF] px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7] focus:bg-white transition"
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
                          className="w-full rounded-xl border border-sky-200 bg-[#F8FCFF] px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7] focus:bg-white transition"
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
                          className="w-full rounded-xl border border-sky-200 bg-[#F8FCFF] px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7] focus:bg-white transition"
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
                        className="w-full rounded-xl border border-sky-200 bg-[#F8FCFF] px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7] focus:bg-white resize-none transition"
                      />
                    </div>

                    {errorMsg && (
                      <p className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn-grad-flow w-full text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-md transition hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                    >
                      Lanjut ke Upload Bukti Pembayaran
                    </button>
                  </form>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div className="bg-[#F0F9FF] border border-sky-200 rounded-2xl p-4 text-center">
                      <p className="text-xs font-extrabold text-[#0369A1] mb-1">
                        QRIS Grow Bareng Payments
                      </p>
                      <p className="text-xs text-[#075985]/85 max-w-sm mx-auto font-medium">
                        Scan QRIS untuk komitmen{" "}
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
                      <label className="block rounded-2xl border-2 border-dashed border-sky-300 bg-[#F8FCFF] hover:bg-[#F0F9FF] p-4 text-center cursor-pointer transition">
                        <svg className="w-6 h-6 text-[#0284C7] mx-auto mb-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                        </svg>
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

                      <label className="block rounded-2xl border-2 border-dashed border-sky-300 bg-[#F8FCFF] hover:bg-[#F0F9FF] p-4 text-center cursor-pointer transition">
                        <svg className="w-6 h-6 text-[#0284C7] mx-auto mb-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                        </svg>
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
                        className="col-span-1 bg-[#F0F9FF] hover:bg-[#E0F2FE] border border-sky-300 text-[#0369A1] text-xs font-bold py-3.5 rounded-2xl transition active:scale-[0.98] cursor-pointer"
                      >
                        Kembali
                      </button>
                      <button
                        type="button"
                        onClick={handleFinalSubmit}
                        className="btn-grad-flow col-span-2 text-white text-sm font-extrabold py-3.5 rounded-2xl shadow-md transition hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                      >
                        Kirim Pendaftaran
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
