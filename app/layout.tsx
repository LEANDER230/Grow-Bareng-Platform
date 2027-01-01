import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: "Grow Bareng | Ekosistem Komunitas Pengembangan Diri",
  description:
    "Berani mulai, tumbuh bareng. Ruang bertumbuh anak muda Indonesia melalui Baca Bareng Club, Hours & Miles, dan Berani Mulai Festival.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <style>{`
          body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background-color: #06291E;
            color: #ffffff;
          }

          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .bg-animated-gradient {
            background: linear-gradient(135deg, #06291E, #0B4A38, #073326, #041B14, #094030);
            background-size: 300% 300%;
            animation: gradientShift 14s ease infinite;
          }

          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: flex;
            width: max-content;
            animation: marquee 22s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }

          @keyframes shineSweep {
            0% { left: -75%; }
            100% { left: 125%; }
          }
          .btn-shine {
            position: relative;
            overflow: hidden;
          }
          .btn-shine::after {
            content: "";
            position: absolute;
            top: 0;
            left: -75%;
            width: 50%;
            height: 100%;
            background: linear-gradient(120deg, transparent, rgba(255,255,255,0.4), transparent);
            transform: skewX(-20deg);
            animation: shineSweep 3.2s ease-in-out infinite;
          }

          @keyframes popIn {
            0% { opacity: 0; transform: translateY(18px) scale(0.96); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }
          .animate-pop-in {
            animation: popIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
          }

          @keyframes floatOrb {
            0%, 100% { transform: translate(0px, 0px) scale(1); }
            50% { transform: translate(24px, -28px) scale(1.1); }
          }
          .animate-orb {
            animation: floatOrb 8s ease-in-out infinite;
          }

          @keyframes shimmerText {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
          .animate-shimmer-text {
            background-size: 200% auto;
            animation: shimmerText 4.5s linear infinite;
          }

          .card-glow {
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                        background-color 0.3s ease,
                        box-shadow 0.35s ease,
                        border-color 0.3s ease;
          }
          .card-glow:hover {
            transform: translateY(-6px) scale(1.01);
            box-shadow: 0 18px 36px -12px rgba(0, 179, 126, 0.28);
          }

          @keyframes modalIn {
            0% { opacity: 0; transform: scale(0.92) translateY(16px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
          }
          .animate-modal-in {
            animation: modalIn 0.32s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          }
        `}</style>
      </head>
      <body className="bg-[#06291E] text-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
