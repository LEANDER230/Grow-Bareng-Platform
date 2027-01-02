"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HoursAndMilesLogo } from "../components/Navbar";
import { fileToPayload, submitToSheet } from "../lib/submitRegistration";

const CP_FIKRI_WA = "6289638689825";
const WA_GROUP_URL = "https://bit.ly/hoursnmiles";

const EVENT_OPTIONS = [
  "Back to Nature: Explore Kawah Ratu (9 Jan 2027)",
  "Running & Networking (Mingguan)",
  "Back to Nature: Sari Ater Hot Spring",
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

export default function HoursAndMilesPage() {
  const [infoTab, setInfoTab] = useState<"benefit" | "rundown" | "pack">("benefit");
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
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const isKawahRatu = eventChoice.includes("Kawah Ratu");

  function getFikriWhatsAppUrl() {
    const participantName = fullName.trim() || "Calon Peserta";
    const message = `Halo Kak Fikri (Hours & Miles), saya ${participantName}. Saya sudah mendaftar ${eventChoice}, mau konfirmasi pendaftaran saya.`;
    return `https://wa.me/${CP_FIKRI_WA}?text=${encodeURIComponent(message)}`;
  }

  function goToStep2(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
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
        harapan: eventChoice,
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

  return (
    <div className="relative min-h-screen bg-animated-gradient text-white antialiased overflow-x-hidden pb-16">
      {/* Ambient cahaya halus */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-[#00B37E]/15 blur-[120px]" />
        <div className="absolute top-[50%] -right-24 w-[26rem] h-[26rem] rounded-full bg-[#00657F]/20 blur-[120px]" />
      </div>

      {/* Loading Overlay Simple */}
      {loading && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#06291E] border border-white/15 rounded-3xl p-7 max-w-xs w-full text-center shadow-2xl">
            <div className="w-10 h-10 mx-auto mb-4 rounded-full border-4 border-white/15 border-t-[#34D399] animate-spin" />
            <p className="text-sm font-bold text-white">Mengirim Pendaftaran</p>
            <p className="text-xs text-white/60 mt-1">Jangan tutup halaman ini dulu.</p>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 pt-20 sm:pt-24">
        {/* Kembali */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6EE7B7] hover:text-white transition-colors mb-5"
        >
          <span>Kembali ke Beranda</span>
        </Link>

        {/* Header Compact */}
        <header className="mb-7">
          <div className="h-12 flex items-center mb-3 [&>*]:h-10 [&>*]:w-auto [&>*]:object-contain">
            <HoursAndMilesLogo size="lg" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Hours &amp; Miles
          </h1>
          <p className="text-sm text-white/70 mt-1.5 max-w-xl leading-relaxed">
            Lari santai dan trip alam bareng circle baru. Tidak peduli pace, yang penting bergerak dan have fun.
          </p>
        </header>

        {/* Layout 2 Kolom Compact di Desktop, 1 Kolom di HP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* KOLOM KIRI: INFO RINGKAS EXPLORE KAWAH RATU (DENGAN TAB) */}
          <aside className="lg:col-span-5 bg-white/[0.06] border border-white/[0.1] backdrop-blur-xl rounded-3xl p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/10">
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-200 bg-amber-400/15 border border-amber-300/30 px-2.5 py-0.5 rounded-full mb-2">
                  Open Trip Max 20 Orang
                </span>
                <h2 className="text-lg font-bold text-white leading-snug">
                  Explore Kawah Ratu
                </h2>
                <p className="text-xs text-white/60 mt-0.5">
                  Sabtu, 9 Januari 2027
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[10px] text-white/55 font-medium">Biaya Trip</p>
                <p className="text-lg font-bold text-[#6EE7B7]">Rp190.000</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 py-4 border-b border-white/10 text-xs">
              <div>
                <p className="text-white/50 text-[11px]">Meeting Point</p>
                <p className="font-semibold text-white mt-0.5">Shelter Grab Gate 8</p>
                <p className="text-white/60 text-[11px]">Alun-alun Bogor</p>
              </div>
              <div>
                <p className="text-white/50 text-[11px]">Destinasi</p>
                <p className="font-semibold text-white mt-0.5">Kawah Ratu</p>
                <p className="text-white/60 text-[11px]">Pamijahan, Bogor</p>
              </div>
            </div>

            {/* Tab Info biar tidak kepanjangan */}
            <div className="mt-4 flex gap-1.5 bg-black/20 p-1 rounded-xl">
              {[
                { id: "benefit", label: "Benefit" },
                { id: "rundown", label: "Rundown" },
                { id: "pack", label: "Starter Pack" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setInfoTab(t.id as "benefit" | "rundown" | "pack")}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition ${
                    infoTab === t.id
                      ? "bg-[#00B37E] text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-4 min-h-[150px]">
              {infoTab === "benefit" && (
                <ul className="space-y-2 text-xs text-white/85">
                  {BENEFITS.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {infoTab === "rundown" && (
                <div className="space-y-2 max-h-[210px] overflow-y-auto pr-1">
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
                  <div className="flex flex-wrap gap-1.5">
                    {STARTER_PACK.map((item) => (
                      <span
                        key={item}
                        className="text-[11px] font-medium bg-white/[0.07] border border-white/10 text-white/85 px-2.5 py-1 rounded-full"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-white/50 mt-3 leading-relaxed">
                    Obat-obatan sederhana dan starter pack di atas menjadi tanggung jawab masing-masing peserta.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex flex-col gap-2">
              <a
                href={WA_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold text-center transition"
              >
                Grup WhatsApp Hours &amp; Miles
              </a>
              <a
                href={getFikriWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 text-center text-[11px] font-medium text-[#6EE7B7] hover:text-white transition"
              >
                Tanya CP Fikri (+62 896-3868-9825)
              </a>
            </div>
          </aside>

          {/* KOLOM KANAN: FORMULIR PENDAFTARAN 2 LANGKAH */}
          <section className="lg:col-span-7 bg-white/[0.06] border border-white/[0.1] backdrop-blur-xl rounded-3xl p-5 sm:p-7">
            {submitted ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-2xl bg-[#00B37E] text-white flex items-center justify-center mx-auto mb-4">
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
                  Data dan bukti transfer untuk <strong className="text-white">{eventChoice}</strong> sudah masuk ke sistem. Silakan gabung ke grup WhatsApp untuk info selanjutnya.
                </p>

                <div className="mt-6 flex flex-col gap-2.5 max-w-xs mx-auto">
                  <a
                    href={WA_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-xs font-bold transition"
                  >
                    Masuk Grup WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="w-full py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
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
                    <span className={`h-1.5 w-7 rounded-full ${step >= 1 ? "bg-[#34D399]" : "bg-white/15"}`} />
                    <span className={`h-1.5 w-7 rounded-full ${step >= 2 ? "bg-[#34D399]" : "bg-white/15"}`} />
                  </div>
                </div>

                {step === 1 && (
                  <form onSubmit={goToStep2} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-white/90 mb-1.5">
                        Pilih Event
                      </label>
                      <select
                        value={eventChoice}
                        onChange={(e) => setEventChoice(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#082E23] px-3.5 py-2.5 text-sm text-white focus:border-[#34D399] focus:outline-none"
                      >
                        {EVENT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#06291E]">
                            {opt}
                          </option>
                        ))}
                      </select>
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
                          className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none"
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
                          className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none"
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
                          className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none"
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
                          className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none"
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
                        placeholder="Nama dan nomor WhatsApp keluarga/teman"
                        className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#34D399] focus:outline-none"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/[0.05] border border-white/10 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={readyStarterPack}
                        onChange={(e) => setReadyStarterPack(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#00B37E] shrink-0"
                      />
                      <span className="text-xs text-white/80 leading-relaxed">
                        Saya siap membawa starter pack dan obat pribadi sesuai daftar sebagai tanggung jawab masing-masing peserta.
                      </span>
                    </label>

                    {errorMsg && (
                      <p className="text-xs font-semibold text-rose-200 bg-rose-500/20 border border-rose-400/30 px-3.5 py-2.5 rounded-xl">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-[#00B37E] hover:bg-[#00CA8E] text-white font-bold text-sm py-3.5 rounded-full transition active:scale-[0.99]"
                    >
                      Lanjut ke Pembayaran
                    </button>
                  </form>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-4 text-center">
                      <p className="text-xs font-bold text-[#6EE7B7] mb-1">
                        {isKawahRatu ? "Total Biaya: Rp190.000" : "Pembayaran QRIS"}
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

                    <label className="block w-full rounded-2xl border-2 border-dashed border-[#34D399]/40 bg-white/[0.04] hover:bg-white/[0.08] p-4 text-center cursor-pointer transition">
                      {paymentFile ? (
                        <div>
                          <p className="text-xs font-bold text-[#6EE7B7]">File Terpilih</p>
                          <p className="text-xs text-white truncate mt-0.5">{paymentFile.name}</p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs font-bold text-white">
                            {isKawahRatu ? "Unggah Bukti Transfer Rp190.000" : "Unggah Bukti Transfer"}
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
                        className="col-span-1 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-3.5 rounded-full transition"
                      >
                        Kembali
                      </button>
                      <button
                        type="button"
                        onClick={handleFinalSubmit}
                        className="col-span-2 bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold py-3.5 rounded-full transition active:scale-[0.99]"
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
      </div>
    </div>
  );
}
