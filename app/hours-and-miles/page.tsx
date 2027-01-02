"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { HoursAndMilesLogo } from "../components/Navbar";
import { fileToPayload, submitToSheet } from "../lib/submitRegistration";

const CP_FIKRI_WA = "6289638689825";
const WA_GROUP_URL = "https://bit.ly/hoursnmiles";

type HmEvent = {
  id: string;
  title: string;
  date: string;
  isOpen: boolean;
  price: string;
};

const EVENT_LIST: HmEvent[] = [
  {
    id: "kawah-ratu",
    title: "Back to Nature: Explore Kawah Ratu",
    date: "Sabtu, 9 Januari 2027",
    isOpen: true,
    price: "Rp190.000",
  },
  {
    id: "running-weekly",
    title: "Running & Networking (Mingguan)",
    date: "Segera diumumkan",
    isOpen: false,
    price: "-",
  },
  {
    id: "sari-ater",
    title: "Back to Nature: Sari Ater Hot Spring",
    date: "Segera diumumkan",
    isOpen: false,
    price: "-",
  },
];

const BENEFITS = [
  { label: "Transport Pulang Pergi", icon: "bus" },
  { label: "Tiket Masuk Kawah Ratu", icon: "ticket" },
  { label: "Sunscreen Somethinc", icon: "sun" },
  { label: "Snack & Air Mineral", icon: "drink" },
  { label: "Dokumentasi", icon: "camera" },
];

const STARTER_PACK = [
  "Botol Minum",
  "Sepatu Hiking",
  "Baju Ganti",
  "Obat Pribadi",
  "Jas Hujan",
  "Tas / Daypack",
];

const RUNDOWN = [
  { time: "06.30 - 07.00", activity: "Meeting Point Alun-alun Bogor Gate 8 Shelter Grab" },
  { time: "07.00 - 09.00", activity: "Perjalanan Menuju Destinasi" },
  { time: "09.00 - 09.15", activity: "Sampai di Basecamp" },
  { time: "09.15 - 10.00", activity: "Mulai Tracking menuju Kawah Ratu" },
  { time: "11.30 - 12.00", activity: "Foto-foto di Kawah Ratu" },
  { time: "12.00 - 12.30", activity: "Isoma dan Prepare Pulang" },
  { time: "12.30 - 15.00", activity: "Tracking menuju Basecamp" },
  { time: "15.00 - 15.30", activity: "Prepare Pulang" },
  { time: "15.30 - 17.30", activity: "Perjalanan Kembali ke Stasiun Bogor" },
];

type QuotaInfo = {
  total: number;
  remaining: number;
  isFull: boolean;
};

function BenefitIcon({ type }: { type: string }) {
  if (type === "bus") {
    return (
      <svg className="w-4 h-4 text-[#6EE7B7] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
        <circle cx="7" cy="18" r="2" />
        <path d="M9 18h5" />
        <circle cx="16" cy="18" r="2" />
      </svg>
    );
  }
  if (type === "ticket") {
    return (
      <svg className="w-4 h-4 text-[#6EE7B7] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M13 5v2M13 17v2M13 11v2" />
      </svg>
    );
  }
  if (type === "sun") {
    return (
      <svg className="w-4 h-4 text-[#6EE7B7] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    );
  }
  if (type === "drink") {
    return (
      <svg className="w-4 h-4 text-[#6EE7B7] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <path d="M6 2v3M10 2v3M14 2v3" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4 text-[#6EE7B7] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

export default function HoursAndMilesPage() {
  const [infoTab, setInfoTab] = useState<"benefit" | "rundown" | "pack">("benefit");
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedEvent, setSelectedEvent] = useState<HmEvent>(EVENT_LIST[0]);
  const [closedNotice, setClosedNotice] = useState("");

  const [quota, setQuota] = useState<QuotaInfo | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [instagram, setInstagram] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [readyStarterPack, setReadyStarterPack] = useState(false);
  const [paymentFile, setPaymentFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const endpoint = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
    if (!endpoint) return;

    const fetchQuota = () => {
      fetch(endpoint, { cache: "no-store" })
        .then((res) => res.json())
        .then((data) => {
          if (data && data.hoursAndMiles) {
            setQuota(data.hoursAndMiles);
          }
        })
        .catch(() => {});
    };

    // Ambil kuota saat pertama dibuka, lalu perbarui otomatis setiap 15 detik (live)
    fetchQuota();
    const interval = setInterval(fetchQuota, 15000);
    return () => clearInterval(interval);
  }, []);

  function handleSelectEvent(ev: HmEvent) {
    if (!ev.isOpen) {
      setClosedNotice(`"${ev.title}" sedang tidak dibuka saat ini.`);
      setTimeout(() => setClosedNotice(""), 3000);
      return;
    }
    setClosedNotice("");
    setSelectedEvent(ev);
  }

  function getFikriWhatsAppUrl() {
    const participantName = fullName.trim() || "Calon Peserta";
    const message = `Halo Kak Fikri (Hours & Miles), saya ${participantName}. Saya ingin bertanya tentang ${selectedEvent.title} (${selectedEvent.date}).`;
    return `https://wa.me/${CP_FIKRI_WA}?text=${encodeURIComponent(message)}`;
  }

  function goToStep2(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (quota && quota.isFull) {
      setErrorMsg("Kuota pendaftaran event ini sudah penuh atau sedang ditutup.");
      return;
    }
    if (!fullName.trim() || !email.trim() || !whatsapp.trim()) {
      setErrorMsg("Lengkapi nama lengkap, email, dan nomor WhatsApp terlebih dahulu.");
      return;
    }
    if (!readyStarterPack) {
      setErrorMsg("Centang konfirmasi kesiapan perlengkapan pribadi untuk lanjut.");
      return;
    }
    setStep(2);
  }

  async function handleFinalSubmit() {
    setErrorMsg("");
    if (!paymentFile) {
      setErrorMsg("Unggah bukti transfer QRIS untuk mengunci slot kamu.");
      return;
    }

    try {
      setLoading(true);
      const paymentPayload = await fileToPayload(paymentFile);

      await submitToSheet({
        program: "hours-and-miles",
        nama: fullName,
        email,
        whatsapp,
        sumberInfo: instagram || "-",
        harapan: `${selectedEvent.title} (${selectedEvent.date})`,
        detailBuku: emergencyContact ? `Kontak Darurat: ${emergencyContact}` : "-",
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

  const isClosed = quota ? quota.isFull : false;
  const totalQuota = quota ? quota.total : 20;
  const remainingQuota = quota ? quota.remaining : 20;
  const filledCount = Math.max(0, totalQuota - remainingQuota);
  const filledPercent = Math.min(100, Math.round((filledCount / Math.max(1, totalQuota)) * 100));

  return (
    <div className="relative min-h-screen bg-animated-gradient text-white antialiased overflow-x-hidden pb-20">
      {/* Animasi Kustom untuk Hours & Miles */}
      <style jsx>{`
        @keyframes trailWalk {
          0% {
            offset-distance: 0%;
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          92% {
            opacity: 1;
          }
          100% {
            offset-distance: 100%;
            opacity: 0;
          }
        }
        @keyframes hikeStep {
          0%, 100% {
            transform: translateY(0px) rotate(-3deg);
          }
          50% {
            transform: translateY(-2.5px) rotate(3deg);
          }
        }
        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        @keyframes topoDrift {
          0% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(-16px, -8px, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes topoDriftReverse {
          0% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(14px, 10px, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes mistDrift {
          0% {
            transform: translate3d(-4%, 0, 0);
            opacity: 0.22;
          }
          50% {
            transform: translate3d(4%, 0, 0);
            opacity: 0.38;
          }
          100% {
            transform: translate3d(-4%, 0, 0);
            opacity: 0.22;
          }
        }
        @keyframes fireflyUp {
          0% {
            transform: translate3d(0, 0, 0) scale(0.8);
            opacity: 0;
          }
          25% {
            opacity: 0.75;
          }
          80% {
            opacity: 0.45;
          }
          100% {
            transform: translate3d(0, -85px, 0) scale(1.15);
            opacity: 0;
          }
        }
        @keyframes tabReveal {
          0% {
            opacity: 0;
            transform: translateY(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes borderPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.22), inset 0 0 18px rgba(52, 211, 153, 0.05);
          }
          50% {
            box-shadow: 0 0 22px 2px rgba(52, 211, 153, 0.26), inset 0 0 24px rgba(52, 211, 153, 0.12);
          }
        }
        @keyframes quotaBarFlow {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 200% 50%;
          }
        }
        .animate-hiker-path {
          offset-path: path("M 8 34 C 48 34, 62 10, 108 18 C 148 25, 168 6, 212 10");
          offset-rotate: 0deg;
          animation: trailWalk 4.6s ease-in-out infinite;
        }
        .animate-hike-step {
          animation: hikeStep 0.5s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: floatSlow 2.6s ease-in-out infinite;
        }
        .animate-topo {
          animation: topoDrift 20s ease-in-out infinite;
        }
        .animate-topo-reverse {
          animation: topoDriftReverse 24s ease-in-out infinite;
        }
        .animate-mist {
          animation: mistDrift 18s ease-in-out infinite;
        }
        .animate-firefly {
          animation: fireflyUp 7s ease-in-out infinite;
        }
        .animate-tab-in {
          animation: tabReveal 0.25s ease-out both;
        }
        .animate-cta-glow {
          animation: borderPulse 3.2s ease-in-out infinite;
        }
        .animate-quota-bar {
          background-size: 200% 100%;
          animation: quotaBarFlow 3.5s linear infinite;
        }
      `}</style>

      {/* Latar Belakang Smooth Anti-Bug (Hardware Accelerated) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0 transform-gpu will-change-transform">
        {/* Garis kontur topografi gunung atas kanan */}
        <svg
          className="animate-topo absolute -top-20 -right-28 w-[640px] h-[640px] text-[#34D399]/[0.07] will-change-transform"
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
        >
          <path d="M50 420 Q160 280 280 340 T540 260" stroke="currentColor" strokeWidth="1.5" />
          <path d="M30 460 Q170 300 300 370 T560 290" stroke="currentColor" strokeWidth="1.2" />
          <path d="M10 500 Q180 330 320 400 T580 330" stroke="currentColor" strokeWidth="1" />
          <path d="M80 380 Q190 240 310 300 T520 220" stroke="currentColor" strokeWidth="1.5" />
          <path d="M120 340 Q220 200 340 260 T500 180" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        {/* Garis kontur topografi gunung bawah kiri */}
        <svg
          className="animate-topo-reverse absolute -bottom-24 -left-24 w-[560px] h-[560px] text-[#6EE7B7]/[0.06] will-change-transform"
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
        >
          <path d="M40 200 Q180 340 320 260 T560 360" stroke="currentColor" strokeWidth="1.4" />
          <path d="M20 240 Q160 380 300 300 T580 400" stroke="currentColor" strokeWidth="1.1" />
          <path d="M0 280 Q150 420 290 340 T590 440" stroke="currentColor" strokeWidth="0.9" />
        </svg>

        {/* Siluet Pegunungan 3 Lapis Smooth Tanpa Potongan */}
        <div className="absolute inset-x-0 bottom-0 h-56 sm:h-72 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent to-[#041d15]/20" />
          <svg
            className="absolute inset-x-0 bottom-0 w-full h-full"
            viewBox="0 0 1440 320"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
          >
            <path
              fill="#0a3b2b"
              fillOpacity="0.45"
              d="M0,256 C180,190 320,110 520,168 C720,226 910,96 1140,148 C1290,182 1380,140 1440,126 L1440,320 L0,320 Z"
            />
            <path
              fill="#06291e"
              fillOpacity="0.7"
              d="M0,278 C210,210 390,260 610,190 C840,118 1020,235 1230,196 C1335,176 1395,195 1440,210 L1440,320 L0,320 Z"
            />
            <path
              fill="#031a13"
              fillOpacity="0.92"
              d="M0,295 C240,245 450,295 720,250 C990,205 1220,275 1440,242 L1440,320 L0,320 Z"
            />
          </svg>
        </div>

        <div className="animate-mist absolute bottom-14 -left-10 -right-10 h-32 rounded-full bg-[#34D399]/10 blur-[60px] will-change-transform" />

        {/* Partikel Cahaya / Kunang-Kunang Alam Halus */}
        <span className="animate-firefly absolute bottom-[18%] left-[12%] h-1.5 w-1.5 rounded-full bg-[#A7F3D0]" style={{ animationDelay: "0s" }} />
        <span className="animate-firefly absolute bottom-[30%] left-[28%] h-1 w-1 rounded-full bg-[#6EE7B7]" style={{ animationDelay: "1.8s" }} />
        <span className="animate-firefly absolute bottom-[22%] right-[20%] h-1.5 w-1.5 rounded-full bg-[#34D399]" style={{ animationDelay: "3.1s" }} />
        <span className="animate-firefly absolute bottom-[40%] right-[10%] h-1 w-1 rounded-full bg-[#A7F3D0]" style={{ animationDelay: "4.4s" }} />
        <span className="animate-firefly absolute bottom-[12%] left-[55%] h-1 w-1 rounded-full bg-[#6EE7B7]" style={{ animationDelay: "2.5s" }} />

        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#00B37E]/15 blur-[120px] animate-orb" />
        <div
          className="absolute top-[50%] -right-24 w-[28rem] h-[28rem] rounded-full bg-[#00657F]/20 blur-[120px] animate-orb"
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

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 pt-24 sm:pt-28 animate-pop-in">
        {/* Tombol Kembali */}
        <div className="flex items-center gap-2 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-[#34D399]/40 text-xs font-semibold text-white/85 hover:text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(52,211,153,0.18)] active:scale-[0.97] active:translate-y-0"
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
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        {/* Header dengan Logo Lebih Besar */}
        <header className="mb-7">
          <div className="min-h-[76px] sm:min-h-[96px] flex items-center mb-2 [&>*]:h-20 sm:[&>*]:h-24 [&>*]:w-auto [&>*]:max-w-[280px] [&>*]:object-contain [&>*]:shrink-0 [&>*]:scale-110 [&>*]:origin-left">
            <HoursAndMilesLogo size="lg" />
          </div>
          <p className="text-sm text-white/75 max-w-xl leading-relaxed mt-1">
            Lari santai dan trip alam bareng circle baru. Tidak peduli pace, yang penting bergerak dan have fun.
          </p>
        </header>

        {/* Pilihan 3 Event (Buka / Belum Dibuka) */}
        <section className="mb-5">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/60">
              Pilih Event Hours &amp; Miles
            </h2>
            {quota && (
              <span
                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${
                  quota.isFull
                    ? "bg-rose-500/15 border-rose-400/30 text-rose-200"
                    : "bg-[#00B37E]/15 border-[#34D399]/30 text-[#6EE7B7]"
                }`}
              >
                {quota.isFull
                  ? "Kuota Penuh / Ditutup"
                  : `Sisa ${quota.remaining} / ${quota.total} Slot`}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {EVENT_LIST.map((ev) => {
              const active = selectedEvent.id === ev.id && ev.isOpen;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => handleSelectEvent(ev)}
                  className={`text-left rounded-2xl p-4 border backdrop-blur-md transition-all duration-200 ${
                    active
                      ? "bg-[#00B37E]/15 border-[#34D399]/70 shadow-[0_0_20px_rgba(0,179,126,0.18)]"
                      : ev.isOpen
                      ? "bg-[#041d15]/50 border-white/10 hover:bg-white/[0.07] hover:-translate-y-0.5"
                      : "bg-[#041d15]/30 border-white/[0.06] opacity-55 hover:opacity-80 cursor-not-allowed"
                  } active:scale-[0.98]`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-md ${
                        ev.isOpen
                          ? "bg-[#00B37E]/25 text-[#6EE7B7]"
                          : "bg-white/[0.08] text-white/55"
                      }`}
                    >
                      {ev.isOpen ? "Tersedia" : "Belum Dibuka"}
                    </span>
                    {ev.isOpen && (
                      <span className="text-xs font-bold text-white">{ev.price}</span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-white leading-snug">{ev.title}</p>
                  <p className="text-[11px] text-white/60 mt-1">{ev.date}</p>
                </button>
              );
            })}
          </div>

          {closedNotice && (
            <div className="mt-2.5 animate-pop-in rounded-xl bg-amber-400/15 border border-amber-300/30 px-3.5 py-2 text-xs font-medium text-amber-100">
              {closedNotice}
            </div>
          )}
        </section>

        {/* Layout 2 Kolom Compact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* KOLOM KIRI: INFO EXPLORE KAWAH RATU */}
          <aside className="lg:col-span-5 space-y-4">
            <div className="bg-[#041d15]/60 border border-white/[0.1] backdrop-blur-xl rounded-2xl p-5">
              {/* Header Trip Compact & Kuota Real-Time Bar */}
              <div className="pb-4 border-b border-white/10">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-200 border border-amber-300/35 px-2.5 py-0.5 rounded-md">
                    Max {totalQuota} Orang
                  </span>
                  <span className="text-sm font-bold text-[#6EE7B7] border border-[#34D399]/35 px-2.5 py-0.5 rounded-md">
                    Rp190.000
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white leading-snug">
                  Explore Kawah Ratu
                </h2>
                <p className="text-xs text-white/60 mt-0.5">
                  Sabtu, 9 Januari 2027 · Pamijahan, Bogor
                </p>

                {/* Live Kuota Progress Bar dengan Efek Shimmer Halus */}
                <div className="mt-3.5 rounded-xl bg-black/25 border border-white/[0.08] p-2.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold mb-1.5">
                    <span className={isClosed ? "text-rose-200" : "text-[#A7F3D0]"}>
                      {isClosed ? "Pendaftaran Ditutup" : "Kuota Real-time"}
                    </span>
                    <span className="text-white/85 font-mono">
                      {remainingQuota}/{totalQuota} Tersisa
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 animate-quota-bar ${
                        isClosed
                          ? "bg-gradient-to-r from-rose-500 via-rose-400 to-rose-500"
                          : "bg-gradient-to-r from-[#00B37E] via-[#6EE7B7] to-[#00B37E]"
                      }`}
                      style={{ width: `${isClosed ? 100 : Math.max(8, filledPercent)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Rute Pendakian Berkelok-kelok + Ikon Pendaki Gunung */}
              <div className="py-4 border-b border-white/10">
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider mb-1 px-1">
                  <span className="text-[#6EE7B7]">Start</span>
                  <span className="text-white/45 font-normal normal-case">Jalur Tracking</span>
                  <span className="text-amber-200">Finish</span>
                </div>

                <div className="relative h-11 w-full mb-2 overflow-visible flex items-center justify-center">
                  <svg
                    viewBox="0 0 220 42"
                    className="w-full h-full overflow-visible"
                    fill="none"
                  >
                    <path
                      d="M 8 34 C 48 34, 62 10, 108 18 C 148 25, 168 6, 212 10"
                      stroke="rgba(52, 211, 153, 0.18)"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 8 34 C 48 34, 62 10, 108 18 C 148 25, 168 6, 212 10"
                      stroke="#6EE7B7"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                    />
                    <circle cx="8" cy="34" r="3.5" fill="#34D399" />
                    <path d="M212 10V2M212 2.5l6 2.5-6 2.5" stroke="#FCD34D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>

                  {/* Ikon Pendaki Gunung (Backpack + Trekking Pole) Berjalan di Jalur */}
                  <div className="animate-hiker-path absolute top-0 left-0 w-5 h-5 -mt-2.5 -ml-2.5 text-[#A7F3D0] drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">
                    <svg
                      className="animate-hike-step w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="13" cy="4" r="1.8" fill="currentColor" stroke="none" />
                      <rect x="7.5" y="7.8" width="3.5" height="6" rx="1" fill="currentColor" stroke="none" opacity="0.85" />
                      <path d="M12.5 8l-1 5.5 3.5 3.2-1 4.3" />
                      <path d="M11.5 13.5l-2.8 2.5-2 4.5" />
                      <path d="M12.5 9l3.2 2.5" />
                      <path d="M16.5 10.5l1.5 10.5" stroke="#6EE7B7" strokeWidth="1.6" />
                    </svg>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <a
                    href="https://maps.google.com/?q=Alun-alun+Bogor+Gate+8+Shelter+Grab"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-2.5 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-[#34D399]/40 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <div className="relative mt-0.5 flex h-6 w-6 items-center justify-center rounded-lg border border-[#34D399]/35 text-[#6EE7B7] shrink-0">
                      <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-[#34D399]/40 opacity-75" />
                      <svg className="relative w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-white/50 text-[10px]">Meeting Point</p>
                      <p className="font-semibold text-white group-hover:text-[#6EE7B7] transition leading-tight mt-0.5">
                        Gate 8 Grab
                      </p>
                      <p className="text-white/55 text-[10px]">Alun-alun Bogor</p>
                    </div>
                  </a>

                  <a
                    href="https://maps.google.com/?q=Kawah+Ratu+Pamijahan+Bogor"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-2.5 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-amber-300/40 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <div className="relative mt-0.5 flex h-6 w-6 items-center justify-center rounded-lg border border-amber-300/35 text-amber-200 shrink-0">
                      <svg className="w-3.5 h-3.5 animate-float-slow" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L2 19h20L12 2zm0 4.5l6.2 10.5H5.8L12 6.5z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-white/50 text-[10px]">Destinasi</p>
                      <p className="font-semibold text-white group-hover:text-amber-200 transition leading-tight mt-0.5">
                        Kawah Ratu
                      </p>
                      <p className="text-white/55 text-[10px]">Pamijahan</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Tab Info Tanpa Latar Hijau Solid (Seamless Border) */}
              <div className="mt-3.5 grid grid-cols-3 gap-1.5 border-b border-white/10 pb-2.5">
                {[
                  { id: "benefit", label: "Benefit" },
                  { id: "rundown", label: "Rundown" },
                  { id: "pack", label: "Starter Pack" },
                ].map((t) => {
                  const active = infoTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setInfoTab(t.id as "benefit" | "rundown" | "pack")}
                      className={`relative py-2 rounded-xl text-xs font-semibold border transition-all duration-200 active:scale-[0.96] ${
                        active
                          ? "border-[#34D399]/60 text-[#6EE7B7] bg-white/[0.05]"
                          : "border-transparent text-white/60 hover:text-white hover:border-white/15"
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {/* Isi Tab Compact dengan Animasi Reveal */}
              <div key={infoTab} className="mt-3.5 animate-tab-in">
                {infoTab === "benefit" && (
                  <div className="grid grid-cols-2 gap-2">
                    {BENEFITS.map((item, idx) => {
                      const isLast = idx === BENEFITS.length - 1;
                      return (
                        <div
                          key={item.label}
                          className={`flex items-center gap-2 text-[11px] font-medium bg-transparent hover:bg-white/[0.05] border border-white/10 hover:border-[#34D399]/40 text-white/90 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                            isLast ? "col-span-2 justify-center" : ""
                          }`}
                        >
                          <BenefitIcon type={item.icon} />
                          <span className="leading-tight">{item.label}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {infoTab === "rundown" && (
                  <div className="space-y-2 max-h-[205px] overflow-y-auto pr-1">
                    {RUNDOWN.map((item) => (
                      <div
                        key={item.time}
                        className="flex gap-2.5 text-[11px] pb-1.5 border-b border-white/[0.06] last:border-0"
                      >
                        <span className="shrink-0 font-mono text-[#A7F3D0] w-24">
                          {item.time}
                        </span>
                        <span className="text-white/80 leading-snug">{item.activity}</span>
                      </div>
                    ))}
                  </div>
                )}

                {infoTab === "pack" && (
                  <div>
                    <div className="grid grid-cols-2 gap-2">
                      {STARTER_PACK.map((item) => (
                        <div
                          key={item}
                          className="text-[11px] font-medium bg-transparent border border-white/10 text-white/90 px-2.5 py-2 rounded-xl text-center hover:border-[#34D399]/35 transition-colors"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-white/50 mt-2.5 leading-relaxed">
                      Obat-obatan sederhana dan starter pack di atas menjadi tanggung jawab masing-masing peserta.
                    </p>
                  </div>
                )}
              </div>

              {/* Catatan halus: link grup diberikan setelah bayar */}
              <div className="mt-4 pt-3 border-t border-white/10 text-center">
                <p className="text-[11px] text-white/55">
                  Link Grup WhatsApp otomatis muncul setelah pendaftaran &amp; pembayaran selesai.
                </p>
              </div>
            </div>

            {/* Kartu Tanya CP Fikri dengan Animasi Online */}
            <a
              href={getFikriWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 bg-[#041d15]/60 hover:bg-[#00B37E]/15 border border-white/[0.1] hover:border-[#34D399]/50 backdrop-blur-xl rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(52,211,153,0.2)] active:scale-[0.98] active:translate-y-0"
            >
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#00B37E]/20 border border-[#34D399]/35 text-[#6EE7B7] shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.37-.15-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                  </svg>
                  <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#34D399] border-2 border-[#06291E]" />
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-white group-hover:text-[#A7F3D0] transition">
                    Tanya CP Fikri
                  </p>
                  <p className="text-[11px] text-white/60">
                    Fast response via WhatsApp
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-[#6EE7B7] border border-[#34D399]/30 group-hover:bg-[#00B37E] group-hover:text-white px-3 py-1.5 rounded-lg transition-colors">
                Chat
              </span>
            </a>
          </aside>

          {/* KOLOM KANAN: FORMULIR PENDAFTARAN 2 LANGKAH */}
          <section className="lg:col-span-7 bg-[#041d15]/60 border border-white/[0.1] backdrop-blur-xl rounded-2xl p-5 sm:p-7">
            {submitted ? (
              <div className="text-center py-6 animate-pop-in">
                <div className="w-14 h-14 rounded-2xl bg-[#00B37E]/20 border border-[#34D399]/50 text-[#6EE7B7] flex items-center justify-center mx-auto mb-4 shadow-[0_0_25px_rgba(0,179,126,0.28)]">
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
                  Data dan bukti transfer untuk <strong className="text-white">{selectedEvent.title}</strong> sudah masuk ke sistem. Silakan gabung ke grup WhatsApp untuk info selanjutnya.
                </p>

                <div className="mt-6 flex flex-col gap-2.5 max-w-xs mx-auto">
                  <a
                    href={WA_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="animate-cta-glow w-full py-3 rounded-xl bg-[#00B37E]/15 hover:bg-[#00B37E]/25 border border-[#34D399]/60 text-[#A7F3D0] hover:text-white text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
                  >
                    Masuk Grup WhatsApp Hours &amp; Miles
                  </a>
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="w-full py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 text-white text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
                  >
                    Daftarkan Peserta Lain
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
                  <form onSubmit={goToStep2} className="space-y-3.5 animate-tab-in">
                    <div className="rounded-xl bg-[#00B37E]/10 border border-[#34D399]/30 px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] text-[#6EE7B7] font-medium">Event Dipilih</p>
                        <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                          {selectedEvent.title}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#6EE7B7] shrink-0">
                        {selectedEvent.price}
                      </span>
                    </div>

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
                          className="w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:bg-black/35 focus:outline-none transition"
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
                          className="w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:bg-black/35 focus:outline-none transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                          className="w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:bg-black/35 focus:outline-none transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/90 mb-1.5">
                          Instagram (Opsional)
                        </label>
                        <input
                          type="text"
                          value={instagram}
                          onChange={(e) => setInstagram(e.target.value)}
                          placeholder="@username"
                          className="w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:bg-black/35 focus:outline-none transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/90 mb-1.5">
                        Kontak Darurat (Opsional)
                      </label>
                      <input
                        type="text"
                        value={emergencyContact}
                        onChange={(e) => setEmergencyContact(e.target.value)}
                        placeholder="Nama & No. WA keluarga"
                        className="w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:bg-black/35 focus:outline-none transition"
                      />
                    </div>

                    {/* Custom Checkbox Menyatu dengan Tema & Beranimasi */}
                    <button
                      type="button"
                      onClick={() => setReadyStarterPack((prev) => !prev)}
                      className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-all duration-200 active:scale-[0.99] ${
                        readyStarterPack
                          ? "bg-[#00B37E]/15 border-[#34D399]/50"
                          : "bg-black/20 border-white/10 hover:bg-white/[0.06]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200 ${
                          readyStarterPack
                            ? "bg-[#00B37E] border-[#34D399] shadow-[0_0_12px_rgba(52,211,153,0.45)] scale-105"
                            : "bg-white/[0.05] border-white/25"
                        }`}
                      >
                        <svg
                          className={`w-3.5 h-3.5 text-white transition-all duration-200 ${
                            readyStarterPack ? "opacity-100 scale-100" : "opacity-0 scale-50"
                          }`}
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4.5 10.5L8.2 14.2L15.5 6.5" />
                        </svg>
                      </span>
                      <span className="text-xs text-white/85 leading-relaxed">
                        Saya siap membawa starter pack dan obat pribadi sesuai daftar sebagai tanggung jawab masing-masing peserta.
                      </span>
                    </button>

                    {errorMsg && (
                      <p className="text-xs font-semibold text-rose-200 bg-rose-500/20 border border-rose-400/30 px-3.5 py-2.5 rounded-xl">
                        {errorMsg}
                      </p>
                    )}

                    {/* Tombol Lanjut ke Pembayaran: Transparan Menyatu + Glowing Border & Panah Beranimasi */}
                    <button
                      type="submit"
                      disabled={isClosed}
                      className={`group w-full font-bold text-sm py-3.5 rounded-xl border flex items-center justify-center gap-2 transition-all duration-300 ${
                        isClosed
                          ? "bg-white/5 border-white/10 text-white/40 cursor-not-allowed"
                          : "animate-cta-glow bg-[#00B37E]/[0.08] hover:bg-[#00B37E]/[0.2] border-[#34D399]/60 hover:border-[#6EE7B7] text-[#A7F3D0] hover:text-white backdrop-blur-md hover:-translate-y-0.5 active:scale-[0.97] active:translate-y-0"
                      }`}
                    >
                      <span>
                        {isClosed ? "Pendaftaran Ditutup (Kuota Penuh)" : "Lanjut ke Pembayaran"}
                      </span>
                      {!isClosed && (
                        <svg
                          className="w-4 h-4 text-[#6EE7B7] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4.5 10h11M11 5.5L15.5 10 11 14.5" />
                        </svg>
                      )}
                    </button>
                  </form>
                )}

                {step === 2 && (
                  <div className="space-y-4 animate-tab-in">
                    <div className="bg-black/25 border border-white/10 rounded-xl p-4 text-center">
                      <p className="text-xs font-bold text-[#6EE7B7] mb-1">
                        Total Biaya: {selectedEvent.price}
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
                        download="QRIS-Hours-and-Miles.jpeg"
                        className="inline-block mt-2.5 text-xs font-semibold text-[#6EE7B7] hover:underline"
                      >
                        Simpan Gambar QRIS
                      </a>
                    </div>

                    <label className="block w-full rounded-xl border border-dashed border-[#34D399]/40 bg-black/20 hover:bg-white/[0.07] p-4 text-center cursor-pointer transition-all duration-200 hover:-translate-y-0.5">
                      {paymentFile ? (
                        <div>
                          <p className="text-xs font-bold text-[#6EE7B7]">File Terpilih</p>
                          <p className="text-xs text-white truncate mt-0.5">{paymentFile.name}</p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs font-bold text-white">
                            Unggah Bukti Transfer {selectedEvent.price}
                          </p>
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
                        className="col-span-1 bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 hover:border-[#34D399]/40 text-white text-xs font-semibold py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] active:translate-y-0"
                      >
                        Kembali
                      </button>
                      <button
                        type="button"
                        onClick={handleFinalSubmit}
                        className="group col-span-2 animate-cta-glow bg-[#00B37E]/[0.08] hover:bg-[#00B37E]/[0.2] border border-[#34D399]/60 hover:border-[#6EE7B7] text-[#A7F3D0] hover:text-white text-sm font-bold py-3.5 rounded-xl backdrop-blur-md flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97] active:translate-y-0"
                      >
                        <span>Selesaikan Pendaftaran</span>
                        <svg
                          className="w-4 h-4 text-[#6EE7B7] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4.5 10h11M11 5.5L15.5 10 11 14.5" />
                        </svg>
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
