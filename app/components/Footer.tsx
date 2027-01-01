"use client";

import React from "react";
import { GrowBarengLogo } from "./Navbar";

export default function Footer() {
  return (
    <footer className="bg-[#06291E] text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="bg-white rounded-full px-4 py-1.5 inline-flex items-center">
            <GrowBarengLogo size="sm" />
          </div>
          <p className="text-sm text-white/75 text-center sm:text-left">
            Powered by <strong className="text-white">Grow Bareng</strong>
          </p>
        </div>

        <a
          href="https://wa.me/6285694057352?text=Halo%20Grow%20Bareng%2C%20saya%20ingin%20bertanya%20tentang%20programnya."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#00B37E] hover:bg-[#00C98D] text-white text-sm font-bold transition-all shadow-lg shadow-[#00B37E]/20"
        >
          <span>Ada pertanyaan? Hubungi 0856-9405-7352</span>
        </a>
      </div>
    </footer>
  );
}
