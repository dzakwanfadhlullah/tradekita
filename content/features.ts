import type { Feature, Stat } from "@/types/content";

export const featuresContent = {
  hero: {
    eyebrow: "Suite Lengkap",
    title: "Lebih dari Jurnal. Ini Sistem Operasi Tradingmu.",
    description:
      "Setiap fitur dibangun untuk satu tujuan: membantu trader membaca datanya sendiri, mengenali polanya, dan berkembang secara sistematis.",
    stats: [
      { value: "15", label: "fitur inti" },
      { value: "5", label: "format import" },
      { value: "2", label: "paket akses" },
    ] satisfies Stat[],
  },
  highlights: [
    {
      category: "Ringkasan performa",
      title: "Command Center Trader",
      description:
        "Dashboard untuk membaca hasil bulan aktif, distribusi trade, dan pola performa tanpa menghitung ulang di spreadsheet.",
      bullets: ["Net P&L dan win rate", "Profit factor dan rata-rata R:R", "Kalender performa harian"],
    },
    {
      category: "Aturan milik pengguna",
      title: "Peringatan Disiplin",
      description:
        "Buat peringatan pribadi berdasarkan loss streak dan tampilkan kembali saat konteksnya relevan, tanpa mengatur keputusan entry.",
      bullets: ["Batas loss pribadi", "Peringatan sistem 5x loss", "Analisis emosi dan kesalahan"],
    },
    {
      category: "Hasil tetap tersimpan",
      title: "Riset dan Backtest",
      description:
        "Simpan strategi dan hasil simulasi pada halaman detail sendiri agar pengujian dapat dibuka kembali tanpa kehilangan progres.",
      bullets: ["Detail backtest tersimpan", "Kurva equity dan drawdown", "Library setup dan pair"],
    },
  ],
  workflow: {
    eyebrow: "Premium Workflow",
    title: "Dari trade mentah menjadi keputusan yang bisa ditindaklanjuti.",
    description:
      "Setiap entry berubah menjadi data yang bisa diaudit: performa setup, kualitas eksekusi, kontrol risiko, dan action plan.",
    benefits: ["Review mingguan lebih cepat", "Pola loss lebih mudah terlihat", "Strategi terbaik terurut", "Laporan siap dibagikan"],
    cardTitle: "Workflow Analyzer",
    cardSubtitle: "Live journal to monthly review",
    status: "Synced",
    steps: [
      { label: "Input", description: "Trade, screenshot, emosi, rule" },
      { label: "Audit", description: "Filter setup, pair, sesi, kesalahan" },
      { label: "Score", description: "R:R, expectancy, drawdown, streak" },
      { label: "Improve", description: "Ranking strategi dan action plan" },
    ],
  },
  all: {
    eyebrow: "Semua Fitur",
    title: "Lengkap untuk Trader Harian, Swing, dan Prop Firm",
    description:
      "Setiap fitur dibuat untuk membantu kamu mencatat lebih cepat, mengevaluasi lebih jernih, dan membangun trading plan.",
    items: [
      ["Pro · AI", "AI Market Analyst", "Unggah screenshot chart untuk mendapat analisa teknikal, skenario, probabilitas, dan konteks kalender ekonomi."],
      ["Pasar", "Berita & Kalender Ekonomi", "Berita forex, emas & geopolitik Bahasa Indonesia plus jadwal rilis data di dalam aplikasi."],
      ["Core", "Jurnal Trade Lengkap", "Catat pair, arah, entry, exit, SL/TP, lot, risk %, setup, sesi, timeframe, emosi, dan review."],
      ["Core", "Upload Screenshot Chart", "Simpan bukti setup entry dan exit agar review tidak hanya mengandalkan ingatan."],
      ["Analisis", "Kurva Performa", "Pantau akumulasi P&L dan perubahan hasil trading dari urutan trade yang tersimpan."],
      ["Analisis", "Statistik Performa", "Lihat win rate, profit factor, rata-rata R:R, rata-rata win/loss, dan hasil bersih."],
      ["Riset", "Backtest Tersimpan", "Simpan hasil simulasi, buka halaman detail, dan lanjutkan evaluasi tanpa mengulang."],
      ["Riset", "Library Strategi", "Kelola setup, rule validasi, pair, timeframe, dan catatan strategi."],
      ["Insight", "Breakdown Performa", "Baca distribusi hasil berdasarkan pair, sesi, timeframe, dan arah posisi."],
      ["Risiko", "Trading Calculator", "Hitung position size, nilai risiko, pip value, margin, dan risk reward."],
      ["Import", "Multi Akun Import", "Kelola laporan MT4/MT5 dari lebih dari satu akun dengan dashboard terpisah."],
      ["Disiplin", "Peringatan Personal", "Buat pengingat berdasarkan loss streak dan pola kesalahan yang kamu tentukan."],
      ["Riset", "Simulator Backtest", "Uji ratusan trade, hitung P&L dan R:R, lalu simpan hasil permanen."],
      ["Bagikan", "Public Share Backtest", "Bagikan halaman hasil backtest tanpa meminta penerima untuk login."],
      ["Arsip", "Arsip Bulanan", "Trade lama berpindah ke arsip bulanan agar jurnal tetap mudah ditelusuri."],
      ["Akses", "Tampilan Responsif", "Gunakan website dan aplikasi dengan nyaman dari desktop maupun ponsel."],
      ["Pasar", "Konteks Fundamental", "Hubungkan evaluasi chart dengan jadwal data ekonomi yang relevan."],
      ["Analisis", "Analisis Emosi", "Temukan hubungan antara kondisi emosional, kesalahan, dan hasil trade."],
    ].map(([category, title, description]) => ({
      category,
      title,
      description,
      visual: title,
    })) satisfies Feature[],
  },
  comparison: {
    eyebrow: "Perbandingan",
    title: "TradeKita vs Cara Lama",
    description: "Lihat sendiri mengapa trader beralih ke TradeKita.",
    rows: [
      "Jurnal + screenshot chart",
      "Kurva keuntungan dan statistik otomatis",
      "Peringatan loss streak buatan pengguna",
      "Profit factor, win rate, dan rata-rata R:R",
      "Backtest dengan halaman detail tersimpan",
      "Library strategi dan setup",
      "Analisis pair, sesi, dan timeframe",
      "Pencatatan emosi dan pola kesalahan",
      "Kalender performa bulanan",
      "Import laporan MT4/MT5 dan XLSX",
      "Dashboard terpisah per akun import",
      "Tampilan responsif desktop dan ponsel",
    ],
    note: "~ = Membutuhkan setup manual yang rumit",
  },
  cta: {
    title: "Mulai baca performa tradingmu berdasarkan data.",
    description:
      "Daftar sekarang dan catat trade pertamamu tanpa kartu kredit.",
    primary: "Mulai Sekarang",
    secondary: "Lihat Harga",
  },
};
