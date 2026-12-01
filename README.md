# Dikit Dulu

Situs belajar statis. Buka `index.html` di browser untuk melihat versi lokal. Tidak perlu instalasi untuk membuka situs.

## Materi

Daftar modul dan latihan ada di `lessons.js`. Gunakan ID unik dan tetap untuk mempertahankan tautan `#modul/<id>`. Setiap soal memakai format `[pertanyaan, pilihan, indeksJawaban, pembahasan]` dengan indeks mulai dari 0. Konten ini diedit oleh pengelola situs dan dimasukkan ke templat HTML, jadi masukkan hanya konten yang Anda percayai.

Audio bahasa menggunakan suara sintetis browser. Suara yang tersedia berbeda per perangkat. Transkrip ada di halaman modul. Modul Kimia memuat simulasi langkah demi langkah.

## GitHub Pages

Salin file proyek ke repositori `dikit-dulu`. Di Settings → Pages, pilih Deploy from a branch → main → /(root). Tautan modul, contoh `#modul/fisika`, juga berfungsi di alamat situs proyek.

## Pemeriksaan

Jalankan `node --test check.cjs` untuk memvalidasi katalog dan data kuis versi 0. Perbarui jumlah yang diharapkan saat menambah modul.
