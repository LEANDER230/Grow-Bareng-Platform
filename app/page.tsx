"use client";

import React, { useState } from "react";
import Link from "next/link";

const WA_NUMBER = "6285694057352";

const HELPER_OPTIONS = [
  {
    q: "Ingin rutin membaca & kurangi screen time",
    title: "30 Day Challenge / Digital Detox",
    desc: "Bangun kebiasaan baca jam 05:00 WIB lewat Zoom atau rehat santai di taman bareng sesama GrowMates.",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Daftar Baca Bareng",
    external: true,
  },
  {
    q: "Ingin diskusi langsung dengan praktisi",
    title: "Belajar Bareng Talks #1 & #2",
    desc: "Sesi interaktif seputar kesehatan fisik, pikiran, dan kedewasaan emosional (28–29 Jan 2027).",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Amankan Slot",
    external: true,
  },
  {
    q: "Ingin olahraga santai & perluas relasi",
    title: "Hours & Miles",
    desc: "Lari santai tanpa tekanan pace dan agenda bulanan Back to Nature bersama komunitas.",
    href: "/hours-and-miles",
    cta: "Buka Hours & Miles",
  },
  {
    q: "Ingin berkontribusi di balik layar",
    title: "Volunteer Grow Bareng",
    desc: "Bergabung bersama 100+ alumni tim untuk merancang program dan event berdampak.",
    href: "/volunteer",
    cta: "Gabung Volunteer",
  },
];

type Mood = "idle" | "thinking" | "happy";

function GrowieAvatar({ mood = "idle", size = "sm" }: { mood?: Mood; size?: "sm" | "lg" }) {
  const box = size === "lg" ? "w-14 h-14" : "w-9 h-9";
  const animClass =
    mood === "happy"
      ? "growie-jump"
      : mood === "thinking"
      ? "growie-think"
      : "growie-float";

  return (
    <div className={`${box} relative shrink-0 ${animClass}`}>
      {mood === "happy" && (
        <span className="absolute -inset-1 rounded-full bg-[#34D399]/30 blur-md animate-pulse" />
      )}
      <svg viewBox="0 0 64 64" className="w-full h-full relative z-10 drop-shadow-md">
        {/* Daun kecil di atas kepala */}
        <g className={mood === "happy" ? "growie-leaf-fast" : "growie-leaf"}>
          <path d="M32 20 C32 9, 20 7, 17 15 C22 18, 28 20, 32 20 Z" fill="#6EE7B7" />
          <path d="M32 20 C32 9, 44 7, 47 15 C42 18, 36 20, 32 20 Z" fill="#34D399" />
        </g>

        {/* Kepala/tubuh bulat modern */}
        <circle cx="32" cy="37" r="19" fill="url(#growieGrad)" stroke="#A7F3D0" strokeWidth="1.2" strokeOpacity="0.4" />
        <defs>
          <radialGradient id="growieGrad" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#00C48C" />
            <stop offset="100%" stopColor="#006E4E" />
          </radialGradient>
        </defs>

        {/* Ekspresi mata */}
        {mood === "happy" ? (
          <g stroke="#041B14" strokeWidth="2.5" strokeLinecap="round" fill="none">
            <path d="M22 36 Q25 32 28 36" />
            <path d="M36 36 Q39 32 42 36" />
          </g>
        ) : (
          <g className="growie-blink">
            <circle cx="25" cy="36" r="2.6" fill="#041B14" />
            <circle cx="39" cy="36" r="2.6" fill="#041B14" />
            <circle cx="24" cy="35" r="0.9" fill="#ffffff" />
            <circle cx="38" cy="35" r="0.9" fill="#ffffff" />
          </g>
        )}

        {/* Senyum / mulut */}
        {mood === "thinking" ? (
          <circle cx="32" cy="43.5" r="2" fill="#041B14" />
        ) : mood === "happy" ? (
          <path d="M27 42 Q32 48 37 42" fill="none" stroke="#041B14" strokeWidth="2.4" strokeLinecap="round" />
        ) : (
          <path d="M28 42.5 Q32 45.5 36 42.5" fill="none" stroke="#041B14" strokeWidth="2" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
}

export default function GrowieWidget() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"pilih" | "tanya">("tanya");
  const [pick, setPick] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState<Mood>("idle");
  const [waUrl, setWaUrl] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setStatus("thinking");

    const cleanName = name.trim() || "GrowMates";
    const text = `Halo Grow Bareng, saya ${cleanName}.\n\nPertanyaan: ${question.trim()}`;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    setWaUrl(url);

    setTimeout(() => {
      setStatus("happy");
      window.open(url, "_blank", "noopener,noreferrer");
    }, 900);
  };

  const resetForm = () => {
    setQuestion("");
    setStatus("idle");
    setWaUrl("");
  };

  return (
    <>
      <style>{`
        @keyframes growieFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes growieJump {
          0%, 100% { transform: translateY(0px) scale(1); }
          30% { transform: translateY(-14px) scale(1.08); }
          55% { transform: translateY(-2px) scale(0.96); }
          75% { transform: translateY(-8px) scale(1.03); }
        }
        @keyframes growieThink {
          0%, 100% { transform: rotate(-6deg) translateY(0); }
          50% { transform: rotate(6deg) translateY(-4px); }
        }
        @keyframes growieLeaf {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(6deg); }
        }
        @keyframes growieBlink {
          0%, 46%, 50%, 100% { transform: scaleY(1); }
          48% { transform: scaleY(0.1); }
        }
        .growie-float { animation: growieFloat 3s ease-in-out infinite; }
        .growie-jump { animation: growieJump 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
        .growie-think { animation: growieThink 0.7s ease-in-out infinite; }
        .growie-leaf { transform-origin: 32px 20px; animation: growieLeaf 2.4s ease-in-out infinite; }
        .growie-leaf-fast { transform-origin: 32px 20px; animation: growieLeaf 0.5s ease-in-out infinite; }
        .growie-blink { transform-origin: 32px 36px; animation: growieBlink 4s infinite; }
      `}</style>

      {/* Tombol Melayang Growie */}
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setStatus("idle");
        }}
        style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 40 }}
        className="flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full bg-[#06291E]/95 border border-[#34D399]/50 hover:border-[#34D399] text-white text-xs font-bold shadow-xl shadow-black/40 backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
      >
        <GrowieAvatar mood="idle" size="sm" />
        <span className="whitespace-nowrap">Tanya Growie</span>
      </button>

      {/* Pop-up Growie */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="animate-modal-in bg-gradient-to-b from-[#0A3E2F] to-[#052118] border border-white/15 rounded-3xl p-6 max-w-sm w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Growie */}
            <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
              <GrowieAvatar mood={status} size="lg" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
                  Growie · Asisten Grow Bareng
                </p>
                <h3 className="text-base font-extrabold text-white leading-tight">
                  {status === "happy"
                    ? "Pesanmu sudah siap!"
                    : status === "thinking"
                    ? "Sebentar ya, lagi diteruskan..."
                    : "Ada yang bisa Growie bantu?"}
                </h3>
              </div>
            </div>

            {/* Tab Switcher */}
            <div className="mt-4 grid grid-cols-2 gap-1.5 bg-white/[0.06] p-1 rounded-full">
              <button
                type="button"
                onClick={() => setTab("tanya")}
                className={`py-1.5 rounded-full text-xs font-bold transition-colors ${
                  tab === "tanya"
                    ? "bg-[#00B37E] text-white"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Tanya Langsung
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab("pilih");
                  setPick(null);
                }}
                className={`py-1.5 rounded-full text-xs font-bold transition-colors ${
                  tab === "pilih"
                    ? "bg-[#00B37E] text-white"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Bantu Pilih
              </button>
            </div>

            {/* Konten Tab 1: Tanya Langsung */}
            {tab === "tanya" && (
              <div className="mt-4">
                {status === "thinking" ? (
                  <div className="py-8 text-center">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#34D399] animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-[#34D399] animate-bounce" style={{ animationDelay: "120ms" }} />
                      <span className="w-2 h-2 rounded-full bg-[#34D399] animate-bounce" style={{ animationDelay: "240ms" }} />
                    </div>
                    <p className="text-xs text-white/75 mt-3">
                      Menyiapkan pesanmu untuk tim kami...
                    </p>
                  </div>
                ) : status === "happy" ? (
                  <div className="bg-white/[0.08] border border-[#34D399]/40 rounded-2xl p-4 text-center">
                    <p className="text-sm font-extrabold text-white">
                      Akan langsung dijawab ya oleh tim kami.
                    </p>
                    <p className="text-xs text-white/75 mt-1.5 leading-relaxed">
                      Kalau WhatsApp belum terbuka otomatis, klik tombol di bawah ini ya, GrowMates.
                    </p>
                    <div className="mt-4 flex gap-2">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold text-center transition-colors"
                      >
                        Buka WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
                      >
                        Tanya Lagi
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSend} className="space-y-2.5">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Namamu (opsional)"
                      className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.07] border border-white/10 focus:border-[#34D399] outline-none text-xs text-white placeholder:text-white/40"
                    />
                    <textarea
                      rows={3}
                      required
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="Tulis pertanyaanmu di sini, nanti langsung diteruskan ke tim kami..."
                      className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.07] border border-white/10 focus:border-[#34D399] outline-none text-xs text-white placeholder:text-white/40 resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold transition-colors active:scale-95"
                    >
                      Kirim ke Tim
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Konten Tab 2: Bantu Pilih */}
            {tab === "pilih" && (
              <div className="mt-4">
                {pick === null ? (
                  <div className="space-y-2">
                    {HELPER_OPTIONS.map((opt, idx) => (
                      <button
                        key={opt.q}
                        type="button"
                        onClick={() => setPick(idx)}
                        className="w-full text-left px-4 py-3 rounded-2xl bg-white/[0.06] hover:bg-[#00B37E] border border-white/[0.06] text-xs font-semibold text-white transition-colors flex items-center justify-between gap-2"
                      >
                        <span>{opt.q}</span>
                        <span className="text-[#6EE7B7] font-bold">&rsaquo;</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white/[0.07] border border-[#34D399]/30 rounded-2xl p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
                      Rekomendasi untukmu
                    </p>
                    <h4 className="text-base font-extrabold text-white mt-1">
                      {HELPER_OPTIONS[pick].title}
                    </h4>
                    <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                      {HELPER_OPTIONS[pick].desc}
                    </p>
                    <div className="mt-4 flex gap-2">
                      {HELPER_OPTIONS[pick].external ? (
                        <a
                          href={HELPER_OPTIONS[pick].href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold text-center"
                        >
                          {HELPER_OPTIONS[pick].cta}
                        </a>
                      ) : (
                        <Link
                          href={HELPER_OPTIONS[pick].href}
                          onClick={() => setOpen(false)}
                          className="flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold text-center"
                        >
                          {HELPER_OPTIONS[pick].cta}
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => setPick(null)}
                        className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold"
                      >
                        Ulang
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-4 w-full py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white/80 transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </>
  );
}
