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
          }

          @keyframes floatSlow {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-18px) scale(1.04); }
          }

          @keyframes floatReverse {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            50% { transform: translateY(16px) translateX(12px); }
          }

          @keyframes shimmer {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
          }

          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }

          .animate-float-slow {
            animation: floatSlow 7s ease-in-out infinite;
          }

          .animate-float-reverse {
            animation: floatReverse 9s ease-in-out infinite;
          }

          .animate-shimmer-text {
            background-size: 200% auto;
            animation: shimmer 5s linear infinite;
          }

          .animate-fade-up {
            animation: fadeInUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
