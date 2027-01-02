"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

// Ganti dengan URL Web App Google Apps Script kamu
const GOOGLE_SCRIPT_URL = "GANTI_DENGAN_URL_APPS_SCRIPT_KAMU";
const WHATSAPP_GROUP_URL =
  "https://chat.whatsapp.com/IXfa738nC5gK9L4jSv8Knk?s=cl&p=a&iam=2";

type PlacementOption = "Grow Bareng" | "Baca Bareng Club" | "Hours & Miles";

type VolunteerPosition = {
  id: string;
  divisi: string;
  posisi: string;
  penempatan: string;
  status: string;
  kuota: number;
  jobdesc: string;
  benefit: string;
};

const DEFAULT_POSITIONS: VolunteerPosition[] = [
  {
    id: "cd-01",
    divisi: "Creative Design",
    posisi: "Graphic Designer",
    penempatan: "Grow Bareng · Baca Bareng Club · Hours & Miles",
    status: "OPEN",
    kuota: 2,
    jobdesc:
      "Membuat visual poster, feed/carousel media sosial, dan aset pendukung program maupun event komunitas.",
    benefit: "Portofolio nyata, sertifikat, relasi lintas kota",
  },
  {
    id: "sm-01",
    divisi: "Social Media",
    posisi: "Social Media Specialist",
    penempatan: "Grow Bareng · Baca Bareng Club · Hours & Miles",
    status: "OPEN",
    kuota: 2,
    jobdesc:
      "Mengelola konten harian, copywriting, dan interaksi di Instagram/TikTok untuk menjaga engagement ekosistem (>45K followers).",
    benefit: "Pengalaman strategi konten, sertifikat, networking",
  },
  {
    id: "ce-01",
    divisi: "Community & Event",
    posisi: "Event & Community Crew",
    penempatan: "Grow Bareng · Baca Bareng Club · Hours & Miles",
    status: "OPEN",
    kuota: 2,
    jobdesc:
      "Merancang pengalaman peserta dan mengeksekusi kegiatan offline/online seperti Digital Detox, Running & Networking, dan Back to Nature.",
    benefit: "Pengalaman eksekusi event, relasi komunitas, sertifikat",
  },
  {
    id: "bm-01",
    divisi: "Brand Marketing",
    posisi: "Brand & Partnership Support",
    penempatan: "Grow Bareng · Baca Bareng Club · Hours & Miles",
    status: "OPEN",
    kuota: 1,
    jobdesc:
      "Mengelola komunikasi brand, kampanye 30-Day Challenge, serta mendukung kolaborasi eksternal (PAGAR).",
    benefit: "Pengalaman partnership brand, relasi profesional, sertifikat",
  },
  {
    id: "hr-01",
    divisi: "Human Resources",
    posisi: "PIC HR & People Ops",
    penempatan: "Grow Bareng · Baca Bareng Club · Hours & Miles",
    status: "OPEN",
    kuota: 1,
    jobdesc:
      "Mengatur proses onboarding, koordinasi internal divisi, absensi meeting, dan program internal KAMAR (Kerjasama Bareng HR).",
    benefit: "Pengalaman HR praktis, networking, sertifikat",
  },
  {
    id: "mk-01",
    divisi: "Mentor & Kurikulum",
    posisi: "Mentor 30-Day Challenge",
    penempatan: "Khusus Baca Bareng Club",
    status: "OPEN",
    kuota: 2,
    jobdesc:
      "Mendampingi peserta baca pagi 05.00 WIB serta menyusun alur diskusi dan refleksi bacaan di Baca Bareng Club.",
    benefit: "Pengalaman mentoring, akses ekosistem literasi, sertifikat",
  },
];

const PLACEMENT_OPTIONS: PlacementOption[] = [
  "Grow Bareng",
  "Baca Bareng Club",
  "Hours & Miles",
];

const FOUR_VALUES = [
  {
    num: "01",
    title: "Kehadiran",
    desc: "Terlibat aktif dalam proses, bukan sekadar terdaftar di dalam grup.",
  },
  {
    num: "02",
    title: "Kontribusi",
    desc: "Berani membawa ide, kemampuan, dan energi terbaikmu untuk tim.",
  },
  {
    num: "03",
    title: "Komunikasi",
    desc: "Sampaikan ide, kendala, maupun kebutuhanmu secara terbuka dan sehat.",
  },
  {
    num: "04",
    title: "Bertumbuh",
    desc: "Terbuka terhadap feedback, berani belajar dari kesalahan, dan terus berkembang.",
  },
];

const MEETING_RHYTHM = [
  {
    label: "Weekly Meeting",
    desc: "Diskusi rutin mingguan untuk membahas progress, task, dan kendala tiap anggota/divisi.",
  },
  {
    label: "Bi-Weekly Meeting",
    desc: "Evaluasi dan koordinasi dua mingguan antar divisi untuk menyusun langkah berikutnya.",
  },
  {
    label: "Monthly Meeting",
    desc: "Evaluasi bulanan terkait pencapaian, kinerja, dan rencana program bulan berikutnya.",
  },
];

export default function VolunteerPage() {
  const [positions, setPositions] = useState<VolunteerPosition[]>(DEFAULT_POSITIONS);
  const [selectedPos, setSelectedPos] = useState<VolunteerPosition | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form state
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [penempatan, setPenempatan] = useState<PlacementOption>("Grow Bareng");
  const [linkCv, setLinkCv] = useState("");
  const [linkPortofolio, setLinkPortofolio] = useState("");
  const [pengalaman, setPengalaman] = useState("");

  useEffect(() => {
    if (!GOOGLE_SCRIPT_URL.startsWith("http")) return;
    fetch(`${GOOGLE_SCRIPT_URL}?action=volunteer_open`)
      .then((res) => res.json())
      .then((data) => {
        if (
          data?.status === "ok" &&
          Array.isArray(data.positions) &&
          data.positions.length > 0
        ) {
          setPositions(data.positions);
        }
      })
      .catch(() => {
        // Tetap tampilkan data default jika API belum terhubung
      });
  }, []);

  function openForm(pos: VolunteerPosition) {
    setSelectedPos(pos);
    setIsSubmitted(false);
    setErrorMsg("");
    if (pos.divisi.toLowerCase().includes("mentor")) {
      setPenempatan("Baca Bareng Club");
    } else {
      setPenempatan("Grow Bareng");
    }
  }

  function closeForm() {
    setSelectedPos(null);
    setIsSubmitted(false);
    setErrorMsg("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedPos) return;
    if (!nama.trim() || !email.trim() || !whatsapp.trim() || !linkCv.trim()) {
      setErrorMsg("Mohon lengkapi nama, email, nomor WhatsApp, dan link CV.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    const payload = {
      type: "volunteer_apply",
      nama: nama.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      divisi: `${selectedPos.divisi} - ${selectedPos.posisi}`,
      penempatan,
      link_cv: linkCv.trim(),
      link_portofolio: linkPortofolio.trim(),
      pengalaman: pengalaman.trim(),
    };

    try {
      if (GOOGLE_SCRIPT_URL.startsWith("http")) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
      setIsSubmitted(true);
      setNama("");
      setEmail("");
      setWhatsapp("");
      setLinkCv("");
      setLinkPortofolio("");
      setPengalaman("");
    } catch {
      setErrorMsg("Gagal mengirim data. Silakan coba lagi beberapa saat.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const isMentorLocked =
    selectedPos?.divisi.toLowerCase().includes("mentor") ?? false;

  return (
    <div
      className="relative min-h-screen text-[#062C22] antialiased overflow-x-hidden"
      style={{
        fontFamily: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap");

        @keyframes gbColorWave {
          0% { background-position: 0% 50%; }
          33% { background-position: 100% 30%; }
          66% { background-position: 50% 100%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes gbBlobFloat1 {
          0%, 100% { transform: translate3d(-6%, -4%, 0) scale(1); }
          50% { transform: translate3d(12%, 10%, 0) scale(1.16); }
        }
        @keyframes gbBlobFloat2 {
          0%, 100% { transform: translate3d(8%, 6%, 0) scale(1.06); }
          50% { transform: translate3d(-12%, -8%, 0) scale(1.18); }
        }
        @keyframes gbBlobFloat3 {
          0%, 100% { transform: translate3d(0%, 8%, 0) scale(0.96); }
          50% { transform: translate3d(8%, -10%, 0) scale(1.14); }
        }
        @keyframes gbSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes gbDrift {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes gbModalIn {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* Animasi Sinyal / Komunikasi Garis Struktur Organisasi */
        @keyframes orgFlowDash {
          from { stroke-dashoffset: 36; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes orgPulseDown {
          0% { top: -18%; opacity: 0; }
          25% { opacity: 1; }
          75% { opacity: 1; }
          100% { top: 105%; opacity: 0; }
        }
        @keyframes orgPulseRight {
          0% { left: -12%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { left: 105%; opacity: 0; }
        }

        .gb-canvas {
          background: linear-gradient(
            125deg,
            #cef3e0 0%,
            #a7e6c9 26%,
            #c6ecf0 55%,
            #dff7ea 78%,
            #b7edd6 100%
          );
          background-size: 320% 320%;
          animation: gbColorWave 16s ease-in-out infinite;
        }
        .gb-blob-1 { animation: gbBlobFloat1 15s ease-in-out infinite; }
        .gb-blob-2 { animation: gbBlobFloat2 19s ease-in-out infinite; }
        .gb-blob-3 { animation: gbBlobFloat3 22s ease-in-out infinite; }
        .gb-spin-slow { animation: gbSpinSlow 42s linear infinite; }
        .gb-drift { animation: gbDrift 6s ease-in-out infinite; }
        .gb-modal-in { animation: gbModalIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

        .org-line-flow {
          stroke-dasharray: 6 6;
          animation: orgFlowDash 1.4s linear infinite;
        }
        .org-pulse-v {
          animation: orgPulseDown 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .org-pulse-h {
          animation: orgPulseRight 2.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>

      {/* Latar Belakang Animasi & Ornamen Bergerak Grow Bareng */}
      <div className="gb-canvas pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="gb-blob-1 absolute -top-[20%] -left-[12%] h-[65vh] w-[65vw] rounded-full opacity-75"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.38) 0%, rgba(52,211,153,0.18) 45%, transparent 72%)",
            filter: "blur(68px)",
          }}
        />
        <div
          className="gb-blob-2 absolute top-[15%] -right-[14%] h-[62vh] w-[60vw] rounded-full opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(13,148,136,0.30) 0%, rgba(56,189,248,0.20) 48%, transparent 74%)",
            filter: "blur(74px)",
          }}
        />
        <div
          className="gb-blob-3 absolute -bottom-[18%] left-[20%] h-[58vh] w-[58vw] rounded-full opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(5,150,105,0.26) 0%, rgba(167,243,208,0.24) 50%, transparent 74%)",
            filter: "blur(70px)",
          }}
        />

        {/* Ornamen Cincin Tipis Berputar */}
        <svg
          className="gb-spin-slow absolute -top-24 -right-24 h-[420px] w-[420px] opacity-[0.14] text-[#047857]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="0.9" strokeDasharray="6 8" />
          <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="0.7" />
        </svg>

        {/* Ornamen Partikel Halus */}
        <div className="gb-drift absolute top-[26%] left-[7%] h-3 w-3 rounded-full bg-[#047857]/25" />
        <div
          className="gb-drift absolute top-[58%] right-[9%] h-4 w-4 rounded-full bg-[#0D9488]/20"
          style={{ animationDelay: "1.8s" }}
        />
        <div
          className="gb-drift absolute bottom-[18%] left-[14%] h-2.5 w-2.5 rounded-full bg-[#059669]/30"
          style={{ animationDelay: "3.1s" }}
        />
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
        {/* HERO */}
        <section className="mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-emerald-300/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#047857] shadow-sm backdrop-blur-sm mb-4">
            <span className="h-2 w-2 rounded-full bg-[#059669] animate-pulse" />
            Bergabung Bersama Tim
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#053326] leading-[1.08] max-w-3xl">
            Tumbuh &amp; Berdampak Bersama Keluarga Grow Bareng
          </h1>
          <p className="text-sm sm:text-base text-[#134E3A]/85 mt-4 max-w-2xl leading-relaxed font-medium">
            Grow Bareng lahir dari keresahan sederhana: banyak anak muda bingung memulai dan kehilangan arah. Sebelum memilih posisi, kenali dulu nilai, ritme kerja, dan struktur tim kami.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-bold text-[#064E3B]">
            <span className="rounded-full bg-white/75 backdrop-blur-sm border border-emerald-200 px-3.5 py-1.5 shadow-sm">
              &gt;45K Followers
            </span>
            <span className="rounded-full bg-white/75 backdrop-blur-sm border border-emerald-200 px-3.5 py-1.5 shadow-sm">
              &gt;8K Active Members
            </span>
            <span className="rounded-full bg-white/75 backdrop-blur-sm border border-emerald-200 px-3.5 py-1.5 shadow-sm">
              100+ Volunteer Alumni
            </span>
            <span className="rounded-full bg-white/75 backdrop-blur-sm border border-emerald-200 px-3.5 py-1.5 shadow-sm">
              Rating 4.8/5
            </span>
          </div>
        </section>

        {/* COMMUNITY GUIDE & RITME */}
        <section className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-3xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 sm:p-8 shadow-[0_12px_32px_rgba(6,78,59,0.08)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857] mb-1">
              Community Guide
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#053326] mb-5">
              Your Role in Grow Bareng
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {FOUR_VALUES.map((v) => (
                <div
                  key={v.title}
                  className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-[#F0FDF4]/95 to-[#E6F4FE]/90 p-4 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span className="text-[10px] font-extrabold tracking-widest text-[#047857]">
                    {v.num}
                  </span>
                  <h3 className="text-sm font-extrabold text-[#053326] mt-0.5">
                    {v.title}
                  </h3>
                  <p className="text-xs text-[#134E3A]/85 mt-1 leading-relaxed font-medium">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs font-semibold italic text-[#064E3B]/85 leading-relaxed">
              &ldquo;Perjalananmu di Grow Bareng bukan hanya tentang apa yang kamu kerjakan untuk kami, tetapi juga tentang siapa dirimu setelah melewati proses ini.&rdquo;
            </p>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#0D9488] p-6 sm:p-8 text-white shadow-[0_14px_34px_rgba(4,120,87,0.24)] flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-100 mb-1">
                Ritme Koordinasi
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold mb-5">
                Meeting Category
              </h2>
              <div className="space-y-3">
                {MEETING_RHYTHM.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-white/12 border border-white/20 p-3.5 backdrop-blur-sm"
                  >
                    <h3 className="text-sm font-extrabold text-white">{m.label}</h3>
                    <p className="text-xs text-emerald-50/90 mt-0.5 leading-relaxed font-medium">
                      {m.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-5 text-[11px] text-emerald-100/90 font-medium">
              *Apabila berhalangan hadir meeting, wajib konfirmasi ke PIC HR di masing-masing divisi.
            </p>
          </div>
        </section>

        {/* STRUKTUR ORGANISASI — ANIMATED EXECUTIVE ORG CHART */}
        <section className="mb-16">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#047857] mb-1">
                Our Structure
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#053326]">
                Struktur Organisasi Grow Bareng
              </h2>
            </div>
            <p className="text-xs font-medium text-[#134E3A]/75">
              Alur koordinasi aktif dari level eksekutif hingga tim eksekusi
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[32px] border border-white/85 bg-white/65 backdrop-blur-xl p-6 sm:p-10 shadow-[0_18px_48px_rgba(6,78,59,0.09)]">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-teal-400/15 blur-3xl" />

            <div className="relative z-10 flex flex-col items-center">
              {/* LEVEL 1: FOUNDER & CEO */}
              <div className="group relative w-full max-w-sm rounded-3xl bg-gradient-to-br from-[#053326] via-[#065F46] to-[#0D9488] p-[1.5px] shadow-[0_16px_36px_rgba(4,120,87,0.28)] transition-transform duration-300 hover:-translate-y-1">
                <div className="rounded-[22.5px] bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#0F766E] px-6 py-5 text-center text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-ping" />
                    Founder &amp; CEO
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-2">
                    Faisal Reza
                  </h3>
                  <p className="text-xs text-emerald-100/85 mt-1 font-medium">
                    Executive Lead · Grow Bareng Ecosystem
                  </p>
                </div>
              </div>

              {/* KONEKTOR ANIMASI 1: CEO -> COO, CMO, CFO (SVG Flowing Lines) */}
              <div className="hidden sm:block w-full max-w-4xl h-16 relative">
                <svg
                  className="w-full h-full overflow-visible"
                  viewBox="0 0 900 64"
                  preserveAspectRatio="none"
                >
                  {/* Garis Dasar */}
                  <path
                    d="M450 0 L450 28 M150 28 L750 28 M150 28 L150 64 M450 28 L450 64 M750 28 L750 64"
                    fill="none"
                    stroke="rgba(4,120,87,0.22)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Sinyal Komunikasi Bergerak */}
                  <path
                    d="M450 0 L450 28 L150 28 L150 64"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="org-line-flow"
                  />
                  <path
                    d="M450 0 L450 64"
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="org-line-flow"
                    style={{ animationDelay: "0.35s" }}
                  />
                  <path
                    d="M450 0 L450 28 L750 28 L750 64"
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="org-line-flow"
                    style={{ animationDelay: "0.7s" }}
                  />
                  {/* Node Titik Aktif */}
                  <circle cx="450" cy="28" r="4.5" fill="#047857" />
                </svg>
              </div>
              <div className="sm:hidden relative h-8 w-0.5 bg-emerald-400/40 overflow-hidden">
                <div className="org-pulse-v absolute left-0 w-full h-3 bg-gradient-to-b from-transparent via-[#047857] to-transparent" />
              </div>

              {/* LEVEL 2: C-LEVEL (COO, CMO, CFO) */}
              <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                {/* COO — Muhammad Levi */}
                <div className="relative rounded-3xl border-2 border-[#059669]/55 bg-gradient-to-br from-[#ECFDF5] via-white to-[#E6F4FE] p-5 text-center shadow-[0_12px_28px_rgba(5,150,105,0.16)] transition-all duration-300 hover:-translate-y-1">
                  <span className="inline-block rounded-full bg-[#047857] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                    COO
                  </span>
                  <h4 className="text-lg font-extrabold text-[#053326] mt-2.5">
                    Muhammad Levi
                  </h4>
                  <p className="text-[11px] font-semibold text-[#134E3A]/80 mt-0.5">
                    Chief Operating Officer
                  </p>
                  <p className="mt-2.5 text-[10px] font-bold text-[#0369A1] bg-sky-500/10 border border-sky-400/30 rounded-full px-3 py-1 inline-block">
                    Operasional &amp; Baca Bareng Club
                  </p>
                </div>

                {/* CMO — Strip */}
                <div className="relative rounded-3xl border border-emerald-200/80 bg-white/75 p-5 text-center shadow-sm flex flex-col items-center justify-center">
                  <span className="inline-block rounded-full bg-emerald-500/10 border border-emerald-300/60 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#047857]">
                    CMO
                  </span>
                  <h4 className="text-2xl font-extrabold text-[#053326]/35 mt-2 leading-none">
                    —
                  </h4>
                  <p className="text-[11px] font-semibold text-[#134E3A]/65 mt-2">
                    Chief Marketing Officer
                  </p>
                </div>

                {/* CFO — Strip */}
                <div className="relative rounded-3xl border border-emerald-200/80 bg-white/75 p-5 text-center shadow-sm flex flex-col items-center justify-center">
                  <span className="inline-block rounded-full bg-emerald-500/10 border border-emerald-300/60 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#047857]">
                    CFO
                  </span>
                  <h4 className="text-2xl font-extrabold text-[#053326]/35 mt-2 leading-none">
                    —
                  </h4>
                  <p className="text-[11px] font-semibold text-[#134E3A]/65 mt-2">
                    Chief Financial Officer
                  </p>
                </div>
              </div>

              {/* KONEKTOR ANIMASI 2: COO -> HR & 3 Head of Divisions */}
              <div className="hidden sm:block w-full max-w-5xl h-16 relative">
                <svg
                  className="w-full h-full overflow-visible"
                  viewBox="0 0 1000 64"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M210 0 L210 26 M125 26 L875 26 M125 26 L125 64 M375 26 L375 64 M625 26 L625 64 M875 26 L875 64"
                    fill="none"
                    stroke="rgba(4,120,87,0.22)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Sinyal dari COO (kiri) menyebar ke 4 unit */}
                  <path
                    d="M210 0 L210 26 L125 26 L125 64"
                    fill="none"
                    stroke="#0F766E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="org-line-flow"
                  />
                  <path
                    d="M210 0 L210 26 L375 26 L375 64"
                    fill="none"
                    stroke="#047857"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="org-line-flow"
                    style={{ animationDelay: "0.25s" }}
                  />
                  <path
                    d="M210 0 L210 26 L625 26 L625 64"
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="org-line-flow"
                    style={{ animationDelay: "0.5s" }}
                  />
                  <path
                    d="M210 0 L210 26 L875 26 L875 64"
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="org-line-flow"
                    style={{ animationDelay: "0.75s" }}
                  />
                  <circle cx="210" cy="26" r="4.5" fill="#059669" />
                </svg>
              </div>
              <div className="sm:hidden relative h-8 w-0.5 bg-emerald-400/40 overflow-hidden">
                <div
                  className="org-pulse-v absolute left-0 w-full h-3 bg-gradient-to-b from-transparent via-[#047857] to-transparent"
                  style={{ animationDelay: "0.6s" }}
                />
              </div>

              {/* LEVEL 3: HUMAN RESOURCES & HEAD OF DIVISIONS / IP */}
              <div className="w-full max-w-5xl rounded-3xl border border-emerald-200/80 bg-emerald-50/45 p-5 sm:p-6">
                <p className="text-center text-[10px] font-bold uppercase tracking-[0.18em] text-[#047857] mb-4">
                  HR Division &amp; Head of Divisions (IP)
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Divisi HR */}
                  <div className="rounded-2xl border border-emerald-200/90 bg-white/90 p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400">
                    <span className="inline-block rounded-full bg-teal-500/12 text-[#0F766E] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      Divisi HR
                    </span>
                    <h4 className="text-sm font-extrabold text-[#053326] mt-2.5">
                      Human Resources
                    </h4>
                    <p className="text-[11px] font-medium text-[#134E3A]/75 mt-1 leading-relaxed">
                      Rekrutmen, Onboarding &amp; People Ops
                    </p>
                  </div>

                  {/* Grow Bareng */}
                  <div className="rounded-2xl border border-emerald-300/90 bg-gradient-to-br from-[#ECFDF5] to-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#047857]">
                    <span className="inline-block rounded-full bg-[#047857] text-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      Grow Bareng
                    </span>
                    <h4 className="text-base font-extrabold text-[#053326] mt-2.5">
                      Faisal Reza
                    </h4>
                    <p className="text-[11px] font-medium text-[#134E3A]/75 mt-1">
                      Head of Platform Induk
                    </p>
                  </div>

                  {/* Baca Bareng Club */}
                  <div className="rounded-2xl border border-sky-200/90 bg-gradient-to-br from-[#E6F4FE] to-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7]">
                    <span className="inline-block rounded-full bg-[#0369A1] text-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      Baca Bareng Club
                    </span>
                    <h4 className="text-base font-extrabold text-[#053326] mt-2.5">
                      Muhammad Levi
                    </h4>
                    <p className="text-[11px] font-medium text-[#134E3A]/75 mt-1">
                      Head of Division (IP)
                    </p>
                  </div>

                  {/* Hours & Miles */}
                  <div className="rounded-2xl border border-emerald-400/70 bg-gradient-to-br from-[#065F46] to-[#0D9488] p-5 text-center text-white shadow-sm transition-all duration-300 hover:-translate-y-1">
                    <span className="inline-block rounded-full bg-white/20 border border-white/25 text-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      Hours &amp; Miles
                    </span>
                    <h4 className="text-base font-extrabold text-white mt-2.5">
                      Fikri Ramadhan
                    </h4>
                    <p className="text-[11px] font-medium text-emerald-100 mt-1">
                      Head of Division (IP)
                    </p>
                  </div>
                </div>
              </div>

              {/* KONEKTOR ANIMASI 3: Head of Divisions -> Staff */}
              <div className="relative h-9 w-0.5 bg-emerald-400/35 overflow-hidden">
                <div className="org-pulse-v absolute left-0 w-full h-4 bg-gradient-to-b from-transparent via-[#047857] to-transparent" />
              </div>

              {/* LEVEL 4: STAFF & MEMBER OF DIVISIONS */}
              <div className="w-full max-w-3xl rounded-2xl border border-dashed border-emerald-400/85 bg-white/85 px-6 py-5 text-center shadow-sm">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#047857]">
                  Staff &amp; Member of Divisions
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  {[
                    "Creative Design",
                    "Social Media",
                    "Community & Event",
                    "Brand Marketing",
                    "Human Resources",
                    "Mentor & Kurikulum",
                  ].map((div) => (
                    <span
                      key={div}
                      className="rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-1 text-[11px] font-bold text-[#064E3B]"
                    >
                      {div}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DAFTAR POSISI */}
        <section id="posisi-terbuka" className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857] mb-1">
                Open Recruitment
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#053326]">
                Pilih Divisi &amp; Daftar Sekarang
              </h2>
            </div>
            <p className="text-xs font-medium text-[#134E3A]/80">
              Penempatan: <strong>Grow Bareng</strong> · <strong>Baca Bareng Club</strong> · <strong>Hours &amp; Miles</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {positions.map((pos) => {
              const isOpen =
                String(pos.status).toUpperCase() === "OPEN" &&
                Number(pos.kuota) > 0;
              const isMentor = pos.divisi.toLowerCase().includes("mentor");

              return (
                <article
                  key={pos.id}
                  className={`flex flex-col justify-between rounded-3xl border p-6 backdrop-blur-xl transition-all duration-300 ${
                    isOpen
                      ? "border-white/90 bg-white/72 hover:-translate-y-1.5 hover:bg-white/88 hover:border-emerald-300 shadow-[0_10px_28px_rgba(6,78,59,0.08)]"
                      : "border-slate-200/80 bg-white/45 opacity-75"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#047857] bg-emerald-500/12 px-2.5 py-1 rounded-full">
                        {pos.divisi}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          isOpen
                            ? "bg-[#047857] text-white"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {isOpen ? `Open · ${pos.kuota} Orang` : "Closed"}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#053326] leading-snug">
                      {pos.posisi}
                    </h3>
                    <p
                      className={`text-[11px] font-bold mt-1 ${
                        isMentor ? "text-[#0369A1]" : "text-[#134E3A]/75"
                      }`}
                    >
                      {pos.penempatan}
                    </p>
                    <p className="text-xs text-[#134E3A]/85 mt-3 leading-relaxed font-medium">
                      {pos.jobdesc}
                    </p>
                    <p className="text-[11px] text-[#064E3B] mt-3.5 font-semibold bg-emerald-50/90 border border-emerald-200/70 rounded-xl px-3 py-2">
                      Benefit: {pos.benefit}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={!isOpen}
                    onClick={() => openForm(pos)}
                    className={`mt-5 w-full py-2.5 rounded-2xl text-sm font-bold transition-all duration-200 ${
                      isOpen
                        ? "bg-gradient-to-r from-[#047857] via-[#059669] to-[#0D9488] hover:from-[#065F46] hover:to-[#0F766E] text-white shadow-sm hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                        : "bg-slate-200 text-slate-500 cursor-not-allowed"
                    }`}
                  >
                    {isOpen ? "Daftar Posisi Ini" : "Kuota Penuh"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#047857] hover:underline"
          >
            ← Kembali ke Beranda Grow Bareng
          </Link>
        </div>
      </main>

      {/* MODAL FORM PENDAFTARAN */}
      {selectedPos && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#053326]/55 backdrop-blur-sm p-4"
          onClick={closeForm}
        >
          <div
            className="gb-modal-in w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-emerald-300/80 bg-gradient-to-br from-[#ECFDF5] via-[#F7FCFA] to-[#E6F4FE] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#047857]">
                  {selectedPos.divisi}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#053326] mt-0.5">
                  {selectedPos.posisi}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeForm}
                className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-[#064E3B] hover:bg-emerald-50 cursor-pointer transition-colors"
              >
                Tutup
              </button>
            </div>

            {isSubmitted ? (
              <div className="text-center py-6">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#047857] text-white text-2xl font-bold shadow-md">
                  ✓
                </div>
                <h4 className="text-xl font-extrabold text-[#053326]">
                  Pendaftaran Berhasil Dikirim!
                </h4>
                <p className="text-sm text-[#134E3A]/85 mt-2 leading-relaxed font-medium">
                  Terima kasih sudah mendaftar. Silakan langsung bergabung ke grup WhatsApp rekrutmen untuk informasi tahap selanjutnya.
                </p>
                <a
                  href={WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#047857] to-[#0D9488] hover:from-[#065F46] hover:to-[#0F766E] text-white text-sm font-extrabold shadow-md transition-all hover:-translate-y-0.5"
                >
                  Gabung Grup WhatsApp Rekrutmen
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#053326] mb-1">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Contoh: Nadia Pratama"
                    className="w-full rounded-xl border border-emerald-200/90 bg-white/95 px-3.5 py-2.5 text-sm text-[#053326] outline-none transition-all focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/15"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[#053326] mb-1">
                      Email Aktif *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full rounded-xl border border-emerald-200/90 bg-white/95 px-3.5 py-2.5 text-sm text-[#053326] outline-none transition-all focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/15"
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
                      placeholder="0812xxxxxxxx"
                      className="w-full rounded-xl border border-emerald-200/90 bg-white/95 px-3.5 py-2.5 text-sm text-[#053326] outline-none transition-all focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/15"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#053326] mb-1">
                    Pilihan Penempatan (Induk / IP) *
                  </label>
                  <select
                    value={penempatan}
                    disabled={isMentorLocked}
                    onChange={(e) =>
                      setPenempatan(e.target.value as PlacementOption)
                    }
                    className="w-full rounded-xl border border-emerald-200/90 bg-white/95 px-3.5 py-2.5 text-sm text-[#053326] outline-none transition-all focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/15 disabled:bg-sky-50 disabled:text-[#0369A1] disabled:font-bold"
                  >
                    {PLACEMENT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {isMentorLocked && (
                    <p className="text-[11px] font-semibold text-[#0369A1] mt-1">
                      Khusus divisi Mentor &amp; Kurikulum hanya ditempatkan di Baca Bareng Club.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#053326] mb-1">
                    Link CV (Google Drive / PDF) *
                  </label>
                  <input
                    type="url"
                    required
                    value={linkCv}
                    onChange={(e) => setLinkCv(e.target.value)}
                    placeholder="https://drive.google.com/..."
                    className="w-full rounded-xl border border-emerald-200/90 bg-white/95 px-3.5 py-2.5 text-sm text-[#053326] outline-none transition-all focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/15"
                  />
                  <p className="text-[11px] text-[#134E3A]/70 mt-1">
                    Pastikan akses link dibuka untuk umum (Anyone with the link).
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#053326] mb-1">
                    Link Portofolio (Opsional)
                  </label>
                  <input
                    type="url"
                    value={linkPortofolio}
                    onChange={(e) => setLinkPortofolio(e.target.value)}
                    placeholder="https://behance.net/... atau Google Drive"
                    className="w-full rounded-xl border border-emerald-200/90 bg-white/95 px-3.5 py-2.5 text-sm text-[#053326] outline-none transition-all focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#053326] mb-1">
                    Pengalaman Singkat / Alasan Bergabung
                  </label>
                  <textarea
                    rows={3}
                    value={pengalaman}
                    onChange={(e) => setPengalaman(e.target.value)}
                    placeholder="Ceritakan singkat pengalaman relevanmu dan kenapa ingin bergabung."
                    className="w-full rounded-xl border border-emerald-200/90 bg-white/95 px-3.5 py-2.5 text-sm text-[#053326] outline-none transition-all focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/15"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-bold text-red-600">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#047857] via-[#059669] to-[#0D9488] hover:from-[#065F46] hover:to-[#0F766E] text-white text-sm font-extrabold shadow-md transition-all hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? "Mengirim Pendaftaran..." : "Kirim Pendaftaran"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
