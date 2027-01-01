"use client";

import React, { useState, useEffect, useCallback } from "react";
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

function GrowieAvatar({
  mood = "idle",
  size = "sm",
  withSign = false,
}: {
  mood?: Mood;
  size?: "sm" | "lg";
  withSign?: boolean;
}) {
  const box = size === "lg" ? "w-20 h-20" : "w-11 h-11";
  const animClass =
    mood === "happy"
      ? "growie-jump"
      : mood === "thinking"
      ? "growie-think"
      : "growie-float";

  return (
    <div
      className={`${box} relative shrink-0 flex items-center justify-center transition-transform duration-500 ease-out`}
    >
      <div
        className={`w-full h-full relative z-10 ${animClass}`}
        style={{ transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <svg viewBox="0 0 96 96" className="w-full h-full drop-shadow-md overflow-visible">
          <defs>
            <linearGradient id="growieBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>

          {/* Soft glow saat happy */}
          {mood === "happy" && (
            <circle
              cx="48"
              cy="48"
              r="34"
              fill="#34D399"
              opacity="0.18"
              className="growie-glow-pulse"
            />
          )}

          {/* Tunas simetris di kepala */}
          <g className={mood === "happy" ? "growie-leaf-happy" : "growie-leaf-idle"}>
            <path
              d="M48 22 V12"
              stroke="#34D399"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <ellipse
              cx="40"
              cy="12"
              rx="6.5"
              ry="3.6"
              transform="rotate(-20 40 12)"
              fill="#6EE7B7"
            />
            <ellipse
              cx="56"
              cy="12"
              rx="6.5"
              ry="3.6"
              transform="rotate(20 56 12)"
              fill="#34D399"
            />
          </g>

          {/* Badan capsule simetris */}
          <rect
            x="22"
            y="22"
            width="52"
            height="48"
            rx="20"
            fill="url(#growieBodyGrad)"
            stroke="#A7F3D0"
            strokeWidth="1.6"
            strokeOpacity="0.45"
          />

          {/* Wajah visor krem lembut */}
          <rect x="30" y="31" width="36" height="24" rx="10" fill="#ECFDF5" />

          {/* Pipi merona */}
          <circle cx="36" cy="48" r="2.6" fill="#F9A8D4" fillOpacity="0.7" />
          <circle cx="60" cy="48" r="2.6" fill="#F9A8D4" fillOpacity="0.7" />

          {/* Mata */}
          {mood === "happy" ? (
            <g stroke="#064E3B" strokeWidth="2.6" strokeLinecap="round" fill="none">
              <path d="M36 42 Q40 37.5 44 42" />
              <path d="M52 42 Q56 37.5 60 42" />
            </g>
          ) : (
            <g className="growie-blink">
              <circle cx="40" cy="41.5" r="3" fill="#064E3B" />
              <circle cx="56" cy="41.5" r="3" fill="#064E3B" />
              <circle cx="39" cy="40.2" r="1" fill="#ffffff" />
              <circle cx="55" cy="40.2" r="1" fill="#ffffff" />
            </g>
          )}

          {/* Mulut */}
          {mood === "thinking" ? (
            <circle cx="48" cy="48.5" r="2" fill="#064E3B" />
          ) : mood === "happy" ? (
            <path
              d="M43 46.5 Q48 52.5 53 46.5"
              fill="none"
              stroke="#064E3B"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M44 47.5 Q48 50.5 52 47.5"
              fill="none"
              stroke="#064E3B"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}

          {/* Kertas / Papan yang dipegang Growie (simetris di depan dada) */}
          {withSign ? (
            <g className="growie-sign">
              <rect
                x="21"
                y="60"
                width="54"
                height="24"
                rx="6"
                fill="#FFFBEB"
                stroke="#FDE68A"
                strokeWidth="1.5"
              />
              <text
                x="48"
                y="75.5"
                textAnchor="middle"
                fill="#065F46"
                fontSize="10"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
              >
                GROWIE
              </text>
              {/* Dua tangan kecil memegang sisi kertas */}
              <rect x="16" y="64" width="9" height="10" rx="4.5" fill="#059669" />
              <rect x="71" y="64" width="9" height="10" rx="4.5" fill="#059669" />
            </g>
          ) : (
            <>
              <rect
                x="13"
                y="43"
                width="9"
                height="16"
                rx="4.5"
                fill="#059669"
                className={mood === "happy" ? "growie-wave-left" : ""}
              />
              <rect
                x="74"
                y="43"
                width="9"
                height="16"
                rx="4.5"
                fill="#059669"
                className={mood === "happy" ? "growie-wave-right" : ""}
              />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}

export default function GrowieWidget() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [tab, setTab] = useState<"pilih" | "tanya">("tanya");

  // State tab Bantu Pilih
  const [pick, setPick] = useState<number | null>(null);
  const [pickLoading, setPickLoading] = useState(false);

  // State tab Tanya Langsung
  const [name, setName] = useState("");
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState<Mood>("idle");
  const [waUrl, setWaUrl] = useState("");

  // Smooth close dengan jeda animasi keluar
  const handleClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setStatus("idle");
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
      setPickLoading(false);
    }, 240);
  }, [closing]);

  // Reset mood secara halus saat pindah tab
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

    setTimeout(() => {
      setStatus("happy");
      setTimeout(() => {
        window.open(url, "_blank", "noopener,noreferrer");
      }, 1800);
    }, 1100);
  };

  const resetForm = () => {
    setStatus("idle");
    setTimeout(() => {
      setQuestion("");
      setWaUrl("");
    }, 150);
  };

  const resetPick = () => {
    setStatus("idle");
    setTimeout(() => {
      setPick(null);
      setPickLoading(false);
    }, 150);
  };

  return (
    <>
      <style>{`
        @keyframes growieFloatSmooth {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes growieJumpSmooth {
          0%, 100% { transform: translateY(0px) scale(1); }
          35% { transform: translateY(-10px) scale(1.04); }
          60% { transform: translateY(-2px) scale(0.99); }
          80% { transform: translateY(-5px) scale(1.01); }
        }
        @keyframes growieThinkSmooth {
          0%, 100% { transform: rotate(-4deg) translateY(0px); }
          50% { transform: rotate(4deg) translateY(-2px); }
        }
        @keyframes growieLeafIdle {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
        }
        @keyframes growieLeafHappy {
          0%, 100% { transform: rotate(-9deg); }
          50% { transform: rotate(9deg); }
        }
        @keyframes growieWaveL {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(18deg); }
        }
        @keyframes growieWaveR {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-18deg); }
        }
        @keyframes growieBlinkSmooth {
          0%, 46%, 50%, 100% { transform: scaleY(1); }
          48% { transform: scaleY(0.1); }
        }
        @keyframes growieGlowPulse {
          0%, 100% { opacity: 0.14; transform: scale(0.95); }
          50% { opacity: 0.28; transform: scale(1.08); }
        }
        @keyframes growieModalIn {
          0% { opacity: 0; transform: translateY(18px) scale(0.94); }
          100% { opacity: 1; transform: translateY(0px) scale(1); }
        }
        @keyframes growieModalOut {
          0% { opacity: 1; transform: translateY(0px) scale(1); }
          100% { opacity: 0; transform: translateY(14px) scale(0.95); }
        }
        @keyframes growieBackdropIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes growieBackdropOut {
          0% { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes growieProgressBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }

        .growie-float { animation: growieFloatSmooth 3.2s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
        .growie-jump { animation: growieJumpSmooth 1.05s cubic-bezier(0.37, 0, 0.63, 1) infinite; }
        .growie-think { animation: growieThinkSmooth 1.1s cubic-bezier(0.45, 0, 0.55, 1) infinite; }

        .growie-leaf-idle { transform-box: fill-box; transform-origin: center bottom; animation: growieLeafIdle 2.8s ease-in-out infinite; }
        .growie-leaf-happy { transform-box: fill-box; transform-origin: center bottom; animation: growieLeafHappy 0.55s ease-in-out infinite; }
        .growie-wave-left { transform-box: fill-box; transform-origin: center top; animation: growieWaveL 0.55s ease-in-out infinite; }
        .growie-wave-right { transform-box: fill-box; transform-origin: center top; animation: growieWaveR 0.55s ease-in-out infinite; }
        .growie-blink { transform-box: fill-box; transform-origin: center; animation: growieBlinkSmooth 4.2s infinite; }
        .growie-glow-pulse { transform-box: fill-box; transform-origin: center; animation: growieGlowPulse 1.6s ease-in-out infinite; }

        .growie-modal-in { animation: growieModalIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .growie-modal-out { animation: growieModalOut 0.24s cubic-bezier(0.4, 0, 1, 1) forwards; }
        .growie-backdrop-in { animation: growieBackdropIn 0.25s ease-out forwards; }
        .growie-backdrop-out { animation: growieBackdropOut 0.24s ease-in forwards; }
        .growie-progress { animation: growieProgressBar 1.8s linear forwards; }
      `}</style>

      {/* Tombol Floating: Growie Simetris Megang Kertas */}
      <button
        type="button"
        onClick={() => {
          setClosing(false);
          setOpen(true);
          setStatus("idle");
        }}
        style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 40 }}
        className="flex items-center gap-2.5 pl-2.5 pr-4 py-1.5 rounded-full bg-[#06291E]/95 border border-[#34D399]/50 hover:border-[#34D399] text-white text-xs font-bold shadow-xl shadow-black/40 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95"
      >
        <GrowieAvatar mood="idle" size="sm" withSign />
        <span className="whitespace-nowrap">Tanya Growie</span>
      </button>

      {/* Modal dengan Transisi Buka & Tutup Halus */}
      {open && (
        <div
          className={`fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 ${
            closing ? "growie-backdrop-out" : "growie-backdrop-in"
          }`}
          onClick={handleClose}
        >
          <div
            className={`bg-gradient-to-b from-[#0A3E2F] to-[#052118] border border-white/15 rounded-3xl p-6 max-w-sm w-full shadow-2xl ${
              closing ? "growie-modal-out" : "growie-modal-in"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Karakter */}
            <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
              <GrowieAvatar mood={status} size="lg" withSign={status === "idle"} />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
                  Growie · Grow Guide
                </p>
                <h3 className="text-base font-extrabold text-white leading-tight transition-opacity duration-300">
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
                className={`py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                  tab === "tanya"
                    ? "bg-[#00B37E] text-white shadow-sm"
                    : "text-white/65 hover:text-white"
                }`}
              >
                Tanya Langsung
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab("pilih");
                  resetPick();
                }}
                className={`py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                  tab === "pilih"
                    ? "bg-[#00B37E] text-white shadow-sm"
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
                  <div className="py-8 text-center growie-modal-in">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce" />
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce"
                        style={{ animationDelay: "120ms" }}
                      />
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce"
                        style={{ animationDelay: "240ms" }}
                      />
                    </div>
                    <p className="text-xs text-white/80 mt-3 font-medium">
                      Menyiapkan pesanmu untuk tim Grow Bareng...
                    </p>
                  </div>
                ) : status === "happy" ? (
                  <div className="bg-white/[0.08] border border-[#34D399]/40 rounded-2xl p-4 text-center growie-modal-in">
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
                  <form onSubmit={handleSend} className="space-y-2.5 growie-modal-in">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama panggilanmu (opsional)"
                      className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.07] border border-white/10 focus:border-[#34D399] outline-none text-xs text-white placeholder:text-white/40 transition-colors"
                    />
                    <textarea
                      rows={3}
                      required
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="Tulis pertanyaanmu di sini, nanti langsung dikirim sebagai: Halo Kak, saya GrowMates..."
                      className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.07] border border-white/10 focus:border-[#34D399] outline-none text-xs text-white placeholder:text-white/40 resize-none transition-colors"
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold transition-all active:scale-95"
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
                  <div className="space-y-2 growie-modal-in">
                    <p className="text-[11px] text-white/70 mb-2">
                      Pilih tujuanmu sekarang, biar Growie carikan program paling pas:
                    </p>
                    {HELPER_OPTIONS.map((opt, idx) => (
                      <button
                        key={opt.q}
                        type="button"
                        onClick={() => handleSelectProgram(idx)}
                        className="w-full text-left px-4 py-3 rounded-2xl bg-white/[0.06] hover:bg-[#00B37E] border border-white/[0.06] text-xs font-semibold text-white transition-all duration-200 hover:translate-x-0.5 flex items-center justify-between gap-2"
                      >
                        <span>{opt.q}</span>
                        <span className="text-[#6EE7B7] font-bold">&rsaquo;</span>
                      </button>
                    ))}
                  </div>
                ) : pickLoading ? (
                  <div className="py-8 text-center growie-modal-in">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce" />
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce"
                        style={{ animationDelay: "120ms" }}
                      />
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-bounce"
                        style={{ animationDelay: "240ms" }}
                      />
                    </div>
                    <p className="text-xs text-white/80 mt-3 font-medium">
                      Mencocokkan program yang paling pas untukmu...
                    </p>
                  </div>
                ) : (
                  <div className="bg-white/[0.08] border border-[#34D399]/35 rounded-2xl p-4 growie-modal-in">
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
                          onClick={handleClose}
                          className="flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold text-center transition-colors"
                        >
                          {HELPER_OPTIONS[pick].cta}
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={resetPick}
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
              onClick={handleClose}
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
