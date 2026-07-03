import type { Feature, Stat, Step, Testimonial } from "@/types/content";

export const homeContent = {
  hero: {
    eyebrow: "Platform jurnal trading untuk trader yang serius berkembang",
    title: "Dari Trader yang Menebak Menjadi Trader yang Tahu.",
    description:
      "TradeKita mengubah setiap trade menjadi data yang bisa dibaca — jurnal terstruktur, laporan performa otomatis, kalender harian, backtest tersimpan, dan kalkulator risiko. Semua dalam satu platform.",
    primaryCta: "Mulai Sekarang",
    secondaryCta: "Lihat Cara Kerjanya",
    trustPoints: [
      "Tanpa kartu kredit",
      "Import MT4 & MT5 langsung",
      "Backtest tersimpan permanen",
    ],
    visualAlt: "Dashboard TradeKita — analisis performa trading lengkap",
  },
  stats: [
    { value: "15", label: "Fitur Pro Eksklusif" },
    { value: "5", label: "Format Import MT4/MT5" },
    { value: "75+", label: "Instrumen Kalkulator" },
    { value: "7", label: "Jenis Kalkulator Trading" },
  ] satisfies Stat[],
  proofTitle: "Trader yang serius memilih data, bukan tebakan.",
  featureIntro: {
    eyebrow: "Lihat langsung, bukan sekadar janji",
    title: "Dari jurnal pertama sampai analisis mendalam — satu platform.",
    description:
      "Semua fitur TradeKita bekerja nyata, dari pencatatan harian hingga evaluasi strategi.",
  },
  features: [
    {
      category: "Laporan",
      title: "Analisis Otomatis, Tanpa Spreadsheet",
      subtitle: "Win rate, profit factor, dan R:R — semua terhitung sendiri.",
      description:
        "TradeKita memecah performa setiap trade per pair, sesi, arah, dan hari, lalu menyajikannya dalam grafik yang bisa langsung dibaca.",
      bullets: ["Net P&L, win rate, dan profit factor real-time", "Breakdown per pair, sesi, arah, dan hari", "Kurva akumulasi keuntungan"],
      visual: "performance",
    },
    {
      category: "Analisis",
      title: "Breakdown Mendalam",
      subtitle: "Bedah performa per pair, sesi, setup, dan hari.",
      description:
        "Lihat di pair mana kamu paling profit, sesi mana yang paling konsisten, dan setup mana yang punya win rate tertinggi.",
      bullets: ["Analisis Long vs Short", "Ranking profit per pair dan sesi", "Performa setiap setup dan strategi"],
      visual: "breakdown",
    },
    {
      category: "Kalender",
      title: "Pola Harian Terlihat Sekilas",
      subtitle: "Lihat kapan kamu profit, kapan loss — dalam satu kalender.",
      description:
        "Kalender bulanan menampilkan hasil setiap tanggal. Buka tanggal untuk melihat trade, catatan, dan eksekusinya.",
      bullets: ["Warna dan label langsung terbaca", "Detail semua trade per tanggal", "Pola hari profit dan loss teridentifikasi"],
      visual: "calendar",
    },
    {
      category: "Jurnal",
      title: "Pencatatan Paling Lengkap",
      subtitle: "Setiap trade tersimpan rapi — tidak ada data yang terlewat.",
      description:
        "Catat pair, arah, entry, exit, SL, TP, lot, R:R, setup, sesi, timeframe, emosi, catatan, dan screenshot chart.",
      bullets: ["Semua data eksekusi dalam satu tampilan", "Filter berdasarkan pair, hasil, atau setup", "Arsip bulanan otomatis"],
      visual: "journal",
    },
    {
      category: "Backtest",
      title: "Uji Strategi Sebelum Live",
      subtitle: "Backtest tersimpan permanen dan bisa dibuka kembali.",
      description:
        "Setiap simulasi punya halaman detail berisi kurva equity, max drawdown, profit factor, dan breakdown strategi.",
      bullets: ["Kurva equity dan max drawdown", "Breakdown pair, sesi, dan setup", "Bagikan hasil dengan Salin Link"],
      visual: "backtest",
    },
    {
      category: "Simulator",
      title: "Uji Ratusan Trade Sekaligus",
      subtitle: "Masukkan data simulasi, lihat hasilnya real-time.",
      description:
        "Simulator menghitung P&L, R:R, dan kurva equity otomatis setiap baris lalu menyimpan hasil sebagai backtest.",
      bullets: ["Auto-hitung P&L dan R:R", "Kurva equity real-time", "Import ratusan trade via CSV"],
      visual: "simulator",
    },
    {
      category: "Bagikan",
      title: "Bisa Dibagikan ke Siapa Saja",
      subtitle: "Hasil backtest punya halaman publik siap dibagikan.",
      description:
        "Bagikan ke mentor, komunitas, atau simpan sebagai portofolio strategi tanpa meminta penerima untuk login.",
      bullets: ["Halaman publik tanpa akun", "Equity curve dan statistik lengkap", "Salin link dengan satu klik"],
      visual: "share",
    },
    {
      category: "Kalkulator",
      title: "Manajemen Risiko Sebelum Eksekusi",
      subtitle: "Hitung ukuran posisi optimal sebelum masuk trade.",
      description:
        "Masukkan saldo, persentase risiko, entry, dan stop loss untuk mendapat lot size pada 75+ instrumen.",
      bullets: ["Position size dan nilai risiko", "Pip value, margin, dan R:R", "75+ instrumen dari 7 kategori"],
      visual: "calculator",
    },
    {
      category: "Import MT4/MT5",
      title: "Histori Broker Masuk Otomatis",
      subtitle: "Upload laporan MetaTrader — semua trade masuk dalam detik.",
      description:
        "Baca CSV, HTML, XML, TXT, atau XLSX. Trade valid masuk otomatis, duplikat dilewati, dan trade lama masuk arsip.",
      bullets: ["5 format file MT4/MT5", "Duplikat dan non-trade dilewati", "Trade lama masuk Arsip Bulanan"],
      visual: "import",
    },
  ] satisfies Feature[],
  painPoints: {
    eyebrow: "Apakah Ini Situasimu?",
    title: "Kenapa Kamu Masih Jalan di Tempat?",
    description:
      "Banyak trader tidak punya sistem untuk belajar dari kesalahannya sendiri. Tanpa catatan, pola yang sama mudah terulang.",
    items: [
      ["Loss tapi tidak tahu kenapa", "Sudah cut loss puluhan kali. Polanya berulang karena tidak ada data yang dievaluasi."],
      ["Strategi ganti-ganti terus", "Tidak ada bukti strategi mana yang bekerja. Semua terasa trial and error tanpa arah."],
      ["Spreadsheet sulit dianalisis", "Formula sering rusak, tidak ada breakdown per pair, dan analisis memakan waktu."],
      ["Emosi mengendalikan trade", "Revenge trade dan overtrade berulang karena tidak ada sistem yang mengingatkan pola kesalahan."],
    ],
    closing:
      "TradeKita hadir sebagai solusi sistematis — bukan sekadar catatan, tetapi alat evaluasi yang nyata.",
  },
  howItWorks: {
    eyebrow: "Mulai dalam 3 Menit",
    title: "Sesederhana Ini Cara Kerjanya.",
    description:
      "Tidak ada template yang perlu diisi. Masukkan trade pertamamu dan insight datang sendiri.",
    steps: [
      { number: "01", title: "Catat Setiap Trade", description: "Input pair, arah, entry, SL/TP, setup, sesi, dan screenshot chart. Semua tersimpan rapi." },
      { number: "02", title: "Baca Performa Otomatis", description: "Win rate, profit factor, equity curve, dan breakdown dihitung tanpa rumus Excel." },
      { number: "03", title: "Berkembang Berdasarkan Data", description: "Backtest strategi, evaluasi setup, dan kenali pola kesalahan berdasarkan bukti." },
    ] satisfies Step[],
  },
  links: [
    { title: "Fitur Lengkap", description: "Jurnal, laporan, backtest, kalkulator, AI Analyst, perbandingan, dan FAQ.", cta: "Lihat semua fitur", href: "/fitur" },
    { title: "Panduan Aplikasi", description: "Langkah singkat memulai TradeKita. Ringkas dan visual, tanpa modul panjang.", cta: "Buka panduan", href: "/panduan" },
  ],
  testimonials: {
    eyebrow: "Suara Pengguna",
    title: "Pengalaman menggunakan TradeKita",
    description:
      "Testimoni dikirim langsung dari dashboard dan hanya ulasan disetujui yang ditandai terverifikasi.",
    items: [
      { initial: "RP", name: "Rizky Pratama", role: "Forex Trader", quote: "TradeKita mengubah cara saya evaluasi trading. Dulu catat manual di Excel, sekarang grafik performa langsung terlihat." },
      { initial: "DA", name: "Dewi Anggraini", role: "Trader Pemula", quote: "Kalkulator lot dan risk reward sangat membantu. Saya jadi lebih disiplin dalam manajemen risiko setiap entry." },
      { initial: "AK", name: "Andi Kurniawan", role: "Swing Trader", quote: "Simulator backtest membantu saya menguji strategi sebelum live. Laporan performanya juga sangat detail." },
    ] satisfies Testimonial[],
    disclaimer:
      "Ulasan terverifikasi berasal dari formulir feedback pengguna, bukan angka pemasaran buatan.",
  },
  finalCta: {
    eyebrow: "Trader yang mencatat adalah trader yang berkembang",
    title: "Mulai Jurnal Pertamamu.",
    description:
      "Daftar sekarang. Masukkan trade pertamamu. Mulai baca datamu sendiri — tanpa kartu kredit, tanpa kontrak.",
    primaryCta: "Daftar Sekarang",
    secondaryCta: "Masuk ke Akun",
    trustPoints: [
      "Tanpa kartu kredit",
      "Tidak diperpanjang otomatis",
      "Import MT4/MT5 langsung",
    ],
  },
};
