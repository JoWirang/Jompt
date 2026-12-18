# Laporan Beda — Framehouse Group of Framehouse Group (gabungan No. 347)

Perbandingan antara situs asli (laporan inspeksi batch 30 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar/layout | Halaman putih, teks serif hitam, satu baris horizontal kolom artikel memanjang melampaui tepi kanan, scrollbar horizontal tipis di paling bawah | Sama: baris kolom horizontal dalam viewport overflow tersembunyi, bilah progres tipis di paling bawah | Tidak |
| 2 | Homepage | Header | Kiri "Framehouse Group of Framehouse Group"; tengah "About · [All] Texts Audio Other · Activities" (pemisah "·"; "[All]" dalam kurung siku) | Sama, verbatim; "About" membuka tampilan About, filter "[All]"/"Texts"/"Audio"/"Other"/"Activities" tautan data-dead | Tidak — perilaku filter tidak diuji di sesi observasi |
| 3 | Homepage | Kolom artikel | 26 kolom berurutan: label ("NEW"/"TXT"/"AUD", satu tanpa label), nama penulis serif normal, judul serif huruf besar — termasuk "Circurar Ruins" [sic] dan "Q&A WITH FLAVIA DZODAN AND RAMON AMARO: Framehouse Group of Framehouse Group Sym[posium]" (terpotong) | Sama, verbatim, 26 kolom berurutan | Tidak |
| 4 | Homepage | Kutipan | Kutipan monospaced kecil tiap kolom, diawali terbaca lalu makin kacau/teracak ke bawah kolom; contoh kolom pertama "TE RELATONSHIP TO FUTURITY. TE MODELLING PROCESS AND IS…" dan "FFTTAAAALLIIISSSSSMMM>VVVVEEELESS"; pengacakan identik di berbagai pengamatan (statis) | Kolom pertama menampilkan contoh string yang terdokumentasi; kolom 2–26 menampilkan "…" sebagai placeholder area kutipan | Tidak — isi kutipan lengkap tiap kolom tidak terekam verbatim; tidak dikarang |
| 5 | Homepage | "X" | Sebuah "X" tunggal muncul di akhir konten halaman | Sama, "X" di ujung baris setelah kolom terakhir | Tidak |
| 6 | Halaman kedua | About | Halaman putih, teks serif hitam, kolom tengah sempit; kiri atas "Framehouse Group of Framehouse Group" merah; heading "ABOUT"; "hello@framehousegroup.example"; dua paragraf penelitian; daftar "Contributors" (semua nama tautan bergaris bawah); "Website by Ben West"; "This project was made possible with the help of the Creative Industries Fund NL."; logo sans-serif hitam tebal besar "creative industries fund NL" | Sama, sebagai tampilan kedua di file yang sama (klik "About" menampilkannya; "About" berubah merah saat diklik) | Tidak |
| 7 | Homepage | Scroll horizontal | Baris artikel bergerak horizontal mengikuti scroll — slide kolom terikat scroll | Sama: roda scroll menggerakkan baris secara horizontal, transition transform .2s (dari CSS terminal) | Tidak |
| 8 | Homepage | Klik "About" | "About" berubah merah (instan, tanpa gerakan), halaman About termuat setelah jeda singkat | "About" berubah merah saat diklik dan tampilan About muncul | Tidak |
| 9 | Homepage | Hover kolom artikel | Percobaan hover dilaporkan "covered"; tidak ada efek hover yang terverifikasi | Tidak ada efek hover khusus | Tidak |
| 10 | Semua | Load | Tidak ada fade, slide, atau gerakan yang tertangkap; layout tampil sudah lengkap | Tidak ada animasi load di build | Tidak |
| 11 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Isi kutipan lengkap tiap kolom tidak terekam verbatim di laporan — hanya pola pengacakan dan contoh string kolom pertama yang terdokumentasi. Build menampilkan contoh string itu di kolom pertama dan "…" sebagai placeholder di kolom lain (preseden: placeholder untuk konten yang tidak terekam, tidak pernah dikarang).
- Perilaku filter "Texts", "Audio", "Other", "Activities" tidak diuji — kontrol filter di build adalah tautan data-dead.
- Tujuan klik kolom artikel tidak dibuka di sesi observasi — kolom artikel di build adalah tautan data-dead.
- @framehousegroup di bundle JS (CSS-in-JS Emotion) ada 1 kemunculan tapi definisi dinamis — nama + durasi tidak dapat diekstrak, tidak tercatat.
- Scrollbar horizontal tipis di paling bawah direplika sebagai bilah progres tipis yang mengikuti posisi baris artikel (bukan scrollbar native, karena baris digerakkan lewat transform).
