import type { PricingPlan } from "@/types/content";

const standardFeatures = [
  "Jurnal trade tanpa batas",
  "Import MT4 dan MT5 tanpa batas",
  "Dashboard akun import",
  "Laporan performa lengkap",
  "Kalender performa harian",
  "Backtest tersimpan",
  "Library strategi",
  "Peringatan trading personal",
  "Peringatan sistem",
  "Analisis kesalahan dan emosi",
  "Modal dan transaksi",
  "Arsip bulanan",
  "Multi akun import",
  "Trading Calculator",
  "Akses tampilan responsif",
];

export const pricingContent = {
  eyebrow: "Harga",
  title: "Pilih Paket Sesuai Kebutuhan.",
  description:
    "Standar untuk jurnal lengkap, Pro untuk tambahan AI Market Analyst. Bisa bulanan atau tahunan (hemat 10%).",
  plans: [
    {
      name: "Standar",
      badge: "TANPA AI",
      description: "Jurnal trading lengkap tanpa batas.",
      price: "Rp 130.000",
      period: "/bulan",
      yearly: "atau Rp 1.404.000/tahun (hemat 10%)",
      cta: "Pilih Standar",
      features: standardFeatures,
      expandLabel: "Lihat semua fitur",
      collapseLabel: "Tutup daftar fitur",
    },
    {
      name: "Pro",
      badge: "DENGAN AI",
      highlight: "★ PALING LENGKAP",
      description: "Semua fitur Standar + AI Market Analyst.",
      price: "Rp 500.000",
      period: "/bulan",
      yearly: "atau Rp 5.400.000/tahun (hemat 10%)",
      cta: "Pilih Pro",
      featured: true,
      exclusive: "AI Market Analyst",
      features: standardFeatures,
      expandLabel: "Lihat semua fitur",
      collapseLabel: "Tutup daftar fitur",
    },
  ] satisfies PricingPlan[],
};
