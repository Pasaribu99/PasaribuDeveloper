// Edit isi profil Anda di sini. Teks ini tampil di bagian "Profil" pada halaman utama.
type Item = { period: string; title: string; desc: string };
type Social = { label: string; url: string };

export const profile = {
  // --- ISI DATA DIRI ANDA DI BAWAH INI (bagian kosong tidak akan ditampilkan) ---
  fullName: "", // contoh: "Nama Lengkap Anda"
  photo: "", // taruh foto di folder public/, lalu isi contoh: "/foto.jpg" (kosong = tampilkan logo)
  experience: [] as Item[], // contoh: { period: "2023 - sekarang", title: "Freelance Web Developer", desc: "Membuat website untuk UMKM dan instansi." }
  education: [] as Item[], // contoh: { period: "2020 - 2024", title: "S1 Teknik Informatika", desc: "Nama kampus" }
  socials: [] as Social[], // contoh: { label: "GitHub", url: "https://github.com/username" }

  name: "Pasaribu Developer",
  role: "Developer mandiri untuk platform dan website",
  tagline: "Build · Innovate · Grow",
  headline: "Satu developer, dari ide sampai platform yang berjalan.",
  bio: [
    "Saya developer di balik Pasaribu Developer. Saya membangun website dan platform digital untuk perkantoran, UMKM, dan pengelolaan pegawai.",
    "Anda berhubungan langsung dengan orang yang mengerjakan sistemnya: mulai dari konsultasi, desain, pengembangan, sampai website online dan siap dipakai.",
  ],
  skills: [
    "Website profil & company profile", "Toko online & katalog produk", "Sistem surat, arsip, dan absensi",
    "Dashboard admin & API", "Integrasi WhatsApp & Google Sheets", "Next.js, React, Node.js",
  ],
  principles: [
    { t: "Sesuai kebutuhan nyata", d: "Fitur dibuat untuk masalah yang Anda hadapi, bukan sekadar mengikuti tren." },
    { t: "Proses terbuka", d: "Anda melihat progres berkala dan bisa meminta revisi sebelum rilis." },
    { t: "Mudah Anda kelola", d: "Konten dan data bisa diubah sendiri lewat dashboard, tanpa menunggu developer." },
    { t: "Ada pendampingan", d: "Dukungan dan perawatan gratis 1 bulan setelah website online." },
  ],
};
