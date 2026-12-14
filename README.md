# RUANG PELATIHAN

## Identitas Mahasiswa
- Nama: Agil Mirajul Aulia
- NIM: 241091700654
- Nomor absensi: 2
- Mata kuliah: Pemrograman Web 1
- Tema UAS: Website Pendaftaran Workshop dan Pelatihan

## Deskripsi Website
Ruang Pelatihan merupakan website simulasi pendaftaran workshop dan pelatihan. Website ini menyajikan informasi program, materi, jadwal, biaya, serta formulir pendaftaran peserta.

## Tujuan
Membantu calon peserta melihat informasi pelatihan dan melakukan simulasi pendaftaran secara mudah melalui komputer maupun telepon genggam.

## Fitur Utama
1. Halaman utama dan navigasi.
2. Daftar program pelatihan yang dimuat dari berkas JSON.
3. Informasi materi, jadwal, tempat, dan biaya.
4. Formulir pendaftaran peserta.
5. Validasi kolom wajib, format email, dan nomor telepon.
6. Notifikasi keberhasilan atau kesalahan.
7. Tabel data peserta.
8. Fitur menambah dan menghapus data peserta.
9. Penyimpanan data simulasi menggunakan localStorage.
10. Tampilan responsif untuk komputer dan telepon genggam.

## Teknologi yang Digunakan
- HTML: menyusun struktur halaman dengan elemen semantik.
- CSS: mengatur desain dan tampilan responsif.
- JavaScript: variabel, tipe data, operator, percabangan, fungsi, array, perulangan, dan validasi.
- DOM dan Event Handling: membaca input, membuat elemen, memperbarui tampilan, serta menangani interaksi.
- jQuery: selector, `.text()`, `.html()`, `.val()`, `.append()`, `.remove()`, `.fadeIn()`, `.slideDown()`, `.slideToggle()`, dan `.on()`.
- AJAX: mengambil data program dari `data/pelatihan.json` tanpa memuat ulang seluruh halaman.
- JSON: menyimpan data program pelatihan.
- localStorage: menyimpan data pendaftaran pada peramban yang sama.

## Struktur Folder
```text
Proyek-UAS-Ruang-Pelatihan/
├── index.html
├── gaya.css
├── program.js
├── README.md
├── data/
│   └── pelatihan.json
└── gambar/
    ├── desain-grafis.svg
    ├── komputer.svg
    ├── digital-marketing.svg
    └── workshop.svg
```

## Cara Menjalankan Website
1. Ekstrak folder proyek.
2. Buka folder proyek menggunakan Visual Studio Code.
3. Pastikan koneksi internet tersedia untuk memuat pustaka jQuery dari CDN.
4. Jalankan `index.html` menggunakan ekstensi Live Server.
5. Buka alamat lokal yang ditampilkan Live Server pada peramban.
6. Uji menu, daftar pelatihan, formulir, validasi, dan pengelolaan data peserta.

Catatan: AJAX membaca berkas JSON lokal. Karena itu, jalankan melalui Live Server atau server web lokal, bukan dengan membuka berkas HTML secara langsung.

## Repository GitHub
Tambahkan tautan repository setelah proyek diunggah ke GitHub.

## Tautan Website
Tambahkan tautan publikasi GitHub Pages setelah website diterbitkan.

## Screenshot Website
Masukkan tangkapan layar halaman beranda, daftar pelatihan, formulir pendaftaran, dan tabel data peserta setelah pengujian.

## Video Tutorial
Tambahkan tautan video tutorial setelah video direkam dan diunggah ke Google Drive atau YouTube dengan akses yang dapat dibuka dosen.
