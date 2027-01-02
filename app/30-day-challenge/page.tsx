"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";
import { fileToPayload, submitToSheet } from "../lib/submitRegistration";

const ADMIN_WA = "6285694057352";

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
    if (!fullName.trim() || !email.trim() || !whatsapp.trim() || !reason.trim()) {
      setErrorMsg("Lengkapi nama lengkap, email, nomor WhatsApp, dan tujuan mengikuti program.");
      return;
    }
    setStep(2);
  }

  async function handleFinalSubmit() {
    setErrorMsg("");
    if (!tagFile || !donationFile) {
      setErrorMsg("Unggah kedua bukti (screenshot tag Instagram dan bukti donasi/transfer QRIS).");
      return;
    }

    try {
      setLoading(true);
      const tagPayload = await fileToPayload(tagFile);
      const donationPayload = await fileToPayload(donationFile);

      await submitToSheet({
        program: "30-day-challenge",
        nama: fullName,
        email,
        whatsapp,
        tujuan: reason,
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
    <div className="relative min-h-screen bg-animated-gradient text-white antialiased overflow-x-hidden pb-16">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-[#00B37E]/15 blur-[120px]" />
        <div className="absolute top-[50%] -right-24 w-[26rem] h-[26rem] rounded-full bg-[#00657F]/20 blur-[120px]" />
      </div>

      {loading && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#06291E] border border-white/15 rounded-3xl p-7 max-w-xs w-full text-center shadow-2xl">
            <div className="w-10 h-10 mx-auto mb-4 rounded-full border-4 border-white/15 border-t-[#34D399] animate-spin" />
            <p className="text-sm font-bold text-white">Mengirim Pendaftaran</p>
            <p className="text-xs text-white/60 mt-1">Jangan tutup halaman ini dulu.</p>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 pt-20 sm:pt-24">
        <Link
          href="/baca-bareng"
          className="inline-flex items-center text-xs font-semibold text-[#6EE7B7] hover:text-white transition-colors mb-5"
        >
          Kembali ke Baca Bareng
        </Link>

        <header className="mb-7">
          <div className="h-10 flex items-center mb-3 [&>*]:h-9 [&>*]:w-auto [&>*]:object-contain">
            <BacaBarengLogo size="lg" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            30 Day Reading Challenge
          </h1>
          <p className="text-sm text-white/70 mt-1.5 max-w-xl leading-relaxed">
            Bangun kebiasaan membaca dan journaling setiap pagi jam 05.00 WIB melalui Zoom bersama komunitas.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* KOLOM KIRI: INFO RINGKAS */}
          <aside className="lg:col-span-5 bg-white/[0.06] border border-white/[0.1] backdrop-blur-xl rounded-3xl p-5 sm:p-6">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#6EE7B7] bg-[#00B37E]/20 border border-[#34D399]/25 px-2.5 py-0.5 rounded-full mb-3">
              Program Online • 30 Hari
            </span>
            <h2 className="text-lg font-bold text-white">Ringkasan Program</h2>

            <div className="grid grid-cols-2 gap-2.5 py-4 border-b border-white/10 text-xs">
              <div>
                <p className="text-white/50 text-[11px]">Waktu</p>
                <p className="font-semibold text-white mt-0.5">05.00 WIB</p>
                <p className="text-white/60 text-[11px]">Setiap Pagi</p>
              </div>
              <div>
                <p className="text-white/50 text-[11px]">Media</p>
                <p className="font-semibold text-white mt-0.5">Zoom Meeting</p>
                <p className="text-white/60 text-[11px]">Grup Komunitas</p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-white mb-2.5">Benefit Peserta</p>
              <ul className="space-y-2 text-xs text-white/80">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  <span>Akses grup komunitas &amp; sesi baca pagi</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  <span>Reading Kit (sticker &amp; workbook)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  <span>4x sesi Book Review</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  <span>Bonus Belajar Bareng Talks 1 &amp; 2</span>
                </li>
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10">
              <a
                href={`https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(
                  "Halo Admin Baca Bareng Club, saya ingin bertanya tentang 30 Day Reading Challenge."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold text-center transition"
              >
                Tanya Admin via WhatsApp
              </a>
            </div>
          </aside>

          {/* KOLOM KANAN: FORM 2 LANGKAH */}
          <section className="lg:col-span-7 bg-white/[0.06] border border-white/[0.1] backdrop-blur-xl rounded-3xl p-5 sm:p-7">
            {submitted ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-2xl bg-[#00B37E] text-white flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12.5L9.5 17L19 7.5"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-white">
                  Pendaftaran Berhasil, {fullName}!
                </h2>
                <p className="text-xs sm:text-sm text-white/70 mt-2 max-w-sm mx-auto leading-relaxed">
                  Data dan bukti pendaftaran kamu sudah tersimpan di sistem. Admin akan segera menghubungi lewat WhatsApp.
                </p>
                <div className="mt-6 flex flex-col gap-2.5 max-w-xs mx-auto">
                  <Link
                    href="/baca-bareng"
                    className="w-full py-3 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold transition"
                  >
                    Kembali ke Baca Bareng
                  </Link>
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="w-full py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
                  >
                    Daftar Peserta Lain
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/10">
                  <div>
                    <p className="text-[11px] font-semibold text-[#6EE7B7]">
                      Langkah {step} dari 2
                    </p>
                    <h2 className="text-lg font-bold text-white">
                      {step === 1 ? "Data Diri Peserta" : "Upload Bukti & Donasi"}
                    </h2>
                  </div>
                  <div className="flex gap-1.5">
                    <span className={`h-1.5 w-7 rounded-full ${step >= 1 ? "bg-[#34D399]" : "bg-white/15"}`} />
                    <span className={`h-1.5 w-7 rounded-full ${step >= 2 ? "bg-[#34D399]" : "bg-white/15"}`} />
                  </div>
                </div>

                {step === 1 && (
                  <form onSubmit={goToStep2} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-white/90 mb-1.5">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Nama lengkap kamu"
                        className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-white/90 mb-1.5">
                          Email Aktif *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="nama@email.com"
                          className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/90 mb-1.5">
                          Nomor WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder="08xxxxxxxxxx"
                          className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/90 mb-1.5">
                        Tujuan Mengikuti 30 Day Challenge *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Ceritakan singkat target atau alasanmu ikut..."
                        className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none resize-none"
                      />
                    </div>

                    {errorMsg && (
                      <p className="text-xs font-semibold text-rose-200 bg-rose-500/20 border border-rose-400/30 px-3.5 py-2.5 rounded-xl">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-[#00B37E] hover:bg-[#00CA8E] text-white font-bold text-sm py-3.5 rounded-full transition active:scale-[0.99]"
                    >
                      Lanjut ke Upload Bukti
                    </button>
                  </form>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-4 text-center">
                      <p className="text-xs font-bold text-[#6EE7B7] mb-1">
                        QRIS Grow Bareng Payments
                      </p>
                      <p className="text-xs text-white/70 max-w-sm mx-auto">
                        Scan QRIS untuk komitmen/donasi program, lalu unggah kedua bukti di bawah ini.
                      </p>
                      <div className="max-w-[190px] mx-auto mt-3 bg-white p-2 rounded-xl">
                        <img
                          src="/qris.jpeg"
                          alt="QRIS Grow Bareng Payments"
                          className="w-full h-auto rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block rounded-2xl border-2 border-dashed border-[#34D399]/40 bg-white/[0.04] hover:bg-white/[0.08] p-4 text-center cursor-pointer transition">
                        {tagFile ? (
                          <div>
                            <p className="text-[11px] font-bold text-[#6EE7B7]">Bukti Tag IG Siap</p>
                            <p className="text-[11px] text-white truncate mt-0.5">{tagFile.name}</p>
                          </div>
                        ) : (
                          <div>
                            <p className="text-xs font-bold text-white">Screenshot Tag IG</p>
                            <p className="text-[10px] text-white/50 mt-0.5">JPG, PNG, PDF</p>
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => setTagFile(e.target.files?.[0] || null)}
                          className="hidden"
                        />
                      </label>

                      <label className="block rounded-2xl border-2 border-dashed border-[#34D399]/40 bg-white/[0.04] hover:bg-white/[0.08] p-4 text-center cursor-pointer transition">
                        {donationFile ? (
                          <div>
                            <p className="text-[11px] font-bold text-[#6EE7B7]">Bukti QRIS Siap</p>
                            <p className="text-[11px] text-white truncate mt-0.5">{donationFile.name}</p>
                          </div>
                        ) : (
                          <div>
                            <p className="text-xs font-bold text-white">Bukti Transfer QRIS</p>
                            <p className="text-[10px] text-white/50 mt-0.5">JPG, PNG, PDF</p>
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => setDonationFile(e.target.files?.[0] || null)}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {errorMsg && (
                      <p className="text-xs font-semibold text-rose-200 bg-rose-500/20 border border-rose-400/30 px-3.5 py-2.5 rounded-xl">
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
                        className="col-span-1 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-3.5 rounded-full transition"
                      >
                        Kembali
                      </button>
                      <button
                        type="button"
                        onClick={handleFinalSubmit}
                        className="col-span-2 bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold py-3.5 rounded-full transition active:scale-[0.99]"
                      >
                        Selesaikan Pendaftaran
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
