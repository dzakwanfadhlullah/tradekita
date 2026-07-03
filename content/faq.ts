import type { FAQ } from "@/types/content";

export const faqContent = {
  eyebrow: "FAQ",
  title: "Pertanyaan yang Sering Ditanya",
  description:
    "Jawaban singkat tentang batas akun, import, peringatan, pembayaran, dan penyimpanan data.",
  items: [
    {
      question: "Format laporan MetaTrader apa saja yang bisa diimpor?",
      answer:
        "TradeKita mendukung CSV, HTML, XML, TXT, dan XLSX. Trade valid masuk otomatis, sedangkan duplikat dan baris non-trade dilewati.",
    },
    {
      question: "Apakah modal awal diatur secara otomatis?",
      answer:
        "Tidak. Kamu menentukan modal awal sesuai akun agar laporan dan perhitungan risiko mencerminkan kondisi tradingmu.",
    },
    {
      question: "Apakah peringatan disiplin akan memblokir saya saat open trade?",
      answer:
        "Tidak. Peringatan hanya membantu mengingatkan loss streak atau pola kesalahan; keputusan entry tetap milik kamu.",
    },
    {
      question: "Apakah hasil backtest akan hilang jika saya pindah halaman?",
      answer:
        "Tidak. Hasil yang sudah disimpan memiliki halaman detail dan dapat dibuka kembali kapan saja.",
    },
    {
      question: "Bagaimana cara melakukan pembayaran paket Pro?",
      answer:
        "Pilih paket Pro dari halaman Harga, lalu ikuti instruksi pembayaran yang tersedia pada akun TradeKita.",
    },
    {
      question: "Kapan saya bisa melakukan perpanjangan atau upgrade?",
      answer:
        "Kamu dapat memperpanjang atau meningkatkan paket dari pengaturan akun selama periode akses masih aktif.",
    },
    {
      question: "Apakah langganan diperpanjang secara otomatis?",
      answer:
        "Tidak. Paket tidak diperpanjang otomatis, jadi kamu tetap memegang kendali atas setiap perpanjangan.",
    },
    {
      question: "Di mana data trading saya disimpan pada versi saat ini?",
      answer:
        "Data tersimpan pada sistem TradeKita dan digunakan untuk jurnal serta evaluasi akunmu. Jangan unggah data sensitif yang tidak diperlukan.",
    },
  ] satisfies FAQ[],
};
