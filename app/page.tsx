"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

type EventItem = {
  id: string;
  category: "Baca Bareng" | "Talks" | "Hours & Miles";
  date: string;
  time: string;
  title: string;
  subtitle: string;
  speakers?: string[];
  details: string[];
  href: string;
  cta: string;
  external?: boolean;
};

const AGENDA_EVENTS: EventItem[] = [
  {
    id: "talk-1",
    category: "Talks",
    date: "28 Jan 2027",
    time: "19:30–20:30 WIB",
    title: "Belajar Bareng Talk #1",
    subtitle: "Sehat Fisik, Sehat Pikiran.",
    speakers: [
      "dr. Faris Annas (Lecturer, Content Creator & Surfers)",
      "Salsabila Nur Azizah (Trainer at FITHUB)",
    ],
    details: [
      "Memahami hubungan kesehatan fisik dengan fokus dan produktivitas.",
      "Termasuk dalam tiket 30 Day Challenge (Q&A langsung bersama narasumber).",
    ],
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Daftar 30 Day Challenge",
    external: true,
  },
  {
    id: "talk-2",
    category: "Talks",
    date: "29 Jan 2027",
    time: "19:30–20:30 WIB",
    title: "Belajar Bareng Talk #2",
    subtitle: "Menjadi Dewasa saat Puasa",
    speakers: [
      "Moh. Rifli Mubarak (Orygen Global Mental Health Fellow)",
      "Naurah Nazifah, S.Psi (Founder & Counselor Narajiwa)",
    ],
    details: [
      "Self-awareness, emotional maturity, dan membangun kebiasaan positif.",
      "Termasuk Group Access, Reading Kit (sticker & workbook), dan 4x Book Review.",
    ],
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Daftar Early Bird",
    external: true,
  },
  {
    id: "bbc-challenge",
    category: "Baca Bareng",
    date: "Setiap Pagi",
    time: "05:00 WIB · Zoom",
    title: "30 Day Reading Challenge",
    subtitle: "Bangun kebiasaan baca & journaling bareng",
    details: [
      "Group Access bareng mentor & teman yang suportif.",
      "Bonus Belajar Bareng Talks 1 & 2, Reading Kit, dan 4x Book Review.",
    ],
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Daftar Baca Bareng",
    external: true,
  },
  {
    id: "digital-detox",
    category: "Baca Bareng",
    date: "2x / Bulan",
    time: "Offline di Taman",
    title: "Digital Detox: Silent Reading",
    subtitle: "Lepas HP sejenak, baca santai & main games",
    details: [
      "Ruang santai buat mengurangi screen time dan kenalan sama teman baru.",
      "Cek jadwal dan lokasi terbaru langsung di halaman Baca Bareng Club.",
    ],
    href: "/baca-bareng",
    cta: "Lihat Info Detox",
  },
  {
    id: "hm-run",
    category: "Hours & Miles",
    date: "Mingguan & Bulanan",
    time: "Lari & Alam",
    title: "Running & Back to Nature",
    subtitle: "10% sport, 10% networking, 80% have fun",
    details: [
      "Lari santai sepulang kerja tanpa tekanan pace.",
      "One day trip bulanan ke alam terbuka bareng komunitas.",
    ],
    href: "/hours-and-miles",
    cta: "Ikut Hours & Miles",
  },
];

const PROGRAMS = [
  {
    id: "baca-bareng",
    logo: <BacaBarengLogo size="lg" />,
    title: "Baca Bareng Club",
    tagline: "Literasi & Kenal Diri",
    desc: "Biar membaca nggak cuma jadi wacana. Mulai bareng dari 30 Day Challenge atau santai bareng di Digital Detox.",
    href: "/baca-bareng",
    cta: "Buka Baca Bareng",
  },
  {
    id: "hours-and-miles",
    logo: <HoursAndMilesLogo size="lg" />,
    title: "Hours & Miles",
    tagline: "Fun, Sport & Networking",
    desc: "Lari santai tanpa mikirin kecepatan sekaligus kenalan sama circle baru lewat Running & Back to Nature.",
    href: "/hours-and-miles",
    cta: "Buka Hours & Miles",
  },
  {
    id: "berani-mulai-festival",
    logo: <BeraniMulaiLogo size="lg" />,
    title: "Berani Mulai Festival",
    tagline: "Festival Tahunan",
    desc: "Perayaan tahunan buat kamu yang pengin berhenti overthinking dan akhirnya berani ngambil langkah pertama.",
    href: "/berani-mulai-festival",
    cta: "Lihat Festival",
  },
];

const COLLABORATORS = [
  { name: "Gramedia Digital", logo: "/collab/gramedia.png" },
  { name: "MySkill", logo: "/collab/myskill.png" },
  { name: "Lemonilo", logo: "/collab/lemonilo.png" },
  { name: "Ruangguru", logo: "/collab/ruangguru.png" },
  { name: "English Academy", logo: "/collab/english-academy.png" },
  { name: "GNFI", logo: "/collab/gnfi.png" },
  { name: "Finetiks", logo: "/collab/finetiks.png" },
  { name: "Cressida", logo: "/collab/cressida.png" },
  { name: "PetaScholar", logo: "/collab/petascholar.png" },
  { name: "Beauvrys", logo: "/collab/beauvrys.png" },
  { name: "Kawan", logo: "/collab/kawan.png" },
  { name: "Students CEOs", logo: "/collab/students-ceos.png" },
];

const TABS: Array<"Semua" | "Talks" | "Baca Bareng" | "Hours & Miles"> = [
  "Semua",
  "Talks",
  "Baca Bareng",
  "Hours & Miles",
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<
    "Semua" | "Talks" | "Baca Bareng" | "Hours & Miles"
  >("Semua");
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const filteredEvents =
    activeTab === "Semua"
      ? AGENDA_EVENTS
      : AGENDA_EVENTS.filter((e) => e.category === activeTab);

  return (
    <div className="relative min-h-screen bg-animated-gradient text-white overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#00B37E]/20 blur-[120px] animate-orb" />
        <div
          className="absolute top-[40%] -right-24 w-[30rem] h-[30rem] rounded-full bg-[#00657F]/25 blur-[130px] animate-orb"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        {/* 1. HERO */}
        <section className="pt-10 pb-8 sm:pt-16 sm:pb-10 animate-pop-in">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Berani mulai,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] via-[#A7F3D0] to-[#34D399] animate-shimmer-text">
                tumbuh bareng
              </span>
              , bangun masa depan.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
              Pilih agenda yang mau kamu ikuti, daftar langsung tanpa ribet,
              atau gabung jadi bagian dari tim volunteer Grow Bareng.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#agenda"
                className="btn-shine px-6 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold transition-transform duration-200 active:scale-95"
              >
                Lihat Agenda &amp; Daftar
              </a>
              <Link
                href="/volunteer"
                className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-all duration-200 active:scale-95"
              >
                Gabung Volunteer
              </Link>
            </div>
          </div>
        </section>

        {/* 2. AGENDA & PENDAFTARAN */}
        <section id="agenda" className="py-8 scroll-mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Agenda &amp; Pendaftaran
              </h2>
              <p className="text-xs sm:text-sm text-white/65 mt-1">
                Klik kartu untuk lihat detail pembicara dan benefitnya.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 active:scale-95 ${
                      isActive
                        ? "bg-[#00B37E] text-white shadow-lg shadow-[#00B37E]/30"
                        : "bg-white/[0.08] text-white/75 hover:bg-white/[0.15]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeTab}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredEvents.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEvent(ev)}
                style={{ animationDelay: `${idx * 60}ms` }}
                className="animate-pop-in card-glow border border-white/[0.08] hover:border-[#34D399]/50 text-left group bg-white/[0.07] hover:bg-white/[0.13] backdrop-blur-xl rounded-3xl p-5 flex flex-col justify-between active:scale-[0.98]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#00B37E]/25 text-[#6EE7B7] text-[10px] font-bold uppercase tracking-wider">
                      {ev.category}
                    </span>
                    <span className="text-[11px] font-medium text-white/60">
                      {ev.date}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-white group-hover:text-[#A7F3D0] transition-colors">
                    {ev.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 mt-1">
                    {ev.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between text-xs font-bold text-[#6EE7B7]">
                  <span>{ev.time}</span>
                  <span className="underline underline-offset-4 group-hover:text-white">
                    Detail
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 3. TIGA RUANG TUMBUH */}
        <section id="program" className="py-8 scroll-mt-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-5">
            Tiga Ruang Tumbuh
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {PROGRAMS.map((item) => {
              const isBacaBareng = item.id === "baca-bareng";
              return (
                <div
                  key={item.id}
                  className="card-glow border border-white/[0.08] hover:border-[#34D399]/50 group bg-white/[0.07] hover:bg-white/[0.12] backdrop-blur-xl rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`h-14 w-full flex items-center justify-start mb-4 ${
                        isBacaBareng ? "-ml-4" : ""
                      }`}
                    >
                      {item.logo}
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7] mb-1">
                      {item.tagline}
                    </p>
                    <h3 className="text-lg font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed mt-2">
                      {item.desc}
                    </p>
                  </div>

                  <Link
                    href={item.href}
                    className="btn-shine mt-6 block w-full py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold text-center transition-transform duration-200 active:scale-95"
                  >
                    {item.cta}
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. KOLABORASI (LOGO) */}
        <section className="pt-6 pb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Kolaborasi Kami
              </h2>
              <p className="text-xs sm:text-sm text-white/65 mt-1">
                Brand dan komunitas yang pernah jalan bareng Grow Bareng.
              </p>
            </div>
            <a
              href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20tertarik%20untuk%20berkolaborasi."
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#6EE7B7] hover:text-white transition-colors"
            >
              Ajak Kolaborasi
            </a>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {COLLABORATORS.map((brand) => (
              <div
                key={brand.name}
                className="bg-white/[0.06] hover:bg-white/[0.12] rounded-2xl h-20 px-4 flex items-center justify-center transition-all duration-200 hover:scale-105"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-10 max-w-full object-contain opacity-90 hover:opacity-100 transition"
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Modal Detail Agenda */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="animate-modal-in bg-[#06291E] border border-white/10 rounded-3xl p-6 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="px-2.5 py-1 rounded-full bg-[#00B37E]/25 text-[#6EE7B7] text-[10px] font-bold uppercase tracking-wider">
                {selectedEvent.category}
              </span>
              <span className="text-xs text-white/60">
                {selectedEvent.date} · {selectedEvent.time}
              </span>
            </div>

            <h3 className="text-xl font-extrabold text-white">
              {selectedEvent.title}
            </h3>
            <p className="text-sm text-[#A7F3D0] mt-1">
              {selectedEvent.subtitle}
            </p>

            {selectedEvent.speakers && (
              <div className="mt-4 bg-white/[0.06] rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/55 mb-2">
                  Pembicara
                </p>
                <ul className="space-y-1.5 text-xs text-white/85">
                  {selectedEvent.speakers.map((sp) => (
                    <li key={sp}>{sp}</li>
                  ))}
                </ul>
              </div>
            )}

            <ul className="mt-4 space-y-2 text-xs sm:text-sm text-white/80">
              {selectedEvent.details.map((dt) => (
                <li key={dt} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                  <span>{dt}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-2.5">
              {selectedEvent.external ? (
                <a
                  href={selectedEvent.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold text-center transition"
                >
                  {selectedEvent.cta}
                </a>
              ) : (
                <Link
                  href={selectedEvent.href}
                  className="btn-shine flex-1 py-2.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs sm:text-sm font-bold text-center transition"
                >
                  {selectedEvent.cta}
                </Link>
              )}
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
