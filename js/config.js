/**
 * ================================================================
 *  HISTORICAL FARM — CONFIG TOKO (EDIT NOMOR WA & HARGA DI SINI!)
 * ================================================================
 *  Format nomor WhatsApp WAJIB diawali kode negara 62 tanpa tanda +
 *  atau spasi. Contoh: "6281234567890"
 */

const FARM_CONFIG = {
  brandName: "Historical Farm",
  instagramHandle: "@historical.farm",
  instagramUrl: "https://www.instagram.com/historical.farm/",

  // GANTI DENGAN NOMOR WHATSAPP ASLI LO!
  whatsappNumber: "6285713647849",
  whatsappDisplay: "+62 857-1364-7849",

  address: "Alamat Kandang / Toko — Ganti di js/config.js",
  hours: "Setiap Hari · 06.00 – 19.00 WIB",
  tagline: "SEGAR · ALAMI · LANGSUNG DARI KANDANG",

  // Gambar (tinggal ganti ke foto asli di folder /assets/ kalau sudah siap)
  logo: "assets/logo-historical-farm.png",
  heroImage: "assets/hero-farm.svg",
  aboutImage: "assets/about-eggs.svg",

  // Angka Statistik (tampil di banner hijau tua)
  stats: [
    { value: 5000, suffix: "+", label: "BUTIR PANEN / MINGGU" },
  ],

  // Daftar Produk Telur (bisa tambah / ubah harga kapan saja)
  products: [
    {
      id: "negeri-1kg",
      name: "Telur Ayam Negeri",
      unit: "kg",
      price: 28000,
      badge: "TERLARIS",
      icon: "egg",
      description:
        "Dipanen setiap pagi, cangkang bersih dan tebal, kuning telur segar untuk kebutuhan harian.",
      inStock: true,
    },
    {
      id: "kampung-1butir",
      name: "Telur Ayam Kampung",
      unit: "butir",
      price: 3500,
      badge: "ALAMI",
      icon: "egg",
      description:
        "Dari ayam dengan pakan pilihan alami. Rasa lebih gurih, tinggi protein, dan bergizi.",
      inStock: true,
    },
    {
      id: "omega-1kg",
      name: "Telur Omega-3",
      unit: "kg",
      price: 38000,
      badge: "PREMIUM",
      icon: "egg",
      description:
        "Kuning telur oranye pekat, kaya Omega-3, sangat cocok untuk MPASI, anak, dan gaya hidup sehat.",
      inStock: true,
    },
    {
      id: "tray-30",
      name: "Paket Tray (30 Butir)",
      unit: "tray",
      price: 54000,
      badge: "HEMAT",
      icon: "egg",
      description:
        "Kemasan tray aman & rapi isi 30 butir. Pas buat stok rumah, warung makan, kafe, atau katering.",
      inStock: true,
    },
  ],

  // Galeri 2×2
  gallery: [
    {
      image: "assets/gallery-basket.svg",
      title: "Panen Pagi Segar",
      caption: "Telur dikumpulkan langsung setiap pagi agar kesegarannya terjaga maksimal.",
    },
    {
      image: "assets/gallery-tray.svg",
      title: "Sortir & Kemas Rapi",
      caption: "Setiap butir dipilih yang bersih dan utuh sebelum dikemas ke tray.",
    },
    {
      image: "assets/gallery-yolk.svg",
      title: "Kuning Telur Pekat",
      caption: "Kualitas pakan terjaga menghasilkan kuning telur cerah dan padat nutrisi.",
    },
    {
      image: "assets/gallery-farm.svg",
      title: "Kandang Historical Farm",
      caption: "Lingkungan bersih dan terawat untuk ayam sehat yang produktif.",
    },
  ],
};
