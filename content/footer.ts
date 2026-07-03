import { routes } from "@/lib/routes";
import { siteContent } from "./site";

export const footerContent = {
  brand: siteContent.name,
  description: siteContent.description,
  columns: [
    {
      title: "Platform",
      links: [
        { label: "Fitur Unggulan", href: routes.features },
        { label: "Panduan", href: routes.guide },
        { label: "Cara Kerja", href: "/#cara-kerja" },
        { label: "Harga & Paket", href: routes.pricing },
        { label: "FAQ", href: routes.faq },
      ],
    },
    {
      title: "Produk",
      links: [
        { label: "Jurnal Trade", href: "/#fitur-utama" },
        { label: "Laporan Performa", href: "/#fitur-utama" },
        { label: "Backtest Strategi", href: "/#fitur-utama" },
        { label: "Kalkulator Risiko", href: "/#fitur-utama" },
        { label: "Import MT4/MT5", href: "/#fitur-utama" },
      ],
    },
    {
      title: "Legal & Dukungan",
      links: [
        { label: "Kebijakan Privasi", href: routes.privacy },
        { label: "Syarat & Ketentuan", href: routes.terms },
        { label: "Hubungi Kami", href: routes.contact },
        { label: "WhatsApp Support", href: routes.contact },
      ],
    },
  ],
  copyright: "© 2026 TradeKita. All rights reserved.",
  disclaimer: "Untuk evaluasi trading, bukan jaminan profit.",
  backToTop: "Kembali ke atas",
};
