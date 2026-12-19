# Wulan Rent — Website Rental Kendaraan

## Identitas Mahasiswa
- **Nama:** Wulan Febriyani
- **NIM:** 241091700192
- **Nomor Absen:** 28
- **Mata Kuliah:** Pemrograman Web 1
- **Tema Project:** Website Rental Kendaraan

## Deskripsi
Wulan Rent adalah website rental kendaraan yang menampilkan pilihan mobil dan motor, tarif sewa harian, spesifikasi, status ketersediaan, persyaratan penyewaan, serta formulir pemesanan. Website dibuat responsif agar nyaman digunakan melalui komputer maupun smartphone.

## Fitur
1. Halaman utama, navigasi, informasi layanan dan persyaratan sewa.
2. Daftar mobil dan motor dengan tarif, spesifikasi, serta status ketersediaan.
3. Filter kendaraan berdasarkan kategori.
4. Formulir pemesanan dengan validasi nama, nomor WhatsApp, kendaraan, dan tanggal.
5. Estimasi biaya otomatis berdasarkan tarif dan durasi sewa.
6. Menambah dan menghapus data pemesanan.
7. Penyimpanan data pemesanan menggunakan `localStorage` browser.
8. Notifikasi keberhasilan dan kesalahan.
9. AJAX menggunakan jQuery `$.getJSON()` untuk mengambil `assets/vehicles.json`.
10. Manipulasi DOM dan event handling menggunakan JavaScript serta jQuery effects (`fadeIn`, `slideToggle`).

## Teknologi
- HTML5 — struktur halaman dan formulir.
- CSS3 — desain, layout grid/flexbox, animasi, dan responsive breakpoint.
- JavaScript — logika, validasi, perhitungan biaya, dan pengelolaan data.
- DOM & Event Handling — pembaruan elemen serta penanganan interaksi pengguna.
- jQuery 3.7.1 — event delegation, manipulasi elemen, dan efek tampilan.
- AJAX — mengambil data JSON dengan `$.getJSON()`.
- localStorage — penyimpanan data pemesanan pada browser.

## Cara Menjalankan
1. Ekstrak folder project.
2. Buka folder menggunakan Visual Studio Code.
3. Jalankan `index.html` melalui ekstensi **Live Server**. Jangan membuka langsung dengan `file://` karena permintaan AJAX ke JSON dapat diblokir browser.
4. Pastikan internet aktif untuk memuat jQuery CDN, Google Fonts, dan foto kendaraan dari Unsplash.
5. Coba filter kendaraan, pilih kendaraan, isi formulir, lalu tambah/hapus pemesanan.

## Struktur Folder
```text
rental-kendaraan-wulan/
├── index.html
├── README.md
└── assets/
    ├── style.css
    ├── script.js
    └── vehicles.json
```

## Screenshot Website
Tambahkan screenshot halaman Beranda, daftar kendaraan, formulir pemesanan, dan daftar booking ke folder `screenshots/`, lalu tampilkan di bagian ini. Contoh:
```markdown
![Halaman utama](assets/beranda.png)
![Daftar kendaraan](assets/kendaraan.png)
![Formulir pemesanan](assets/pemesanan.png)
```

## Video Tutorial
**Tautan video:** https://drive.google.com/file/d/1wfMf0GgIdmq45ZL4L_1KKbrFjElu3mSp/view?usp=sharing

Rekomendasi isi video (±30 menit):
1. Perkenalan, identitas, dan tujuan project.
2. Demo halaman dan navigasi responsif.
3. Penjelasan struktur HTML dan formulir.
4. Penjelasan CSS dan media query.
5. Penjelasan JavaScript, validasi, DOM, dan event handling.
6. Penjelasan jQuery, event delegation, serta efek `fadeIn` dan `slideToggle`.
7. Penjelasan AJAX `$.getJSON()` dan file JSON.
8. Demo tambah/hapus booking serta penyimpanan `localStorage`.

## Catatan
- Data kendaraan merupakan data contoh untuk keperluan demonstrasi UAS.
- Formulir tidak mengirim transaksi ke server atau melakukan pembayaran sungguhan. Pesanan hanya tersimpan secara lokal pada browser.
- Status “Menunggu” adalah status demo, bukan konfirmasi penyewaan aktual.
- Sebelum mengumpulkan, isi tautan video tutorial dan sertakan screenshot hasil website yang benar-benar dijalankan.
