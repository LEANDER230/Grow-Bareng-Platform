"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  fetchQuota,
  fileToPayload,
  getCachedQuota,
  submitToSheet,
} from "../lib/submitRegistration";
import { BacaBarengLogo } from "../components/Navbar";

const MENTOR_WA_NUMBER = "6285694057352";

const SUMBER_INFO_OPTIONS = [
  "Instagram",
  "TikTok / Reels",
  "Teman / Komunitas",
  "Alumni Batch Sebelumnya",
];

export default function DigitalDetoxPage() {
  const [quota, setQuota] = useState({ total: 20, remaining: 20, isFull: false });
  const [loadingQuota, setLoadingQuota] = useState(true);

  const [step, setStep] = useState<1 | 2>(1);
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [sumberInfo, setSumberInfo] = useState("Instagram");
  const [harapan, setHarapan] = useState("");
  const [donasiBuku, setDonasiBuku] = useState<"ya" | "tidak">("tidak");
  const [detailBuku, setDetailBuku] = useState("");
  const [paymentFile, setPaymentFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const cached = getCachedQuota();
    if (cached?.offline) {
      setQuota(cached.offline);
      setLoadingQuota(false);
    }

    fetchQuota()
      .then((data) => {
        if (data?.offline) setQuota(data.offline);
      })
      .finally(() => {
        setLoadingQuota(false);
      });
  }, []);

  useEffect(() => {
    if (!loading) {
      setLoadingStep(0);
      return;
    }
    const t1 = setTimeout(() => setLoadingStep(1), 900);
    const t2 = setTimeout(() => setLoadingStep(2), 2100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [loading]);

  function getMentorWhatsAppUrl() {
    const participantName = nama.trim() || "Calon Peserta";
    const participantEmail = email.trim() ? ` (${email.trim()})` : "";
    const message = `Halo Kak Mentor, saya ${participantName}${participantEmail}. Saya sudah daftar Digital Detox Vol. 8 Baca Bareng Club (Minggu, 10 Januari 2027), mau tanya terkait pendaftaran saya.`;
    return `https://wa.me/${MENTOR_WA_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function goToStep2(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!nama.trim() || !email.trim() || !whatsapp.trim() || !harapan.trim()) {
      setErrorMsg("Lengkapi dulu semua data diri di langkah pertama sebelum lanjut.");
      return;
    }
    if (donasiBuku === "ya" && !detailBuku.trim()) {
      setErrorMsg("Tulis dulu judul atau jenis buku yang mau kamu donasikan.");
      return;
    }
    setStep(2);
  }

  async function handleFinalSubmit() {
    setErrorMsg("");
    if (!paymentFile) {
      setErrorMsg("Unggah dulu bukti transfer QRIS Rp25.000 untuk mengunci kursi.");
      return;
    }

    try {
      setLoading(true);
      const paymentPayload = await fileToPayload(paymentFile);

      await submitToSheet({
        program: "digital-detox",
        nama,
        email,
        whatsapp,
        sumberInfo,
        harapan,
        detailBuku: donasiBuku === "ya" ? detailBuku : "Tidak membawa donasi buku",
        paymentFile: paymentPayload,
      });

      setSubmitted(true);
      fetchQuota().then((updated) => {
        if (updated?.offline) setQuota(updated.offline);
      });
    } catch (err) {
      const detail =
        err instanceof Error
          ? err.message
          : "Koneksi sempat terputus. Silakan coba kirim ulang.";
      setErrorMsg(`Pendaftaran belum terkirim: ${detail}`);
    } finally {
      setLoading(false);
    }
  }

  const processSteps = [
    "Memeriksa file lampiran",
    "Menyimpan data pendaftaran",
    "Menyiapkan email konfirmasi",
  ];

  const usedCount = Math.max(0, quota.total - quota.remaining);
  const fillPercentage =
    quota.total > 0 ? Math.min(100, Math.round((usedCount / quota.total) * 100)) : 0;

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

      {/* OVERLAY ANIMASI PENGIRIMAN */}
      {loading && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="animate-modal-in bg-gradient-to-b from-[#0A3E2F] to-[#052118] border border-white/15 rounded-3xl shadow-2xl max-w-sm w-full p-7 text-center">
            <div className="relative w-14 h-14 mx-auto mb-5">
              <div className="absolute inset-0 rounded-full border-4 border-white/10" />
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#34D399] border-r-[#6EE7B7] animate-spin" />
              <div className="absolute inset-2.5 rounded-full bg-[#0A3E2F] flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-[#34D399] animate-ping" />
              </div>
            </div>

            <h3 className="text-base font-extrabold text-white tracking-tight">
              Sedang Mengirim Pendaftaran
            </h3>
            <p className="text-xs text-white/65 mt-1 mb-5">
              Tunggu sebentar ya, jangan tutup halaman ini dulu.
            </p>

            <div className="space-y-2.5 text-left bg-white/[0.06] rounded-2xl p-4 border border-white/10">
              {processSteps.map((label, idx) => {
                const isDone = loadingStep > idx;
                const isCurrent = loadingStep === idx;
                return (
                  <div key={label} className="flex items-center gap-2.5 text-xs">
                    {isDone ? (
                      <span className="w-4 h-4 rounded-full bg-[#00B37E] text-white flex items-center justify-center shrink-0">
                        <svg className="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2.5 6L5 8.5L9.5 3.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    ) : isCurrent ? (
                      <span className="w-4 h-4 rounded-full border-2 border-[#34D399] border-t-transparent animate-spin shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-white/25 bg-white/5 shrink-0" />
                    )}
                    <span
                      className={
                        isDone
                          ? "font-semibold text-[#6EE7B7]"
                          : isCurrent
                          ? "font-bold text-white"
                          : "text-white/45"
                      }
                    >
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-6 pt-20 sm:pt-24 animate-pop-in">
        {/* NAVIGASI KEMBALI */}
        <Link
          href="/baca-bareng"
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
          <span>Kembali ke Baca Bareng Club</span>
        </Link>

        {/* KARTU INFORMASI EVENT */}
        <div className="card-glow bg-white/[0.07] border border-white/[0.1] backdrop-blur-xl rounded-3xl overflow-hidden mb-6">
          <div className="px-5 sm:px-8 py-6 border-b border-white/10">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="h-9 flex items-center [&>*]:h-8 [&>*]:w-auto [&>*]:object-contain">
                <BacaBarengLogo size="lg" />
              </div>
              <span className="inline-block bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full whitespace-nowrap">
                Offline Event &bull; Vol. 8
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
              Digital Detox Vol. 8: Silent Reading
            </h1>
            <p className="text-white/75 text-sm mt-2 leading-relaxed">
              Simpan sejenak ponselmu, bawa buku fisik favoritmu, dan nikmati
              sesi membaca tenang bareng teman-teman{" "}
              <strong className="text-white">Baca Bareng Club</strong> di ruang
              terbuka hijau.
            </p>

            {/* BAR STATUS KURSI */}
            <div className="mt-5 bg-white/[0.06] border border-white/10 rounded-2xl p-4">
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <span className="text-xs font-bold text-white/70 whitespace-nowrap">
                  Kuota Tersedia
                </span>

                {loadingQuota ? (
                  <span className="text-xs font-bold text-white/45 whitespace-nowrap animate-pulse">
                    Memuat...
                  </span>
                ) : quota.isFull ? (
                  <span className="inline-flex items-center gap-1.5 bg-white/10 text-white/70 text-xs font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                    <span>
                      Penuh ({quota.total}/{quota.total})
                    </span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 bg-amber-300/20 text-amber-100 border border-amber-300/35 text-xs font-extrabold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
                    <span>
                      {quota.remaining} / {quota.total} Kursi
                    </span>
                  </span>
                )}
              </div>

              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    quota.isFull
                      ? "bg-white/30"
                      : "bg-gradient-to-r from-[#00B37E] to-[#6EE7B7]"
                  }`}
                  style={{ width: `${loadingQuota ? 15 : fillPercentage}%` }}
                />
              </div>
            </div>
          </div>

          {/* GRID DETAIL WAKTU, BIAYA & TITIK KUMPUL RAPI */}
          <div className="p-5 sm:p-8 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4 sm:p-5 flex flex-col justify-center hover:border-[#34D399]/35 transition-colors">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6EE7B7]">
                  Hari &amp; Waktu
                </span>
                <p className="text-sm font-extrabold text-white mt-1">
                  Minggu, 10 Januari 2027
                </p>
                <p className="text-xs text-white/60 mt-0.5">
                  Pukul 08.00 – 10.15 WIB
                </p>
              </div>

              <div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4 sm:p-5 flex flex-col justify-center hover:border-[#34D399]/35 transition-colors">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6EE7B7]">
                  Biaya Komitmen
                </span>
                <p className="text-sm font-extrabold text-white mt-1">
                  Rp25.000 / Peserta
                </p>
                <p className="text-xs text-white/60 mt-0.5">
                  Termasuk sesi refleksi &amp; games
                </p>
              </div>
            </div>

            {/* KARTU TITIK KUMPUL LOKASI DENGAN TOMBOL ANIMASI */}
            <div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4 sm:p-5 hover:border-[#34D399]/35 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6EE7B7]">
                    Titik Kumpul Lokasi
                  </span>
                  <p className="text-sm font-extrabold text-white mt-1">
                    Taman Suropati, Menteng
                  </p>
                  <p className="text-xs text-white/60 mt-0.5">Jakarta Pusat</p>
                </div>

                <span className="relative flex h-3 w-3 mt-1 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00B37E]" />
                </span>
              </div>

              <a
                href="https://maps.google.com/?q=Taman+Suropati+Menteng+Jakarta+Pusat"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3.5 w-full inline-flex items-center justify-center gap-2 bg-white/[0.08] hover:bg-[#00B37E] text-white border border-white/15 hover:border-[#00B37E] text-xs font-extrabold py-2.5 px-4 rounded-xl transition-all duration-300"
              >
                <svg
                  className="w-4 h-4 text-[#6EE7B7] group-hover:text-white transition-colors"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M12 21C16 17 19 13.4183 19 9.5C19 5.35786 15.866 2 12 2C8.13401 2 5 5.35786 5 9.5C5 13.4183 8 17 12 21Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="9.5"
                    r="2.5"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                <span>Buka Lokasi di Google Maps</span>
                <svg
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M5 11L11 5M11 5H6M11 5V10"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* AREA KONFIRMASI / FORMULIR */}
        {!loadingQuota && quota.isFull ? (
          <div className="bg-white/[0.07] border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-center">
            <span className="inline-block bg-white/10 text-white font-extrabold text-sm px-5 py-2.5 rounded-full mb-3">
              Kuota Digital Detox Vol. 8 Sudah Penuh
            </span>
            <p className="text-sm text-white/75 max-w-md mx-auto leading-relaxed mb-5">
              Pantau terus info batch berikutnya di Instagram{" "}
              <a
                href="https://instagram.com/bacabareng.club"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#6EE7B7] hover:underline"
              >
                @bacabareng.club
              </a>
              .
            </p>
            <a
              href={getMentorWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center justify-center gap-2 bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold px-6 py-3 rounded-full transition"
            >
              <span>WhatsApp Mentor</span>
            </a>
          </div>
        ) : submitted ? (
          <div className="bg-white/[0.07] border border-[#34D399]/35 backdrop-blur-xl rounded-3xl p-6 sm:p-10 shadow-2xl animate-modal-in">
            <div className="max-w-md mx-auto text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00B37E] to-[#34D399] text-white flex items-center justify-center mx-auto mb-5 shadow-lg shadow-[#00B37E]/30">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12.5L9.5 17L19 7.5"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <span className="inline-block bg-[#00B37E]/25 text-[#A7F3D0] text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
                Pendaftaran Berhasil
              </span>

              <p className="text-xs sm:text-sm font-semibold text-white/65">
                Terima kasih sudah bergabung,
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-0.5 leading-snug">
                {nama}
              </h2>

              <p className="text-white/75 text-sm leading-relaxed mt-3">
                Kursi kehadiranmu di{" "}
                <strong className="text-white">Taman Suropati</strong> pada{" "}
                <strong className="text-white">
                  Minggu, 10 Januari 2027 (08.00 – 10.15 WIB)
                </strong>{" "}
                sudah tercatat di sistem{" "}
                <strong className="text-white">Baca Bareng Club</strong>. Jangan
                lupa cek email masuk untuk detail acara dan tautan grup peserta
                di alamat email kamu:
              </p>

              {/* KOTAK EMAIL */}
              <div className="mt-4 mb-5 w-full flex items-center justify-center gap-2 bg-white/[0.06] border border-white/15 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold text-white">
                <svg
                  className="w-4 h-4 text-[#6EE7B7] shrink-0"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M3 5.5C3 4.67157 3.67157 4 4.5 4H15.5C16.3284 4 17 4.67157 17 5.5V14.5C17 15.3284 16.3284 16 15.5 16H4.5C3.67157 16 3 15.3284 3 14.5V5.5Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="M3.5 5.5L10 10.5L16.5 5.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="truncate">{email}</span>
              </div>

              {/* INFO PENGECEKAN EMAIL & WHATSAPP MENTOR */}
              <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-4 sm:p-5 text-left mb-6 space-y-3">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#6EE7B7] mb-2">
                    Catatan Penting
                  </p>
                  <ul className="text-xs text-white/75 space-y-2 list-disc pl-4 leading-relaxed">
                    <li>
                      Pengiriman email otomatis butuh waktu sekitar{" "}
                      <strong className="text-white">1–3 menit</strong>.
                    </li>
                    <li>
                      Kalau belum masuk di{" "}
                      <strong className="text-white">Kotak Masuk (Inbox)</strong>,
                      cek juga folder{" "}
                      <strong className="text-white">Spam / Junk</strong> atau tab{" "}
                      <strong className="text-white">Promosi</strong>.
                    </li>
                    <li>
                      Di dalam email tersebut sudah ada tautan Google Maps dan
                      grup koordinasi peserta.
                    </li>
                  </ul>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <p className="text-xs text-white/70 leading-relaxed mb-2.5">
                    Kalau ada kendala atau butuh bantuan, langsung hubungi mentor
                    kami:
                  </p>
                  <a
                    href={getMentorWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine w-full inline-flex items-center justify-center gap-2 bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold py-3 px-4 rounded-full transition"
                  >
                    <span>WhatsApp Mentor</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href="/"
                  className="w-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-3.5 px-5 rounded-full transition text-center"
                >
                  Kembali ke Beranda
                </Link>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="w-full bg-transparent hover:bg-white/10 text-white/80 border border-white/20 text-xs font-bold py-3.5 px-5 rounded-full transition"
                >
                  Daftarkan Peserta Lain
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="card-glow bg-white/[0.07] border border-white/[0.1] backdrop-blur-xl rounded-3xl p-5 sm:p-8">
            {/* STEPPER HEADER */}
            <div className="flex items-center justify-between mb-6 pb-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#00B37E] text-white text-sm font-extrabold flex items-center justify-center shadow-md shadow-[#00B37E]/30">
                  {step}
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                    Langkah {step} dari 2
                  </p>
                  <h2 className="text-base sm:text-lg font-extrabold text-white">
                    {step === 1
                      ? "Data Diri Peserta"
                      : "Biaya Komitmen & Konfirmasi"}
                  </h2>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className={`h-2 w-8 rounded-full transition-colors ${
                    step >= 1 ? "bg-[#34D399]" : "bg-white/15"
                  }`}
                />
                <span
                  className={`h-2 w-8 rounded-full transition-colors ${
                    step >= 2 ? "bg-[#34D399]" : "bg-white/15"
                  }`}
                />
              </div>
            </div>

            {/* STEP 1 */}
            {step === 1 && (
              <form onSubmit={goToStep2} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-white mb-1.5">
                    Nama Lengkap <span className="text-[#34D399]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Tulis nama lengkap kamu"
                    className="w-full rounded-2xl border border-white/15 bg-white/[0.06] focus:bg-white/[0.1] px-4 py-3.5 text-sm font-medium text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-1.5">
                    Alamat Email Aktif <span className="text-[#34D399]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full rounded-2xl border border-white/15 bg-white/[0.06] focus:bg-white/[0.1] px-4 py-3.5 text-sm font-medium text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-1.5">
                    Nomor WhatsApp <span className="text-[#34D399]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full rounded-2xl border border-white/15 bg-white/[0.06] focus:bg-white/[0.1] px-4 py-3.5 text-sm font-medium text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none transition"
                  />
                </div>

                {/* SUMBER INFO BERBENTUK KOTAK-KOTAK PILIHAN RAPI */}
                <div>
                  <label className="block text-sm font-bold text-white mb-2">
                    Tahu Event Ini dari Mana?
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {SUMBER_INFO_OPTIONS.map((option) => {
                      const isSelected = sumberInfo === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSumberInfo(option)}
                          className={`w-full min-w-0 p-3.5 rounded-2xl border text-left text-xs font-bold leading-snug transition flex items-center justify-between gap-2 ${
                            isSelected
                              ? "bg-[#00B37E]/25 border-[#34D399] text-white"
                              : "bg-white/[0.05] hover:bg-white/[0.1] border-white/15 text-white/75"
                          }`}
                        >
                          <span className="min-w-0 break-words">{option}</span>
                          <span
                            className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border ${
                              isSelected
                                ? "bg-[#00B37E] border-[#34D399] text-white"
                                : "bg-transparent border-white/30"
                            }`}
                          >
                            {isSelected && (
                              <svg
                                className="w-2.5 h-2.5"
                                viewBox="0 0 12 12"
                                fill="none"
                              >
                                <path
                                  d="M2.5 6L5 8.5L9.5 3.5"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-1.5">
                    Buku yang Mau Dibawa / Harapan Ikut Sesi Ini{" "}
                    <span className="text-[#34D399]">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={harapan}
                    onChange={(e) => setHarapan(e.target.value)}
                    placeholder='Contoh: "Mau bawa buku Filosofi Teras dan kenalan sama teman baca baru"'
                    className="w-full rounded-2xl border border-white/15 bg-white/[0.06] focus:bg-white/[0.1] px-4 py-3.5 text-sm font-medium text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none transition resize-none"
                  />
                </div>

                {/* OPSI DONASI BUKU */}
                <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-4 space-y-3">
                  <label className="block text-sm font-bold text-white">
                    Apakah kamu berencana membawa buku layak baca untuk
                    didonasikan? (Opsional)
                  </label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setDonasiBuku("ya")}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold border transition ${
                        donasiBuku === "ya"
                          ? "bg-[#00B37E] text-white border-[#34D399]"
                          : "bg-white/[0.06] text-white/75 border-white/15 hover:bg-white/[0.1]"
                      }`}
                    >
                      Ya, Mau Donasi
                    </button>
                    <button
                      type="button"
                      onClick={() => setDonasiBuku("tidak")}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold border transition ${
                        donasiBuku === "tidak"
                          ? "bg-white/20 text-white border-white/40"
                          : "bg-white/[0.06] text-white/75 border-white/15 hover:bg-white/[0.1]"
                      }`}
                    >
                      Belum Kali Ini
                    </button>
                  </div>

                  {donasiBuku === "ya" && (
                    <input
                      type="text"
                      value={detailBuku}
                      onChange={(e) => setDetailBuku(e.target.value)}
                      placeholder="Tulis judul atau genre buku yang mau didonasikan"
                      className="w-full rounded-xl border border-white/20 bg-white/[0.08] px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none"
                    />
                  )}
                </div>

                {errorMsg && (
                  <p className="text-xs font-bold text-rose-200 bg-rose-500/20 border border-rose-400/35 px-4 py-3 rounded-xl">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-shine w-full bg-[#00B37E] hover:bg-[#00CA8E] text-white font-extrabold text-sm sm:text-base py-4 rounded-full shadow-lg shadow-[#00B37E]/25 transition inline-flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  <span>Lanjut ke Langkah 2</span>
                  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M7.5 5L12.5 10L7.5 15"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </form>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="bg-white/[0.06] border border-[#34D399]/30 rounded-2xl p-5 text-center">
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#A7F3D0] bg-[#00B37E]/25 px-3.5 py-1 rounded-full mb-2">
                    Biaya Komitmen: Rp25.000
                  </span>
                  <p className="text-xs text-white/75 leading-relaxed max-w-md mx-auto">
                    Scan QRIS di bawah ini sebesar{" "}
                    <strong className="text-white">Rp25.000</strong> untuk
                    mengunci kursi kehadiranmu pada{" "}
                    <strong className="text-white">
                      Minggu, 10 Januari 2027
                    </strong>{" "}
                    di <strong className="text-white">Taman Suropati</strong>.
                  </p>

                  <div className="max-w-[230px] mx-auto mt-4 bg-white/[0.08] p-3 rounded-2xl border border-white/15">
                    <img
                      src="/qris.jpeg"
                      alt="QRIS Baca Bareng Club"
                      className="w-full h-auto rounded-xl bg-white"
                    />
                    <a
                      href="/qris.jpeg"
                      download="QRIS-Digital-Detox-Vol8.jpeg"
                      className="inline-block mt-2.5 text-xs font-extrabold text-[#6EE7B7] hover:text-white hover:underline"
                    >
                      Simpan Gambar QRIS
                    </a>
                  </div>
                </div>

                <label
                  className={`block w-full min-w-0 rounded-2xl border-2 border-dashed border-[#34D399]/45 bg-white/[0.04] p-5 text-center transition ${
                    loading
                      ? "opacity-50 pointer-events-none"
                      : "hover:bg-white/[0.09] cursor-pointer"
                  }`}
                >
                  {paymentFile ? (
                    <div className="min-w-0 space-y-1.5">
                      <span className="inline-flex items-center gap-1.5 bg-[#00B37E]/25 text-[#A7F3D0] text-[11px] font-extrabold px-3 py-1 rounded-full">
                        <svg
                          className="w-3.5 h-3.5"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <path
                            d="M3.5 8.5L6.5 11.5L12.5 4.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>Bukti Terpilih</span>
                      </span>
                      <p className="w-full truncate px-2 text-xs sm:text-sm font-bold text-white">
                        {paymentFile.name}
                      </p>
                      <p className="text-[11px] text-white/55">
                        Ketuk di sini kalau mau ganti file
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-sm font-extrabold text-white">
                        Unggah Bukti Transfer Rp25.000
                      </p>
                      <p className="text-xs text-white/55">
                        Format gambar (JPG, PNG) atau PDF
                      </p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    disabled={loading}
                    onChange={(e) => setPaymentFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>

                {errorMsg && (
                  <p className="text-xs font-bold text-rose-200 bg-rose-500/20 border border-rose-400/35 px-4 py-3 rounded-xl">
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-3 gap-3 pt-2">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => {
                      setErrorMsg("");
                      setStep(1);
                    }}
                    className="col-span-1 bg-white/10 hover:bg-white/20 disabled:opacity-50 text-white font-bold text-sm py-4 rounded-full transition"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleFinalSubmit}
                    className="btn-shine col-span-2 bg-[#00B37E] hover:bg-[#00CA8E] disabled:opacity-50 text-white font-extrabold text-sm sm:text-base py-4 rounded-full shadow-lg shadow-[#00B37E]/25 transition active:scale-[0.98]"
                  >
                    Selesaikan Pendaftaran
                  </button>
                </div>
              </div>
            )}

            {/* BANTUAN WHATSAPP MENTOR DI BAWAH FORM */}
            <div className="mt-6 pt-5 border-t border-white/10 text-center">
              <p className="text-xs text-white/60">
                Ada kendala saat daftar?{" "}
                <a
                  href={getMentorWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#6EE7B7] hover:text-white hover:underline"
                >
                  Hubungi Mentor
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
