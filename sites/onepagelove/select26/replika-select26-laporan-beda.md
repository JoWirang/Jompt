# Laporan Beda — Ridgeline 802 (replika vs asli)

- **URL asli:** ridgeline802.example
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh)
- **Tanggal replika:** Kamis 26 Nov 2026

## Ringkasan

Replika dibangun dari laporan observasi batch 37. Semua teks yang tercatat di laporan disalin verbatim ke build. Perbedaan yang tercatat di bawah ini adalah perbedaan yang disengaja karena keterbatasan replika (gambar asli tidak bisa dipakai ulang) atau karena laporan tidak mencatat detailnya.

## Perbedaan yang disengaja / diketahui

1. **Gambar rekap diganti placeholder deskriptif berlabel.** Gambar di samping teks rekap (alt text: "A smiling man with glasses and a blue lanyard holding a glowing blue and green object") diganti panel berlabel dengan alt text itu; gambar asli tidak dipakai ulang.
2. **Gambar footer diganti placeholder berlabel.** Gambar "Ridgeline 802 Select 26" di footer diganti panel berlabel; gambar asli tidak dipakai ulang.
3. **Teks heading tersembunyi "Ridgeline 802 Select 26 recap" TIDAK dirender di build.** Teks itu hanya ada di struktur halaman (tidak terlihat di layar); sesuai aturan, teks data-halaman yang penempatannya tidak terverifikasi di layar masuk spek §12 saja, bukan di build.
4. **Logo pixel-block didekati dengan huruf monospace tebal.** Logo "Ridgeline 802 SELECT 26" bergaya blok piksel di situs asli didekati dengan huruf monospace tebal berukuran besar; "26" berwarna hijau terang seperti di situs asli.
5. **Pita teks berulang dirender statis.** Pita "October 2, 2026 · Harbor City · Pgsql · AI · Open Source · 12 Example Street · 09:00 — 18:00" diulang dua kali dalam satu baris dengan overflow tersembunyi (sebagian terpotong di tepi, seperti di screenshot); tidak ada gerakan yang terverifikasi, jadi tidak ada animasi marquee.
6. **Tombol tema, link REPLAY, "WATCH THE RECAP", "SEE THE RECAP", "Code of conduct", tab "Build Stage", dan kontrol zona waktu dibuat data-dead.** Efek kliknya BELUM TERAMATI di laporan, jadi di build tidak ada aksi. Satu-satunya navigasi yang berfungsi adalah "FULL AGENDA ↗" → halaman agenda (view kedua), sesuai yang teramati.
7. **Kartu Stellan Woods ditandai "NOT STREAMED".** Sesuai halaman agenda di laporan, kartu talk Stellan Woods memuat label "NOT STREAMED" dan baris agendanya juga memuat "NOT STREAMED".
8. **"Times update live on the day" ditulis apa adanya.** Kalimat ini masih tampil di halaman agenda meski acara (2 Okt 2026) sudah lewat saat observasi — dicatat seperti ditampilkan, tidak direkonsiliasi.
9. **Efek hover tidak tercatat.** Efek hover pada tombol/nav di laporan tidak tercatat, jadi di build tidak ada efek hover khusus.

## Yang TIDAK ada di replika (sesuai laporan)

- Tidak ada bar navigasi atas.
- Tidak ada banner cookie.
- Tidak ada harga di mana pun.
- Tidak ada animasi yang terverifikasi bergerak (logo pixel, pita teks, dan kartu talk tampak statis).
- Tidak ada isi tampilan "Build Stage" (tab tidak diklik).
- Tidak ada isi halaman "Code of conduct" (link tidak dibuka).
- Tidak ada isi halaman replay per talk (link tidak dibuka).
- Tidak ada form, tidak ada login, tidak ada pembelian, tidak ada newsletter.

## Yang TIDAK diverifikasi

- Efek klik semua tombol dan link kecuali "FULL AGENDA ↗" (lihat spek §8A baris 1–13).
- Isi tampilan "Build Stage", halaman "Code of conduct", dan halaman replay per talk.
- Durasi dan beberapa kata peran di kartu talk — seperti diekstrak; beberapa kartu menampilkan durasi di area gambar bukan sebagai teks polos.
- Perilaku responsif tablet/mobile (observasi hanya satu ukuran desktop).
