# Laporan Beda — Replika marginworksgroup.example (1156)

- **URL asli:** https://marginworksgroup.example (redirect ke https://marginworksgroup.example)
- **Tanggal observasi:** 30 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** Lengkap (§8A: 0/6 Terverifikasi — semua BELUM)
- **Inspeksi terminal:** TERINSPEKSI — redirect ke marginworksgroup.example, HTTP 200; video hero 7,87 dtk dan rotasi prompt melingkar 7 dtk/putaran terukur sebagai KANDIDAT, status §8A tetap BELUM.

## Ringkasan

Build mereplika homepage Margin Works Group Hive (header sticky, hero, klien, Who We Are, layanan, work, testimoni, kontak, footer, strip bawah, badge award fixed) dan halaman About sebagai view terpisah dalam file yang sama.

## Perbedaan build vs spesifikasi

1. **Redirect marginworksgroup.example → marginworksgroup.example.** Build mereplika situs yang tercapai (marginworksgroup.example); redirect dicatat di §11 spesifikasi.
2. **Baris logo klien "They Believe In Us" — baris kosong.** Di situs asli logo tidak ter-render (ruang putih kosong). Build menampilkan baris kosong tanpa nama logo; nama-nama logo dari HTML tidak ditulis di build karena tidak terlihat di screenshot.
3. **Badge award melingkar — elemen dekoratif fixed.** "SPECIAL DESIGN KUDOS AWARDED DESIGN AWARD" (sebagian terbaca) dibangun sebagai lingkaran kecil fixed di kanan bawah, bukan cookie dan bukan banner.
4. **Video hero — placeholder statis.** Media hero kolom kanan adalah video (intro-clip.mp4, 7,87 dtk, tanpa loop, terminal-only); build menampilkan placeholder berlabel "Video placeholder" dengan kotak [GAMBAR] untuk ilustrasi astronaut, tanpa memutar video.
5. **Prompt melingkar "scroll for more" — statis.** Rotasi tidak tertangkap di observasi (§8A r2 BELUM); build menampilkan prompt melingkar statis tanpa animasi putar.
6. **Strip bawah — statis, terpotong di kedua ujung.** Teks "ne Marketing, SEO, E-Commerce, Web Design & Development in Lankora Innovatin" ditampilkan apa adanya dalam strip yang terpotong di kedua tepi; gerak strip tidak terverifikasi (§8A r3 BELUM), build tidak menggerakkannya.
7. **Gambar hero dan kartu proyek — STAND-IN.** Foto/ilustrasi asli tidak disertakan (tanpa aset eksternal); tiap gambar memakai placeholder berlabel "[GAMBAR]".
8. **Halaman About.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat "Who we are" di navigasi diklik; tautan kembali ke homepage tersedia). Heading "Say Hello T Margin Works Group" dikutip apa adanya; galeri di bawah heading dibangun sebagai area kosong dengan placeholder "[GAMBAR]".
9. **Hover navigasi dan tombol "Lets Get Rocking!".** Sesuai observasi, tidak ada perubahan terlihat saat hover; build tidak memberi efek hover pada tautan header dan tombol.
10. **Tanpa banner cookie.** Tidak ada banner cookie, modal, atau pop-up di situs asli; build juga tidak punya.
11. **Teks terpotong.** "Where Learning is an Adven", "Lankora's Leading Eyecare Pro", dan strip bawah ditulis apa adanya seperti di laporan, tidak dilengkapi; marker "[terpotong]" tidak dipakai di build.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "We are Heroes" (dicoret), "You are a Hero", "Let us be your sidekick to make you stronger", "we are awesome amazing innovators", "Margin Works Group took our online presence from zero to 100.", "Margin Works Group Hive Pvt Ltd, 12 Example Lane, Harbor City 0500, Lankora.", dan "Obviously by us".
- Urutan section homepage dan isi §7 spesifikasi.
- Status §8A: semua BELUM, durasi semua "tidak tercatat".

## Yang tidak diverifikasi

- Durasi r1–r6 tetap "tidak tercatat" (nilai terminal 7,87 dtk dan 7 dtk/putaran adalah kandidat, bukan fill §8A).
- Kelanjutan teks terpotong ("Where Learning is an Adven", "Lankora's Leading Eyecare Pro", strip bawah) tidak tercatat.
- Isi galeri halaman About tidak ter-render.
- Tablet dan mobile: not verified.
