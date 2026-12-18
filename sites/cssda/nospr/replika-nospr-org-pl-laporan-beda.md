# Laporan Beda — Currents Media Studio

- **URL:** https://currentsmediastudio.example (redirect ke https://currentsmediastudio.example)
- **JENIS SITUS:** Orkestra / institusi musik — jadwal konser, program, tiket
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-16-cssda + replika-nospr-org-pl-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Load pertama: hanya persegi hitam + persegi merah, tanpa foto dan tanpa judul yang bisa dibaca; setelah reload tampil penuh | Build memakai tampilan reload (penuh) — foto konduktor sebagai placeholder | Tidak ada — tampilan load pertama adalah kegagalan muat, bukan desain | Low |
| 2 | Homepage | Hero | Foto lebar konduktor (pria botak berjas hitam, lengan terangkat, saputangan saku merah) | Blok placeholder abu-abu dengan deskripsi foto | Foto asli tidak bisa disalin mentah — placeholder adalah pengganti yang disengaja | Medium |
| 3 | Homepage | Upcoming concerts: | Daftar 10 konser; 2 judul terpotong | Disalin persis, termasuk yang terpotong | Tidak ada — jangan dilengkapi | — |
| 4 | Homepage | Kartu konser | Foto tiap konser (Joseph Young, Dave Douglas, dsb.) | Blok placeholder abu-abu dengan deskripsi foto | Foto asli tidak bisa disalin mentah | Medium |
| 5 | Homepage | Footer | Baris pembiayaan EU terpotong di "within the In" | Disalin persis | Tidak ada — jangan dilengkapi | — |
| 6 | Homepage | Footer | TIDAK ADA baris copyright yang teramati | Tidak ada baris copyright di build | Tidak ada — jangan dikarang | — |
| 7 | Homepage | Header | Baris timer pembayaran "Czas na dokonanie płatności:" / "00:00" + tombol "Więcej" hanya ada di data halaman, tidak terlihat di screenshot | Tidak ditampilkan sebagai elemen visual; dicatat di spek sebagai observasi data | Tidak ada — bukan elemen visual | — |
| 8 | Homepage | Cookie banner | Bar beige bawah + tombol "Accept" | Ditampilkan; tombol "Accept" inert | Tidak ada — banner memang tidak diterima saat observasi | — |
| 9 | Halaman konser | Programme | Paragraf catatan programme berikutnya terpotong di tengah kalimat | Disalin persis di titik terpotong | Tidak ada — jangan dilengkapi | — |
| 10 | Halaman konser | Upcoming events | Laporan menyebut "same 10 concerts as the homepage" namun mencantumkan juga 2 konser 04.12 yang tidak ada di daftar homepage | Build menampilkan 11 item yang disebutkan (9 sisa + 2 konser 04.12); kontradiksi dicatat di spek | Tidak ada — kedua observasi dicatat, tidak diselesaikan | Low |
| 11 | Halaman konser | Foto | Foto Joseph Young (kredit "Jeff Rothman") | Blok placeholder dengan kredit | Foto asli tidak bisa disalin mentah | Medium |
| 12 | Semua halaman | Animasi | Gambar kartu konser memudar / meluncur masuk saat scroll | IntersectionObserver menambahkan class fade-in | Durasi transisi di build adalah placeholder (tidak tercatat) | Low |
| 13 | Semua halaman | Warna & font | Warna dan font asli | Nama warna CSS deskriptif + keluarga generik (serif / sans-serif) | Tidak ada — hex dan nama font tidak dipublikasikan | — |

## Batasan yang jujur

- Foto konser, konduktor, dan gedung diganti blok placeholder berwarna deskriptif — foto berhak cipta tidak disalin mentah; replika ini untuk belajar.
- Pada load pertama hero hanya menampilkan persegi hitam dan persegi merah; halaman konser pertama kali tampil putih kosong ("50" / "Loading") — build memakai tampilan setelah muat penuh.
- Dua gambar konser masih loading ("pending") saat seksi berita pertama kali di-scroll.
- Isi halaman lain ("Calendar", "Program", "Orchestra", "Education", "About", halaman konser lain, halaman tiket) tidak dibuka — build tidak menebaknya.
- Alur "Buy ticket", "Menu", akun / cart / search, newsletter "Subscribe", cookie "Accept", kontrol "Share" tidak diklik — build tidak menebaknya.
- Perilaku mobile / tablet: not verified.
