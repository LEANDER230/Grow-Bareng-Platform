"use client";

import React, { useState } from "react";
import Link from "next/link";

const PERSONAL_WA_NUMBER = "628569057352";

type CollabType =
  | "Brand Partnership"
  | "Media Partner"
  | "Event Collaboration"
  | "Lainnya";

const COLLAB_OPTIONS: { value: CollabType; sub: string }[] = [
  { value: "Brand Partnership", sub: "Kampanye & aktivasi" },
  { value: "Media Partner", sub: "Publikasi & promosi" },
  { value: "Event Collaboration", sub: "Workshop & gathering" },
  { value: "Lainnya", sub: "Ide custom lainnya" },
];

const COLLAB_HIGHLIGHTS = [
  {
    num: "1",
    title: ">45K Followers",
    desc: "Jangkauan organik aktif di Instagram & TikTok.",
  },
  {
    num: "2",
    title: ">8K Members",
    desc: "Komunitas hangat di Telegram & WhatsApp.",
  },
  {
    num: "3",
    title: "Multi-IP",
    desc: "Grow Bareng, Baca Bareng, Hours & Miles, Festival.",
  },
  {
    num: "4",
    title: "4.8/5 Rating",
    desc: "Tingkat kepuasan tinggi dari peserta program.",
  },
];

const PARTNERS = [
  "Gramedia Digital",
  "MySkill",
  "Lemonilo",
  "Ruangguru",
  "Covermake",
  "Finetiks",
  "AIESEC",
  "Cressida",
  "GNFI",
  "StudentsxCEOs",
  "PetaScholar",
  "Kawan Girl",
];

export default function KolaborasiPage() {
  const [nama, setNama] = useState("");
  const [instansi, setInstansi] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [jenis, setJenis] = useState<CollabType>("Brand Partnership");
  const [pesan, setPesan] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = [
      `Halo Kak, saya *${nama || "-"}* dari *${instansi || "-"}*.`,
      `Ingin berdiskusi mengenai kolaborasi: *${jenis}*.`,
      email ? `Email: ${email}` : "",
      whatsapp ? `WhatsApp: ${whatsapp}` : "",
      pesan ? `Detail/Rencana: ${pesan}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${PERSONAL_WA_NUMBER}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div
      className="relative min-h-screen text-[#062C22] antialiased overflow-x-hidden"
      style={{
        fontFamily: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap");

        @keyframes gbGradientWave {
          0% { background-position: 0% 50%; }
          33% { background-position: 100% 30%; }
          66% { background-position: 50% 100%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes gbAurora1 {
          0%, 100% { transform: translate3d(-8%, -6%, 0) scale(1); }
          50% { transform: translate3d(12%, 10%, 0) scale(1.18); }
        }
        @keyframes gbAurora2 {
          0%, 100% { transform: translate3d(10%, 4%, 0) scale(1.06); }
          50% { transform: translate3d(-12%, -10%, 0) scale(1.18); }
        }
        @keyframes gbOrbFloat {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(18px, -26px, 0) scale(1.12); }
        }
        @keyframes gbSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes gbFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gbShimmer {
          0% { transform: translateX(-130%) skewX(-18deg); }
          100% { transform: translateX(260%) skewX(-18deg); }
        }

        .gb-canvas {
          background: linear-gradient(
            125deg,
            #c6f6dd 0%,
            #a3ebd0 24%,
            #c0eef5 52%,
            #dcf7e8 76%,
            #b4eed8 100%
          );
          background-size: 300% 300%;
          animation: gbGradientWave 15s ease-in-out infinite;
        }
        .gb-aurora-1 { animation: gbAurora1 15s ease-in-out infinite; }
        .gb-aurora-2 { animation: gbAurora2 18s ease-in-out infinite; }
        .gb-orb { animation: gbOrbFloat 11s ease-in-out infinite; }
        .gb-spin-slow { animation: gbSpinSlow 36s linear infinite; }
        .gb-fade-up { animation: gbFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .gb-shimmer { animation: gbShimmer 5s ease-in-out infinite; }
      `}</style>

      {/* LATAR BELAKANG GRADASI ANIMASI HIJAU TERANG GROW BARENG */}
      <div className="gb-canvas pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="gb-aurora-1 absolute -top-[20%] -left-[12%] h-[68vh] w-[68vw] rounded-full opacity-75"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.42) 0%, rgba(52,211,153,0.20) 45%, transparent 72%)",
            filter: "blur(68px)",
          }}
        />
        <div
          className="gb-aurora-2 absolute top-[12%] -right-[14%] h-[66vh] w-[62vw] rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(14,165,233,0.24) 0%, rgba(13,148,136,0.24) 48%, transparent 74%)",
            filter: "blur(74px)",
          }}
        />
        <div className="gb-orb absolute top-[24%] left-[7%] h-24 w-24 rounded-full bg-emerald-400/25 blur-xl" />
        <div
          className="gb-orb absolute top-[56%] right-[9%] h-32 w-32 rounded-full bg-teal-400/22 blur-2xl"
          style={{ animationDelay: "2.2s" }}
        />
        <svg
          className="gb-spin-slow absolute -top-24 -right-24 h-[380px] w-[380px] opacity-[0.14] text-[#047857]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle
            cx="100"
            cy="100"
            r="88"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="6 8"
          />
          <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="0.7" />
        </svg>
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
        {/* TOMBOL KEMBALI KE BERANDA (Cukup 1 di Atas, Gaya Pil Chevron <) */}
        <div className="gb-fade-up mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-700/20 bg-[#053326]/90 hover:bg-[#064E3B] px-4 py-2 text-xs sm:text-[13px] font-semibold text-white shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            <svg
              className="w-3.5 h-3.5 text-emerald-300"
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
        <section className="gb-fade-up mb-8" style={{ animationDelay: "0.08s" }}>
          <span className="inline-block rounded-full bg-white/80 border border-emerald-300/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857] shadow-sm mb-3">
            Brand &amp; Media Partnership
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#053326] leading-[1.08] max-w-3xl">
            Kolaborasi Bareng Grow Bareng
          </h1>
          <p className="text-sm sm:text-base text-[#134E3A]/85 mt-3 max-w-2xl leading-relaxed font-medium">
            Bangun kampanye yang bermakna dan relevan bersama ekosistem pengembangan diri anak muda Indonesia.
          </p>
        </section>

        {/* 4 HIGHLIGHT RINGKAS */}
        <section
          className="gb-fade-up mb-10 grid grid-cols-2 sm:grid-cols-4 gap-3.5"
          style={{ animationDelay: "0.14s" }}
        >
          {COLLAB_HIGHLIGHTS.map((h) => (
            <div
              key={h.num}
              className="rounded-3xl border border-white/90 bg-white/75 backdrop-blur-xl p-4 sm:p-5 shadow-[0_8px_22px_rgba(6,78,59,0.07)] transition-all duration-200 hover:-translate-y-1"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#047857] to-[#0D9488] text-[11px] font-extrabold text-white">
                {h.num}
              </span>
              <h2 className="text-sm font-extrabold text-[#053326] mt-2.5">
                {h.title}
              </h2>
              <p className="text-[11px] text-[#134E3A]/80 mt-1 leading-snug font-medium">
                {h.desc}
              </p>
            </div>
          ))}
        </section>

        {/* FORM KOLABORASI MODERN */}
        <section
          className="gb-fade-up relative overflow-hidden rounded-3xl border border-emerald-200/90 bg-white/82 backdrop-blur-xl p-6 sm:p-8 shadow-[0_14px_34px_rgba(4,120,87,0.12)] mb-10"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="gb-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-200/25 to-transparent" />

          <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#053326]">
                Ajukan Kolaborasi
              </h2>
              <p className="text-xs sm:text-sm text-[#134E3A]/80 mt-1 font-medium">
                Isi singkat di bawah ini, pesan akan langsung terformat dan diteruskan ke WhatsApp kami.
              </p>
            </div>

            {/* Pilihan Jenis Kolaborasi sebagai Tombol Card (Bukan Dropdown) */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#047857] mb-1.5">
                Jenis Kolaborasi
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {COLLAB_OPTIONS.map((opt) => {
                  const active = jenis === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setJenis(opt.value)}
                      className={`rounded-2xl border px-3 py-2.5 text-left transition-all duration-200 cursor-pointer ${
                        active
                          ? "border-[#047857] bg-gradient-to-br from-[#047857] to-[#0D9488] text-white shadow-sm"
                          : "border-emerald-200 bg-white/90 text-[#053326] hover:border-emerald-400"
                      }`}
                    >
                      <span className="block text-xs font-extrabold leading-tight">
                        {opt.value}
                      </span>
                      <span
                        className={`block text-[10px] font-medium mt-0.5 ${
                          active ? "text-emerald-50/90" : "text-[#134E3A]/65"
                        }`}
                      >
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#053326] mb-1">
                  Nama PIC *
                </label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Nama kamu"
                  className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-[#053326] outline-none focus:border-[#047857]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#053326] mb-1">
                  Nama Brand / Instansi *
                </label>
                <input
                  type="text"
                  required
                  value={instansi}
                  onChange={(e) => setInstansi(e.target.value)}
                  placeholder="Contoh: Brand / Komunitas / Media"
                  className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-[#053326] outline-none focus:border-[#047857]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#053326] mb-1">
                  Email Aktif *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@brand.com"
                  className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-[#053326] outline-none focus:border-[#047857]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#053326] mb-1">
                  Nomor WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-[#053326] outline-none focus:border-[#047857]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#053326] mb-1">
                Rencana / Detail Singkat (Opsional)
              </label>
              <textarea
                rows={3}
                value={pesan}
                onChange={(e) => setPesan(e.target.value)}
                placeholder="Ceritakan singkat kampanye, event, atau media partnership yang ingin dijalankan."
                className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-[#053326] outline-none focus:border-[#047857]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#047857] via-[#059669] to-[#0D9488] hover:from-[#065F46] hover:to-[#0F766E] text-white text-sm font-extrabold shadow-md transition-all hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              Diskusi via WhatsApp
            </button>
          </form>
        </section>

        {/* PARTNER SEBELUMNYA */}
        <section className="gb-fade-up" style={{ animationDelay: "0.26s" }}>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857] mb-1">
            Jejak Kolaborasi
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#053326] mb-4">
            Telah Berkolaborasi Bersama
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {PARTNERS.map((partner) => (
              <div
                key={partner}
                className="flex items-center justify-center text-center rounded-2xl border border-emerald-200/90 bg-white/80 px-4 py-3.5 text-xs sm:text-sm font-bold text-[#064E3B] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400"
              >
                {partner}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
