import Link from "next/link";

const STATS = [
  { value: "100+", label: "Alumni Volunteer & Tim" },
  { value: "3", label: "Ruang Tumbuh Utama" },
  { value: "05:00", label: "WIB Baca Bareng Pagi" },
  { value: "100%", label: "Ramah Pemula" },
];

const AGENDAS = [
  {
    id: 1,
    category: "Baca Bareng Club",
    badge: "Buka Pendaftaran",
    badgeClass: "bg-[#34D399]/20 text-[#6EE7B7] border-[#34D399]/30",
    title: "30 Day Reading Challenge",
    date: "Setiap Hari · 05:00 WIB",
    location: "Online via Zoom",
    desc: "Bangun kebiasaan baca pagi konsisten bareng sesama GrowMates tanpa merasa sendirian.",
    cta: "Daftar Sekarang",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    external: true,
    accent: "from-[#0E5A42] via-[#093D2D] to-[#041D15]",
  },
  {
    id: 2,
    category: "Baca Bareng Club",
    badge: "Event Offline",
    badgeClass: "bg-amber-400/15 text-amber-200 border-amber-300/25",
    title: "Digital Detox in The Park",
    date: "Sabtu · 08:00 WIB",
    location: "Taman Kota",
    desc: "Rehat sejenak dari layar, bawa buku favoritmu, dan ngobrol santai di ruang terbuka hijau.",
    cta: "Amankan Slot",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    external: true,
    accent: "from-[#126249] via-[#0B4332] to-[#052118]",
  },
  {
    id: 3,
    category: "Belajar Bareng",
    badge: "Segera Hadir",
    badgeClass: "bg-sky-400/15 text-sky-200 border-sky-300/25",
    title: "Belajar Bareng Talks #1 & #2",
    date: "28–29 Jan 2027",
    location: "Online Interactive Session",
    desc: "Diskusi langsung bareng praktisi seputar kesehatan fisik, pikiran, dan kedewasaan emosional.",
    cta: "Info & Registrasi",
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    external: true,
    accent: "from-[#0B4A38] via-[#073125] to-[#031711]",
  },
  {
    id: 4,
    category: "Hours & Miles",
    badge: "Komunitas Lari",
    badgeClass: "bg-emerald-300/15 text-emerald-100 border-emerald-200/25",
    title: "Weekend Easy Run",
    date: "Minggu · 06:00 WIB",
    location: "Car Free Day / Titik Kumpul",
    desc: "Lari santai tanpa tekanan pace, cocok untuk pemula yang ingin gerak bareng dan tambah relasi.",
    cta: "Lihat Detail",
    href: "/hours-and-miles",
    external: false,
    accent: "from-[#0F523D] via-[#083527] to-[#041B14]",
  },
];

const PROGRAMS = [
  {
    num: "01",
    tag: "Literasi & Kebiasaan",
    title: "Baca Bareng Club",
    desc: "Ruang aman buat bangun rutinitas baca pagi, refleksi diri, dan diskusi buku tanpa tekanan.",
    points: ["Sesi Zoom jam 05:00 WIB", "Digital Detox di Taman", "Teman baca suportif"],
    href: "https://bit.ly/DaftarBacaBarengClubGB",
    cta: "Ikut Baca Bareng",
    external: true,
    featured: true,
  },
  {
    num: "02",
    tag: "Olahraga & Relasi",
    title: "Hours & Miles",
    desc: "Komunitas lari santai dan agenda Back to Nature untuk menjaga ritme hidup sehat.",
    points: ["Lari santai tanpa tekanan pace", "Agenda bulanan Back to Nature", "Terbuka untuk pemula"],
    href: "/hours-and-miles",
    cta: "Jelajahi Hours & Miles",
    external: false,
    featured: false,
  },
  {
    num: "03",
    tag: "Perayaan Tahunan",
    title: "Berani Mulai Festival",
    desc: "Ruang bertemu, berbagi cerita, dan merayakan langkah pertama anak muda Indonesia.",
    points: ["Talkshow bareng praktisi", "Kolaborasi komunitas", "Networking lintas minat"],
    href: "/volunteer",
    cta: "Lihat Kolaborasi",
    external: false,
    featured: false,
  },
];

export default function HomePage() {
  return (
    <div className="bg-animated-gradient min-h-screen text-white overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 px-6 max-w-6xl mx-auto">
        {/* Ambient Orbs */}
        <div className="pointer-events-none absolute -top-10 left-1/4 w-[420px] h-[420px] rounded-full bg-[#00B37E]/20 blur-[120px] animate-orb" />
        <div className="pointer-events-none absolute top-24 right-1/4 w-[320px] h-[320px] rounded-full bg-[#34D399]/10 blur-[100px] animate-float-reverse" />

        <div className="relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.07] border border-[#34D399]/30 text-xs font-semibold text-[#6EE7B7] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
            Ekosistem Komunitas Anak Muda · GrowMates
          </span>

          <h1 className="mt-7 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Berani Mulai,{" "}
            <span className="bg-gradient-to-r from-[#A7F3D0] via-[#34D399] to-[#6EE7B7] bg-clip-text text-transparent animate-shimmer-text">
              Tumbuh Bareng
            </span>
            ,<br className="hidden sm:block" /> Bangun Masa Depan.
          </h1>

          <p className="mt-6 text-base md:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
            Ruang tumbuh yang hangat dan suportif untuk membangun kebiasaan baik, menjaga kesehatan fisik &amp; pikiran, serta memperluas relasi bermakna.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#agenda"
              className="btn-shine px-7 py-3.5 rounded-full bg-[#00B37E] hover:bg-[#00CA8E] text-white text-sm font-bold shadow-lg shadow-[#00B37E]/30 transition-all hover:-translate-y-0.5 active:scale-95"
            >
              Lihat Agenda Terbaru
            </a>
            <a
              href="#program"
              className="px-7 py-3.5 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-white text-sm font-semibold backdrop-blur-md transition-all"
            >
              Kenali Program
            </a>
          </div>
        </div>

        {/* Stat Strip */}
        <div className="relative z-10 mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-4xl mx-auto">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-md p-4 md:p-5 text-center"
            >
              <p className="text-2xl md:text-3xl font-extrabold text-[#6EE7B7]">
                {stat.value}
              </p>
              <p className="text-[11px] md:text-xs text-white/65 mt-1 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. AGENDA & PENDAFTARAN (HORIZONTAL SWIPE TANPA PANAH) */}
      <section id="agenda" className="py-14 md:py-20 max-w-6xl mx-auto">
        <div className="px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#6EE7B7]">
              Agenda &amp; Pendaftaran
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-1">
              Ikuti Ruang Tumbuh Terdekat
            </h2>
          </div>
          <span className="text-xs text-white/60 bg-white/[0.05] border border-white/10 px-3.5 py-1.5 rounded-full w-fit">
            Geser ke samping &rarr;
          </span>
        </div>

        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {AGENDAS.map((item) => (
            <article
              key={item.id}
              className={`snap-start shrink-0 w-[85%] sm:w-[340px] rounded-3xl bg-gradient-to-br ${item.accent} border border-white/12 p-5 flex flex-col justify-between card-glow`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-semibold text-[#A7F3D0]">
                    {item.category}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full border text-[10px] font-bold ${item.badgeClass}`}
                  >
                    {item.badge}
                  </span>
                </div>

                {/* Area Visual / Poster 4:5 */}
                <div className="aspect-[4/5] w-full rounded-2xl bg-black/25 border border-white/10 mb-5 p-6 flex flex-col justify-between relative overflow-hidden">
                  <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#34D399]/15 blur-2xl" />
                  <span className="relative z-10 text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
                    {item.location}
                  </span>
                  <div className="relative z-10">
                    <p className="text-xs font-semibold text-white/70 mb-1.5">
                      {item.date}
                    </p>
                    <h3 className="text-2xl font-extrabold text-white leading-tight">
                      {item.title}
                    </h3>
                  </div>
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
      <section id="program" className="py-14 md:py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#6EE7B7]">
            Ekosistem Grow Bareng
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold mt-1">
            Tiga Ruang untuk Melangkah
          </h2>
          <p className="text-sm text-white/65 mt-2">
            Pilih ritme yang paling cocok dengan fase hidupmu saat ini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROGRAMS.map((prog) => (
            <div
              key={prog.title}
              className={`rounded-3xl p-7 flex flex-col justify-between card-glow border ${
                prog.featured
                  ? "bg-gradient-to-b from-[#0E5942]/80 to-[#052118]/90 border-[#34D399]/35"
                  : "bg-white/[0.04] border-white/10"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                    {prog.tag}
                  </span>
                  <span className="text-xs font-extrabold text-white/30">
                    {prog.num}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-white mt-3">
                  {prog.title}
                </h3>
                <p className="text-sm text-white/75 mt-2.5 leading-relaxed">
                  {prog.desc}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {prog.points.map((pt) => (
                    <li
                      key={pt}
                      className="text-xs text-white/80 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                {prog.external ? (
                  <a
                    href={prog.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full text-center py-3 rounded-full text-xs font-bold transition-colors ${
                      prog.featured
                        ? "bg-[#00B37E] hover:bg-[#00CA8E] text-white"
                        : "bg-white/10 hover:bg-white/20 text-white"
                    }`}
                  >
                    {prog.cta}
                  </a>
                ) : (
                  <Link
                    href={prog.href}
                    className="block w-full text-center py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
                  >
                    {prog.cta}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CTA BANNER VOLUNTEER */}
      <section className="py-10 pb-24 px-6 max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0C523C] via-[#083B2B] to-[#05241A] border border-[#34D399]/25 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="pointer-events-none absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-[#34D399]/15 blur-3xl" />
          <div className="relative z-10 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#6EE7B7]">
              Volunteer &amp; Kolaborasi
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-1">
              Ingin ikut membangun ruang tumbuh ini?
            </h2>
            <p className="text-sm text-white/75 mt-2 leading-relaxed">
              Bergabung bareng 100+ alumni tim untuk merancang program, belajar hal baru, dan bikin dampak nyata.
            </p>
          </div>
          <Link
            href="/volunteer"
            className="relative z-10 shrink-0 px-7 py-3.5 rounded-full bg-white text-[#06291E] hover:bg-[#A7F3D0] text-sm font-bold transition-colors"
          >
            Gabung Volunteer &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
