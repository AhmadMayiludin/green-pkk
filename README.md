# Green PKK Setiajaya 🌿

Website resmi program **Green PKK Setiajaya** inisiasi **KKN Universitas Buana Perjuangan (UBP) Karawang 2026**. Platform ini dirancang untuk mendokumentasikan kegiatan pengelolaan limbah plastik, memetakan panduan standar ecobrick, menganalisis evaluasi ekonomi produk daur ulang, serta menampilkan galeri aktivitas warga Desa Setiajaya, Kecamatan Cabangbungin, Bekasi.

---

## 🎨 Esensi Desain & Karakteristik Visual
Situs web dirancang dengan gaya modis premium tahun 2026 (mengadopsi estetika Apple/Notion/Stripe):
*   **Warna Natural**: Kombinasi warna hijau alami HSL dengan latar belakang cream lembut (`#FAF8F3`).
*   **Efek Halus**: Penerapan efek Glassmorphism transparan dan bayangan halus (*soft shadow*).
*   **Desain Ergonomis**: Spacing luas dengan sudut membulat lebar (`rounded-24px` / `rounded-3xl`).
*   **Animasi Anggun**: Didukung sepenuhnya oleh library `framer-motion` untuk pergerakan transisi element yang responsif ketika di-scroll (*scroll-triggered animations*) dan transisi halaman.

---

## 🚀 Fitur Utama
1.  **Arsitektur Multipage Dinamis**: Skema navigasi halus yang terintegrasi (berpindah mulus antara in-page anchors dan sub-rute mandiri).
2.  **Sistem Transisi Halaman Global**: Animasi peralihan halaman bawaan Next.js (`template.js`) yang cepat dan responsif.
3.  **Lini Masa Aksi Terstruktur**: Bagan timeline bertahap KKN dari perizinan, sosialisasi hingga serah terima aset.
4.  **Dashboard Valuasi Keuangan**: Analisis efisiensi biaya serta estimasi surplus ekonomi produk furniture dibantu visualisasi **SVG Donut Pie & Bar Chart custom** (bebas incompatibilitas React 19).
5.  **Galeri Masonry Responsif**: Galeri foto dokumentasi tersusun otomatis menggunakan CSS Columns terintegrasi fitur **Lightbox Fullscreen Overlay** dengan trigger tombol Keyboard (`ESC`, Panah Kiri/Kanan).
6.  **Peningkat Navigasi**: Progress bar scroll di atas navbar dan tombol mengambang *Back To Top*.
7.  **Production-Ready SEO**: Dilengkapi dengan generator dynamic sitemap.xml, robots.txt, canonical links, openGraph, Twitter card, dan manifest.json.

---

## 🛠️ Teknologi yang Digunakan
*   **Framework Utama**: React 19 & Next.js 16 (App Router)
*   **Desain / Styling**: Tailwind CSS & Vanilla CSS custom tokens
*   **Pustaka Animasi**: Framer Motion
*   **Koleksi Ikon**: Lucide React
*   **Linter & Formatter**: ESLint

---

## 📥 Cara Pemasangan & Menjalankan Proyek

### 1. Prasyarat
Pastikan komputer Anda telah terpasang **Node.js** (versi 18.x atau yang lebih tinggi) dan Package Manager **npm**.

### 2. Kloning dan Masuk ke Folder
Buka terminal Anda, masuklah ke direktori working space:
```bash
cd project-surya-next
```

### 3. Pasang Dependensi
Install library yang tercantum dalam package.json:
```bash
npm install
```

### 4. Jalankan Server Pengembangan (Development mode)
Jalankan local server untuk keperluan debugging layout:
```bash
npm run dev
```
Situs dapat diakses langsung pada peramban melalui alamat: **`http://localhost:3000`**

### 5. Kompilasi Produksi (Production Build)
Untuk melakukan kompilasi bundel production dengan optimalisasi static static markup:
```bash
npm run build
```

---

## ☁️ Petunjuk Deploy ke Vercel

Situs ini terkonfigurasi 100% kompatibel untuk dideploy di **Vercel** secara otomatis.

1.  Daftar atau hubungkan akun Git Anda (GitHub/GitLab) ke [Vercel Dashboard](https://vercel.com).
2.  Pilih **New Project** dan arahkan ke repositori proyek `project-surya-next`.
3.  Pastikan pengaturan Framework Preset otomatis mendeteksi **Next.js**.
4.  Klik **Deploy**. Seluruh static pages akan terpre-render dalam hitungan detik.

---

## 📂 Struktur Direktori Proyek

```plaintext
project-surya-next/
├── public/                 # Favicon, ikon, dan dokumen PDF modul
├── src/
│   ├── app/                # Next.js App Router (Rute & Layout)
│   │   ├── galeri/         # Rute Halaman Galeri Foto
│   │   ├── kegiatan/       # Rute Halaman Kegiatan KKN
│   │   ├── nilai-produk/   # Rute Halaman Analisis Ekonomi
│   │   ├── panduan/        # Rute Halaman Panduan Ecobrick
│   │   ├── pengelola/      # Rute Halaman Pengurus PKK
│   │   ├── tentang/        # Rute Halaman Visi Misi Tim
│   │   ├── error.js        # Global client error fallback
│   │   ├── not-found.js    # Halaman custom error 404
│   │   ├── layout.js       # Layout dasar & metadata SEO
│   │   ├── templates.js    # Transisi halaman global
│   │   ├── sitemap.js      # Generator sitemap index crawlers
│   │   ├── robots.js       # Regulasi robots.txt crawler
│   │   └── manifest.js     # Dokumen manifest.json (PWA)
│   ├── components/
│   │   ├── activity/       # Subkomponen Halaman Kegiatan
│   │   ├── economy/        # Subkomponen Halaman Keuangan / Chart
│   │   ├── gallery/        # Subkomponen Halaman Galeri & Lightbox
│   │   ├── layout/         # Navbar, Footer, ScrollEffects, & Container
│   │   └── ui/             # Reusable UI (Accordion, Card, Button, Badge)
│   ├── constants/          # Site settings & data rute navigasi
│   ├── data/               # File data statis terpusat (tentang, galeri, dll)
│   └── hooks/              # Reusable hooks (useScroll)
├── README.md               # Dokumen panduan utama ini
├── package.json            # Daftar script & library dependensi
└── tailwind.config.js      # Konfigurasi utility Tailwind CSS
```

---

## ✒️ Kontributor
*   **Mahasiswa KKN Universitas Buana Perjuangan (UBP) Karawang 2026**
*   Dukungan penuh oleh **Kader PKK & Pemerintah Desa Setiajaya, Bekasi**
