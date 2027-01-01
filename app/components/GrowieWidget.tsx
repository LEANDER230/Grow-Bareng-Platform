"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";

const WA_NUMBER = "6285694057352";

type Activity = "none" | "reading" | "talking" | "running" | "volunteer";
type Mood = "idle" | "thinking" | "happy" | "settling";

const HELPER_OPTIONS: {
  q: string;
  title: string;
  desc: string;
  href: string;
  cta: string;
  external: boolean;
  note: string;
  activity: Activity;
  growieLine: string;
}[] = [
  {
    q: "Ingin rutin membaca & kurangi screen time",
    title: "30 Day Challenge / Digital Detox",
    desc: "Bangun kebiasaan baca jam 05:00 WIB lewat Zoom atau rehat santai di taman bareng sesama GrowMates.",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Daftar Baca Bareng",
    external: true,
    note: "Cocok buat kamu yang ingin konsisten mulai dari 15 menit sehari.",
    activity: "reading",
    growieLine: "Asyik! Yuk baca bareng Growie~",
  },
  {
    q: "Ingin diskusi langsung dengan praktisi",
    title: "Belajar Bareng Talks #1 & #2",
    desc: "Sesi interaktif seputar kesehatan fisik, pikiran, dan kedewasaan emosional (28–29 Jan 2027).",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Amankan Slot",
    external: true,
    note: "Sesi dua arah, jadi kamu bebas tanya langsung.",
    activity: "talking",
    growieLine: "Seru nih! Siap ngobrol bareng praktisi?",
  },
  {
    q: "Ingin olahraga santai & perluas relasi",
    title: "Hours & Miles",
    desc: "Lari santai tanpa tekanan pace dan agenda bulanan Back to Nature bersama komunitas.",
    href: "/hours-and-miles",
    cta: "Buka Hours & Miles",
    external: false,
    note: "Ramah pemula, fokusnya gerak bareng & cari teman baru.",
    activity: "running",
    growieLine: "Gas lari santai bareng teman baru!",
  },
  {
    q: "Ingin berkontribusi di balik layar",
    title: "Volunteer Grow Bareng",
    desc: "Bergabung bersama 100+ alumni tim untuk merancang program dan event berdampak.",
    href: "/volunteer",
    cta: "Gabung Volunteer",
    external: false,
    note: "Pas buat nambah pengalaman organisasi & portofolio.",
    activity: "volunteer",
    growieLine: "Keren! Yuk bikin dampak bareng!",
  },
];

function GrowieAvatar({
  mood = "idle",
  activity = "none",
  size = "sm",
}: {
  mood?: Mood;
  activity?: Activity;
  size?: "sm" | "lg";
}) {
  const box = size === "lg" ? "w-20 h-20" : "w-14 h-14";
  const animClass =
    activity === "running"
      ? "growie-run"
      : mood === "happy"
      ? "growie-jump"
      : mood === "thinking"
      ? "growie-think"
      : mood === "settling"
      ? "growie-settle"
      : "growie-dance";

  return (
    <div
      className={`${box} relative shrink-0 flex items-center justify-center`}
      style={{ transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)" }}
    >
      <div className={`w-full h-full relative z-10 ${animClass}`}>
        <svg viewBox="0 0 96 96" className="w-full h-full drop-shadow-md overflow-visible">
          <defs>
            <linearGradient id="growieBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>

          {/* Soft glow & sparkle meriah saat happy / punya aktivitas */}
          {(mood === "happy" || activity !== "none") && (
            <g className="growie-sparkle">
              <circle cx="48" cy="48" r="35" fill="#34D399" opacity="0.16" />
              <path
                d="M16 20 L18 14 L20 20 L26 22 L20 24 L18 30 L16 24 L10 22 Z"
                fill="#FDE68A"
              />
              <path
                d="M80 18 L81.5 13 L83 18 L88 19.5 L83 21 L81.5 26 L80 21 L75 19.5 Z"
                fill="#6EE7B7"
              />
              <circle cx="84" cy="64" r="2.5" fill="#FDE68A" />
              <circle cx="12" cy="60" r="2" fill="#A7F3D0" />
            </g>
          )}

          {/* Speed lines khusus aktivitas lari (Hours & Miles) */}
          {activity === "running" && (
            <g stroke="#6EE7B7" strokeWidth="2.5" strokeLinecap="round" className="growie-speed">
              <line x1="2" y1="36" x2="12" y2="36" />
              <line x1="0" y1="48" x2="10" y2="48" />
              <line x1="4" y1="60" x2="12" y2="60" />
            </g>
          )}

          {/* Tunas simetris di kepala */}
          <g className={mood === "happy" || activity !== "none" ? "growie-leaf-happy" : "growie-leaf-idle"}>
            <path d="M48 22 V12" stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="40" cy="12" rx="6.5" ry="3.6" transform="rotate(-20 40 12)" fill="#6EE7B7" />
            <ellipse cx="56" cy="12" rx="6.5" ry="3.6" transform="rotate(20 56 12)" fill="#34D399" />
          </g>

          {/* Tangan kiri & kanan */}
          <rect
            x="13"
            y="43"
            width="9"
            height="16"
            rx="4.5"
            fill="#059669"
            className={
              activity === "running"
                ? "growie-arm-run-l"
                : mood === "happy"
                ? "growie-wave-left"
                : "growie-arm-idle-l"
            }
          />
          <rect
            x="74"
            y="43"
            width="9"
            height="16"
            rx="4.5"
            fill="#059669"
            className={
              activity === "running"
                ? "growie-arm-run-r"
                : mood === "happy" || activity === "talking"
                ? "growie-wave-right"
                : "growie-arm-idle-r"
            }
          />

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
          {mood === "happy" || activity === "volunteer" ? (
            <g stroke="#064E3B" strokeWidth="2.6" strokeLinecap="round" fill="none">
              <path d="M36 42 Q40 37.5 44 42" />
              <path d="M52 42 Q56 37.5 60 42" />
            </g>
          ) : activity === "reading" ? (
            <g fill="#064E3B">
              <circle cx="40" cy="43.5" r="2.8" />
              <circle cx="56" cy="43.5" r="2.8" />
              <circle cx="39.2" cy="42.5" r="0.9" fill="#ffffff" />
              <circle cx="55.2" cy="42.5" r="0.9" fill="#ffffff" />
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
          ) : mood === "happy" || activity !== "none" ? (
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

          {/* PROPERTI AKTIVITAS */}
          {/* 1. Baca Buku (Baca Bareng Club) */}
          {activity === "reading" && (
            <g className="growie-prop-in">
              <path
                d="M27 58 C34 55, 42 56, 48 60 C54 56, 62 55, 69 58 L69 78 C62 75, 54 76, 48 80 C42 76, 34 75, 27 78 Z"
                fill="#FFFBEB"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <line x1="48" y1="60" x2="48" y2="80" stroke="#F59E0B" strokeWidth="2" />
              <line x1="33" y1="64" x2="43" y2="65" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="33" y1="69" x2="42" y2="70" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="53" y1="65" x2="63" y2="64" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="54" y1="70" x2="63" y2="69" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          )}

          {/* 2. Pegang Mic (Belajar Bareng Talks) */}
          {activity === "talking" && (
            <g className="growie-prop-in">
              <rect x="65" y="49" width="6" height="17" rx="3" fill="#374151" transform="rotate(-22 68 57)" />
              <circle cx="64" cy="46" r="6" fill="#FDE68A" stroke="#064E3B" strokeWidth="1.5" />
              <path d="M72 40 Q76 44 72 48" fill="none" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" className="growie-glow-pulse" />
            </g>
          )}

          {/* 3. Hati / Semangat (Volunteer) */}
          {activity === "volunteer" && (
            <g className="growie-prop-in">
              <path
                d="M48 77 C48 77, 34 68, 34 59 C34 54, 38 51, 42 51 C45 51, 47 53, 48 55 C49 53, 51 51, 54 51 C58 51, 62 54, 62 59 C62 68, 48 77, 48 77 Z"
                fill="#FB7185"
                stroke="#FFE4E6"
                strokeWidth="1.8"
                className="growie-heart-beat"
              />
            </g>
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

  const [pick, setPick] = useState<number | null>(null);
  const [pickLoading, setPickLoading] = useState(false);

  const [name, setName] = useState("");
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState<Mood>("idle");
  const [waUrl, setWaUrl] = useState("");

  const activeActivity: Activity =
    tab === "pilih" && !pickLoading && pick !== null
      ? HELPER_OPTIONS[pick].activity
      : "none";

  const smoothToIdle = useCallback((onDone?: () => void) => {
    setStatus((prev) => (prev === "idle" ? "idle" : "settling"));
    setTimeout(() => {
      setStatus("idle");
      if (onDone) onDone();
    }, 320);
  }, []);

  const handleClose = useCallback(() => {
    if (closing) return;
    setStatus((prev) => (prev === "idle" ? "idle" : "settling"));
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
      setPickLoading(false);
      setStatus("idle");
    }, 360);
  }, [closing]);

  useEffect(() => {
    smoothToIdle(() => {
      setPickLoading(false);
    });
  }, [tab, smoothToIdle]);

  const handleSelectProgram = (idx: number) => {
    setPick(idx);
    setPickLoading(true);
    setStatus("thinking");

    setTimeout(() => {
      setPickLoading(false);
      setStatus("happy");
    }, 800);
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
    smoothToIdle(() => {
      setQuestion("");
      setWaUrl("");
    });
  };

  const resetPick = () => {
    smoothToIdle(() => {
      setPick(null);
      setPickLoading(false);
    });
  };

  return (
    <>
      <style>{`
        /* Idle: Growie joget/goyang ceria, nggak diam aja */
        @keyframes growieDance {
          0%, 100% { transform: translateY(0px) rotate(-3deg); }
          25% { transform: translateY(-4px) rotate(2deg); }
          50% { transform: translateY(-1px) rotate(3.5deg); }
          75% { transform: translateY(-5px) rotate(-2deg); }
        }
        @keyframes growieJumpSmooth {
          0%, 100% { transform: translateY(0px) scale(1); }
          35% { transform: translateY(-10px) scale(1.05); }
          60% { transform: translateY(-2px) scale(0.98); }
          80% { transform: translateY(-5px) scale(1.02); }
        }
        @keyframes growieRun {
          0%, 100% { transform: translateY(0px) rotate(6deg); }
          50% { transform: translateY(-6px) rotate(10deg); }
        }
        @keyframes growieThinkSmooth {
          0%, 100% { transform: rotate(-5deg) translateY(0px); }
          50% { transform: rotate(5deg) translateY(-3px); }
        }
        @keyframes growieSettleSmooth {
          0% { transform: translateY(-4px) scale(1.02) rotate(0deg); }
          60% { transform: translateY(1px) scale(0.98) rotate(0deg); }
          100% { transform: translateY(0px) scale(1) rotate(0deg); }
        }
        @keyframes growieLeafIdle {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(6deg); }
        }
        @keyframes growieLeafHappy {
          0%, 100% { transform: rotate(-12deg); }
          50% { transform: rotate(12deg); }
        }
        @keyframes growieWaveL {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(24deg); }
        }
        @keyframes growieWaveR {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-24deg); }
        }
        @keyframes growieArmIdleL {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(10deg); }
        }
        @keyframes growieArmIdleR {
          0%, 100% { transform: rotate(6deg); }
          50% { transform: rotate(-10deg); }
        }
        @keyframes growieArmRunL {
          0%, 100% { transform: rotate(-30deg); }
          50% { transform: rotate(25deg); }
        }
        @keyframes growieArmRunR {
          0%, 100% { transform: rotate(25deg); }
          50% { transform: rotate(-30deg); }
        }
        @keyframes growieBlinkSmooth {
          0%, 46%, 50%, 100% { transform: scaleY(1); }
          48% { transform: scaleY(0.1); }
        }
        @keyframes growieSparkle {
          0%, 100% { opacity: 0.7; transform: scale(0.96); }
          50% { opacity: 1; transform: scale(1.06); }
        }
        @keyframes growiePropIn {
          0% { opacity: 0; transform: scale(0.6) translateY(8px); }
          100% { opacity: 1; transform: scale(1) translateY(0px); }
        }
        @keyframes growieHeartBeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.12); }
        }
        @keyframes growieSpeed {
          0%, 100% { opacity: 0.4; transform: translateX(0); }
          50% { opacity: 1; transform: translateX(-4px); }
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

        .growie-dance { animation: growieDance 2.6s ease-in-out infinite; }
        .growie-jump { animation: growieJumpSmooth 1.05s cubic-bezier(0.37, 0, 0.63, 1) infinite; }
        .growie-run { animation: growieRun 0.45s ease-in-out infinite; }
        .growie-think { animation: growieThinkSmooth 1.05s ease-in-out infinite; }
        .growie-settle { animation: growieSettleSmooth 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

        .growie-leaf-idle { transform-box: fill-box; transform-origin: center bottom; animation: growieLeafIdle 2s ease-in-out infinite; }
        .growie-leaf-happy { transform-box: fill-box; transform-origin: center bottom; animation: growieLeafHappy 0.5s ease-in-out infinite; }
        .growie-wave-left { transform-box: fill-box; transform-origin: center top; animation: growieWaveL 0.55s ease-in-out infinite; }
        .growie-wave-right { transform-box: fill-box; transform-origin: center top; animation: growieWaveR 0.55s ease-in-out infinite; }
        .growie-arm-idle-l { transform-box: fill-box; transform-origin: center top; animation: growieArmIdleL 2.2s ease-in-out infinite; }
        .growie-arm-idle-r { transform-box: fill-box; transform-origin: center top; animation: growieArmIdleR 2.2s ease-in-out infinite; }
        .growie-arm-run-l { transform-box: fill-box; transform-origin: center top; animation: growieArmRunL 0.45s ease-in-out infinite; }
        .growie-arm-run-r { transform-box: fill-box; transform-origin: center top; animation: growieArmRunR 0.45s ease-in-out infinite; }
        .growie-blink { transform-box: fill-box; transform-origin: center; animation: growieBlinkSmooth 4s infinite; }
        .growie-sparkle { transform-box: fill-box; transform-origin: center; animation: growieSparkle 1.4s ease-in-out infinite; }
        .growie-prop-in { transform-box: fill-box; transform-origin: center; animation: growiePropIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .growie-heart-beat { transform-box: fill-box; transform-origin: center; animation: growieHeartBeat 0.9s ease-in-out infinite; }
        .growie-speed { animation: growieSpeed 0.4s linear infinite; }

        .growie-modal-in { animation: growieModalIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .growie-modal-out { animation: growieModalOut 0.3s cubic-bezier(0.4, 0, 1, 1) forwards; }
        .growie-backdrop-in { animation: growieBackdropIn 0.25s ease-out forwards; }
        .growie-backdrop-out { animation: growieBackdropOut 0.3s ease-in forwards; }
        .growie-progress { animation: growieProgressBar 1.8s linear forwards; }
      `}</style>

      {/* Tombol Floating: Balon Chat Rapi + Growie Joget Tanpa Background */}
      <button
        type="button"
        onClick={() => {
          setClosing(false);
          setOpen(true);
          setStatus("idle");
        }}
        style={{ position: "fixed", bottom: "16px", right: "18px", zIndex: 40 }}
        className="group flex flex-col items-end gap-0.5 transition-transform duration-300 ease-out hover:-translate-y-1 active:scale-95"
      >
        {/* Balon chat rapi di atas Growie (tidak ketiban/rusak ke kiri) */}
        <div className="relative mr-3 bg-[#ECFDF5] text-[#064E3B] px-3 py-1 rounded-full shadow-lg shadow-black/25">
          <span className="text-[11px] font-extrabold whitespace-nowrap tracking-tight">
            Tanya Growie
          </span>
          {/* Ekor balon chat mulus pakai SVG segitiga */}
          <svg
            width="10"
            height="6"
            viewBox="0 0 10 6"
            className="absolute right-3 -bottom-[5px] text-[#ECFDF5]"
            aria-hidden="true"
          >
            <path d="M0 0 L10 0 L6 6 Z" fill="currentColor" />
          </svg>
        </div>

        {/* Maskot Growie langsung menyatu dengan background & terus bergoyang ceria */}
        <GrowieAvatar mood="idle" size="sm" />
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
            {/* Header Karakter + Sapaan Natural */}
            <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
              <GrowieAvatar mood={status} activity={activeActivity} size="lg" />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold text-[#6EE7B7]">
                  Hai, aku Growie!
                </p>
                <h3 className="text-sm font-extrabold text-white leading-snug mt-0.5 transition-opacity duration-300">
                  {tab === "pilih" && pickLoading
                    ? "Sebentar ya, lagi dicocokin..."
                    : tab === "pilih" && pick !== null
                    ? HELPER_OPTIONS[pick].growieLine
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
