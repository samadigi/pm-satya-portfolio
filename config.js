/**
 * Konfigurasi Portfolio
 * Ubah nilai di file ini untuk memperbarui data pribadi, foto profil,
 * tautan CV PDF, atau daftar proyek tanpa mengubah struktur HTML.
 */
window.PORTFOLIO_CONFIG = {
  profile: {
    fullName: "PM Satya Wira Wicaksana",
    shortName: "PM Satya",
    title: "AI SPECIALIST",
    subtitle: "Praktisi Generative AI | Pengajar AI | Pengembang Aplikasi AI | Pengembang Solusi Digital",
    location: "Palembang, Indonesia",
    education: {
      degree: "S1 Sistem Informasi",
      institution: "STMIK PalComTech"
    },
    profilePhotoUrl: "assets/images/profile-satya.jpg",
    /**
     * Isi cvPdfUrl dengan lokasi file PDF CV Anda (contoh: "assets/cv-pm-satya.pdf")
     * untuk menampilkan tombol "Unduh CV (PDF)" di bagian Hero secara otomatis.
     * Biarkan kosong ("") jika file CV belum tersedia.
     */
    cvPdfUrl: ""
  },
  contact: {
    email: "langitmahame@gmail.com",
    whatsappDisplay: "085921654688",
    whatsappUrl: "https://wa.me/6285921654688",
    tiktokUrl: "https://www.tiktok.com/@samadigi",
    tiktokHandle: "@samadigi",
    githubUrl: "https://github.com/samadigi",
    samaDigiLmsUrl: "https://sama-digi-lms.web.app/",
    alchemyUrl: "https://alchemylifegroup.vercel.app/"
  },
  projects: [
    {
      id: "alchemy-life-group",
      number: "01",
      category: "live",
      featured: true,
      badge: "Proyek Utama",
      title: "Alchemy Life Group",
      description: "Website Alchemy Life Group yang saya buat sebagai proyek pengembangan web mandiri, menghadirkan informasi layanan Fisioterapi, Pilates & Yoga, serta Stretch It! di Palembang dengan antarmuka editorial yang bersih.",
      image: "assets/images/project-alchemy.png",
      imageAlt: "Tampilan beranda website Alchemy Life Group Palembang",
      tech: ["Pengembangan Web", "Desain UI/UX", "Tata Letak Responsif", "Vercel"],
      liveUrl: "https://alchemylifegroup.vercel.app/",
      liveLabel: "LIHAT PROYEK",
      repoUrl: "https://github.com/samadigi/alchemylifegroup"
    },
    {
      id: "sama-digi-lms",
      number: "02",
      category: "live",
      featured: true,
      badge: "Platform Belajar AI",
      title: "SAMA DIGI Learning Management System",
      description: "Platform pembelajaran SAMA DIGI untuk kegiatan edukasi dan pembelajaran pengembangan website menggunakan teknologi AI, lengkap dengan modul video terstruktur, materi pendukung, dan direktori tools digital.",
      image: "assets/images/project-samadigi-lms.png",
      imageAlt: "Tampilan portal pembelajaran SAMA DIGI LMS",
      tech: [
        "Pengembangan Berbantuan AI",
        "Prompt Engineering",
        "Google Gemini",
        "ChatGPT & Claude",
        "Google Antigravity",
        "Firebase",
        "Supabase",
        "Google Sheets"
      ],
      liveUrl: "https://sama-digi-lms.web.app/",
      liveLabel: "JELAJAHI PLATFORM BELAJAR",
      repoUrl: ""
    },
    {
      id: "absenprodigi",
      number: "03",
      category: "live",
      featured: false,
      badge: "Rilis Publik",
      title: "ABSEN PRO: Manajemen Kehadiran & Geofencing",
      description: "Platform absensi digital berbasis web dengan verifikasi kamera selfie secara langsung, geofencing GPS dinamis (koordinat & radius kantor), portal terpisah Karyawan & Administrator, serta ekspor laporan PDF.",
      image: "assets/images/project-absenprodigi.png",
      imageAlt: "Tampilan halaman utama ABSEN PRO Manajemen Kehadiran & Geofencing",
      tech: ["HTML/CSS/JS", "Geofencing GPS", "Verifikasi Kamera", "Ekspor PDF"],
      liveUrl: "https://sama-digi.github.io/absenprodigi/",
      liveLabel: "LIHAT PROYEK",
      repoUrl: "https://github.com/sama-digi/absenprodigi"
    },
    {
      id: "mdh-tour",
      number: "04",
      category: "live",
      featured: false,
      badge: "Rilis Publik",
      title: "MDH Tour: Umroh & Wisata Religi",
      description: "Aplikasi web travel Umroh dan wisata religi dengan pencarian jadwal paket berdasarkan maskapai, eksplorasi paket, konsultasi gratis via WhatsApp, serta Portal Staf.",
      image: "assets/images/project-mdh-tour.jpg",
      previewLabel: "MDH Tour & Travel",
      previewMeta: "Pencarian Jadwal Paket · Konsultasi WhatsApp · Portal Staf",
      imageAlt: "Pratinjau Website MDH Tour",
      tech: ["HTML/CSS/JS", "Google Apps Script", "Integrasi WhatsApp", "Vercel"],
      liveUrl: "https://mdh-tour.vercel.app/",
      liveLabel: "LIHAT PROYEK",
      repoUrl: ""
    },
    {
      id: "baliride-hub",
      number: "05",
      category: "live",
      featured: false,
      badge: "Google Sites",
      title: "BaliRide Hub: Rental Mobil & Motor Bali",
      description: "Platform penyewaan motor dan mobil di Bali dengan katalog unit interaktif, filter kategori & ketersediaan, simulator perhitungan biaya sewa, reservasi WhatsApp, serta Portal Staf.",
      image: "assets/images/project-baliride.jpg",
      previewLabel: "BaliRide Hub",
      previewMeta: "Katalog Unit · Simulasi Sewa · Reservasi WhatsApp",
      imageAlt: "Pratinjau BaliRide Hub",
      tech: ["Google Sites", "Google Apps Script", "Simulasi Sewa", "Booking WhatsApp"],
      liveUrl: "https://sites.google.com/view/balirentsx/balirent",
      liveLabel: "LIHAT PROYEK",
      repoUrl: ""
    },
    {
      id: "tk-restia-azhari",
      number: "06",
      category: "live",
      featured: false,
      badge: "Rilis Publik",
      title: "TK Restia Azhari: Website Sekolah & Portal Ortu",
      description: "Website profil sekolah TK Restia Azhari dengan informasi program, kelas, galeri kegiatan, jadwal kunjungan, pendaftaran peserta didik baru (PPDB), serta akses Portal Orang Tua.",
      image: "assets/images/project-tk-restiaazhari.jpg",
      imageAlt: "Tampilan beranda website TK Restia Azhari",
      tech: ["HTML/CSS/JS", "Portal Orang Tua", "PPDB Online", "Vercel"],
      liveUrl: "https://tk-restiaazhari.vercel.app/",
      liveLabel: "LIHAT PROYEK",
      repoUrl: "https://github.com/samadigi/tk-restiaazhari"
    },
    {
      id: "maissy-books",
      number: "07",
      category: "live",
      featured: false,
      badge: "Rilis Publik",
      title: "Maissy & Books: Toko Buku Online",
      description: "Etalase toko buku online dengan fitur belanja tanpa akun, pencarian judul & penulis, filter kategori, keranjang belanja, informasi pembayaran QRIS & transfer bank, serta panel Admin.",
      image: "assets/images/project-maissybooks.jpg",
      imageAlt: "Tampilan etalase toko buku online Maissy & Books",
      tech: ["HTML/CSS/JS", "Katalog E-Commerce", "Belanja Tanpa Akun", "Vercel"],
      liveUrl: "https://maissybooks.vercel.app/",
      liveLabel: "LIHAT PROYEK",
      repoUrl: ""
    },
    {
      id: "matra-media",
      number: "08",
      category: "live",
      featured: false,
      badge: "Rilis Publik",
      title: "Matra Media: Toko Buku & Alat Tulis",
      description: "Aplikasi web toko buku dan alat tulis berbasis Google Apps Script dengan banner promo berjalan, keranjang belanja, kategori produk, dan akses Admin.",
      image: "assets/images/project-matramedia.jpg",
      previewLabel: "Toko Matra Media",
      previewMeta: "Katalog Buku & Alat Tulis · Keranjang · Panel Admin",
      imageAlt: "Pratinjau Toko Matra Media",
      tech: ["Google Apps Script", "HTML/CSS/JS", "Antarmuka Toko", "Vercel"],
      liveUrl: "https://matramedia.vercel.app/",
      liveLabel: "LIHAT PROYEK",
      repoUrl: ""
    },
    {
      id: "presensi-wajah",
      number: "09",
      category: "live",
      featured: false,
      badge: "Pilihan GitHub",
      title: "PresensiWajah: Absensi Pengenalan Wajah",
      description: "Sistem presensi biometrik berbasis browser menggunakan pengenalan wajah secara langsung, deteksi keaslian wajah, kalkulasi keterlambatan otomatis, dan ekspor laporan PDF serta Excel.",
      image: "assets/images/project-facescan.png",
      imageAlt: "Tampilan halaman utama sistem absensi biometrik PresensiWajah",
      tech: ["HTML/CSS/JS", "Pengenalan Wajah", "Deteksi Keaslian", "Ekspor PDF & Excel"],
      liveUrl: "https://samadigi.blogspot.com/2026/12/absen-kamera.html",
      liveLabel: "LIHAT PROYEK",
      repoUrl: "https://github.com/samadigi/facescan"
    },
    {
      id: "sistem-informasi-pkkm",
      number: "10",
      category: "live",
      featured: false,
      badge: "Pilihan GitHub",
      title: "Sistem Informasi PKKM Madrasah",
      description: "Platform Penilaian Kinerja Kepala Madrasah (PKKM) mencakup 4 komponen dan 95 indikator untuk peran Admin, Kamad, dan Pengawas, dilengkapi tautan bukti Google Drive, penilaian verifikasi, serta laporan PDF.",
      image: "assets/images/project-pkkm.jpg",
      previewLabel: "Penilaian Digital PKKM",
      previewMeta: "4 Komponen · 95 Indikator · 3 Peran Pengguna",
      imageAlt: "Pratinjau Sistem Informasi PKKM Madrasah",
      tech: ["HTML/CSS/JS", "Alur Kerja Multi-Peran", "Integrasi Google Drive", "Laporan PDF"],
      liveUrl: "https://sistem-informasi-pkkm.vercel.app",
      liveLabel: "LIHAT PROYEK",
      repoUrl: "https://github.com/samadigi/sisteminformasimadrasah"
    },
    {
      id: "inventory-proku",
      number: "11",
      category: "live",
      featured: false,
      badge: "Pilihan GitHub",
      title: "Inventory ProKu: Portal Gudang & Stok",
      description: "Portal manajemen inventaris dan gudang dengan akses Portal Staf, sinkronisasi stok masuk dan keluar, pencatatan barcode gerbang, serta pemantauan data SKU secara langsung.",
      image: "assets/images/project-inventory.jpg",
      previewLabel: "Inventory ProKu",
      previewMeta: "Sinkronisasi Stok · Pencatatan Barcode",
      imageAlt: "Pratinjau Portal Inventory ProKu",
      tech: ["HTML/JS", "Google Apps Script", "Google Sheets", "Vercel"],
      liveUrl: "https://inv-barang.vercel.app/",
      liveLabel: "LIHAT PROYEK",
      repoUrl: "https://github.com/samadigi/inventory-proku"
    },
    {
      id: "ecosmart-studio",
      number: "12",
      category: "live",
      featured: false,
      badge: "Pilihan GitHub",
      title: "EcoSmart Studio: Operasional & Kasir",
      description: "Aplikasi operasional studio dan kasir digital dengan akses Admin, pencatatan harga pokok yang ringkas, cetak nota instan format A4 dan thermal, serta integrasi langsung ke WhatsApp pelanggan.",
      image: "assets/images/project-ecosmart.jpg",
      previewLabel: "EcoSmart Studio",
      previewMeta: "Kasir & Tagihan · Nota A4/Thermal · WhatsApp Langsung",
      imageAlt: "Pratinjau Portal EcoSmart Studio",
      tech: ["HTML/JS", "Google Apps Script", "Alur Kasir", "Integrasi WhatsApp"],
      liveUrl: "https://eco-smart-studio.vercel.app",
      liveLabel: "LIHAT PROYEK",
      repoUrl: "https://github.com/samadigi/EcoSmart-Studio"
    }
  ],
  videos: [
    {
      id: "hibit-twilight-pixel",
      number: "01",
      badge: "Video AI",
      title: "Hibit Twilight Pixel",
      description: "Karya visual video dengan nuansa twilight pixel art yang diproduksi menggunakan alur kerja kreatif berbasis AI.",
      videoUrl: "assets/videos/hibit-twilight-pixel.mp4",
      tags: ["Produksi Video AI", "Visual Pixel", "Motion Design"]
    },
    {
      id: "crimson-bloom-noir",
      number: "02",
      badge: "Video AI",
      title: "Crimson Bloom Noir",
      description: "Eksplorasi visual video bergaya noir dengan kontras warna crimson yang dikembangkan untuk kebutuhan konten digital.",
      videoUrl: "assets/videos/crimson-bloom-noir.mp4",
      tags: ["Produksi Video AI", "Gaya Noir", "Visual Storytelling"]
    },
    {
      id: "glow-acid-kinetic",
      number: "03",
      badge: "Video AI",
      title: "Glow Acid Kinetic (9:16)",
      description: "Video motion tipografi kinetik berformat vertikal 9:16 dengan aksen warna acid glow yang dirancang untuk konten media sosial.",
      videoUrl: "assets/videos/glow-acid-kinetic-9x16.mp4",
      tags: ["Tipografi Kinetik", "Format 9:16", "Motion Design"]
    }
  ]
};
