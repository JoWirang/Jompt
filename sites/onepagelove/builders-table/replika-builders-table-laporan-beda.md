# Laporan Beda — Cinder Works 50 (replika vs asli)

- **URL asli:** https://cinderworks50.example
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh)
- **Tanggal replika:** Kamis 26 Nov 2026

## Ringkasan

Replika dibangun dari laporan observasi batch 37. Semua teks yang tercatat di laporan disalin verbatim ke build, termasuk teks yang terpotong di titik yang dikutip. Perbedaan yang tercatat di bawah ini adalah perbedaan yang disengaja karena keterbatasan replika (gambar asli tidak bisa dipakai ulang, animasi hanya didekati) atau karena laporan tidak mencatat detailnya.

## Perbedaan yang disengaja / diketahui

1. **Heading hero dirender sebagai blok hijau-lime kosong berlabel.** Dua heading hero besar di homepage (dan heading hero di halaman /hackathon) tampil di situs asli sebagai blok hijau-lime solid — kata-katanya tidak terbaca dan kosong di teks halaman. Di build, blok itu dirender sebagai panel hijau-lime kosong dengan label "[hero heading — wording not readable on the live site]". Tidak ada kata yang di-invent.
2. **Animasi loading didekati, bukan diukur.** Persentase loading naik dengan bar progres hijau-lime direplikasi dengan JS (0% → 100% lalu layar loading hilang). Laporan hanya mencatat "31%" tertangkap di load pertama dan "100%" di reload; durasi naiknya tidak tercatat ("tidak tercatat"), jadi kecepatan di build adalah pendekatan, bukan pengukuran asli.
3. **Foto pembicara diganti placeholder "LOADING".** Di situs asli foto pembicara masih placeholder "LOADING" di screenshot; di build tiap kartu pembicara memakai panel abu berlabel "LOADING".
4. **Placeholder gambar hero diganti label teks.** Label "IMG.PNG", "LOADING", "KNOT.OBJ", "SCAN.RAW", "GRID.SYS", "FIELD.GLSL", "CTRL.SYS" dirender sebagai chip teks berlabel; gambar asli tidak dipakai ulang.
5. **FAQ hanya menampilkan jawaban yang teramati.** Jawaban FAQ [02], [05], [06], [08], [10] ditampilkan di bawah pertanyaannya (termasuk yang terpotong: "[05] ...R500 per perso" dan "[02] … Cinder Works 50 takes place..."). Pertanyaan [01], [03], [04], [07], [09] ditampilkan tanpa jawaban — jawabannya tidak terlihat di observasi, jadi tidak di-invent.
6. **Judul S3 dan S7 ditulis "[title truncated]".** Judul sesi S3 dan S7 terpotong di ekstraksi laporan; di build ditulis "[title truncated]" seperti di laporan, bukan judul invent.
7. **Nama pembicara S1 ditulis "(Ntsiki)".** Nama tampil terpotong di laporan; di build ditulis apa adanya.
8. **Tab "SAT 19 SEP", tombol "DOWNLOAD PDF", tombol nama pembicara, pertanyaan FAQ, "Show more", "GET YOUR PASS", opsi "HOW ARE YOU JOINING?", tombol aturan, dan link footer dibuat data-dead.** Efek kliknya BELUM TERAMATI di laporan, jadi di build tidak ada aksi.
9. **Tidak ada heading seksi tambahan di halaman /hackathon.** Bagian proses, jadwal, hadiah, artikel pass, dan artikel nilai dirender tanpa heading invent (laporan hanya mencatat isinya, bukan heading seksinya), kecuali "HOW ARE YOU JOINING?", "JUDGING", dan "PRIZES" yang merupakan label yang tercatat di laporan.
10. **Efek hover tidak tercatat.** Efek hover pada tombol/nav di laporan tidak tercatat, jadi di build tidak ada efek hover khusus.

## Yang TIDAK ada di replika (sesuai laporan)

- Tidak ada banner cookie (hanya link "COOKIE POLICY" di footer).
- Tidak ada form aplikasi hackathon / registrasi talks (dialog tidak dibuka saat observasi; field-fieldnya hanya tercatat di spek §12).
- Tidak ada jadwal Sabtu tab "SAT 19 SEP" (tab tidak dibuka).
- Tidak ada jawaban FAQ [01], [03], [04], [07], [09].
- Tidak ada kata-kata heading hero (blok lime kosong).
- Tidak ada harga selain hadiah R50,000 dan biaya partisipasi R500 per orang; pass attendee gratis ("Free").
- Tidak ada form, tidak ada login, tidak ada pembelian, tidak ada newsletter.

## Yang TIDAK diverifikasi

- Efek klik semua tombol dan link (lihat spek §8A baris 2–18).
- Isi tab "SAT 19 SEP" dan isi halaman link footer ("COOKIE POLICY", "PARTICIPATION TERMS", "WEBSITE TERMS", "PRIVACY POLICY", "Get In Touch", "Get Involved").
- Isi form aplikasi hackathon / registrasi talks.
- Durasi animasi loading (persentase naik).
- Reveal hero / blok lime (gerakannya BELUM TERAMATI).
- Perilaku responsif tablet/mobile (observasi hanya satu ukuran desktop).
- Teks yang terpotong di laporan (artikel pass Talks, jawaban FAQ [05], teks heading /hackathon, intro penilaian) — ditulis sampai titik terpotong, tidak dilengkapi.
- Kontradiksi yang dicatat di laporan (9 vs 10 sesi; 6+3 vs S1–S7; "Every talk..." vs "All ten talks...") — kedua sisi dipertahankan di build seperti di situs asli, tidak direkonsiliasi.
