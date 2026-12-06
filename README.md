# Luma Studio

Dashboard penjualan produk digital berbahasa Indonesia. Seluruh halaman menggunakan HTML, CSS, dan JavaScript statis. Aset visual disimpan di repo. Font mengikuti sistem, termasuk San Francisco pada perangkat Apple.

## Menjalankan di komputer

Dari direktori repo, jalankan `python3 -m http.server 8000`, lalu buka `http://localhost:8000/`.

## GitHub Pages

Di **Settings → Pages**, pilih **Deploy from a branch**, lalu **main** dan **/ (root)**. Klik **Save**. Setelah deployment selesai, buka tautan situs yang ditampilkan di halaman tersebut. Navigasi menggunakan hash agar halaman seperti `/gooo/#pesanan` bisa dibuka langsung.

## Data dan fitur

Kumpulan transaksi contoh hingga 6 Desember 2026 dibuat secara deterministik di `app.js`. Pendapatan, grafik, pelanggan, produk terlaris, dan CSV dihitung dari transaksi yang sama. Filter tersedia untuk 7, 30, atau 90 hari. Ekspor memuat semua transaksi pada periode terpilih atau ringkasan pelanggan dari halaman Pelanggan.

Gunakan pencarian workspace untuk membuka halaman atau detail produk. Preferensi animasi tersimpan pada browser dan mengikuti pengaturan pengurangan gerakan perangkat. Untuk data toko sungguhan, gunakan backend terautentikasi agar data pelanggan dan kredensial tetap privat.
