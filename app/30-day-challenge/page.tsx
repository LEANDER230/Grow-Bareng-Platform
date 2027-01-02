"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";
import { fileToPayload, submitToSheet } from "../lib/submitRegistration";

const ADMIN_WA = "6285694057352";

const HIGHLIGHTS = [
  { num: "1", title: "05.00 WIB", desc: "Sesi baca pagi rutin setiap hari." },
  { num: "2", title: "30 Hari", desc: "Bangun habit membaca tanpa putus." },
  { num: "3", title: "Refleksi", desc: "Berbagi insight singkat di akhir sesi." },
  { num: "4", title: "Sertifikat", desc: "Apresiasi kelulusan peserta aktif." },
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
          animation: btnGradFlow 4.8s ease-in-out infinite;
        }
        .bbc-fade-up {
          animation: bbcFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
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

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
        {/* Tombol Kembali */}
        <div className="bbc-fade-up flex flex-wrap items-center gap-2.5 mb-6">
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

        {/* Hero */}
        <section className="bbc-fade-up mb-8" style={{ animationDelay: "0.06s" }}>
          <div className="mb-4 [&>*]:max-h-14 [&>*]:w-auto">
            <BacaBarengLogo size="md" />
          </div>
          <span className="inline-block rounded-full bg-amber-400 text-[#78350F] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] shadow-sm mb-3">
            Early Bird Rp15.000 · Normal Rp30.000 · 30 Orang Pertama
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0C4A6E] leading-[1.08] max-w-3xl">
            30-Day Morning Reading Challenge
          </h1>
          <p className="text-sm sm:text-base text-[#075985]/90 mt-3 max-w-2xl leading-relaxed font-medium">
            Bangun kebiasaan membaca dan journaling setiap pagi pukul 05.00 WIB
            melalui Zoom bersama mentor dan komunitas.
          </p>
        </section>

        {/* 4 Poin Ringkas */}
        <section
          className="bbc-fade-up mb-8 grid grid-cols-2 sm:grid-cols-4 gap-3"
          style={{ animationDelay: "0.12s" }}
        >
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.num}
              className="rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl p-4 shadow-[0_8px_22px_rgba(2,132,199,0.08)]"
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* KOLOM KIRI: INFO RINGKAS */}
          <aside className="lg:col-span-5 rounded-3xl border border-sky-200/90 bg-white/85 backdrop-blur-xl p-6 shadow-[0_12px_30px_rgba(2,132,199,0.1)]">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-white bg-[#0284C7] px-2.5 py-1 rounded-full mb-3">
              Program Online · 30 Hari
            </span>
            <h2 className="text-lg font-extrabold text-[#0C4A6E]">
              Ringkasan Program
            </h2>

            <div className="grid grid-cols-2 gap-3 py-4 border-b border-sky-100 text-xs">
              <div className="bg-sky-50/80 border border-sky-200/70 rounded-2xl p-3">
                <p className="text-[#075985]/70 text-[11px] font-medium">
                  Waktu
                </p>
                <p className="font-extrabold text-[#0C4A6E] mt-0.5">
                  05.00 WIB
                </p>
                <p className="text-[#075985]/80 text-[11px]">Setiap Pagi</p>
              </div>
              <div className="bg-sky-50/80 border border-sky-200/70 rounded-2xl p-3">
                <p className="text-[#075985]/70 text-[11px] font-medium">
                  Media
                </p>
                <p className="font-extrabold text-[#0C4A6E] mt-0.5">
                  Zoom Meeting
                </p>
                <p className="text-[#075985]/80 text-[11px]">Grup Komunitas</p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-extrabold text-[#0C4A6E] mb-2.5">
                Benefit Peserta
              </p>
              <ul className="space-y-2 text-xs text-[#075985]/90 font-medium">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0" />
                  <span>Akses grup komunitas &amp; sesi baca pagi</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0" />
                  <span>Reading Kit (sticker &amp; workbook)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0" />
                  <span>4x sesi Book Review</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0" />
                  <span>Bonus Belajar Bareng Talks 1 &amp; 2</span>
                </li>
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-sky-100">
              <a
                href={`https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(
                  "Halo Admin Baca Bareng Club, saya ingin bertanya tentang 30 Day Reading Challenge."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2.5 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[#0369A1] text-xs font-bold text-center transition active:scale-[0.98]"
              >
                Tanya Admin via WhatsApp
              </a>
            </div>
          </aside>

          {/* KOLOM KANAN: FORM 2 LANGKAH */}
          <section className="lg:col-span-7 rounded-3xl border border-sky-200/90 bg-white/88 backdrop-blur-xl p-6 sm:p-8 shadow-[0_14px_34px_rgba(2,132,199,0.12)]">
            {submitted ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#0284C7] to-[#0369A1] text-white flex items-center justify-center mx-auto mb-4 shadow-md text-2xl font-bold">
                  ✓
                </div>
                <h2 className="text-xl font-extrabold text-[#0C4A6E]">
                  Pendaftaran Berhasil, {fullName}!
                </h2>
                <p className="text-xs sm:text-sm text-[#075985]/85 mt-2 max-w-sm mx-auto leading-relaxed font-medium">
                  Data dan bukti pendaftaran kamu sudah tersimpan di sistem.
                  Admin akan segera menghubungi lewat WhatsApp.
                </p>
                <div className="mt-6 flex flex-col gap-2.5 max-w-xs mx-auto">
                  <Link
                    href="/baca-bareng"
                    className="btn-grad-flow w-full py-3 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] text-white text-xs font-extrabold transition active:scale-[0.98]"
                  >
                    Kembali ke Baca Bareng
                  </Link>
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="w-full py-2.5 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[#0369A1] text-xs font-bold transition cursor-pointer"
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
                      Langkah {step} dari 2
                    </p>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0C4A6E]">
                      {step === 1
                        ? "Data Diri Peserta"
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
                        Scan QRIS untuk komitmen Early Bird Rp15.000, lalu
                        unggah kedua bukti di bawah ini.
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
        </div>
      </main>
    </div>
  );
}
