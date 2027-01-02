"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { HoursAndMilesLogo } from "../components/Navbar";
import { fileToPayload, submitToSheet } from "../lib/submitRegistration";

const CP_FIKRI_WA = "6289638689825";
const WA_GROUP_URL = "https://bit.ly/hoursnmiles";
const EVENT_TARGET_DATE = new Date("2027-01-09T06:30:00+07:00").getTime();

type PillarId = "nature" | "running";

type HmEvent = {
  id: PillarId;
  apiKey: string;
  pillarTitle: string;
  title: string;
  shortTitle: string;
  tagline: string;
  subtitle: string;
  date: string;
  location: string;
  price: string;
  rawPrice: string;
  isFree: boolean;
  tag: string;
  meetingPoint: { title: string; sub: string; url: string };
  destination: { title: string; sub: string; url: string };
  trailLabel: string;
  defaultOpen: boolean;
  defaultQuota: number;
};

const EVENT_LIST: HmEvent[] = [
  {
    id: "nature",
    apiKey: "hours-and-miles-kawah-ratu",
    pillarTitle: "Back to Nature",
    title: "Back to Nature: Explore Kawah Ratu",
    shortTitle: "Explore Kawah Ratu",
    tagline: "Escape to Nature · Reload Your Energy",
    subtitle: "Trip alam bareng circle baru dengan jalur ramah pemula.",
    date: "Sabtu, 9 Januari 2027",
    location: "Pamijahan, Bogor",
    price: "Rp190.000",
    rawPrice: "190000",
    isFree: false,
    tag: "",
    meetingPoint: {
      title: "Gate 8 Grab",
      sub: "Alun-alun Bogor",
      url: "https://maps.google.com/?q=Alun-alun+Bogor+Gate+8+Shelter+Grab",
    },
    destination: {
      title: "Kawah Ratu",
      sub: "Pamijahan",
      url: "https://maps.google.com/?q=Kawah+Ratu+Pamijahan+Bogor",
    },
    trailLabel: "Jalur Tracking",
    defaultOpen: true,
    defaultQuota: 20,
  },
  {
    id: "running",
    apiKey: "hours-and-miles-running",
    pillarTitle: "Running & Networking",
    title: "Running & Networking (GBK)",
    shortTitle: "Running & Networking",
    tagline: "More Miles · More Connections",
    subtitle: "Free and Open to Everyone. Paces doesn't matter, let's run and fun.",
    date: "Start 7:15 PM (Jadwal di Grup)",
    location: "GBK Softball Field Area",
    price: "Gratis",
    rawPrice: "0",
    isFree: true,
    tag: "Free & Open to Everyone",
    meetingPoint: {
      title: "GBK Softball",
      sub: "Field Area · 7:15 PM",
      url: "https://maps.google.com/?q=GBK+Softball+Stadium+Jakarta",
    },
    destination: {
      title: "Finish & Ngopi",
      sub: "Sesi Networking",
      url: "https://maps.google.com/?q=Gelora+Bung+Karno+Jakarta",
    },
    trailLabel: "Rute Lari Santai",
    defaultOpen: false,
    defaultQuota: 0,
  },
];

const BENEFITS_BY_EVENT: Record<PillarId, { label: string; icon: string }[]> = {
  nature: [
    { label: "Transport Pulang Pergi", icon: "bus" },
    { label: "Tiket Masuk Kawah Ratu", icon: "ticket" },
    { label: "Sunscreen Somethinc", icon: "sun" },
    { label: "Snack & Air Mineral", icon: "drink" },
    { label: "Dokumentasi", icon: "camera" },
  ],
  running: [
    { label: "Free & Open to Everyone", icon: "ticket" },
    { label: "All-Pace Friendly", icon: "sun" },
    { label: "Sesi Networking Seru", icon: "drink" },
    { label: "Dokumentasi Bareng", icon: "camera" },
    { label: "Area Aman & Nyaman (GBK)", icon: "bus" },
  ],
};

const STARTER_PACK_BY_EVENT: Record<PillarId, string[]> = {
  nature: [
    "Botol Minum",
    "Sepatu Hiking",
    "Baju Ganti",
    "Obat Pribadi",
    "Jas Hujan",
    "Tas / Daypack",
  ],
  running: [
    "Sepatu Lari",
    "Botol Minum",
    "Baju Olahraga",
    "Handuk Kecil",
    "Obat Pribadi",
    "Semangat Positif",
  ],
};

const RUNDOWN_BY_EVENT: Record<PillarId, { time: string; activity: string }[]> = {
  nature: [
    { time: "06.30 - 07.00", activity: "Meeting Point Alun-alun Bogor Gate 8 Shelter Grab" },
    { time: "07.00 - 09.00", activity: "Perjalanan Menuju Destinasi" },
    { time: "09.00 - 09.15", activity: "Sampai di Basecamp" },
    { time: "09.15 - 10.00", activity: "Mulai Tracking menuju Kawah Ratu" },
    { time: "11.30 - 12.00", activity: "Foto-foto di Kawah Ratu" },
    { time: "12.00 - 12.30", activity: "Isoma dan Prepare Pulang" },
    { time: "12.30 - 15.00", activity: "Tracking menuju Basecamp" },
    { time: "15.00 - 15.30", activity: "Prepare Pulang" },
    { time: "15.30 - 17.30", activity: "Perjalanan Kembali ke Stasiun Bogor" },
  ],
  running: [
    { time: "19.00 - 19.15", activity: "Kumpul di GBK Softball Field Area" },
    { time: "19.15 - 19.25", activity: "Pemanasan & Briefing Rute Santai" },
    { time: "19.25 - 20.15", activity: "Run Together (Paces Doesn't Matter)" },
    { time: "20.15 - 20.30", activity: "Cooling Down & Foto Bareng" },
    { time: "20.30 - Selesai", activity: "More Connections · Sesi Networking" },
  ],
};

type QuotaInfo = {
  total: number;
  remaining: number;
  isFull: boolean;
};

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
};

function BenefitIcon({ type, isRunning }: { type: string; isRunning: boolean }) {
  const colorClass = isRunning ? "text-amber-300" : "text-[#6EE7B7]";
  if (type === "bus") {
    return (
      <svg className={`w-4 h-4 shrink-0 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
        <circle cx="7" cy="18" r="2" />
        <path d="M9 18h5" />
        <circle cx="16" cy="18" r="2" />
      </svg>
    );
  }
  if (type === "ticket") {
    return (
      <svg className={`w-4 h-4 shrink-0 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M13 5v2M13 17v2M13 11v2" />
      </svg>
    );
  }
  if (type === "sun") {
    return (
      <svg className={`w-4 h-4 shrink-0 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l1.41 1.41M19.07 4.93l1.41 1.41" />
      </svg>
    );
  }
  if (type === "drink") {
    return (
      <svg className={`w-4 h-4 shrink-0 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <path d="M6 2v3M10 2v3M14 2v3" />
      </svg>
    );
  }
  return (
    <svg className={`w-4 h-4 shrink-0 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

export default function HoursAndMilesPage() {
  const [activePillar, setActivePillar] = useState<PillarId | null>(null);
  const [infoTab, setInfoTab] = useState<"benefit" | "rundown" | "pack">("benefit");
  const [step, setStep] = useState<1 | 2>(1);
  const [closedNotice, setClosedNotice] = useState("");
  const [copiedPrice, setCopiedPrice] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [quotasMap, setQuotasMap] = useState<Record<string, QuotaInfo>>({});
  const [countdown, setCountdown] = useState<Countdown>({ days: 0, hours: 0, minutes: 0 });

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
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      const diff = Math.max(0, EVENT_TARGET_DATE - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      setCountdown({ days, hours, minutes });
    };
    updateCountdown();
    const timer = setInterval(updateCountdown, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const endpoint = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
    if (!endpoint) return;

    const fetchQuota = () => {
      fetch(endpoint, { cache: "no-store" })
        .then((res) => res.json())
        .then((data) => {
          if (!data) return;
          const nextMap: Record<string, QuotaInfo> = {};
          if (data["hours-and-miles-kawah-ratu"]) {
            nextMap["nature"] = data["hours-and-miles-kawah-ratu"];
          } else if (data.hoursAndMiles) {
            nextMap["nature"] = data.hoursAndMiles;
          }
          if (data["hours-and-miles-running"]) {
            nextMap["running"] = data["hours-and-miles-running"];
          }
          setQuotasMap(nextMap);
        })
        .catch(() => {});
    };

    fetchQuota();
    const interval = setInterval(fetchQuota, 15000);
    return () => clearInterval(interval);
  }, []);

  function getEventQuota(ev: HmEvent): QuotaInfo {
    if (quotasMap[ev.id]) return quotasMap[ev.id];
    return {
      total: ev.defaultQuota,
      remaining: ev.defaultQuota,
      isFull: !ev.defaultOpen || ev.defaultQuota <= 0,
    };
  }

  const selectedEvent =
    EVENT_LIST.find((e) => e.id === activePillar) || EVENT_LIST[0];
  const isRunning = activePillar === "running";
  const isNature = activePillar === "nature";

  const activeQuota = getEventQuota(selectedEvent);
  const isClosed = activeQuota.isFull;
  const totalQuota = activeQuota.total;
  const remainingQuota = activeQuota.remaining;
  const filledCount = Math.max(0, totalQuota - remainingQuota);
  const filledPercent =
    totalQuota > 0 ? Math.min(100, Math.round((filledCount / totalQuota) * 100)) : 100;

  function handleChoosePillar(id: PillarId) {
    const target = EVENT_LIST.find((e) => e.id === id)!;
    const q = getEventQuota(target);
    setActivePillar(id);
    setStep(1);
    setErrorMsg("");
    setSubmitted(false);
    if (q.isFull) {
      setClosedNotice(`"${target.title}" sedang tidak dibuka saat ini.`);
    } else {
      setClosedNotice("");
    }
  }

  function handleCopyNominal() {
    navigator.clipboard?.writeText(selectedEvent.rawPrice).catch(() => {});
    setCopiedPrice(true);
    setTimeout(() => setCopiedPrice(false), 2000);
  }

  function getFikriWhatsAppUrl() {
    const participantName = fullName.trim() || "Calon Peserta";
    const message = `Halo Kak Fikri (Hours & Miles), saya ${participantName}. Saya ingin bertanya tentang ${selectedEvent.title} (${selectedEvent.date}).`;
    return `https://wa.me/${CP_FIKRI_WA}?text=${encodeURIComponent(message)}`;
  }

  function goToStep2(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (isClosed) {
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
    if (selectedEvent.isFree) {
      handleFreeSubmit();
      return;
    }
    setStep(2);
  }

  async function handleFreeSubmit() {
    try {
      setLoading(true);
      await submitToSheet({
        program: "hours-and-miles",
        nama: fullName,
        email,
        whatsapp,
        sumberInfo: instagram || "-",
        harapan: `${selectedEvent.title} (${selectedEvent.date})`,
        detailBuku: emergencyContact ? `Kontak Darurat: ${emergencyContact}` : "-",
        paymentFile: undefined,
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

  const currentBenefits = BENEFITS_BY_EVENT[selectedEvent.id];
  const currentPack = STARTER_PACK_BY_EVENT[selectedEvent.id];
  const currentRundown = RUNDOWN_BY_EVENT[selectedEvent.id];

  return (
    <div className="relative min-h-screen bg-[#02140e] text-white antialiased overflow-x-hidden pb-20">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[3px] z-50 bg-transparent pointer-events-none">
        <div
          className={`h-full transition-[width] duration-75 ${
            isRunning
              ? "bg-gradient-to-r from-amber-400 via-pink-400 to-amber-300"
              : "bg-gradient-to-r from-[#00B37E] via-[#6EE7B7] to-[#34D399]"
          }`}
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <style jsx>{`
        @keyframes hikeStep {
          0%, 100% {
            transform: translateY(0px) rotate(-2deg);
          }
          50% {
            transform: translateY(-2px) rotate(2deg);
          }
        }
        @keyframes runBounce {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-3px);
          }
        }
        @keyframes softGlowScale {
          0%, 100% {
            transform: scale(1);
            opacity: 0.9;
          }
          50% {
            transform: scale(1.1);
            opacity: 1;
          }
        }
        @keyframes pinPulseRing {
          0% {
            transform: scale(0.75);
            opacity: 0.7;
          }
          100% {
            transform: scale(1.4);
            opacity: 0;
          }
        }
        @keyframes mistSlide {
          0%, 100% {
            transform: translate3d(-3%, 0, 0);
            opacity: 0.25;
          }
          50% {
            transform: translate3d(3%, 0, 0);
            opacity: 0.42;
          }
        }
        @keyframes trackDashMove {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -120;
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
            box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.2), inset 0 0 18px rgba(52, 211, 153, 0.05);
          }
          50% {
            box-shadow: 0 0 22px 2px rgba(52, 211, 153, 0.24), inset 0 0 24px rgba(52, 211, 153, 0.11);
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
        @keyframes cpOnlinePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.25);
            opacity: 0.7;
          }
        }
        .animate-hike-step {
          animation: hikeStep 0.5s ease-in-out infinite;
          transform-origin: center;
        }
        .animate-run-bounce {
          animation: runBounce 0.34s ease-in-out infinite;
          transform-origin: center;
        }
        .animate-soft-scale {
          animation: softGlowScale 2.2s ease-in-out infinite;
        }
        .animate-pin-ring {
          animation: pinPulseRing 1.9s ease-out infinite;
        }
        .animate-mist {
          animation: mistSlide 24s ease-in-out infinite;
        }
        .animate-track-dash {
          animation: trackDashMove 9s linear infinite;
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
        .animate-cp-pulse {
          animation: cpOnlinePulse 2s ease-in-out infinite;
        }
      `}</style>

      {/* ==================== 3 LATAR BELAKANG DINAMIS (SMOOTH 60FPS) ==================== */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden z-0 transform-gpu"
        style={{ contain: "strict" }}
      >
        {/* TEMA 1: NETRAL */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            activePillar === null ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(ellipse 75% 50% at 50% 35%, rgba(52,211,153,0.14) 0%, transparent 70%), linear-gradient(180deg, #031912 0%, #05261c 55%, #02120d 100%)",
          }}
        >
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.12]"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              d="M-100 680 C 260 540, 560 760, 960 560 C 1220 430, 1400 500, 1560 440"
              stroke="#6EE7B7"
              strokeWidth="1.4"
              fill="none"
            />
            <path
              d="M-100 740 C 280 600, 590 800, 990 610 C 1250 485, 1410 550, 1560 490"
              stroke="#34D399"
              strokeWidth="1"
              strokeDasharray="6 10"
              className="animate-track-dash"
              fill="none"
            />
            <circle cx="1180" cy="190" r="220" stroke="#6EE7B7" strokeWidth="0.9" fill="none" />
            <circle cx="1180" cy="190" r="150" stroke="#34D399" strokeWidth="0.7" strokeDasharray="4 8" fill="none" />
          </svg>
        </div>

        {/* TEMA 2: BACK TO NATURE */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isNature ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(ellipse 80% 45% at 50% 62%, rgba(52,211,153,0.2) 0%, rgba(10,66,48,0.12) 45%, transparent 72%), linear-gradient(180deg, #031c14 0%, #063123 42%, #0a4230 70%, #031811 100%)",
          }}
        >
          <svg
            className="absolute inset-x-0 bottom-0 w-full h-[58vh] min-h-[340px] transform-gpu"
            viewBox="0 0 1440 420"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mtnBack" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1b6b50" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#083022" stopOpacity="0.96" />
              </linearGradient>
              <linearGradient id="mtnMid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#104a36" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#052118" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="mtnNear" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#082e21" stopOpacity="0.97" />
                <stop offset="100%" stopColor="#02140e" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="valleyMist" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0" />
                <stop offset="50%" stopColor="#6EE7B7" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#6EE7B7" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              fill="url(#mtnBack)"
              d="M0,295 L140,210 L260,255 L440,145 L610,225 L790,118 L960,210 L1140,132 L1300,205 L1440,165 L1440,420 L0,420 Z"
            />
            <path
              fill="none"
              stroke="#A7F3D0"
              strokeOpacity="0.2"
              strokeWidth="1.2"
              d="M0,295 L140,210 L260,255 L440,145 L610,225 L790,118 L960,210 L1140,132 L1300,205 L1440,165"
            />
            <rect
              className="animate-mist will-change-transform"
              x="-60"
              y="185"
              width="1560"
              height="110"
              fill="url(#valleyMist)"
            />
            <path
              fill="url(#mtnMid)"
              d="M0,315 L190,238 L370,290 L555,192 L740,275 L940,180 L1120,258 L1285,208 L1440,250 L1440,420 L0,420 Z"
            />
            <path
              fill="url(#mtnNear)"
              d="M0,348 C220,278 440,342 690,282 C930,224 1180,322 1440,276 L1440,420 L0,420 Z"
            />
            <path
              fill="#02140e"
              d="M0,378 C290,330 560,392 860,348 C1130,308 1310,360 1440,338 L1440,420 L0,420 Z"
            />
          </svg>
        </div>

        {/* TEMA 3: RUNNING AND NETWORKING */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isRunning ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(ellipse 75% 50% at 75% 22%, rgba(251,191,36,0.18) 0%, transparent 65%), radial-gradient(ellipse 70% 45% at 15% 80%, rgba(244,114,182,0.16) 0%, transparent 65%), linear-gradient(180deg, #1b110d 0%, #160e12 52%, #0c090b 100%)",
          }}
        >
          <svg
            className="absolute inset-0 w-full h-full opacity-40"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
          >
            <path
              d="M-120 820 Q 420 560 1560 720"
              stroke="#FBBF24"
              strokeOpacity="0.35"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M-120 770 Q 420 510 1560 670"
              stroke="#F472B6"
              strokeOpacity="0.32"
              strokeWidth="1.8"
              strokeDasharray="10 14"
              className="animate-track-dash"
              fill="none"
            />
            <path
              d="M-120 720 Q 420 460 1560 620"
              stroke="#FDE68A"
              strokeOpacity="0.22"
              strokeWidth="1.4"
              fill="none"
            />
            <path
              d="M-120 670 Q 420 410 1560 570"
              stroke="#F9A8D4"
              strokeOpacity="0.2"
              strokeWidth="1.2"
              strokeDasharray="6 12"
              className="animate-track-dash"
              fill="none"
            />
          </svg>
        </div>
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
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-2 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white/85 hover:text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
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

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/35 border border-white/10 text-[11px] font-medium text-white/80 tabular-nums">
            <span className={`h-1.5 w-1.5 rounded-full ${isRunning ? "bg-amber-300" : "bg-[#34D399]"}`} />
            <span>
              Next Trip{" "}
              <strong className={isRunning ? "text-amber-300" : "text-[#6EE7B7]"}>
                {countdown.days}h {countdown.hours}j {countdown.minutes}m
              </strong>
            </span>
          </div>
        </div>

        {/* Header */}
        <header className="mb-7">
          <div className="min-h-[76px] sm:min-h-[96px] flex items-center mb-2 [&>*]:h-20 sm:[&>*]:h-24 [&>*]:w-auto [&>*]:max-w-[280px] [&>*]:object-contain [&>*]:shrink-0 [&>*]:scale-110 [&>*]:origin-left">
            <HoursAndMilesLogo size="lg" />
          </div>
          <p className="text-sm text-white/80 max-w-xl leading-relaxed mt-1">
            Dua pilihan aktivitas seru bareng circle baru. Pilih yang kamu mau untuk melihat detail info dan mendaftar.
          </p>
        </header>

        {/* 2 PILIHAN AKTIVITAS */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/65">
              Pilih Aktivitas
            </h2>
            {activePillar !== null && (
              <button
                type="button"
                onClick={() => {
                  setActivePillar(null);
                  setClosedNotice("");
                }}
                className="text-[11px] font-medium text-white/60 hover:text-white underline underline-offset-4 transition"
              >
                Reset Tampilan
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {EVENT_LIST.map((ev) => {
              const q = getEventQuota(ev);
              const isOpen = !q.isFull;
              const active = activePillar === ev.id;
              const evRunning = ev.id === "running";

              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => handleChoosePillar(ev.id)}
                  className={`text-left rounded-2xl p-5 border transition-all duration-300 ${
                    active
                      ? evRunning
                        ? "bg-[#231510]/90 border-amber-300/75 shadow-[0_0_25px_rgba(251,191,36,0.18)]"
                        : "bg-[#063123]/90 border-[#34D399]/75 shadow-[0_0_25px_rgba(0,179,126,0.2)]"
                      : "bg-black/35 border-white/12 hover:bg-black/50 hover:-translate-y-0.5 hover:border-white/25"
                  } active:scale-[0.98]`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-md ${
                          isOpen
                            ? evRunning
                              ? "bg-amber-400/20 text-amber-200"
                              : "bg-[#00B37E]/25 text-[#6EE7B7]"
                            : "bg-white/[0.09] text-white/65"
                        }`}
                      >
                        {isOpen ? "Tersedia" : "Belum Dibuka"}
                      </span>
                      {ev.tag && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/[0.08] text-white/85">
                          {ev.tag}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-semibold text-white tabular-nums shrink-0">
                      {ev.price}
                    </span>
                  </div>

                  <p className="text-base font-bold text-white leading-snug">
                    {ev.pillarTitle}
                  </p>
                  <p className="text-xs text-white/65 mt-1 leading-relaxed">
                    {ev.tagline}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-white/55">
                    <span>{ev.location}</span>
                    <span className={active ? (evRunning ? "text-amber-300 font-semibold" : "text-[#6EE7B7] font-semibold") : ""}>
                      {active ? "Dipilih" : "Pilih"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {closedNotice && (
            <div className="mt-3 animate-pop-in rounded-xl bg-amber-400/15 border border-amber-300/35 px-4 py-2.5 text-xs font-medium text-amber-100">
              {closedNotice}
            </div>
          )}
        </section>

        {/* TAMPILAN SAAT BELUM MEMILIH */}
        {activePillar === null && (
          <div className="animate-tab-in rounded-2xl border border-white/10 bg-black/25 p-8 text-center">
            <p className="text-sm font-semibold text-white/90">
              Pilih salah satu aktivitas di atas untuk mulai
            </p>
            <p className="text-xs text-white/55 mt-1 max-w-md mx-auto leading-relaxed">
              Pilih <strong className="text-[#6EE7B7]">Back to Nature</strong> untuk trip alam pegunungan atau <strong className="text-amber-300">Running &amp; Networking</strong> untuk sesi lari santai di GBK.
            </p>
          </div>
        )}

        {/* PANEL 2 KOLOM */}
        {activePillar !== null && (
          <div key={activePillar} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start animate-tab-in">
            {/* KOLOM KIRI: INFO EVENT DINAMIS */}
            <aside className="lg:col-span-5 space-y-4">
              <div
                className={`border border-white/[0.12] rounded-2xl p-5 shadow-xl ${
                  isRunning ? "bg-[#1a110e]/90" : "bg-[#041d15]/88"
                }`}
              >
                <div className="pb-4 border-b border-white/10">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`inline-block text-[10px] font-semibold uppercase tracking-wider border px-2.5 py-0.5 rounded-md tabular-nums ${
                        isRunning
                          ? "text-pink-200 border-pink-300/35"
                          : "text-amber-200 border-amber-300/35"
                      }`}
                    >
                      {totalQuota > 0 ? `Max ${totalQuota} Orang` : "Segera Hadir"}
                    </span>
                    <span
                      className={`text-sm font-semibold border px-2.5 py-0.5 rounded-md tabular-nums ${
                        isRunning
                          ? "text-amber-300 border-amber-300/35"
                          : "text-[#6EE7B7] border-[#34D399]/35"
                      }`}
                    >
                      {selectedEvent.price}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white leading-snug">
                    {selectedEvent.shortTitle}
                  </h2>
                  <p className="text-xs text-white/65 mt-0.5">
                    {selectedEvent.date} · {selectedEvent.location}
                  </p>

                  <div className="mt-3.5 rounded-xl bg-black/30 border border-white/[0.08] p-3">
                    <div className="flex items-center justify-between text-[11px] font-medium mb-2">
                      <span className={`inline-flex items-center gap-1.5 ${isClosed ? "text-rose-200" : isRunning ? "text-amber-200" : "text-[#A7F3D0]"}`}>
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isClosed ? "bg-rose-400 animate-pulse" : isRunning ? "bg-amber-300" : "bg-[#34D399]"
                          }`}
                        />
                        {isClosed ? "Pendaftaran Ditutup" : "Sisa Kuota"}
                      </span>
                      <span className="text-white/95 font-semibold tabular-nums">
                        {isClosed ? "Belum Dibuka / Penuh" : `${remainingQuota} / ${totalQuota}`}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isClosed
                            ? "bg-rose-500/85"
                            : isRunning
                            ? "bg-gradient-to-r from-amber-400 via-pink-400 to-amber-400 animate-quota-bar"
                            : "bg-gradient-to-r from-[#00B37E] via-[#6EE7B7] to-[#00B37E] animate-quota-bar"
                        }`}
                        style={{ width: `${isClosed ? 100 : Math.max(8, filledPercent)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Rute Pendakian / Lari */}
                <div className="py-4 border-b border-white/10">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider mb-1 px-1">
                    <span className={isRunning ? "text-amber-300" : "text-[#6EE7B7]"}>Start</span>
                    <span className="text-white/50 font-medium normal-case">{selectedEvent.trailLabel}</span>
                    <span className={isRunning ? "text-pink-300" : "text-amber-200"}>Finish</span>
                  </div>

                  <div className="w-full h-16 mb-4 flex items-center justify-center">
                    <svg
                      viewBox="0 0 240 60"
                      className="w-full h-full overflow-visible"
                      preserveAspectRatio="xMidYMid meet"
                      fill="none"
                    >
                      <path
                        id="kawahRatuTrail"
                        d="M 16 48 C 60 48, 76 28, 120 36 C 164 44, 184 22, 224 26"
                        stroke="none"
                      />
                      <path
                        d="M 16 48 C 60 48, 76 28, 120 36 C 164 44, 184 22, 224 26"
                        stroke={isRunning ? "rgba(251,191,36,0.18)" : "rgba(52,211,153,0.16)"}
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 16 48 C 60 48, 76 28, 120 36 C 164 44, 184 22, 224 26"
                        stroke={isRunning ? "#FBBF24" : "#6EE7B7"}
                        strokeWidth="1.8"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                      />
                      <circle cx="16" cy="48" r="3.5" fill={isRunning ? "#FBBF24" : "#34D399"} />
                      <path
                        d="M 224 26 V 11 M 224 11.5 L 233 15 L 224 18.5"
                        stroke={isRunning ? "#F472B6" : "#FCD34D"}
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <g>
                        <animateMotion
                          dur={isRunning ? "3.4s" : "5s"}
                          repeatCount="indefinite"
                          rotate="0"
                          keyPoints="0;1"
                          keyTimes="0;1"
                          calcMode="linear"
                        >
                          <mpath href="#kawahRatuTrail" />
                        </animateMotion>

                        {isRunning ? (
                          /* Siluet Pelari (Sprinter Pose Proporsional) */
                          <g transform="translate(-14, -24)" className="animate-run-bounce">
                            {/* Speed lines */}
                            <path d="M1 8 H5 M0 12 H4" stroke="#F472B6" strokeWidth="1.2" strokeLinecap="round" opacity="0.85" />
                            {/* Kepala */}
                            <circle cx="16.5" cy="4" r="2.1" fill="#FDE68A" />
                            {/* Tubuh condong ke depan */}
                            <path d="M14.5 7 L10.5 13.5" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
                            {/* Lengan depan terangkat */}
                            <path d="M13.8 8 L17.5 10.5 L19.5 8" stroke="#FDE68A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                            {/* Lengan belakang mengayun */}
                            <path d="M13.8 8 L9.5 9.5 L7.5 12" stroke="#FDE68A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                            {/* Kaki depan menekuk */}
                            <path d="M10.5 13.5 L15 15.5 L16 20.5" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            {/* Kaki belakang mendorong lurus */}
                            <path d="M10.5 13.5 L7 17 L4 19.5" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </g>
                        ) : (
                          /* Siluet Pendaki dengan Daypack & Trekking Pole */
                          <g transform="translate(-10, -25)" className="animate-hike-step">
                            <circle cx="11" cy="4" r="1.9" fill="#A7F3D0" />
                            <rect x="6" y="7.5" width="3.5" height="6" rx="1" fill="#6EE7B7" opacity="0.95" />
                            <path
                              d="M10.5 8 L9.5 13.2 L12.5 16.5 L11.5 21 M9.5 13.2 L7 15.8 L5.5 20.5 M10.5 9 L13.5 11.5"
                              stroke="#A7F3D0"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M14.2 10.5 L15.8 21"
                              stroke="#6EE7B7"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                            />
                          </g>
                        )}
                      </g>
                    </svg>
                  </div>

                  {/* Meeting Point & Destinasi dengan Animasi Rapi di Dalam Kotak */}
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <a
                      href={selectedEvent.meetingPoint.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-2.5 p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] hover:border-white/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                      <div className={`relative mt-0.5 flex h-7 w-7 items-center justify-center rounded-lg border shrink-0 overflow-hidden ${isRunning ? "border-amber-300/40 text-amber-300" : "border-[#34D399]/40 text-[#6EE7B7]"}`}>
                        <span className={`animate-pin-ring absolute h-4 w-4 rounded-full border ${isRunning ? "border-amber-300" : "border-[#34D399]"}`} />
                        <svg className="relative w-3.5 h-3.5 animate-soft-scale" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="text-white/55 text-[10px]">Meeting Point</p>
                        <p className="font-semibold text-white leading-tight mt-0.5">
                          {selectedEvent.meetingPoint.title}
                        </p>
                        <p className="text-white/55 text-[10px]">{selectedEvent.meetingPoint.sub}</p>
                      </div>
                    </a>

                    <a
                      href={selectedEvent.destination.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-2.5 p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] hover:border-white/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                      <div className={`relative mt-0.5 flex h-7 w-7 items-center justify-center rounded-lg border shrink-0 overflow-hidden ${isRunning ? "border-pink-300/40 text-pink-200" : "border-amber-300/40 text-amber-200"}`}>
                        <span className={`animate-pin-ring absolute h-4 w-4 rounded-full border ${isRunning ? "border-pink-300" : "border-amber-300"}`} />
                        <svg className="relative w-3.5 h-3.5 animate-soft-scale" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2L2 19h20L12 2zm0 4.5l6.2 10.5H5.8L12 6.5z" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="text-white/55 text-[10px]">Destinasi</p>
                        <p className="font-semibold text-white leading-tight mt-0.5">
                          {selectedEvent.destination.title}
                        </p>
                        <p className="text-white/55 text-[10px]">{selectedEvent.destination.sub}</p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Tab Info */}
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
                            ? isRunning
                              ? "border-amber-300/60 text-amber-200 bg-white/[0.06]"
                              : "border-[#34D399]/60 text-[#6EE7B7] bg-white/[0.06]"
                            : "border-transparent text-white/60 hover:text-white hover:border-white/15"
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>

                <div key={`${selectedEvent.id}-${infoTab}`} className="mt-3.5 animate-tab-in">
                  {infoTab === "benefit" && (
                    <div className="grid grid-cols-2 gap-2">
                      {currentBenefits.map((item, idx) => {
                        const isLast = idx === currentBenefits.length - 1;
                        return (
                          <div
                            key={item.label}
                            className={`flex items-center gap-2 text-[11px] font-medium bg-transparent hover:bg-white/[0.05] border border-white/10 text-white/90 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                              isLast ? "col-span-2 justify-center" : ""
                            }`}
                          >
                            <BenefitIcon type={item.icon} isRunning={isRunning} />
                            <span className="leading-tight">{item.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {infoTab === "rundown" && (
                    <div className="space-y-2 max-h-[205px] overflow-y-auto pr-1">
                      {currentRundown.map((item) => (
                        <div
                          key={item.time}
                          className="flex gap-2.5 text-[11px] pb-1.5 border-b border-white/[0.06] last:border-0"
                        >
                          <span className={`shrink-0 font-semibold w-24 tabular-nums ${isRunning ? "text-amber-200" : "text-[#A7F3D0]"}`}>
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
                        {currentPack.map((item) => (
                          <div
                            key={item}
                            className="text-[11px] font-medium bg-transparent border border-white/10 text-white/90 px-2.5 py-2 rounded-xl text-center"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                      <p className="text-[11px] text-white/55 mt-2.5 leading-relaxed">
                        Obat-obatan sederhana dan starter pack di atas menjadi tanggung jawab masing-masing peserta.
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 text-center">
                  <p className="text-[11px] text-white/55">
                    Link Grup WhatsApp otomatis muncul setelah pendaftaran selesai.
                  </p>
                </div>
              </div>

              {/* Kartu Tanya CP Fikri dengan Animasi Online Pulse & Hover Glow */}
              <a
                href={getFikriWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between gap-3 border border-white/[0.12] rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
                  isRunning
                    ? "bg-[#1a110e]/90 hover:border-amber-300/60 hover:shadow-[0_0_20px_rgba(251,191,36,0.18)]"
                    : "bg-[#041d15]/88 hover:border-[#34D399]/60 hover:shadow-[0_0_20px_rgba(52,211,153,0.18)]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`relative flex h-10 w-10 items-center justify-center rounded-xl border shrink-0 ${isRunning ? "bg-amber-400/15 border-amber-300/35 text-amber-300" : "bg-[#00B37E]/20 border-[#34D399]/35 text-[#6EE7B7]"}`}>
                    <svg className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.37-.15-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                    </svg>
                    <span className={`animate-cp-pulse absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5 rounded-full border-2 border-[#06291E] ${isRunning ? "bg-amber-300" : "bg-[#34D399]"}`} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Tanya CP Fikri</p>
                    <p className="text-[11px] text-white/60">Fast response via WhatsApp</p>
                  </div>
                </div>
                <span className={`text-[11px] font-semibold border px-3 py-1.5 rounded-lg transition-colors ${isRunning ? "text-amber-200 border-amber-300/35 group-hover:bg-amber-400 group-hover:text-black" : "text-[#6EE7B7] border-[#34D399]/35 group-hover:bg-[#00B37E] group-hover:text-white"}`}>
                  Chat
                </span>
              </a>
            </aside>

            {/* KOLOM KANAN: FORMULIR PENDAFTARAN */}
            <section
              className={`lg:col-span-7 border border-white/[0.12] rounded-2xl p-5 sm:p-7 shadow-xl ${
                isRunning ? "bg-[#1a110e]/90" : "bg-[#041d15]/88"
              }`}
            >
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
                  <p className="text-xs sm:text-sm text-white/75 mt-2 max-w-sm mx-auto leading-relaxed">
                    Data kamu untuk <strong className="text-white">{selectedEvent.title}</strong> sudah masuk ke sistem. Silakan gabung ke grup WhatsApp untuk info selanjutnya.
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
                      className="w-full py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/15 text-white text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
                    >
                      Daftarkan Peserta Lain
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/10">
                    <div>
                      <h2 className="text-lg font-bold text-white">
                        {step === 1 ? "Data Diri Peserta" : "Pembayaran QRIS"}
                      </h2>
                    </div>
                    {!selectedEvent.isFree && (
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold text-[#6EE7B7] tabular-nums">
                          {step}/2
                        </span>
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
                    )}
                  </div>

                  {step === 1 && (
                    <form onSubmit={goToStep2} className="space-y-3.5 animate-tab-in">
                      <div
                        className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-3 ${
                          isRunning
                            ? "bg-amber-400/10 border-amber-300/30"
                            : "bg-[#00B37E]/10 border-[#34D399]/30"
                        }`}
                      >
                        <p className="text-xs sm:text-sm font-semibold text-white truncate">
                          {selectedEvent.title}
                        </p>
                        <span
                          className={`text-xs font-semibold shrink-0 whitespace-nowrap tabular-nums px-2 py-0.5 rounded-md border ${
                            isRunning
                              ? "text-amber-200 border-amber-300/35 bg-amber-400/10"
                              : "text-[#6EE7B7] border-[#34D399]/35 bg-[#00B37E]/10"
                          }`}
                        >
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
                            className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:bg-black/40 focus:outline-none transition"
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
                            className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:bg-black/40 focus:outline-none transition"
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
                            className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:bg-black/40 focus:outline-none transition"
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
                            className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:bg-black/40 focus:outline-none transition"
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
                          className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:bg-black/40 focus:outline-none transition"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => setReadyStarterPack((prev) => !prev)}
                        className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-all duration-200 active:scale-[0.99] ${
                          readyStarterPack
                            ? isRunning
                              ? "bg-amber-400/15 border-amber-300/50"
                              : "bg-[#00B37E]/15 border-[#34D399]/50"
                            : "bg-black/25 border-white/10 hover:bg-white/[0.06]"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200 ${
                            readyStarterPack
                              ? isRunning
                                ? "bg-amber-400 border-amber-300 text-black scale-105"
                                : "bg-[#00B37E] border-[#34D399] text-white shadow-[0_0_12px_rgba(52,211,153,0.45)] scale-105"
                              : "bg-white/[0.05] border-white/25"
                          }`}
                        >
                          <svg
                            className={`w-3.5 h-3.5 transition-all duration-200 ${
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

                      <button
                        type="submit"
                        disabled={isClosed}
                        className={`w-full font-semibold text-sm py-3.5 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                          isClosed
                            ? "bg-white/5 border-white/10 text-white/45 cursor-not-allowed"
                            : isRunning
                            ? "bg-amber-400/15 hover:bg-amber-400/25 border-amber-300/60 text-amber-200 hover:text-white hover:-translate-y-0.5 active:scale-[0.97]"
                            : "animate-cta-glow bg-[#00B37E]/[0.1] hover:bg-[#00B37E]/[0.22] border-[#34D399]/60 hover:border-[#6EE7B7] text-[#A7F3D0] hover:text-white hover:-translate-y-0.5 active:scale-[0.97]"
                        }`}
                      >
                        {isClosed
                          ? "Pendaftaran Belum Dibuka / Ditutup"
                          : selectedEvent.isFree
                          ? "Daftar Sekarang (Gratis)"
                          : "Lanjut ke Pembayaran"}
                      </button>
                    </form>
                  )}

                  {step === 2 && !selectedEvent.isFree && (
                    <div className="space-y-4 animate-tab-in">
                      <div className="bg-black/30 border border-white/10 rounded-xl p-4 text-center">
                        <div className="inline-flex items-center gap-2 mb-1">
                          <p className="text-xs font-semibold text-[#6EE7B7] tabular-nums">
                            Total Biaya: {selectedEvent.price}
                          </p>
                          <button
                            type="button"
                            onClick={handleCopyNominal}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-white/90 transition"
                          >
                            {copiedPrice ? "Tersalin" : "Salin"}
                          </button>
                        </div>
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

                      <label className="block w-full rounded-xl border border-dashed border-[#34D399]/40 bg-black/25 hover:bg-white/[0.07] p-4 text-center cursor-pointer transition-all duration-200 hover:-translate-y-0.5">
                        {paymentFile ? (
                          <div>
                            <p className="text-xs font-semibold text-[#6EE7B7]">File Terpilih</p>
                            <p className="text-xs text-white truncate mt-0.5">{paymentFile.name}</p>
                          </div>
                        ) : (
                          <div>
                            <p className="text-xs font-semibold text-white tabular-nums">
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
                          className="col-span-1 bg-white/[0.05] hover:bg-white/[0.12] border border-white/15 hover:border-[#34D399]/40 text-white text-xs font-semibold py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
                        >
                          Kembali
                        </button>
                        <button
                          type="button"
                          onClick={handleFinalSubmit}
                          className="col-span-2 animate-cta-glow bg-[#00B37E]/[0.1] hover:bg-[#00B37E]/[0.22] border border-[#34D399]/60 hover:border-[#6EE7B7] text-[#A7F3D0] hover:text-white text-sm font-semibold py-3.5 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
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
        )}
      </div>
    </div>
  );
}
