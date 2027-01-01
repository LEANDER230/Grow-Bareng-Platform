import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import GrowieWidget from "./components/GrowieWidget";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Grow Bareng | Ekosistem Komunitas & Pertumbuhan Anak Muda",
  description:
    "Berani mulai, tumbuh bareng, bangun masa depan. Temukan ruang tumbuhmu di Baca Bareng Club, Hours & Miles, dan Berani Mulai Festival.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} font-sans antialiased bg-[#06291E] text-white min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <GrowieWidget />
      </body>
    </html>
  );
}
