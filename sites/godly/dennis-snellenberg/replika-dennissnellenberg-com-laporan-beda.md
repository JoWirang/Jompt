# Laporan Beda — Replika Julian Weber House (812)

- **URL asli:** https://julianweberhouse.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** FULL 4/10 (§8A: r1, r5, r8, r9 Terverifikasi; r2, r3, r4, r6, r7, r10 BELUM)

## Ringkasan

Build mereplika homepage Julian Weber House (intro sapaan, hero nama raksasa, section intro, Recent Work dengan preview mengikuti kursor, footer hitam dengan jam lokal live) dan halaman About sebagai view terpisah dalam file yang sama. Nama raksasa dibangun scroll-driven, bukan marquee ber-timer.

## Perbedaan build vs spesifikasi

1. **Sapaan intro (r1, Terverifikasi).** Dibangun dengan rotasi JS: "Bonjour" → "स्वागत हे" → "Hello", tiap kata 0,15 detik (stagger .15, tween .01, ease none; nilai terukur terminal), lalu layar intro hitam keluar dan hero muncul.
2. **Nama raksasa (r2, BELUM — DOWNGRADE dari Terverifikasi).** Terminal membuktikan nama raksasa scroll-driven (Locomotive `data-scroll-direction="horizontal"` `data-scroll-speed="4"`), bukan marquee ber-waktu. Build: nama bergeser menyamping mengikuti posisi scroll halaman (JS scroll listener), tanpa timer dan tanpa nilai detik. §8A r2 tetap "tidak tercatat".
3. **Portrait membesar saat scroll (r3, BELUM).** Build memakai foto portrait sebagai placeholder berlabel; pembesaran saat scroll tidak dibangun (gerak zoom tak tertangkap). Tanpa klaim durasi.
4. **Navigasi jadi tombol menu bundar (r4, BELUM).** Build memakai bar atas statis dengan tautan teks "Work" "About" "Contact"; perubahan menjadi tombol menu bundar saat scroll tidak dibangun. Tanpa klaim durasi.
5. **Preview hover mengikuti kursor (r5, Terverifikasi).** Dibangun dengan JS mouse-follow: preview muncul saat hover baris work dan mengikuti kursor (loop ~120 fps, tick 0,0083 detik; lerp gambar /12, tombol /7, span /6; float-image 0,6 detik Power2.easeInOut; bounce lepas 400 ms — nilai terukur terminal), judul baris menjadi abu-abu, dan disc biru "View" tampil di kursor.
6. **Hover baris "The Damai" (r6, BELUM).** Preview berganti gambar (instant swap) — build memakai mekanisme mouse-follow yang sama seperti r5 dengan gambar placeholder berbeda; tanpa klaim durasi.
7. **Lingkaran "About me" (r7, BELUM).** Build memakai tombol lingkaran hitam "About me" yang membesar dan berubah biru saat hover (dua state akhir sesuai observasi); tanpa klaim durasi transisi.
8. **Transisi wipe ke About (r8, Terverifikasi).** Dibangun: layar hitam "• About" masuk 0,5 detik Power4.easeIn (+ jeda Barba 495 ms), lalu konten About masuk 1 detik Expo.easeOut, delay 0,8 detik, stagger 0,05 (nilai terukur terminal). Halaman About sebagai view terpisah dalam file yang sama.
9. **Jam LOCAL TIME (r9, Terverifikasi).** Dibangun live: tick 1 detik (setInterval 1000 ms, zona Europe/Amsterdam, display jam+menit), memakai jam sistem browser. Format tampilan mengikuti observasi ("09:37 AM GMT+1" — label zona ditulis apa adanya dari observasi).
10. **Hover "Get in touch" (r10, BELUM).** Tidak dites hover; tombol tampil sebagai lingkaran biru statis tanpa efek hover khusus. Tanpa klaim durasi.
11. **Foto/artwork asli.** Foto portrait hero dan foto bangunan About diganti placeholder berlabel "[GAMBAR] …" dengan latar warna bernama (nama warna saja, tanpa kode hex). Preview work diganti kotak placeholder berlabel nama proyek. Foto asli tidak disertakan (tanpa aset eksternal).
12. **Teks terpotong.** Fragmen nama raksasa ("…is Julian Weber House —", "s Julian Weber House —", "g — Julian Weber House Snel…") dan "Aanstekeli…" ditulis sebagai fragmen apa adanya di tempatnya, tanpa dilengkapi dan tanpa marker "[terpotong]" di build.
13. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "More work ¹¹", "© Code by Julian Weber House", "Located in the Netherlands", "Freelance Designer & Developer", dan jam "LOCAL TIME".
- Rotasi sapaan 0,15 detik/kata, mouse-follow ~120 fps, wipe 0,5 detik + konten 1 detik, dan jam tick 1 detik — sesuai §8A dan inspeksi terminal.
- Urutan section dan isi halaman About sesuai §6–§7 spesifikasi.

## Yang tidak diverifikasi

- Durasi r2, r3, r4, r6, r7, r10 tetap "tidak tercatat".
- Tujuan tautan "Work", "Contact", dan tautan sosial "Awwwards, Instagram, Twitter, LinkedIn": tidak tercatat.
