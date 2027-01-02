"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";

// Ganti dengan URL Web App Google Apps Script kamu
const GOOGLE_SCRIPT_URL = "GANTI_DENGAN_URL_APPS_SCRIPT_KAMU";

const HIGHLIGHTS = [
  { num: "1", title: "05.00 WIB", desc: "Sesi baca pagi rutin setiap hari bersama." },
  { num: "2", title: "30 Hari", desc: "Bangun habit membaca buku tanpa putus." },
  { num: "3", title: "Refleksi", desc: "Berbagi insight singkat di akhir sesi." },
  { num: "4", title: "Sertifikat", desc: "Apresiasi kelulusan bagi peserta aktif." },
];

const SOURCE_OPTIONS = ["Instagram", "Telegram", "Teman", "Lainnya"];

export default function ThirtyDayChallengePage() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [sumber, setSumber] = useState("Instagram");
  const [harapan, setHarapan] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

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
            type: "30_day_challenge",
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
        @keyframes bbcFloat {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-16px) rotate(3deg); }
        }
        @keyframes bbcOrb {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(18px, -22px, 0) scale(1.14); }
        }
        @keyframes bbcFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .bbc-canvas {
          background: linear-gradient(
            125deg,
            #e0f2fe 0%,
            #bae6fd 28%,
            #f0f9ff 58%,
            #dbeafe 100%
          );
          background-size: 280% 280%;
          animation: bbcWave 15s ease-in-out infinite;
        }
        .bbc-float { animation: bbcFloat 7s ease-in-out infinite; }
        .bbc-orb { animation: bbcOrb 11s ease-in-out infinite; }
        .bbc-fade-up { animation: bbcFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>

      {/* LATAR BELAKANG BIRU LANGIT BACA BARENG CLUB + ORNAMEN BUKU */}
      <div className="bbc-canvas pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="bbc-orb absolute -top-[18%] -left-[10%] h-[62vh] w-[62vw] rounded-full opacity-75"
          style={{
            background:
              "radial-gradient(circle, rgba(56,189,248,0.42) 0%, rgba(186,230,253,0.18) 50%, transparent 72%)",
            filter: "blur(68px)",
          }}
        />
        <div
          className="bbc-orb absolute bottom-[5%] -right-[12%] h-[60vh] w-[60vw] rounded-full opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(2,132,199,0.28) 0%, rgba(125,211,252,0.18) 50%, transparent 72%)",
            filter: "blur(72px)",
            animationDelay: "2.5s",
          }}
        />

        {/* Ornamen SVG Buku Terbuka Melayang */}
        <svg
          className="bbc-float absolute top-[18%] right-[8%] h-24 w-24 text-[#0284C7]/20"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.3}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
          />
        </svg>
        <svg
          className="bbc-float absolute bottom-[20%] left-[6%] h-20 w-20 text-[#0369A1]/18"
          style={{ animationDelay: "1.8s" }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.3}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
          />
        </svg>
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-24">
        {/* TOMBOL KEMBALI KE BERANDA (Gaya Pil Chevron < Sama Seperti Hours & Miles) */}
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
          <span className="inline-block rounded-full bg-white/80 border border-sky-300/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1] shadow-sm mb-3">
            Habit &amp; Literasi
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0C4A6E] leading-[1.08] max-w-3xl">
            30-Day Morning Reading Challenge
          </h1>
          <p className="text-sm sm:text-base text-[#075985]/90 mt-3 max-w-2xl leading-relaxed font-medium">
            Bangun kebiasaan membaca buku dan bangun pagi setiap pukul 05.00 WIB bersama komunitas yang hangat dan saling mendukung.
          </p>
        </section>

        {/* 4 POIN RINGKAS */}
        <section
          className="bbc-fade-up mb-10 grid grid-cols-2 sm:grid-cols-4 gap-3"
          style={{ animationDelay: "0.14s" }}
        >
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.num}
              className="rounded-3xl border border-white/90 bg-white/75 backdrop-blur-xl p-4 shadow-[0_8px_22px_rgba(2,132,199,0.08)] transition-all duration-200 hover:-translate-y-1"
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

        {/* FORM PENDAFTARAN */}
        <section
          className="bbc-fade-up rounded-3xl border border-sky-200/90 bg-white/82 backdrop-blur-xl p-6 sm:p-8 shadow-[0_14px_34px_rgba(2,132,199,0.12)]"
          style={{ animationDelay: "0.2s" }}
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
                Terima kasih sudah mendaftar 30-Day Morning Reading Challenge. Tim Baca Bareng Club akan segera menghubungimu lewat WhatsApp/email.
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
                  Harapan Ikut Challenge (Opsional)
                </label>
                <input
                  type="text"
                  value={harapan}
                  onChange={(e) => setHarapan(e.target.value)}
                  placeholder="Misal: ingin konsisten baca tiap pagi"
                  className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#0284C7]"
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-bold text-red-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0369A1] to-[#0EA5E9] hover:from-[#0369A1] hover:to-[#0284C7] text-white text-sm font-extrabold shadow-md transition-all hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? "Mengirim..." : "Lanjut ke Pembayaran"}
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
