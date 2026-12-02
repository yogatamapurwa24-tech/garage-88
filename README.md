# GARAGE 88 – Automotive Service Center

Platform website layanan bengkel motor (roda dua) dan mobil (roda empat) modern dengan konsep visual **Industrial Automotive Garage**. Dibangun menggunakan React, Vite, dan Tailwind CSS untuk memberikan pengalaman reservasi servis, estimasi biaya transparan, pelacakan progres pengerjaan secara *real-time*, hingga manajemen operasional bengkel melalui Dashboard Admin.

---

## Fitur Utama

### 1. Halaman Beranda (Homepage)
- **Hero Section Industrial:** Tampilan utama dengan identitas *GARAGE 88*, statistik bengkel (pengalaman, pelanggan terlayani, unit diservis, rating kepuasan), dan tombol akses cepat ke booking maupun katalog layanan.
- **Quick Service Bay:** Kartu 8 layanan unggulan bengkel beserta estimasi harga mulai.
- **Why Choose Us:** 6 pilar keunggulan bengkel (mekanik bersertifikat, transparansi harga, peralatan modern, suku cadang OEM/aftermarket, garansi pengerjaan 14 hari / 1.000 km).
- **Promo & Paket Perawatan:** Banner promo aktif dengan fitur salin kode promo 1-klik dan integrasi langsung ke formulir booking.
- **Ulasan Pelanggan & Galeri:** Testimoni pemilik kendaraan beserta formulir kirim ulasan baru, galeri foto workshop dengan *lightbox*, daftar FAQ interaktif, serta informasi lokasi & jam operasional.

### 2. Katalog Layanan (Motor & Mobil)
- Pemisahan kategori **Layanan Motor (8 layanan)** dan **Layanan Mobil (8 layanan)** lengkap dengan fitur pencarian, foto ilustrasi, deskripsi pengerjaan, estimasi biaya, estimasi waktu, dan tombol *Booking Layanan Ini*.

### 3. Kalkulator Estimasi Biaya Servis
- Perhitungan biaya otomatis dalam 3 langkah:
  1. Pemilihan jenis & kelas kendaraan (Standar vs Premium/SUV/Sport).
  2. Pemilihan multi-layanan sesuai kebutuhan.
  3. Pemilihan paket suku cadang (**Paket Hemat**, **Paket OEM Genuine**, atau **Paket Performance**).
- Menampilkan rincian biaya jasa mekanik, estimasi suku cadang, serta peringatan transparansi pemeriksaan fisik.

### 4. Booking Service Online + Integrasi WhatsApp
- Formulir reservasi interaktif mencakup data pelanggan, nomor WhatsApp, jenis & model kendaraan, tahun, nomor polisi, pilihan layanan, tanggal, jam kedatangan, kode promo, dan catatan keluhan.
- Menghasilkan **Kode Booking unik (`G88-XXXX`)** secara otomatis dan menyediakan tombol konfirmasi langsung ke WhatsApp bengkel.

### 5. Cek Status Pengerjaan (7 Tahap) & Riwayat Servis
- Pelacakan progres kendaraan menggunakan **Kode Booking** atau **Nomor Polisi** dengan timeline visual 7 tahap:
  1. Booking diterima
  2. Kendaraan menunggu pemeriksaan
  3. Sedang diperiksa mekanik
  4. Menunggu persetujuan pelanggan *(dilengkapi tombol persetujuan estimasi biaya)*
  5. Sedang dalam pengerjaan
  6. Proses selesai
  7. Kendaraan siap diambil
- Dilengkapi kartu detail mekanik yang bertugas, pengingat jadwal servis berkala berikutnya, dan riwayat servis kendaraan.

### 6. Tentang Kami (About Us)
- Profil bengkel, sejarah singkat sejak 2014, visi & misi, profil tim mekanik beserta sertifikasi keahlian, dan komitmen garansi pelayanan.

### 7. Dashboard Admin Bengkel
- Ringkasan KPI bengkel (total booking, kendaraan diservis, booking hari ini, antrean menunggu konfirmasi, estimasi pendapatan).
- **Manajemen Booking:** Ubah status 7 tahap pengerjaan, tugaskan mekanik, atau hapus data booking.
- **Manajemen Layanan & Harga (CRUD):** Tambah, edit, dan hapus layanan serta tarif jasa/suku cadang.
- **Manajemen Mekanik & Promo (CRUD):** Kelola daftar teknisi dan kode promo aktif.
- **Laporan Transaksi:** Database pelanggan dan fitur unduh laporan dalam format **CSV**.

---

## Teknologi yang Digunakan

- **Frontend Framework:** React + Vite
- **Styling:** Tailwind CSS (`@tailwindcss/vite`)
- **Ikon:** Lucide React (`lucide-react`)
- **Penyimpanan Data:** Browser `localStorage` (seluruh perubahan data booking, layanan, mekanik, promo, dan ulasan tersimpan otomatis di browser)

---

## Struktur Folder Project

```text
garage-88/
├── public/
├── src/
│   ├── App.jsx          # Seluruh komponen halaman, logika state, dan dashboard admin
│   ├── index.css        # Konfigurasi import Tailwind CSS
│   └── main.jsx         # Entry point aplikasi React
├── index.html
├── package.json
├── vite.config.js       # Konfigurasi Vite + plugin React & Tailwind CSS
└── README.md
```

---

## Cara Instalasi & Menjalankan Project

1. **Pastikan Node.js sudah terpasang** di komputer Anda.
2. **Masuk ke direktori project** melalui terminal:
   ```bash
   cd garage-88
   ```
3. **Install semua dependency yang dibutuhkan:**
   ```bash
   npm install
   npm install lucide-react tailwindcss @tailwindcss/vite
   ```
4. **Jalankan server pengembangan lokal:**
   ```bash
   npm run dev
   ```
5. **Buka aplikasi di browser** melalui alamat yang muncul di terminal:
   ```text
   http://localhost:5173/
   ```

---

## Panduan Pengujian Fitur (Data Demo)

Gunakan data bawaan berikut untuk mencoba seluruh fitur interaktif secara langsung:

- **Login Dashboard Admin:**
  - Buka menu **Admin** di pojok kanan atas navigasi.
  - Kata sandi default: `admin88`
- **Contoh Kode Booking untuk Fitur Cek Status:**
  - `G88-8841` (Plat: `AB 1234 GZ` — Status Tahap 5: Sedang dalam pengerjaan)
  - `G88-8842` (Plat: `AB 5588 XY` — Status Tahap 4: Menunggu persetujuan pelanggan)
  - `G88-8843` (Plat: `B 8890 KLM` — Status Tahap 7: Kendaraan siap diambil)
  - `G88-8844` (Plat: `AB 2500 RR` — Status Tahap 1: Booking diterima)
- **Kode Promo Aktif (untuk Formulir Booking):**
  - `G88SERVIS20` — Diskon 20% Servis Berkala
  - `OLITUNEUP15` — Diskon 15% Paket Ganti Oli + Tune Up
  - `KAKIKAKI10` — Diskon 10% Spooring & Balancing

---

## Lisensi

© 2026 **GARAGE 88 – Automotive Service Center**. Dikembangkan untuk kebutuhan sistem informasi dan reservasi layanan bengkel otomotif.
