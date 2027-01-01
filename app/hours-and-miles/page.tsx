"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { HoursAndMilesLogo } from "../components/Navbar";
import {
  fileToPayload,
  submitToSheet,
} from "../lib/submitRegistration";

const CP_FIKRI_WA = "6289638689825";
const WA_GROUP_URL = "https://bit.ly/hoursnmiles";

const EVENT_OPTIONS = [
  "Back to Nature: Explore Kawah Ratu (9 Jan 2027)",
  "Running & Networking (Mingguan)",
  "Back to Nature — Sari Ater Hot Spring",
];

const BENEFITS = [
  "Transport Pulang Pergi",
  "Tiket Masuk Kawah Ratu",
  "Sunscreen Somethinc",
  "Snack dan Air Mineral",
  "Dokumentasi",
];

const STARTER_PACK = [
  "Botol Minum",
  "Sepatu Hiking",
  "Baju Ganti",
  "Obat-obatan Pribadi",
  "Jas Hujan",
  "Tas / Daypack",
];

const RUNDOWN = [
  { time: "06.30 – 07.00", activity: "Meeting Point Alun-alun Bogor Gate 8 Shelter Grab" },
  { time: "07.00 – 09.00", activity: "Perjalanan Menuju Destinasi" },
  { time: "09.00 – 09.15", activity: "Sampai di Basecamp" },
  { time: "09.15 – 10.00", activity: "Mulai Tracking menuju Kawah Ratu" },
  { time: "11.30 – 12.00", activity: "Foto-foto di Kawah Ratu" },
  { time: "12.00 – 12.30", activity: "Isoma & Prepare Pulang" },
  { time: "12.30 – 15.00", activity: "Tracking menuju Basecamp" },
  { time: "15.00 – 15.30", activity: "Prepare Pulang" },
  { time: "15.30 – 17.30", activity: "Perjalanan Kembali ke Stasiun Bogor" },
];

const BACK_TO_NATURE_OPTIONS = [
  {
    tag: "Hot Spring & Wellness",
    title: "Sari Ater Hot Spring Resort (Ciater, Subang)",
    desc: "Area 30 ha di lereng Gunung Tangkuban Parahu. Bisa kombinasi jogging pagi sejuk, berendam air panas alami, berkuda, panahan, bersepeda, hingga area camping park/glamping.",
    link: "https://www.sariater-hotel.com/",
    linkLabel: "Lihat sariater-hotel.com",
  },
  {
    tag: "Tea Walk & Outbound",
    title: "Trekking Kebun Teh & Fun Games",
    desc: "Jalan santai di perkebunan teh Ciater/Puncak, cocok untuk pemula yang ingin olahraga ringan sambil menikmati udara pegunungan dan sesi ngobrol bareng.",
  },
  {
    tag: "Camp & Firelight",
    title: "Glamping, Campervan & Api Unggun",
    desc: "Alternatif santai tanpa ribet bawa alat camp sendiri—bisa diisi BBQ bareng, refleksi malam, dan sesi lepas HP seharian.",
  },
  {
    tag: "Water Adventure",
    title: "River Tubing & Susur Sungai",
    desc: "Aktivitas seru berbasis air buat yang ingin suasana lebih playful dari sekadar trekking menuju curug.",
  },
];

export default function HoursAndMilesPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [eventChoice, setEventChoice] = useState(EVENT_OPTIONS[0]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [instagram, setInstagram] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [readyStarterPack, setReadyStarterPack] = useState(false);
  const [paymentFile, setPaymentFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!loading) {
      setLoadingStep(0);
      return;
    }
    const t1 = setTimeout(() => setLoadingStep(1), 900);
    const t2 = setTimeout(() => setLoadingStep(2), 2100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [loading]);

  function getFikriWhatsAppUrl() {
    const participantName = fullName.trim() || "Calon Peserta";
    const message = `Halo Kak Fikri (Hours & Miles), saya ${participantName}. Saya sudah mendaftar ${eventChoice}, mau tanya terkait pendaftaran saya.`;
    return `https://wa.me/${CP_FIKRI_WA}?text=${encodeURIComponent(message)}`;
  }

  function goToStep2(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!fullName.trim() || !email.trim() || !whatsapp.trim()) {
      setErrorMsg("Lengkapi dulu Nama Lengkap, Email, dan Nomor WhatsApp.");
      return;
    }
    if (!readyStarterPack) {
      setErrorMsg("Centang konfirmasi kesiapan starter pack & obat pribadi untuk melanjutkan.");
      return;
    }
    setStep(2);
  }

  async function handleFinalSubmit() {
    setErrorMsg("");
    if (!paymentFile) {
      setErrorMsg("Unggah dulu bukti transfer QRIS untuk mengunci slot kamu.");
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
        harapan: eventChoice,
        detailBuku: emergencyContact ? `Kontak Darurat: ${emergencyContact}` : "-",
        paymentFile: paymentPayload,
      });

      setSubmitted(true);
    } catch (err) {
      const detail =
        err instanceof Error
          ? err.message
          : "Koneksi sempat terputus. Silakan coba kirim ulang.";
      setErrorMsg(`Pendaftaran belum terkirim: ${detail}`);
    } finally {
      setLoading(false);
    }
  }

  const processSteps = [
    "Memeriksa bukti pembayaran",
    "Menyimpan data ke Spreadsheet",
    "Menyiapkan konfirmasi pendaftaran",
  ];

  const isKawahRatu = eventChoice.includes("Kawah Ratu");

  return (
    <div className="relative min-h-screen bg-animated-gradient text-white overflow-x-hidden pb-24">
      {/* Ambient cahaya gradasi (sinkron dengan halaman utama) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#00B37E]/20 blur-[120px] animate-orb" />
        <div
          className="absolute top-[45%] -right-24 w-[30rem] h-[30rem] rounded-full bg-[#00657F]/25 blur-[130px] animate-orb"
          style={{ animationDelay: "3s" }}
        />
      </div>

      {/* OVERLAY ANIMASI PENGIRIMAN */}
      {loading && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="animate-modal-in bg-gradient-to-b from-[#0A3E2F] to-[#052118] border border-white/15 rounded-3xl shadow-2xl max-w-sm w-full p-7 text-center">
            <div className="relative w-14 h-14 mx-auto mb-5">
              <div className="absolute inset-0 rounded-full border-4 border-white/10" />
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#34D399] border-r-[#6EE7B7] animate-spin" />
              <div className="absolute inset-2.5 rounded-full bg-[#0A3E2F] flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-[#34D399] animate-ping" />
              </div>
            </div>

            <h3 className="text-base font-extrabold text-white tracking-tight">
              Sedang Mengirim Pendaftaran
            </h3>
            <p className="text-xs text-white/65 mt-1 mb-5">
              Tunggu sebentar ya, jangan tutup halaman ini dulu.
            </p>

            <div className="space-y-2.5 text-left bg-white/[0.06] rounded-2xl p-4 border border-white/10">
              {processSteps.map((label, idx) => {
                const isDone = loadingStep > idx;
                const isCurrent = loadingStep === idx;
                return (
                  <div key={label} className="flex items-center gap-2.5 text-xs">
                    {isDone ? (
                      <span className="w-4 h-4 rounded-full bg-[#00B37E] text-white flex items-center justify-center shrink-0">
                        <svg className="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2.5 6L5 8.5L9.5 3.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    ) : isCurrent ? (
                      <span className="w-4 h-4 rounded-full border-2 border-[#34D399] border-t-transparent animate-spin shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-white/25 bg-white/5 shrink-0" />
                    )}
                    <span
                      className={
                        isDone
                          ? "font-semibold text-[#6EE7B7]"
                          : isCurrent
                          ? "font-bold text-white"
                          : "text-white/45"
                      }
                    >
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24">
        {/* NAVIGASI KEMBALI */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#6EE7B7] hover:text-white transition-colors mb-6"
        >
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none">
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

        {/* HERO */}
        <section className="pb-12 sm:pb-16 animate-pop-in">
          <div className="h-12 flex items-center justify-start mb-4 [&>*]:h-10 [&>*]:w-auto [&>*]:object-contain">
            <HoursAndMilesLogo size="lg" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6EE7B7] mb-3">
            10% Sport &bull; 10% Networking &bull; 80% Have Fun
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] max-w-2xl mb-4">
            Paces doesn&apos;t matter,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] via-[#A7F3D0] to-[#34D399] animate-shimmer-text">
              let&apos;s run and fun.
            </span>
          </h1>
          <p className="text-white/75 text-sm sm:text-base leading-relaxed max-w-xl mb-7">
            Bukan tentang siapa yang paling cepat, tapi tentang berani bergerak,
            eksplor alam, dan pulang membawa circle baru.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#daftar"
              className="btn-shine px-6 py-3 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold text-center transition active:scale-95"
            >
              Daftar Explore Kawah Ratu
            </a>
            <a
              href={WA_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-sm font-semibold text-center transition active:scale-95"
            >
              Grup WhatsApp Hours &amp; Miles
            </a>
          </div>
        </section>

        {/* HIGHLIGHT EVENT: EXPLORE KAWAH RATU */}
        <section id="kawah-ratu" className="pb-14">
          <div className="card-glow bg-white/[0.07] border border-white/[0.1] backdrop-blur-xl rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-5 border-b border-white/10">
              <div>
                <span className="inline-block bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                  Back to Nature &bull; Open Trip (Max 20 Orang)
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Explore Kawah Ratu
                </h2>
                <p className="text-xs sm:text-sm text-white/70 mt-1">
                  One Day Trip &bull; Gunung Sari, Pamijahan, Bogor &bull; Supported by Somethinc
                </p>
              </div>
              <div className="bg-white/[0.06] border border-[#34D399]/35 rounded-2xl px-5 py-3 text-left sm:text-right">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                  Biaya Trip
                </p>
                <p className="text-2xl font-extrabold text-white">Rp190.000</p>
                <p className="text-[11px] text-white/60">per individu</p>
              </div>
            </div>

            {/* Info Grid: Jadwal, Meeting Point, Lokasi */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              <div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#6EE7B7]">
                  Hari &amp; Waktu
                </p>
                <p className="text-sm font-extrabold text-white mt-1">
                  Sabtu, 9 Januari 2027
                </p>
                <p className="text-xs text-white/60 mt-0.5">07.00 WIB s/d Selesai</p>
              </div>
              <div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#6EE7B7]">
                  Meeting Point
                </p>
                <p className="text-sm font-extrabold text-white mt-1">
                  Shelter Grab Gate 8
                </p>
                <p className="text-xs text-white/60 mt-0.5">Alun-alun Bogor</p>
              </div>
              <div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#6EE7B7]">
                  Destinasi
                </p>
                <p className="text-sm font-extrabold text-white mt-1">Kawah Ratu</p>
                <p className="text-xs text-white/60 mt-0.5">
                  Gunung Sari, Pamijahan, Bogor
                </p>
              </div>
            </div>

            {/* Benefit, Starter Pack & Rundown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#6EE7B7] mb-3">
                    Benefit Termasuk
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-white/85">
                    {BENEFITS.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#6EE7B7] mb-3">
                    Item&apos;s Starter Pack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {STARTER_PACK.map((item) => (
                      <span
                        key={item}
                        className="text-xs font-semibold bg-white/[0.07] border border-white/10 text-white/85 px-3 py-1.5 rounded-full"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-white/50 mt-3 leading-relaxed">
                    *Obat-obatan sederhana &amp; starter pack di atas menjadi
                    tanggung jawab masing-masing peserta.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white/[0.05] border border-white/[0.08] rounded-2xl p-5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#6EE7B7] mb-3">
                  Rundown Perjalanan
                </h3>
                <div className="space-y-2.5">
                  {RUNDOWN.map((item) => (
                    <div
                      key={item.time}
                      className="flex items-start gap-3 text-xs sm:text-sm pb-2 border-b border-white/[0.06] last:border-0 last:pb-0"
                    >
                      <span className="shrink-0 font-mono font-bold text-[#A7F3D0] w-28">
                        {item.time}
                      </span>
                      <span className="text-white/85">{item.activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FORM DAFTAR + UPLOAD QRIS -> GOOGLE SHEETS */}
        <section id="daftar" className="pb-16 scroll-mt-24">
          {submitted ? (
            <div className="max-w-xl mx-auto bg-white/[0.07] border border-[#34D399]/35 backdrop-blur-xl rounded-3xl p-7 sm:p-10 text-center animate-modal-in">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00B37E] to-[#34D399] text-white flex items-center justify-center mx-auto mb-5 shadow-lg shadow-[#00B37E]/30">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12.5L9.5 17L19 7.5"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="inline-block bg-[#00B37E]/25 text-[#A7F3D0] text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
                Pendaftaran Berhasil
              </span>
              <h2 className="text-2xl font-extrabold text-white">
                Sampai ketemu, {fullName}!
              </h2>
              <p className="text-sm text-white/75 mt-2 leading-relaxed">
                Data pendaftaran &amp; bukti transfermu untuk{" "}
                <strong className="text-white">{eventChoice}</strong> sudah masuk
                ke sistem spreadsheet Grow Bareng.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={WA_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine w-full py-3.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold transition"
                >
                  Masuk Grup WhatsApp Hours &amp; Miles
                </a>
                <a
                  href={getFikriWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition"
                >
                  Hubungi CP Fikri (+62 896-3868-9825)
                </a>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="w-full py-3 rounded-full bg-transparent hover:bg-white/10 border border-white/15 text-white/75 text-xs font-semibold transition"
                >
                  Daftarkan Peserta Lain
                </button>
              </div>
            </div>
          ) : (
            <div className="card-glow bg-white/[0.07] border border-white/[0.1] backdrop-blur-xl rounded-3xl p-6 sm:p-10">
              {/* Stepper Header */}
              <div className="flex items-center justify-between mb-6 pb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#00B37E] text-white text-sm font-extrabold flex items-center justify-center">
                    {step}
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                      Langkah {step} dari 2
                    </p>
                    <h2 className="text-lg sm:text-xl font-extrabold text-white">
                      {step === 1
                        ? "Form Pendaftaran Hours & Miles"
                        : "Pembayaran QRIS & Upload Bukti"}
                    </h2>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`h-2 w-8 rounded-full transition-colors ${
                      step >= 1 ? "bg-[#34D399]" : "bg-white/15"
                    }`}
                  />
                  <span
                    className={`h-2 w-8 rounded-full transition-colors ${
                      step >= 2 ? "bg-[#34D399]" : "bg-white/15"
                    }`}
                  />
                </div>
              </div>

              {/* STEP 1 */}
              {step === 1 && (
                <form onSubmit={goToStep2} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-white mb-1.5">
                      Pilih Event <span className="text-[#34D399]">*</span>
                    </label>
                    <select
                      value={eventChoice}
                      onChange={(e) => setEventChoice(e.target.value)}
                      className="w-full rounded-2xl border border-white/15 bg-[#0A3529] focus:bg-[#0D4233] px-4 py-3.5 text-sm font-semibold text-white focus:border-[#34D399] focus:outline-none transition"
                    >
                      {EVENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#06291E] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-white mb-1.5">
                        Nama Lengkap <span className="text-[#34D399]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Nama lengkap kamu"
                        className="w-full rounded-2xl border border-white/15 bg-white/[0.06] focus:bg-white/[0.1] px-4 py-3.5 text-sm font-medium text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white mb-1.5">
                        Alamat Email Aktif <span className="text-[#34D399]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="w-full rounded-2xl border border-white/15 bg-white/[0.06] focus:bg-white/[0.1] px-4 py-3.5 text-sm font-medium text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-white mb-1.5">
                        Nomor WhatsApp <span className="text-[#34D399]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="08xxxxxxxxxx"
                        className="w-full rounded-2xl border border-white/15 bg-white/[0.06] focus:bg-white/[0.1] px-4 py-3.5 text-sm font-medium text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white mb-1.5">
                        Username Instagram
                      </label>
                      <input
                        type="text"
                        value={instagram}
                        onChange={(e) => setInstagram(e.target.value)}
                        placeholder="@username"
                        className="w-full rounded-2xl border border-white/15 bg-white/[0.06] focus:bg-white/[0.1] px-4 py-3.5 text-sm font-medium text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-white mb-1.5">
                      Kontak Darurat (Opsional — Nama &amp; No. WA)
                    </label>
                    <input
                      type="text"
                      value={emergencyContact}
                      onChange={(e) => setEmergencyContact(e.target.value)}
                      placeholder="Contoh: Ibu / 0812xxxxxxxx"
                      className="w-full rounded-2xl border border-white/15 bg-white/[0.06] focus:bg-white/[0.1] px-4 py-3.5 text-sm font-medium text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none transition"
                    />
                  </div>

                  <label className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.05] border border-white/10 cursor-pointer hover:border-[#34D399]/35 transition">
                    <input
                      type="checkbox"
                      checked={readyStarterPack}
                      onChange={(e) => setReadyStarterPack(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[#00B37E] shrink-0"
                    />
                    <span className="text-xs text-white/80 leading-relaxed">
                      Saya siap membawa starter pack pribadi (botol minum, sepatu
                      hiking, baju ganti, jas hujan, tas, dan obat-obatan pribadi)
                      sebagai tanggung jawab masing-masing peserta.
                    </span>
                  </label>

                  {errorMsg && (
                    <p className="text-xs font-bold text-rose-200 bg-rose-500/20 border border-rose-400/35 px-4 py-3 rounded-xl">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-shine w-full bg-[#00B37E] hover:bg-[#00CA8E] text-white font-extrabold text-sm sm:text-base py-4 rounded-full shadow-lg shadow-[#00B37E]/25 transition active:scale-[0.98]"
                  >
                    Lanjut ke Pembayaran QRIS &rarr;
                  </button>
                </form>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="bg-white/[0.06] border border-[#34D399]/30 rounded-2xl p-5 text-center">
                    <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#A7F3D0] bg-[#00B37E]/25 px-3.5 py-1 rounded-full mb-2">
                      {isKawahRatu
                        ? "Biaya Trip: Rp190.000 / Individu"
                        : "Pembayaran via QRIS"}
                    </span>
                    <p className="text-xs text-white/75 leading-relaxed max-w-md mx-auto">
                      Scan QRIS resmi{" "}
                      <strong className="text-white">
                        GROW BARENG PAYMENTS, ORG
                      </strong>{" "}
                      menggunakan e-wallet atau m-banking apa pun untuk mengunci
                      slot <strong className="text-white">{eventChoice}</strong>.
                    </p>

                    <div className="max-w-[230px] mx-auto mt-4 bg-white/[0.08] p-3 rounded-2xl border border-white/15">
                      <img
                        src="/qris.jpeg"
                        alt="QRIS Grow Bareng Payments"
                        className="w-full h-auto rounded-xl bg-white"
                      />
                      <a
                        href="/qris.jpeg"
                        download="QRIS-Hours-and-Miles.jpeg"
                        className="inline-block mt-2.5 text-xs font-extrabold text-[#6EE7B7] hover:text-white hover:underline"
                      >
                        Simpan Gambar QRIS
                      </a>
                    </div>
                  </div>

                  <label
                    className={`block w-full min-w-0 rounded-2xl border-2 border-dashed border-[#34D399]/45 bg-white/[0.04] p-5 text-center transition ${
                      loading
                        ? "opacity-50 pointer-events-none"
                        : "hover:bg-white/[0.09] cursor-pointer"
                    }`}
                  >
                    {paymentFile ? (
                      <div className="min-w-0 space-y-1.5">
                        <span className="inline-flex items-center gap-1.5 bg-[#00B37E]/25 text-[#A7F3D0] text-[11px] font-extrabold px-3 py-1 rounded-full">
                          ✓ Bukti Terpilih
                        </span>
                        <p className="w-full truncate px-2 text-xs sm:text-sm font-bold text-white">
                          {paymentFile.name}
                        </p>
                        <p className="text-[11px] text-white/55">
                          Ketuk di sini kalau mau ganti file
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <p className="text-sm font-extrabold text-white">
                          {isKawahRatu
                            ? "Unggah Bukti Transfer Rp190.000"
                            : "Unggah Bukti Transfer QRIS"}
                        </p>
                        <p className="text-xs text-white/55">
                          Format gambar (JPG, PNG) atau PDF
                        </p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      disabled={loading}
                      onChange={(e) => setPaymentFile(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                  </label>

                  {errorMsg && (
                    <p className="text-xs font-bold text-rose-200 bg-rose-500/20 border border-rose-400/35 px-4 py-3 rounded-xl">
                      {errorMsg}
                    </p>
                  )}

                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => {
                        setErrorMsg("");
                        setStep(1);
                      }}
                      className="col-span-1 bg-white/10 hover:bg-white/20 disabled:opacity-50 text-white font-bold text-sm py-4 rounded-full transition"
                    >
                      Kembali
                    </button>
                    <button
                      type="button"
                      disabled={loading}
                      onClick={handleFinalSubmit}
                      className="btn-shine col-span-2 bg-[#00B37E] hover:bg-[#00CA8E] disabled:opacity-50 text-white font-extrabold text-sm sm:text-base py-4 rounded-full shadow-lg shadow-[#00B37E]/25 transition active:scale-[0.98]"
                    >
                      Selesaikan Pendaftaran
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-white/10 text-center">
                <p className="text-xs text-white/60">
                  Butuh info lebih lanjut?{" "}
                  <a
                    href={getFikriWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#6EE7B7] hover:text-white hover:underline"
                  >
                    Chat CP Fikri (+62 896-3868-9825)
                  </a>
                </p>
              </div>
            </div>
          )}
        </section>

        {/* IDE DESTINASI BACK TO NATURE */}
        <section id="back-to-nature" className="pb-10">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6EE7B7] mb-1">
              Explore Opportunities
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Ide Destinasi Back to Nature Lainnya
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BACK_TO_NATURE_OPTIONS.map((item) => (
              <div
                key={item.title}
                className="bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] rounded-2xl p-6 flex flex-col justify-between transition"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold text-[#6EE7B7] bg-[#00B37E]/20 px-3 py-1 rounded-full mb-3">
                    {item.tag}
                  </span>
                  <h3 className="text-base font-extrabold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-xs font-bold text-[#6EE7B7] hover:underline"
                  >
                    {item.linkLabel} &rarr;
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
