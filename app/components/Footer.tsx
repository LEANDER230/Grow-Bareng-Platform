"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#005166] via-[#00657F] to-[#3D7258] text-white border-t border-white/15">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-5">
        <p className="text-sm text-white/85 text-center sm:text-left">
          Powered by <strong className="text-white">Grow Bareng</strong>
        </p>

        <a
          href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20ingin%20bertanya%20tentang%20programnya."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-6 py-3 rounded-full bg-white text-[#00657F] hover:bg-[#EAF4EF] text-sm font-bold transition-all shadow-md"
        >
          Ada pertanyaan? Klik di sini
        </a>
      </div>
    </footer>
  );
}
