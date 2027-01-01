import Link from "next/link";

const AGENDAS = [
  {
    id: 1,
    category: "Baca Bareng Club",
    badge: "Buka Pendaftaran",
    title: "30 Day Reading Challenge",
    date: "Setiap Hari · 05:00 WIB",
    location: "Online via Zoom",
    desc: "Bangun kebiasaan baca pagi konsisten bareng sesama GrowMates tanpa merasa sendirian.",
    cta: "Daftar Sekarang",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    external: true,
    accent: "from-[#0E5942] to-[#06291E]",
  },
  {
    id: 2,
    category: "Baca Bareng Club",
    badge: "Event Offline",
    title: "Digital Detox in The Park",
    date: "Sabtu · 08:00 WIB",
    location: "Taman Kota",
    desc: "Rehat sejenak dari layar, bawa buku favoritmu, dan ngobrol santai di ruang terbuka hijau.",
    cta: "Amankan Slot",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    external: true,
    accent: "from-[#126249] to-[#073024]",
  },
  {
    id: 3,
    category: "Belajar Bareng",
    badge: "Segera Hadir",
    title: "Belajar Bareng Talks #1 & #2",
    date: "28–29 Jan 2027",
    location: "Online Interactive Session",
    desc: "Diskusi langsung bareng praktisi seputar kesehatan fisik, pikiran, dan kedewasaan emosional.",
    cta: "Info & Registrasi",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    external: true,
    accent: "from-[#0B4A38] to-[#041B14]",
  },
  {
    id: 4,
    category: "Hours & Miles",
    badge: "Komunitas Lari",
    title: "Weekend Easy Run",
    date: "Minggu · 06:00 WIB",
    location: "Car Free Day / Titik Kumpul",
    desc: "Lari santai tanpa tekanan pace, cocok untuk pemula yang ingin gerak bareng dan tambah relasi.",
    cta: "Lihat Detail",
    href: "/hours-and-miles",
    external: false,
    accent: "from-[#0F523D] to-[#052118]",
  },
];

const PROGRAMS = [
  {
    tag: "Literasi & Kebiasaan",
    title: "Baca Bareng Club",
    desc: "Ruang aman buat bangun rutinitas baca, refleksi, dan diskusi buku tanpa tekanan.",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Ikut Baca Bareng",
    external: true,
  },
  {
    tag: "Olahraga & Relasi",
    title: "Hours & Miles",
    desc: "Komunitas lari santai dan agenda Back to Nature untuk menjaga ritme hidup sehat.",
    href: "/hours-and-miles",
    cta: "Jelajahi Hours & Miles",
    external: false,
  },
  {
    tag: "Perayaan Tahunan",
    title: "Berani Mulai Festival",
    desc: "Ruang bertemu, berbagi cerita, dan merayakan langkah pertama anak muda Indonesia.",
    href: "/volunteer",
    cta: "Lihat Kolaborasi",
    external: false,
  },
];

export default function HomePage() {
  return (
    <div className="bg-animated-gradient min-h-screen text-white overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 px-6 max-w-6xl mx-auto text-center">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-[#00B37E]/15 blur-[110px] animate-float-slow" />

        <div className="relative z-10 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-xs font-semibold text-[#6EE7B7] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
            Selamat datang, GrowMates
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12] max-w-4xl mx-auto">
            Berani Mulai,{" "}
            <span className="bg-gradient-to-r from-[#6EE7B7] via-[#34D399] to-[#A7F3D0] bg-clip-text text-transparent animate-shimmer-text">
              Tumbuh Bareng
            </span>
            , Bangun Masa Depan.
          </h1>

          <p className="mt-6 text-base md:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
            Ekosistem komunitas anak muda untuk membangun kebiasaan baik, menjaga kesehatan fisik &amp; pikiran, serta memperluas relasi yang suportif.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#agenda"
              className="btn-shine px-7 py-3.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold shadow-lg shadow-[#00B37E]/25 transition-all hover:-translate-y-0.5 active:scale-95"
            >
              Lihat Agenda Terbaru
            </a>
            <a
              href="#program"
              className="px-7 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-white text-sm font-semibold transition-all"
            >
              Kenali Program
            </a>
          </div>
        </div>
      </section>

      {/* 2. AGENDA & PENDAFTARAN (HORIZONTAL SWIPE TANPA PANAH) */}
      <section id="agenda" className="py-16 md:py-20 max-w-6xl mx-auto">
        <div className="px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#6EE7B7]">
              Agenda &amp; Pendaftaran
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-1">
              Ikuti Ruang Tumbuh Terdekat
            </h2>
          </div>
          <p className="text-xs text-white/60">
            Geser ke samping untuk melihat jadwal lainnya &rarr;
          </p>
        </div>

        {/* Horizontal Swipe Container */}
        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {AGENDAS.map((item) => (
            <article
              key={item.id}
              className={`snap-start shrink-0 w-[85%] sm:w-[360px] rounded-3xl bg-gradient-to-br ${item.accent} border border-white/10 p-6 flex flex-col justify-between card-glow`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-semibold text-[#6EE7B7]">
                    {item.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-bold text-white/90">
                    {item.badge}
                  </span>
                </div>

                {/* Area Rasio Poster 4:5 (Opsional Visual) */}
                <div className="aspect-[4/5] w-full rounded-2xl bg-white/[0.04] border border-white/10 mb-5 flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-xs font-semibold text-[#6EE7B7]/80 uppercase tracking-widest mb-2">
                    {item.date}
                  </span>
                  <h3 className="text-xl font-extrabold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/60 mt-2">{item.location}</p>
                </div>

                <p className="text-sm text-white/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6">
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3 rounded-full bg-white text-[#06291E] hover:bg-[#A7F3D0] text-xs font-bold transition-colors"
                  >
                    {item.cta}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="block w-full text-center py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-colors"
                  >
                    {item.cta}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. EKOSISTEM PROGRAM */}
      <section id="program" className="py-16 md:py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#6EE7B7]">
            Ekosistem Grow Bareng
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold mt-1">
            Tiga Ruang untuk Melangkah
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROGRAMS.map((prog) => (
            <div
              key={prog.title}
              className="rounded-3xl bg-white/[0.05] border border-white/10 p-7 flex flex-col justify-between card-glow"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                  {prog.tag}
                </span>
                <h3 className="text-xl font-extrabold text-white mt-2">
                  {prog.title}
                </h3>
                <p className="text-sm text-white/75 mt-3 leading-relaxed">
                  {prog.desc}
                </p>
              </div>

              <div className="mt-7">
                {prog.external ? (
                  <a
                    href={prog.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6EE7B7] hover:text-white transition-colors"
                  >
                    {prog.cta} <span>&rarr;</span>
                  </a>
                ) : (
                  <Link
                    href={prog.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6EE7B7] hover:text-white transition-colors"
                  >
                    {prog.cta} <span>&rarr;</span>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
