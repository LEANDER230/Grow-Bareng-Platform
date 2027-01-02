"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";
import { fileToPayload, submitToSheet } from "../lib/submitRegistration";

const ADMIN_WA = "6285694057352";
const SOURCE_OPTIONS = ["Instagram", "Telegram", "Teman", "Lainnya"];

export default function DigitalDetoxPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [source, setSource] = useState("Instagram");
  const [expectation, setExpectation] = useState("");
  const [bookDonation, setBookDonation] = useState("");
  const [paymentFile, setPaymentFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  function goToStep2(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!fullName.trim() || !email.trim() || !whatsapp.trim()) {
      setErrorMsg("Lengkapi nama lengkap, email, dan nomor WhatsApp terlebih dahulu.");
      return;
    }
    setStep(2);
  }

  async function handleFinalSubmit() {
    setErrorMsg("");
    if (!paymentFile) {
      setErrorMsg("Unggah bukti pembayaran QRIS untuk mengunci slot kamu.");
      return;
    }

    try {
      setLoading(true);
      const paymentPayload = await fileToPayload(paymentFile);

      await submitToSheet({
        program: "digital-detox",
        nama: fullName,
        email,
        whatsapp,
        sumberInfo: source,
        harapan: expectation || "-",
        detailBuku: bookDonation.trim() || "Tidak membawa donasi buku",
        paymentFile: paymentPayload,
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
      {/* Ambient cahaya bergerak halus */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#00B37E]/18 blur-[120px] animate-orb" />
        <div
          className="absolute top-[50%] -right-24 w-[28rem] h-[28rem] rounded-full bg-[#00657F]/22 blur-[120px] animate-orb"
          style={{ animationDelay: "3s" }}
        />
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="animate-modal-in bg-[#06291E] border border-white/15 rounded-2xl p-7 max-w-xs w-full text-center shadow-2xl">
            <div className="w-10 h-10 mx-auto mb-4 rounded-full border-4 border-white/15 border-t-[#34D399] animate-spin" />
            <p className="text-sm font-bold text-white">Mengirim Pendaftaran</p>
            <p className="text-xs text-white/60 mt-1">Jangan tutup halaman ini dulu.</p>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 pt-20 sm:pt-24 animate-pop-in">
        {/* Tombol Kembali Modern */}
        <div className="flex flex-wrap items-center gap-2.5 mb-6">
          <Link
            href="/baca-bareng"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white/90 hover:text-white transition active:scale-[0.98]"
          >
            <svg className="w-3.5 h-3.5 text-[#6EE7B7]" viewBox="0 0 20 20" fill="none">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Baca Bareng</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center px-3.5 py-2 rounded-xl bg-transparent hover:bg-white/[0.06] border border-transparent hover:border-white/10 text-xs font-medium text-white/60 hover:text-white transition"
          >
            Beranda
          </Link>
        </div>

        <header className="mb-7">
          <div className="h-11 flex items-center mb-3 [&>*]:h-9 [&>*]:w-auto [&>*]:object-contain">
            <BacaBarengLogo size="lg" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-white">
            Digital Detox
          </h1>
          <p className="text-sm text-white/70 mt-1.5 max-w-xl leading-relaxed">
            Lepas HP sejenak, baca buku santai di taman, dan bertemu teman baru secara langsung.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* KOLOM KIRI: INFO RINGKAS */}
          <aside className="lg:col-span-5 bg-white/[0.06] border border-white/[0.1] backdrop-blur-xl rounded-2xl p-5 sm:p-6">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#6EE7B7] bg-[#00B37E]/20 border border-[#34D399]/25 px-2.5 py-1 rounded-md mb-3">
              Sesi Offline · 2x / Bulan
            </span>
            <h2 className="text-lg font-bold text-white">Silent Reading &amp; Sharing</h2>

            <div className="mt-4 space-y-2.5 text-xs text-white/80">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-sm bg-[#34D399] shrink-0" />
                <span>Mengurangi screen time di ruang terbuka</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-sm bg-[#34D399] shrink-0" />
                <span>Sesi baca tenang dan diskusi buku ringan</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-sm bg-[#34D399] shrink-0" />
                <span>Fun games dan kenalan dengan circle baru</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-sm bg-[#34D399] shrink-0" />
                <span>Terbuka untuk yang ingin membawa donasi buku</span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10">
              <a
                href={`https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(
                  "Halo Admin Baca Bareng Club, saya ingin bertanya tentang jadwal Digital Detox."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-white text-xs font-semibold text-center transition active:scale-[0.98]"
              >
                Tanya Jadwal via WhatsApp
              </a>
            </div>
          </aside>

          {/* KOLOM KANAN: FORM 2 LANGKAH */}
          <section className="lg:col-span-7 bg-white/[0.06] border border-white/[0.1] backdrop-blur-xl rounded-2xl p-5 sm:p-7">
            {submitted ? (
              <div className="text-center py-6 animate-pop-in">
                <div className="w-14 h-14 rounded-2xl bg-[#00B37E] text-white flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#00B37E]/25">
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
                  Data dan bukti pembayaran kamu sudah tersimpan. Sampai ketemu di sesi Digital Detox berikutnya.
                </p>
                <div className="mt-6 flex flex-col gap-2.5 max-w-xs mx-auto">
                  <Link
                    href="/baca-bareng"
                    className="w-full py-3 rounded-xl bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold transition active:scale-[0.98]"
                  >
                    Kembali ke Baca Bareng
                  </Link>
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="w-full py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-white text-xs font-semibold transition"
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
                      {step === 1 ? "Data Diri Peserta" : "Pembayaran QRIS"}
                    </h2>
                  </div>
                  <div className="flex gap-1.5">
                    <span
                      className={`h-1.5 w-8 rounded-sm transition-colors duration-300 ${
                        step >= 1 ? "bg-[#34D399]" : "bg-white/15"
                      }`}
                    />
                    <span
                      className={`h-1.5 w-8 rounded-sm transition-colors duration-300 ${
                        step >= 2 ? "bg-[#34D399]" : "bg-white/15"
                      }`}
                    />
                  </div>
                </div>

                {step === 1 && (
                  <form onSubmit={goToStep2} className="space-y-3.5 animate-pop-in">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                          className="w-full rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#34D399] focus:bg-white/[0.08] focus:outline-none transition"
                        />
                      </div>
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
                          className="w-full rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#34D399] focus:bg-white/[0.08] focus:outline-none transition"
                        />
                      </div>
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
                        className="w-full rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#34D399] focus:bg-white/[0.08] focus:outline-none transition"
                      />
                    </div>

                    {/* Pengganti Dropdown: Tombol pilihan menyatu dengan tema */}
                    <div>
                      <label className="block text-xs font-semibold text-white/90 mb-1.5">
                        Tahu Acara dari Mana?
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {SOURCE_OPTIONS.map((opt) => {
                          const active = source === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setSource(opt)}
                              className={`py-2 px-3 rounded-xl text-xs font-semibold border transition active:scale-[0.97] ${
                                active
                                  ? "bg-[#00B37E]/25 border-[#34D399] text-white"
                                  : "bg-white/[0.04] border-white/10 text-white/65 hover:bg-white/[0.08] hover:text-white"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/90 mb-1.5">
                        Harapan Ikut Acara (Opsional)
                      </label>
                      <input
                        type="text"
                        value={expectation}
                        onChange={(e) => setExpectation(e.target.value)}
                        placeholder="Misal: ingin fokus baca dan cari teman baru"
                        className="w-full rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#34D399] focus:bg-white/[0.08] focus:outline-none transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/90 mb-1.5">
                        Donasi Buku (Opsional)
                      </label>
                      <input
                        type="text"
                        value={bookDonation}
                        onChange={(e) => setBookDonation(e.target.value)}
                        placeholder="Tulis judul buku jika ingin membawa donasi"
                        className="w-full rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#34D399] focus:bg-white/[0.08] focus:outline-none transition"
                      />
                    </div>

                    {errorMsg && (
                      <p className="text-xs font-semibold text-rose-200 bg-rose-500/20 border border-rose-400/30 px-3.5 py-2.5 rounded-xl">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn-shine w-full bg-[#00B37E] hover:bg-[#00CA8E] text-white font-bold text-sm py-3.5 rounded-xl shadow-lg shadow-[#00B37E]/20 transition active:scale-[0.98]"
                    >
                      Lanjut ke Pembayaran
                    </button>
                  </form>
                )}

                {step === 2 && (
                  <div className="space-y-4 animate-pop-in">
                    <div className="bg-white/[0.05] border border-white/10 rounded-xl p-4 text-center">
                      <p className="text-xs font-bold text-[#6EE7B7] mb-1">
                        Pembayaran QRIS
                      </p>
                      <p className="text-xs text-white/70 max-w-sm mx-auto">
                        Scan QRIS resmi Grow Bareng Payments di bawah ini lalu unggah bukti transfernya.
                      </p>
                      <div className="max-w-[200px] mx-auto mt-3 bg-white p-2 rounded-xl">
                        <img
                          src="/qris.jpeg"
                          alt="QRIS Grow Bareng Payments"
                          className="w-full h-auto rounded-lg"
                        />
                      </div>
                      <a
                        href="/qris.jpeg"
                        download="QRIS-Digital-Detox.jpeg"
                        className="inline-block mt-2.5 text-xs font-semibold text-[#6EE7B7] hover:underline"
                      >
                        Simpan Gambar QRIS
                      </a>
                    </div>

                    <label className="block w-full rounded-xl border border-dashed border-[#34D399]/40 bg-white/[0.04] hover:bg-white/[0.08] p-4 text-center cursor-pointer transition">
                      {paymentFile ? (
                        <div>
                          <p className="text-xs font-bold text-[#6EE7B7]">File Terpilih</p>
                          <p className="text-xs text-white truncate mt-0.5">{paymentFile.name}</p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs font-bold text-white">Unggah Bukti Transfer</p>
                          <p className="text-[11px] text-white/50 mt-0.5">JPG, PNG, atau PDF</p>
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => setPaymentFile(e.target.files?.[0] || null)}
                        className="hidden"
                      />
                    </label>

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
                        className="col-span-1 bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-white text-xs font-semibold py-3.5 rounded-xl transition active:scale-[0.98]"
                      >
                        Kembali
                      </button>
                      <button
                        type="button"
                        onClick={handleFinalSubmit}
                        className="btn-shine col-span-2 bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold py-3.5 rounded-xl shadow-lg shadow-[#00B37E]/20 transition active:scale-[0.98]"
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
