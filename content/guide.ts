import type { Step } from "@/types/content";

export const guideContent = {
  hero: {
    eyebrow: "Panduan Singkat",
    title: "Mulai pakai TradeKita dalam 5 langkah",
    description:
      "Ringkas & visual — tanpa modul panjang. Cukup ikuti langkahnya, sisanya intuitif.",
  },
  steps: [
    {
      number: "1",
      title: "Daftar & Masuk",
      description:
        "Buat akun gratis dalam hitungan detik, lalu masuk ke dashboard.",
    },
    {
      number: "2",
      title: "Atur Modal & Strategi",
      description:
        "Set modal awal dan simpan strategi/setup andalanmu di Library Strategi.",
    },
    {
      number: "3",
      title: "Catat Trade",
      description:
        'Input manual lewat "Tambah Trade", atau import otomatis dari MT4/MT5.',
    },
    {
      number: "4",
      title: "Pantau Performa",
      description:
        "Lihat win rate, profit factor, equity curve, dan kalender harian secara otomatis.",
    },
    {
      number: "5",
      title: "Pakai AI & Kalender (Pro)",
      description:
        "Analisa chart dengan AI Market Analyst dan pantau berita + kalender ekonomi.",
    },
  ] satisfies Step[],
  quickNav: [
    { title: "Tambah Trade", description: "Catat transaksi manual" },
    { title: "Import MT4/MT5", description: "Tarik histori otomatis" },
    { title: "Kalkulator", description: "Hitung lot & risiko" },
    { title: "Laporan", description: "Analitik performa" },
    { title: "AI Market Analyst", description: "Analisa chart AI (Pro)" },
    { title: "Berita & Kalender", description: "Berita forex & event" },
  ],
  quickNavTitle: "6 pintasan penting",
  quickNavDescription:
    "Navigasi cepat menuju pekerjaan yang paling sering dilakukan di TradeKita.",
  cta: {
    title: "Siap mulai?",
    description: "Buat akun gratis dan catat trade pertamamu hari ini.",
    label: "Mulai Gratis",
  },
};
