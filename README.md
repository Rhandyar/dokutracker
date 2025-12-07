DokuTracker - Aplikasi Pencatatan Keuangan Pribadi

DokuTracker adalah aplikasi web pencatatan keuangan pribadi yang dibangun dengan HTML, CSS, dan JavaScript. Aplikasi ini membantu Anda mengelola keuangan dengan mudah dan efektif.

✨ Fitur Utama
📊 Dashboard Keuangan
Tampilan ringkasan saldo, pemasukan, dan pengeluaran

Transaksi terbaru dengan tabel informatif

Update real-time saat data berubah

💰 Manajemen Transaksi
Tambah transaksi pemasukan dan pengeluaran

Filter transaksi berdasarkan jenis

Pencarian transaksi cepat

Hapus transaksi dengan konfirmasi

🏷️ Manajemen Kategori
Buat kategori kustom dengan warna

Atur anggaran bulanan per kategori

Kelola kategori pemasukan dan pengeluaran

📈 Laporan & Analisis
Statistik keuangan per periode

Visualisasi pengeluaran per kategori

Filter laporan fleksibel (bulanan, tahunan, custom)

🚀 Teknologi
HTML5 - Struktur semantik

CSS3 - Flexbox, Grid, Media Queries

JavaScript ES6+ - DOM Manipulation, LocalStorage

Font Awesome - Ikon UI

Google Fonts - Tipografi modern

📁 Struktur File
text
dokutracker/
├── index.html # File utama HTML
├── style.css # File styling CSS
├── script.js # File logika JavaScript
└── README.md # Dokumentasi ini
🛠️ Cara Menjalankan
Metode 1: Langsung di Browser
Download semua file ke satu folder

Buka file index.html di browser web

Aplikasi siap digunakan

Metode 2: VS Code Live Server
Buka folder project di VS Code

Install ekstensi "Live Server"

Klik kanan index.html → "Open with Live Server"

Aplikasi terbuka di http://localhost:5500

Metode 3: GitHub Pages (Deploy Online)
Upload ke repository GitHub

Settings → Pages → Source: main branch

Tunggu deploy, akses di: https://username.github.io/dokutracker

📱 Responsive Design
Mobile (<768px): Layout satu kolom

Tablet (768px-992px): Layout adaptif

Desktop (>992px): Layout dua kolom

💾 Penyimpanan Data
Data disimpan di localStorage browser:

✅ Data tetap setelah browser ditutup

✅ Tidak perlu koneksi internet

✅ Privasi data terjamin

✅ Backup otomatis

✅ Fitur yang Tersedia
Fitur Wajib:
✅ CRUD Transaksi & Kategori

✅ Filter & Pencarian Data

✅ Perhitungan Keuangan (saldo, total, persentase)

✅ 2 Jenis Data (Transaksi & Kategori)

✅ Form dengan berbagai input (text, number, date, select, radio, color)

✅ Feedback ke Pengguna (pesan sukses/error)

✅ Responsive Design (mobile, tablet, desktop)

✅ Struktur HTML Semantik

Fitur Tambahan:
✅ LocalStorage untuk penyimpanan data

✅ Visualisasi data dengan chart

✅ Validasi form real-time

✅ Animasi dan transisi halus

✅ User-friendly interface

🧪 Cara Penggunaan

1. Mencatat Transaksi Pertama
   text
1. Buka aplikasi di browser
1. Klik menu "Transaksi"
1. Isi form transaksi:
   - Pilih jenis (Pemasukan/Pengeluaran)
   - Pilih kategori
   - Isi jumlah dan deskripsi
   - Pilih tanggal
1. Klik "Simpan Transaksi"
1. Lihat dashboard update otomatis
1. Melihat Laporan Keuangan
   text
1. Klik menu "Laporan"
1. Pilih periode (Bulan Ini, Tahun Ini, Custom)
1. Klik "Hasilkan Laporan"
1. Analisis statistik dan grafik yang muncul
1. Mengelola Kategori
   text
1. Klik menu "Kategori"
1. Isi form kategori baru:
   - Nama kategori
   - Jenis (Pemasukan/Pengeluaran)
   - Warna (opsional)
   - Anggaran (opsional)
1. Klik "Tambah Kategori"
1. Kategori baru siap digunakan
   🔧 Fungsi JavaScript Penting
   javascript
   // Simpan dan muat data
   saveToLocalStorage()
   loadFromLocalStorage()

// Update tampilan
updateDashboard()
updateTransactionsTable()
updateCategoriesDisplay()

// Event handlers
handleAddTransaction()
handleDeleteTransaction()
handleAddCategory()

// Utility functions
formatCurrency(amount) // Format ke Rupiah
showMessage(text, type) // Tampilkan pesan
🎨 Desain UI/UX
Palet Warna:
css
:root {
--primary-color: #2c3e50; /_ Biru Tua - Profesional _/
--secondary-color: #3498db; /_ Biru - Kepercayaan _/
--accent-color: #2ecc71; /_ Hijau - Pemasukan _/
--danger-color: #e74c3c; /_ Merah - Pengeluaran _/
--warning-color: #f39c12; /_ Oranye - Peringatan _/
}
Tipografi:
Heading: 'Poppins' - Modern dan mudah dibaca

Body Text: 'Roboto' - Sangat readable untuk konten panjang

📊 Struktur Data JSON
Format Transaksi:
json
{
"id": 123456789,
"description": "Gaji Bulan Desember",
"amount": 7500000,
"categoryId": 1,
"date": "2025-12-07",
"type": "income",
"method": "transfer",
"createdAt": "2025-12-07T10:30:00.000Z"
}
Format Kategori:
json
{
"id": 1,
"name": "Gaji",
"type": "income",
"color": "#2ecc71",
"budget": 0
}
🐛 Pemecahan Masalah
Masalah: Data Hilang
Solusi:

Jangan gunakan mode private/incognito browser

Jangan clear browser data/cache

Backup data dengan screenshot berkala

Masalah: Form Tidak Berfungsi
Solusi:

Pastikan semua field required diisi

Cek koneksi internet untuk load resources

Refresh halaman browser

Gunakan browser versi terbaru

🔮 Pengembangan Selanjutnya
Rencana Fitur:
Export data ke CSV/PDF

Dark mode theme

Notifikasi budget

Transaksi berulang otomatis

📝 Lisensi
Proyek ini dibuat untuk tujuan edukasi dan dapat digunakan secara bebas.

👨‍💻 Kredit
Dikembangkan oleh Nama Anda dengan ❤️ untuk membantu pengelolaan keuangan yang lebih baik.

🎯 Mulai Sekarang!
Download file project

Buka index.html di browser favorit

Mulai catat transaksi keuangan Anda

Analisis pola pengeluaran bulanan

Kontrol keuangan dengan lebih baik

💡 Tips: Catat SEMUA transaksi, bahkan yang kecil, untuk mendapatkan insight yang akurat tentang pola pengeluaran Anda.

⭐ Jika project ini membantu Anda, pertimbangkan untuk memberikan star di GitHub!
