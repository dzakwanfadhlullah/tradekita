import type { Metadata } from "next";
import { EB_Garamond, IBM_Plex_Mono, Inter } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { siteContent } from "@/content/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-eb-garamond",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://tradekita.id",
  ),
  title: {
    default: "TradeKita — Jurnal Trading #1 untuk Trader Indonesia",
    template: "%s | TradeKita",
  },
  description: siteContent.description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${ebGaramond.variable} ${ibmPlexMono.variable}`}
      >
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-black px-4 py-2 text-sm !text-white focus:translate-y-0"
        >
          Lewati ke konten
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
