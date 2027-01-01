import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";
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
    <html lang="id">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <style>{`
          body { font-family: 'Plus Jakarta Sans', sans-serif; }
        `}</style>
      </head>
      <body className="bg-white text-[#141414] min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
