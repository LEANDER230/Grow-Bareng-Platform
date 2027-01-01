"use client";

import React, { useState, useEffect } from "react";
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
    note: "Cocok buat kamu yang ingin konsisten mulai dari 15 menit sehari.",
  },
  {
    q: "Ingin diskusi langsung dengan praktisi",
    title: "Belajar Bareng Talks #1 & #2",
    desc: "Sesi interaktif seputar kesehatan fisik, pikiran, dan kedewasaan emosional (28–29 Jan 2027).",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Amankan Slot",
    external: true,
    note: "Sesi dua arah, jadi kamu bebas tanya langsung.",
  },
  {
    q: "Ingin olahraga santai & perluas relasi",
    title: "Hours & Miles",
    desc: "Lari santai tanpa tekanan pace dan agenda bulanan Back to Nature bersama komunitas.",
    href: "/hours-and-miles",
    cta: "Buka Hours & Miles",
    external: false,
    note: "Ramah pemula, fokusnya gerak bareng & cari teman baru.",
  },
  {
    q: "Ingin berkontribusi di balik layar",
    title: "Volunteer Grow Bareng",
    desc: "Bergabung bersama 100+ alumni tim untuk merancang program dan event berdampak.",
    href: "/volunteer",
    cta: "Gabung Volunteer",
    external: false,
    note: "Pas buat nambah pengalaman organisasi & portofolio.",
  },
];

type Mood = "idle" | "thinking" | "happy";

function GrowieAvatar({ mood = "idle", size = "sm" }: { mood?: Mood; size?: "sm" | "lg" }) {
  const box = size === "lg" ? "w-16 h-16" : "w-10 h-10";
  const animClass =
    mood === "happy"
      ? "growie-jump"
      : mood === "thinking"
      ? "growie-think"
      : "growie-float";

  return (
    <div className={`${box} relative shrink-0 ${animClass}`}>
      {mood === "happy" && (
        <span className="absolute -inset-1 rounded-full bg-[#34D399]/35 blur-md animate-pulse" />
      )}
      <svg viewBox="0 0 80 80" className="w-full h-full relative z-10 drop-shadow-md">
        <defs>
          <linearGradient id="growieBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>

        {/* Tunas kecil di kepala (bukan daun kelapa) */}
        <g className={mood === "happy" ? "growie-leaf-fast" : "growie-leaf"}>
          <path d="M40 20 V11" stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="33" cy="11" rx="6" ry="3.5" transform="rotate(-22 33 11)" fill="#6EE7B7" />
          <ellipse cx="47" cy="11" rx="6" ry="3.5" transform="rotate(22 47 11)" fill="#34D399" />
        </g>

        {/* Tangan kiri & kanan */}
        <rect
          x="10"
          y="39"
          width="9"
          height="16"
          rx="4.5"
          fill="#059669"
          className={mood === "happy" ? "growie-wave-left" : ""}
        />
        <rect
          x="61"
          y="39"
          width="9"
          height="16"
          rx="4.5"
          fill="#059669"
          className={mood === "happy" ? "growie-wave-right" : ""}
        />

        {/* Badan capsule maskot */}
        <rect
          x="17"
          y="20"
          width="46"
          height="46"
          rx="18"
          fill="url(#growieBody)"
          stroke="#A7F3D0"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />

        {/* Wajah / visor krem lembut */}
        <rect x="24" y="29" width="32" height="24" rx="10" fill="#ECFDF5" />

        {/* Pipi merona */}
        <circle cx="29.5" cy="45.5" r="2.6" fill="#F9A8D4" fillOpacity="0.7" />
        <circle cx="50.5" cy="45.5" r="2.6" fill="#F9A8D4" fillOpacity="0.7" />

        {/* Mata */}
        {mood === "happy" ? (
          <g stroke="#064E3B" strokeWidth="2.6" strokeLinecap="round" fill="none">
            <path d="M30 40 Q33.5 35.5 37 40" />
            <path d="M43 40 Q46.5 35.5 50 40" />
          </g>
        ) : (
          <g className="growie-blink">
            <circle cx="33.5" cy="39.5" r="3" fill="#064E3B" />
            <circle cx="46.5" cy="39.5" r="3" fill="#064E3B" />
            <circle cx="32.5" cy="38.2" r="1" fill="#ffffff" />
            <circle cx="45.5" cy="38.2" r="1" fill="#ffffff" />
          </g>
        )}

        {/* Mulut */}
        {mood === "thinking" ? (
          <circle cx="40" cy="46.5" r="2" fill="#064E3B" />
        ) : mood === "happy" ? (
          <path d="M35.5 44.5 Q40 50.5 44.5 44.5" fill="none" stroke="#064E3B" strokeWidth="2.4" strokeLinecap="round" />
        ) : (
          <path d="M36.5 45.5 Q40 48.5 43.5 45.5" fill="none" stroke="#064E3B" strokeWidth="2" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
}

export default function GrowieWidget() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"pilih" | "tanya">("tanya");

  // State tab Bantu Pilih
  const [pick, setPick] = useState<number | null>(null);
  const [pickLoading, setPickLoading] = useState(false);

  // State tab Tanya Langsung
  const [name, setName] = useState("");
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState<Mood>("idle");
  const [waUrl, setWaUrl] = useState("");

  // Reset saat pindah tab
  useEffect(() => {
    setStatus("idle");
    setPickLoading(false);
  }, [tab]);

  const handleSelectProgram = (idx: number) => {
    setPick(idx);
    setPickLoading(true);
    setStatus("thinking");

    setTimeout(() => {
      setPickLoading(false);
      setStatus("happy");
    }, 850);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setStatus("thinking");

    const cleanName = name.trim();
    const sapaan = cleanName
      ? `Halo Kak, saya ${cleanName} (GrowMates).`
      : `Halo Kak, saya GrowMates.`;
    const text = `${sapaan}\n\nPertanyaan saya: ${question.trim()}`;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    setWaUrl(url);

    // Tahap 1: Animasi berpikir (1,1 detik) -> Tahap 2: Animasi happy & tampil pesan konfirmasi (1,8 detik) -> Baru buka WA
    setTimeout(() => {
      setStatus("happy");
      setTimeout(() => {
        window.open(url, "_blank", "noopener,noreferrer");
      }, 1800);
    }, 1100);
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
          30% { transform: translateY(-12px) scale(1.07); }
          55% { transform: translateY(-2px) scale(0.97); }
          75% { transform: translateY(-7px) scale(1.03); }
        }
        @keyframes growieThink {
          0%, 100% { transform: rotate(-6deg) translateY(0); }
          50% { transform: rotate(6deg) translateY(-3px); }
        }
        @keyframes growieLeaf {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(6deg); }
        }
        @keyframes growieWaveLeft {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(22deg); }
        }
        @keyframes growieWaveRight {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-22deg); }
        }
        @keyframes growieBlink {
          0%, 46%, 50%, 100% { transform: scaleY(1); }
          48% { transform: scaleY(0.1); }
        }
        @keyframes growieProgress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .growie-float { animation: growieFloat 3s ease-in-out infinite; }
        .growie-jump { animation: growieJump 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
        .growie-think { animation: growieThink 0.7s ease-in-out infinite; }
        .growie-leaf { transform-origin: 40px 20px; animation: growieLeaf 2.4s ease-in-out infinite; }
        .growie-leaf-fast { transform-origin: 40px 20px; animation: growieLeaf 0.45s ease-in-out infinite; }
        .growie-wave-left { transform-origin: 14.5px 41px; animation: growieWaveLeft 0.45s ease-in-out infinite; }
        .growie-wave-right { transform-origin: 65.5px 41px; animation: growieWaveRight 0.45s ease-in-out infinite; }
        .growie-blink { transform-origin: 40px 39.5px; animation: growieBlink 4s infinite; }
        .growie-progress { animation: growieProgress 1.8s linear forwards; }
      `}</style>

      {/* Tombol Floating */}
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

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="animate-modal-in bg-gradient-to-b from-[#0A3E2F] to-[#052118] border border-white/15 rounded-3xl p-6 max-w-sm w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Karakter */}
            <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
              <GrowieAvatar mood={status} size="lg" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
                  Growie · Grow Guide
                </p>
                <h3 className="text-base font-extrabold text-white leading-tight">
                  {tab === "pilih" && pickLoading
                    ? "Mencarikan ruang terbaik..."
                    : tab === "pilih" && pick !== null
                    ? "Ini rekomendasi pas buat kamu!"
                    : status === "happy"
                    ? "Oke! Pihak kami segera membalas"
                    : status === "thinking"
                    ? "Sebentar ya, Growie teruskan..."
                    : tab === "pilih"
                    ? "Bingung mau pilih yang mana?"
                    : "Halo GrowMates, ada yang bisa dibantu?"}
                </h3>
              </div>
            </div>

            {/* Switch Tab */}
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
                  setPickLoading(false);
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

            {/* TAB 1: TANYA LANGSUNG */}
            {tab === "tanya" && (
              <div className="mt-4">
                {status === "thinking" ? (
                  <div className="py-8 text-center animate-fade-up">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce" style={{ animationDelay: "120ms" }} />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce" style={{ animationDelay: "240ms" }} />
                    </div>
                    <p className="text-xs text-white/80 mt-3 font-medium">
                      Menyiapkan pesanmu untuk tim Grow Bareng...
                    </p>
                  </div>
                ) : status === "happy" ? (
                  <div className="bg-white/[0.08] border border-[#34D399]/40 rounded-2xl p-4 text-center animate-pop-in">
                    <p className="text-sm font-extrabold text-white">
                      Pesanmu diterima, tim kami akan segera membalas ya!
                    </p>
                    <p className="text-xs text-white/75 mt-1.5 leading-relaxed">
                      Membuka WhatsApp dalam sekejap...
                    </p>
                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mt-3">
                      <div className="h-full bg-[#34D399] growie-progress rounded-full" />
                    </div>
                    <div className="mt-4 flex gap-2">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold text-center transition-colors"
                      >
                        Buka WA Sekarang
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
                      placeholder="Nama panggilanmu (opsional)"
                      className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.07] border border-white/10 focus:border-[#34D399] outline-none text-xs text-white placeholder:text-white/40"
                    />
                    <textarea
                      rows={3}
                      required
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="Tulis pertanyaanmu di sini, nanti langsung dikirim sebagai: Halo Kak, saya GrowMates..."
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

            {/* TAB 2: BANTU PILIH */}
            {tab === "pilih" && (
              <div className="mt-4">
                {pick === null ? (
                  <div className="space-y-2">
                    <p className="text-[11px] text-white/70 mb-2">
                      Pilih tujuanmu sekarang, biar Growie carikan program paling pas:
                    </p>
                    {HELPER_OPTIONS.map((opt, idx) => (
                      <button
                        key={opt.q}
                        type="button"
                        onClick={() => handleSelectProgram(idx)}
                        className="w-full text-left px-4 py-3 rounded-2xl bg-white/[0.06] hover:bg-[#00B37E] border border-white/[0.06] text-xs font-semibold text-white transition-all hover:translate-x-0.5 flex items-center justify-between gap-2"
                      >
                        <span>{opt.q}</span>
                        <span className="text-[#6EE7B7] font-bold">&rsaquo;</span>
                      </button>
                    ))}
                  </div>
                ) : pickLoading ? (
                  <div className="py-8 text-center animate-fade-up">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce" style={{ animationDelay: "120ms" }} />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce" style={{ animationDelay: "240ms" }} />
                    </div>
                    <p className="text-xs text-white/80 mt-3 font-medium">
                      Mencocokkan program yang paling pas untukmu...
                    </p>
                  </div>
                ) : (
                  <div className="bg-white/[0.08] border border-[#34D399]/35 rounded-2xl p-4 animate-pop-in">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
                      Rekomendasi Growie
                    </p>
                    <h4 className="text-base font-extrabold text-white mt-1">
                      {HELPER_OPTIONS[pick].title}
                    </h4>
                    <p className="text-xs text-white/85 mt-1.5 leading-relaxed">
                      {HELPER_OPTIONS[pick].desc}
                    </p>
                    <p className="text-[11px] text-[#6EE7B7] mt-2.5 pt-2.5 border-t border-white/10">
                      {HELPER_OPTIONS[pick].note}
                    </p>
                    <div className="mt-4 flex gap-2">
                      {HELPER_OPTIONS[pick].external ? (
                        <a
                          href={HELPER_OPTIONS[pick].href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold text-center transition-colors"
                        >
                          {HELPER_OPTIONS[pick].cta}
                        </a>
                      ) : (
                        <Link
                          href={HELPER_OPTIONS[pick].href}
                          onClick={() => setOpen(false)}
                          className="flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold text-center transition-colors"
                        >
                          {HELPER_OPTIONS[pick].cta}
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setPick(null);
                          setStatus("idle");
                        }}
                        className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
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
