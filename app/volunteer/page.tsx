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
    penempatan: "Grow Bareng / Baca Bareng Club / Hours & Miles",
    status: "OPEN",
    kuota: 2,
    jobdesc:
      "Desain visual poster, feed/carousel media sosial, dan aset pendukung program maupun event.",
    benefit: "Portofolio nyata, sertifikat, relasi lintas kota",
  },
  {
    id: "sm-01",
    divisi: "Social Media",
    posisi: "Social Media Specialist",
    penempatan: "Grow Bareng / Baca Bareng Club / Hours & Miles",
    status: "OPEN",
    kuota: 2,
    jobdesc:
      "Kelola konten harian, copywriting, dan interaksi di Instagram/TikTok untuk menjaga engagement.",
    benefit: "Pengalaman strategi konten, sertifikat, networking",
  },
  {
    id: "ce-01",
    divisi: "Community & Event",
    posisi: "Event & Community Crew",
    penempatan: "Grow Bareng / Baca Bareng Club / Hours & Miles",
    status: "OPEN",
    kuota: 2,
    jobdesc:
      "Rancang pengalaman peserta dan eksekusi event offline/online seperti Digital Detox & Running.",
    benefit: "Pengalaman eksekusi event, relasi komunitas, sertifikat",
  },
  {
    id: "bm-01",
    divisi: "Brand Marketing",
    posisi: "Brand & Partnership Support",
    penempatan: "Grow Bareng / Baca Bareng Club / Hours & Miles",
    status: "OPEN",
    kuota: 1,
    jobdesc:
      "Kelola komunikasi brand, kampanye 30-Day Challenge, serta dukung kolaborasi eksternal.",
    benefit: "Pengalaman partnership brand, relasi, sertifikat",
  },
  {
    id: "hr-01",
    divisi: "Human Resources",
    posisi: "PIC HR & People Ops",
    penempatan: "Grow Bareng / Baca Bareng Club / Hours & Miles",
    status: "OPEN",
    kuota: 1,
    jobdesc:
      "Atur onboarding, koordinasi internal divisi, absensi meeting, dan program internal tim.",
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
      "Dampingi peserta baca pagi 05.00 WIB serta susun alur diskusi dan refleksi bacaan.",
    benefit: "Pengalaman mentoring, ekosistem literasi, sertifikat",
  },
];

const PLACEMENT_OPTIONS: {
  value: PlacementOption;
  sub: string;
  activeClass: string;
}[] = [
  {
    value: "Grow Bareng",
    sub: "Induk",
    activeClass: "border-[#047857] bg-[#047857] text-white shadow-sm",
  },
  {
    value: "Baca Bareng Club",
    sub: "Literasi",
    activeClass: "border-[#0284C7] bg-[#0284C7] text-white shadow-sm",
  },
  {
    value: "Hours & Miles",
    sub: "Sport",
    activeClass: "border-[#EA580C] bg-[#EA580C] text-white shadow-sm",
  },
];

const FOUR_VALUES = [
  {
    num: "1",
    title: "Kehadiran",
    desc: "Aktif terlibat di proses, bukan sekadar di grup.",
  },
  {
    num: "2",
    title: "Kontribusi",
    desc: "Bawa ide, skill, dan energi terbaikmu untuk tim.",
  },
  {
    num: "3",
    title: "Komunikasi",
    desc: "Sampaikan ide atau kendala secara terbuka.",
  },
  {
    num: "4",
    title: "Bertumbuh",
    desc: "Terbuka pada feedback dan terus belajar.",
  },
];

const MEETING_RHYTHM = [
  {
    num: "1",
    title: "Weekly",
    desc: "Cek progres, tugas, dan kendala mingguan.",
  },
  {
    num: "2",
    title: "Bi-Weekly",
    desc: "Koordinasi dan evaluasi dua mingguan lintas divisi.",
  },
  {
    num: "3",
    title: "Monthly",
    desc: "Evaluasi bulanan & rencana program berikutnya.",
  },
];

function BackToHomeButton() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 rounded-full border border-emerald-700/20 bg-white/85 hover:bg-white px-4 py-2 text-xs font-bold text-[#053326] shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 active:scale-95"
    >
      <svg
        className="w-4 h-4 text-[#047857]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
        />
      </svg>
      <span>Kembali ke Beranda</span>
    </Link>
  );
}

export default function VolunteerPage() {
  const [positions, setPositions] =
    useState<VolunteerPosition[]>(DEFAULT_POSITIONS);
  const [selectedPos, setSelectedPos] = useState<VolunteerPosition | null>(
    null
  );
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
        // Fallback ke data default jika API belum terhubung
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
      setErrorMsg("Gagal mengirim data. Silakan coba lagi.");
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

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        @keyframes auroraMove1 {
          0% {
            transform: translate3d(-8%, -6%, 0) scale(1);
          }
          50% {
            transform: translate3d(10%, 8%, 0) scale(1.12);
          }
          100% {
            transform: translate3d(-8%, -6%, 0) scale(1);
          }
        }
        @keyframes auroraMove2 {
          0% {
            transform: translate3d(8%, 4%, 0) scale(1.05);
          }
          50% {
            transform: translate3d(-10%, -8%, 0) scale(1.15);
          }
          100% {
            transform: translate3d(8%, 4%, 0) scale(1.05);
          }
        }
        @keyframes orbFloat {
          0%,
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(18px, -24px, 0) scale(1.12);
          }
        }
        @keyframes gbModalIn {
          from {
            opacity: 0;
            transform: translateY(14px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .bg-grow-animated {
          background: linear-gradient(
            130deg,
            #d4f5e4 0%,
            #b8ebd2 28%,
            #cdeef0 60%,
            #e2f8ec 100%
          );
          background-size: 240% 240%;
          animation: gradientShift 14s ease-in-out infinite;
        }
        .animate-aurora-1 {
          animation: auroraMove1 16s ease-in-out infinite;
        }
        .animate-aurora-2 {
          animation: auroraMove2 20s ease-in-out infinite;
        }
        .animate-orb-float {
          animation: orbFloat 10s ease-in-out infinite;
        }
        .gb-modal-in {
          animation: gbModalIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* Latar Belakang Konsisten Hijau Terang Grow Bareng */}
      <div className="bg-grow-animated pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="animate-aurora-1 absolute -top-[18%] -left-[12%] h-[62vh] w-[62vw] rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.34) 0%, rgba(52,211,153,0.16) 45%, transparent 72%)",
            filter: "blur(64px)",
          }}
        />
        <div
          className="animate-aurora-2 absolute top-[16%] -right-[14%] h-[66vh] w-[58vw] rounded-full opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(13,148,136,0.22) 0%, rgba(52,211,153,0.16) 48%, transparent 74%)",
            filter: "blur(72px)",
          }}
        />
        <div className="animate-orb-float absolute top-[26%] left-[8%] h-24 w-24 rounded-full bg-emerald-400/20 blur-xl" />
        <div
          className="animate-orb-float absolute bottom-[22%] right-[10%] h-28 w-28 rounded-full bg-teal-400/20 blur-2xl"
          style={{ animationDelay: "2.4s" }}
        />
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
        {/* TOMBOL KEMBALI KE BERANDA DI ATAS (Gaya Hours & Miles, Konsisten) */}
        <div className="mb-6">
          <BackToHomeButton />
        </div>

        {/* HERO RINGKAS */}
        <section className="mb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857] mb-1.5">
            Open Recruitment Volunteer
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#053326] leading-[1.12] max-w-2xl">
            Tumbuh &amp; Berdampak Bareng Grow Bareng
          </h1>
          <p className="text-xs sm:text-sm text-[#134E3A]/85 mt-2 max-w-xl leading-relaxed font-medium">
            Kenali singkat nilai &amp; ritme kerja kami di bawah, lalu pilih
            posisi yang sesuai dengan minatmu.
          </p>
        </section>

        {/* COMMUNITY GUIDE & RITME (GRID 1-2-3-4 RINGKAS HEMAT RUANG) */}
        <section className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* 4 Nilai */}
          <div className="lg:col-span-7 rounded-3xl border border-white/85 bg-white/70 backdrop-blur-xl p-5 shadow-[0_8px_22px_rgba(6,78,59,0.06)]">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#047857] mb-3">
              4 Nilai Utama Tim
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {FOUR_VALUES.map((v) => (
                <div
                  key={v.num}
                  className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-[#F0FDF4] to-white p-3"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#047857] text-[10px] font-extrabold text-white">
                    {v.num}
                  </span>
                  <h2 className="text-xs font-extrabold text-[#053326] mt-2">
                    {v.title}
                  </h2>
                  <p className="text-[10px] text-[#134E3A]/80 mt-0.5 leading-snug font-medium">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Ritme Koordinasi */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#065F46] via-[#047857] to-[#0D9488] p-5 text-white shadow-[0_10px_24px_rgba(4,120,87,0.18)]">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-100 mb-3">
              Ritme Koordinasi
            </p>
            <div className="grid grid-cols-3 gap-2">
              {MEETING_RHYTHM.map((m) => (
                <div
                  key={m.num}
                  className="rounded-2xl bg-white/12 border border-white/20 p-3"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-extrabold text-[#047857]">
                    {m.num}
                  </span>
                  <h2 className="text-xs font-extrabold text-white mt-2">
                    {m.title}
                  </h2>
                  <p className="text-[10px] text-emerald-50/90 mt-0.5 leading-snug font-medium">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DAFTAR POSISI (PADAT & TO THE POINT) */}
        <section id="posisi-terbuka" className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 mb-4">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#053326]">
              Posisi Terbuka
            </h2>
            <p className="text-[11px] font-semibold text-[#134E3A]/80">
              Penempatan: Grow Bareng / Baca Bareng Club / Hours &amp; Miles
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {positions.map((pos) => {
              const isOpen =
                String(pos.status).toUpperCase() === "OPEN" &&
                Number(pos.kuota) > 0;
              const isMentor = pos.divisi.toLowerCase().includes("mentor");

              return (
                <article
                  key={pos.id}
                  className={`flex flex-col justify-between rounded-3xl border p-5 backdrop-blur-xl transition-all duration-200 ${
                    isOpen
                      ? "border-white/90 bg-white/78 hover:-translate-y-1 hover:border-emerald-300 shadow-[0_8px_20px_rgba(6,78,59,0.07)]"
                      : "border-slate-200/80 bg-white/50 opacity-75"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#047857] bg-emerald-500/12 px-2.5 py-0.5 rounded-full">
                        {pos.divisi}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isOpen
                            ? "bg-[#047857] text-white"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {isOpen ? `Kuota ${pos.kuota}` : "Penuh"}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-[#053326] leading-snug">
                      {pos.posisi}
                    </h3>
                    <p
                      className={`text-[10px] font-bold mt-0.5 ${
                        isMentor ? "text-[#0369A1]" : "text-[#134E3A]/70"
                      }`}
                    >
                      {pos.penempatan}
                    </p>
                    <p className="text-xs text-[#134E3A]/85 mt-2.5 leading-relaxed font-medium">
                      {pos.jobdesc}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={!isOpen}
                    onClick={() => openForm(pos)}
                    className={`mt-4 w-full py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                      isOpen
                        ? "bg-gradient-to-r from-[#047857] to-[#0D9488] hover:from-[#065F46] hover:to-[#0F766E] text-white shadow-sm hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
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

        {/* TOMBOL KEMBALI KE BERANDA DI BAWAH (Gaya Sama Persis) */}
        <div className="flex justify-center">
          <BackToHomeButton />
        </div>
      </main>

      {/* MODAL FORM PENDAFTARAN MODERN (TANPA DROPDOWN <select>) */}
      {selectedPos && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#053326]/55 backdrop-blur-sm p-4"
          onClick={closeForm}
        >
          <div
            className="gb-modal-in w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-emerald-300/80 bg-gradient-to-br from-[#ECFDF5] via-[#F7FCFA] to-[#E6F4FE] p-5 sm:p-7 pb-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#047857]">
                  {selectedPos.divisi}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#053326] mt-0.5">
                  {selectedPos.posisi}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeForm}
                className="text-xs font-bold px-3 py-1.5 rounded-full bg-white border border-emerald-200 text-[#064E3B] hover:bg-emerald-50 cursor-pointer"
              >
                Tutup
              </button>
            </div>

            {isSubmitted ? (
              <div className="text-center py-6">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#047857] text-white text-xl font-bold shadow-md">
                  ✓
                </div>
                <h4 className="text-lg font-extrabold text-[#053326]">
                  Pendaftaran Berhasil!
                </h4>
                <p className="text-xs sm:text-sm text-[#134E3A]/85 mt-2 leading-relaxed font-medium">
                  Data kamu sudah masuk. Silakan langsung bergabung ke grup
                  WhatsApp rekrutmen untuk info tahap berikutnya.
                </p>
                <a
                  href={WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center w-full py-3 rounded-2xl bg-gradient-to-r from-[#047857] to-[#0D9488] hover:from-[#065F46] hover:to-[#0F766E] text-white text-sm font-extrabold shadow-md transition-all hover:-translate-y-0.5"
                >
                  Gabung Grup WhatsApp Rekrutmen
                </a>
                <div className="mt-3 flex justify-center">
                  <BackToHomeButton />
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {/* Pilihan Penempatan sebagai Tombol Card (Bukan Dropdown) */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#047857] mb-1.5">
                    Pilih Penempatan *
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {PLACEMENT_OPTIONS.map((opt) => {
                      const active = penempatan === opt.value;
                      const lockedOut =
                        isMentorLocked && opt.value !== "Baca Bareng Club";
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          disabled={lockedOut}
                          onClick={() => setPenempatan(opt.value)}
                          className={`rounded-2xl border px-2 py-2.5 text-center transition-all duration-200 ${
                            active
                              ? opt.activeClass
                              : lockedOut
                              ? "border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed"
                              : "border-emerald-200 bg-white/90 text-[#053326] hover:border-emerald-400 cursor-pointer"
                          }`}
                        >
                          <span className="block text-[11px] font-extrabold leading-tight">
                            {opt.value}
                          </span>
                          <span
                            className={`block text-[9px] font-semibold mt-0.5 ${
                              active ? "text-white/85" : "text-[#134E3A]/60"
                            }`}
                          >
                            {opt.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {isMentorLocked && (
                    <p className="text-[10px] font-semibold text-[#0369A1] mt-1">
                      Khusus Mentor &amp; Kurikulum hanya ditempatkan di Baca
                      Bareng Club.
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#053326] mb-1">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="Nama kamu"
                      className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#053326] outline-none focus:border-[#047857]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#053326] mb-1">
                      Nomor WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#053326] outline-none focus:border-[#047857]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#053326] mb-1">
                      Email Aktif *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#053326] outline-none focus:border-[#047857]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#053326] mb-1">
                      Link CV (Drive / PDF) *
                    </label>
                    <input
                      type="url"
                      required
                      value={linkCv}
                      onChange={(e) => setLinkCv(e.target.value)}
                      placeholder="https://drive.google.com/..."
                      className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#053326] outline-none focus:border-[#047857]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#053326] mb-1">
                    Link Portofolio (Opsional)
                  </label>
                  <input
                    type="url"
                    value={linkPortofolio}
                    onChange={(e) => setLinkPortofolio(e.target.value)}
                    placeholder="https://behance.net/... atau Google Drive"
                    className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#053326] outline-none focus:border-[#047857]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#053326] mb-1">
                    Pengalaman Singkat / Alasan Bergabung
                  </label>
                  <textarea
                    rows={2}
                    value={pengalaman}
                    onChange={(e) => setPengalaman(e.target.value)}
                    placeholder="Singkat saja, maksimal 2-3 kalimat."
                    className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#053326] outline-none focus:border-[#047857]"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-bold text-red-600">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#047857] via-[#059669] to-[#0D9488] hover:from-[#065F46] hover:to-[#0F766E] text-white text-sm font-extrabold shadow-md transition-all hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? "Mengirim..." : "Kirim Pendaftaran"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
