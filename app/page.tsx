"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";

const CP_WA_NUMBER = "6289638689825";
const IG_URL = "https://instagram.com/grow.bareng";
const WA_GROUP_URL = "https://chat.whatsapp.com/G7fBMntK8gr0i43UYoErgZ";

type QuotaInfo = {
  total: number;
  remaining: number;
  isFull: boolean;
};

type AccentKey = "sky" | "emerald" | "amber";

type RuangTumbuh = {
  id: "bbc" | "hm" | "bmf";
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  href: string;
  accent: AccentKey;
  badgeText: string;
  highlights: string[];
};

const TIGA_RUANG_TUMBUH: RuangTumbuh[] = [
  {
    id: "bbc",
    kicker: "Literasi & Kenal Diri",
    title: "Baca Bareng Club",
    subtitle: "30-Day Challenge · Digital Detox",
    description:
      "Ruang buat kamu yang pengin konsisten membaca setiap pagi lewat 30 Day Morning Reading Challenge atau rehat dari layar di sesi Digital Detox.",
    ctaLabel: "Buka Baca Bareng",
    href: "/baca-bareng-club",
    accent: "sky",
    badgeText: "HABIT & LITERASI",
    highlights: ["30 Day Reading", "Digital Detox", "Sharing Session"],
  },
  {
    id: "hm",
    kicker: "Fun, Sport & Networking",
    title: "Hours & Miles",
    subtitle: "Running · Back to Nature",
    description:
      "Lari santai tanpa mikirin kecepatan sekaligus kenalan sama circle baru lewat Running & Networking serta perjalanan alam Back to Nature.",
    ctaLabel: "Buka Hours & Miles",
    href: "/hours-and-miles",
    accent: "emerald",
    badgeText: "SPORT & NETWORKING",
    highlights: ["Running & Networking", "Back to Nature", "Pemula Friendly"],
  },
  {
    id: "bmf",
    kicker: "Festival Tahunan",
    title: "Berani Mulai Festival",
    subtitle: "Self Development Festival",
    description:
      "Perayaan tahunan buat kamu yang pengin berhenti overthinking dan akhirnya berani mengambil langkah pertama bersama ribuan anak muda lainnya.",
    ctaLabel: "Lihat Festival",
    href: "/berani-mulai-festival",
    accent: "amber",
    badgeText: "FESTIVAL 2027",
    highlights: ["Talks & Insight", "Community Stage", "Expo & Activity"],
  },
];

type PosterPhotoSlide = {
  id: string;
  label: string;
  caption: string;
  imageUrl: string; // Isi dengan path gambar ukuran 4:5 (Feed IG), misal: "/posters/bbc-1.jpg"
};

type PosterCollection = {
  id: string;
  ip: "bbc" | "hm" | "bmf" | "talks";
  tag: string;
  title: string;
  summary: string;
  fullDescription: string;
  date: string;
  location: string;
  ctaLabel: string;
  ctaHref: string;
  accent: AccentKey;
  slides: PosterPhotoSlide[]; // Masing-masing 5 foto ukuran 4:5 (Feed IG)
};

const POSTER_COLLECTIONS: PosterCollection[] = [
  {
    id: "talks",
    ip: "talks",
    tag: "Grow Bareng Talks",
    title: "Belajar Bareng Talks",
    summary: "Sesi diskusi, bedah perspektif, dan insight bersama praktisi inspiratif.",
    fullDescription:
      "Belajar Bareng Talks hadir sebagai ruang bertukar pikiran yang santai namun mendalam. Mulai dari karier, kebiasaan harian, kesehatan mental, hingga keberanian mengambil langkah pertama bersama pembicara pilihan.",
    date: "Coming Soon · 2027",
    location: "Online & Offline Session",
    ctaLabel: "Lihat Info Festival & Talks",
    ctaHref: "/berani-mulai-festival",
    accent: "amber",
    slides: [
      { id: "t-1", label: "Poster Utama", caption: "Teaser Belajar Bareng Talks 2027", imageUrl: "" },
      { id: "t-2", label: "Slide 02", caption: "Topik pembahasan & highlight sesi", imageUrl: "" },
      { id: "t-3", label: "Slide 03", caption: "Profil pembicara & moderator", imageUrl: "" },
      { id: "t-4", label: "Slide 04", caption: "Rundown & lokasi kegiatan", imageUrl: "" },
      { id: "t-5", label: "Slide 05", caption: "Benefit peserta & informasi pendaftaran", imageUrl: "" },
    ],
  },
  {
    id: "bbc-reading",
    ip: "bbc",
    tag: "Baca Bareng Club",
    title: "30-Day Morning Reading Challenge",
    summary: "Bangun habit membaca buku dan bangun pagi setiap pukul 05.00 WIB.",
    fullDescription:
      "Program bulanan untuk membantu kamu konsisten membaca buku tanpa merasa sendirian. Setiap pagi kita hadir bersama, membaca dalam suasana tenang, lalu berbagi insight singkat untuk menjaga semangat bertumbuh.",
    date: "Batch Bulanan · 05.00 WIB",
    location: "Live Online Community",
    ctaLabel: "Daftar di Baca Bareng Club",
    ctaHref: "/baca-bareng-club",
    accent: "sky",
    slides: [
      { id: "b-1", label: "Poster Utama", caption: "30-Day Morning Reading Challenge", imageUrl: "" },
      { id: "b-2", label: "Slide 02", caption: "Jadwal rutin baca pagi 05.00 WIB", imageUrl: "" },
      { id: "b-3", label: "Slide 03", caption: "Aturan main & sistem check-in", imageUrl: "" },
      { id: "b-
