"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";

// Ganti dengan URL Web App Google Apps Script kamu
const GOOGLE_SCRIPT_URL = "GANTI_DENGAN_URL_APPS_SCRIPT_KAMU";

const SOURCE_OPTIONS = ["Instagram", "Telegram", "Teman", "Lainnya"];

const PROGRAMS = [
  {
    id: "30-day",
    badge: "Online · Rutin Harian",
    title: "30-Day Morning Reading Challenge",
    subtitle: "Bangun habit membaca & bangun pagi pukul 05.00 WIB",
    description:
      "Program bulanan untuk membantu kamu konsisten membaca buku tanpa merasa sendirian. Setiap pagi kita hadir bersama, membaca tenang, lalu berbagi insight singkat.",
    highlights: ["05.00 WIB", "30 Hari", "Refleksi Pagi", "Sertifikat"],
    ctaLabel: "Daftar Early Bird · Rp15.000",
    isModalTrigger: true,
    href: "#",
    cardClass:
      "border-sky-300/90 bg-gradient-to-br from-white/95 via-[#F0F9FF]/95 to-[#E0F2FE]/95 text-[#0C4A6E]",
    badgeClass: "bg-[#0284C7] text-white",
    btnClass:
      "btn-grad-flow bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] text-white",
  },
  {
    id: "digital-detox",
    badge: "Offline · Piknik & Silent Reading",
    title: "Digital Detox & Silent Reading",
    subtitle: "Rehat dari layar, membaca buku bareng di Taman Suropati",
    description:
      "Sesi tatap muka akhir pekan untuk meletakkan ponsel sejenak. Piknik santai, membaca buku favorit masing-masing dengan tenang, lalu berbagi cerita hangat.",
    highlights: ["Silent Reading", "Taman Suropati", "Journaling", "Donasi Buku"],
    ctaLabel: "Daftar Digital Detox",
    isModalTrigger: false,
    href: "/digital-detox",
    cardClass:
      "border-sky-400/60 bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#0C4A6E] text-white",
    badgeClass: "bg-white/20 border border-white/30 text-white",
    btnClass: "bg-white hover:bg-sky-50 text-[#0369A1]",
  },
];

export default function BacaBarengHubPage() {
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [sumber, setSumber] = useState("Instagram");
  const [harapan, setHarapan] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  function openModal() {
    setShowModal(true);
    setIsSubmitted(false);
    setErrorMsg("");
  }

  function closeModal() {
    setShowModal(false);
    setErrorMsg("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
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
            type: "baca_bareng_early_bird",
            paket: "Early Bird Rp15.000 (30 Orang Pertama)",
            nama: nama.trim(),
            email: email.trim(),
            whatsapp: whatsapp.trim(),
            sumber,
            harapan: harapan.trim(),
          }),
        });
      }
      setIsSubmitted(true);
      setNama("");
      setEmail("");
      setWhatsapp("");
      setHarapan("");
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
        @keyframes btnGradFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes bbcFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bbcModalIn {
          from { opacity: 0; transform: translateY(14px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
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
        .bbc-modal-in {
          animation: bbcModalIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* Latar Belakang Simpel Biru Langit Baca Bareng Club */}
      <div className="bbc-canvas pointer-events-none fixed inset-0 z-0" />

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
        {/* TOMBOL KEMBALI KE BERANDA (Gaya Pil Chevron <) */}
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
          <div className="mb-4 [&>*]:max-h-16 [&>*]:w-auto">
            <BacaBarengLogo size="lg" />
          </div>
          <span className="inline-block rounded-full bg-white/85 border border-sky-300/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1] shadow-sm mb-3">
            Habit &amp; Literasi
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0C4A6E] leading-[1.08] max-w-3xl">
            Baca Bareng Club
          </h1>
          <p className="text-sm sm:text-base text-[#075985]/90 mt-3 max-w-2xl leading-relaxed font-medium">
            Ruang hangat untuk membangun kebiasaan membaca setiap hari. Pilih program yang paling cocok untuk ritmemu saat ini.
          </p>
        </section>

        {/* BANNER EARLY BIRD (Rp15.000 -> Normal Rp30.000 · Kuota 30 Orang) */}
        <section
          className="bbc-fade-up mb-9 rounded-3xl border-2 border-amber-300/90 bg-gradient-to-r from-[#0284C7] via-[#0369A1] to-[#0C4A6E] p-6 sm:p-7 text-white shadow-[0_14px_32px_rgba(2,132,199,0.24)] flex flex-col md:flex-row md:items-center justify-between gap-5"
          style={{ animationDelay: "0.12s" }}
        >
          <div>
            <span className="inline-block rounded-full bg-amber-400 text-[#78350F] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] mb-2.5">
              Early Bird · Terbatas 30 Orang
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
              Daftar dari sekarang, lebih hemat setengah harga!
            </h2>
            <p className="text-xs sm:text-sm text-sky-100/95 mt-1.5 max-w-xl font-medium">
              Harga Early Bird hanya{" "}
              <span className="font-extrabold text-white">Rp15.000</span>{" "}
              <span className="line-through text-sky-200/80">Rp30.000</span>{" "}
              khusus untuk{" "}
              <span className="font-extrabold text-white">
                30 orang pertama
              </span>
              . Setelah kuota terpenuhi, biaya pendaftaran kembali ke harga normal Rp30.000.
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white leading-none">
                Rp15.000
              </span>
              <span className="text-xs font-semibold line-through text-sky-200/80">
                Rp30.000
              </span>
            </div>
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center justify-center rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#78350F] px-6 py-3 text-xs sm:text-sm font-extrabold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              Amankan Kuota Sekarang
            </button>
          </div>
        </section>

        {/* DUA PILIHAN PROGRAM */}
        <section
          className="bbc-fade-up grid grid-cols-1 md:grid-cols-2 gap-6 mb-10"
          style={{ animationDelay: "0.18s" }}
        >
          {PROGRAMS.map((prog) => {
            const isDark = prog.id === "digital-detox";
            return (
              <div
                key={prog.id}
                className={`flex flex-col justify-between rounded-3xl border-2 p-6 sm:p-8 shadow-[0_14px_34px_rgba(2,132,199,0.14)] transition-all duration-300 hover:-translate-y-1.5 ${prog.cardClass}`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider mb-4 ${prog.badgeClass}`}
                  >
                    {prog.badge}
                  </span>
                  <h2 className="text-2xl font-extrabold tracking-tight leading-snug">
                    {prog.title}
                  </h2>
                  <p
                    className={`text-xs sm:text-sm font-semibold mt-1.5 ${
                      isDark ? "text-sky-100/90" : "text-[#0369A1]"
                    }`}
                  >
                    {prog.subtitle}
                  </p>
                  <p
                    className={`text-xs sm:text-sm mt-3 leading-relaxed font-medium ${
                      isDark ? "text-sky-50/95" : "text-[#075985]/85"
                    }`}
                  >
                    {prog.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {prog.highlights.map((item) => (
                      <span
                        key={item}
                        className={`rounded-full px-3 py-1 text-[10px] font-bold border ${
                          isDark
                            ? "bg-white/15 border-white/25 text-white"
                            : "bg-white/85 border-sky-200 text-[#0369A1]"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  {prog.isModalTrigger ? (
                    <button
                      type="button"
                      onClick={openModal}
                      className={`flex items-center justify-center w-full py-3.5 rounded-2xl text-sm font-extrabold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer ${prog.btnClass}`}
                    >
                      {prog.ctaLabel}
                    </button>
                  ) : (
                    <Link
                      href={prog.href}
                      className={`flex items-center justify-center w-full py-3.5 rounded-2xl text-sm font-extrabold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${prog.btnClass}`}
                    >
                      {prog.ctaLabel}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        {/* INFO DONASI BUKU */}
        <section
          className="bbc-fade-up rounded-3xl border border-sky-200/90 bg-white/85 backdrop-blur-xl p-6 sm:p-8 shadow-[0_12px_30px_rgba(2,132,199,0.1)] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          style={{ animationDelay: "0.24s" }}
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
            href="https://wa.me/628569057352?text=Halo%20Kak%2C%20saya%20ingin%20tanya%20info%20Donasi%20Buku%20Baca%20Bareng%20Club."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#0369A1] hover:from-[#0369A1] hover:to-[#0C4A6E] text-white px-6 py-3.5 text-xs sm:text-sm font-extrabold shadow-sm transition-all hover:-translate-y-0.5 active:scale-95"
          >
            Info Donasi Buku
          </a>
        </section>
      </main>

      {/* MODAL FORM PENDAFTARAN EARLY BIRD (LANGSUNG TERBUKA TANPA PINDAH HALAMAN) */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C4A6E]/55 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <div
            className="bbc-modal-in w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-sky-300/80 bg-gradient-to-br from-[#F0F9FF] via-white to-[#E0F2FE] p-5 sm:p-7 pb-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.14em] bg-amber-400 text-[#78350F] px-2.5 py-0.5 rounded-full mb-1">
                  Early Bird · Rp15.000
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0C4A6E]">
                  Form Pendaftaran Baca Bareng Club
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="text-xs font-bold px-3 py-1.5 rounded-full bg-white border border-sky-200 text-[#0C4A6E] hover:bg-sky-50 cursor-pointer"
              >
                Tutup
              </button>
            </div>

            {isSubmitted ? (
              <div className="text-center py-6">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#0284C7] to-[#0369A1] text-white text-xl font-bold shadow-md">
                  ✓
                </div>
                <h4 className="text-lg font-extrabold text-[#0C4A6E]">
                  Pendaftaran Berhasil!
                </h4>
                <p className="text-xs sm:text-sm text-[#075985]/85 mt-2 leading-relaxed font-medium">
                  Kuota Early Bird Rp15.000 kamu sudah dicatat. Tim Baca Bareng Club akan segera menghubungimu lewat WhatsApp/email untuk info pembayaran &amp; grup.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-5 inline-flex items-center justify-center w-full py-3 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#0369A1] text-white text-sm font-extrabold shadow-md cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#0C4A6E] mb-1">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="Nama kamu"
                      className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#0C4A6E] mb-1">
                      Nomor WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#0C4A6E] mb-1">
                    Email Aktif *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#0C4A6E] mb-1.5">
                    Tahu Acara dari Mana?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {SOURCE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSumber(opt)}
                        className={`rounded-xl border py-2 text-xs font-bold transition-all cursor-pointer ${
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
                  <label className="block text-[11px] font-bold text-[#0C4A6E] mb-1">
                    Harapan Ikut Challenge (Opsional)
                  </label>
                  <input
                    type="text"
                    value={harapan}
                    onChange={(e) => setHarapan(e.target.value)}
                    placeholder="Misal: ingin konsisten baca tiap pagi"
                    className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7]"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-bold text-red-600">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-grad-flow w-full py-3 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#0369A1] text-white text-sm font-extrabold shadow-md transition-all hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting
                    ? "Mengirim..."
                    : "Kirim Pendaftaran · Rp15.000"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
