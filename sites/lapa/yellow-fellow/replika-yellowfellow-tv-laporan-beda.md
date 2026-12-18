# Laporan Beda — Sightline North (replika vs situs asli)

- **URL:** https://sightlinenorth.example
- **JENIS SITUS:** Motion studio — Sightline North (graphics packages, explainers, music videos)
- **Tanggal observasi:** 28 Nov 2026, ~00:28–00:38 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 47 (laporan-inspeksi-batch-47-dps.md) — bagian Site 3 (No. 433) — + replika-yellowfellow-tv-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + panel About sebagai overlay di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (lightgoldenrodyellow, gold, darkolivegreen, khaki — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif / monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto lemon asli (dipotong setengah, kuning, daun hijau kecil) di tengah | Bentuk lemon CSS kuning dengan label "[GAMBAR] lemon (cut in half, Sightline North, with a small green leaf)" | Ganti placeholder dengan foto lemon asli bila tersedia | Medium |
| 3 | Homepage | HIGHLIGHTS / SELECTED PROJECTS | Thumbnail video/proyek asli (beberapa masih loading/blank di screenshot) | Kotak placeholder berlabel "[GAMBAR] video thumbnail" / "[GAMBAR] thumbnail" | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 4 | Homepage | Lemon scroll | Lemon bergerak naik, blur/stretch di tepi atas, lemon kecil muncul di kanan atas; durasi tidak tercatat | Lemon bergerak naik via JS saat scroll, blur + stretch diterapkan langsung (tanpa durasi transisi); lemon kecil muncul setelah scroll 120px | Ukur durasi asli bila memungkinkan; sampai saat itu biarkan tanpa durasi | Low |
| 5 | About | Panel About | Panel hijau zaitun gelap full-screen; foto bulat trofi/figur emas di kiri | Panel overlay hijau zaitun gelap, buka/tutup instan tanpa transisi; foto trofi berupa placeholder "[GAMBAR] photograph of a gold trophy/figure" | Ganti placeholder foto dengan foto asli bila tersedia; durasi buka panel tetap tidak tercatat | Low |
| 6 | Homepage | Intro paragraph | Paragraf intro TIDAK terbaca di screenshot homepage (area pucat kosong) | Paragraf intro TIDAK dibangun di homepage (sesuai spec §12) | Tidak perlu diperbaiki — sengaja tidak dibangun | Low |
| 7 | Semua | Cookie banner | Kotak pucat kecil kiri bawah: "By continuing to browse this site, you agree to the use of cookies to identify your session." + tombol "accept" | TIDAK dibangun (hanya dicatat di spec §12, sesuai aturan program) | Tidak perlu diperbaiki — banner cookie tidak pernah direplika | Low |
| 8 | Semua | Semua | Durasi / easing animasi persis | Semua durasi animasi di build adalah placeholder/tidak ada — durasi asli tidak tercatat di laporan | Ukur durasi asli bila memungkinkan; sampai saat itu biarkan tanpa durasi | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Top bar: "ABOUT", "WORK", "CONTACT" (huruf serif kapital kuning); lemon kecil di kanan atas saat scroll.
- Hero: lemon di tengah latar kuning-hijau pucat; tidak ada headline teks.
- "HIGHLIGHTS 🚩" + label "7%": "NIMBUS 2024 EXPLAINER", "STILL HOURS 2025 EXPLAINER".
- "SELECTED PROJECTS 💎": 12 baris dalam urutan tampil, termasuk "STACKFORM 2026 TESTIMONIAL" dengan badge "AWARD WINNING PROJECT" dan "NIMBUS 2024 EXPLAINER" diulang di akhir daftar.
- "AWARDS & FESTIVALS 🏆": 22 entri persis, termasuk "2025 WEBLAURELS — Honoroble Mention" [sic].
- "PRESS 🚨": 21 entri persis.
- "TALKS 📣": 5 entri persis.
- Footer/kontak: "👋 CONTACT", "+00-555-0142", "hello@sightlinenorth.example", "🏠 ADDRESS", "94 LANTERN ST.", "PORT ALDER", "PHOTOGRAM", "FOLIOHUB", "WORKLINK", "website design by ILANA GREVE", "code by ORI SALTER".
- Panel About: teks 4 paragraf verbatim + daftar awards dan press yang sama seperti homepage; tombol tutup "×" di kiri atas.
- Animasi §8A: 1 Terverifikasi, 3 BELUM — build mengimplementasikan gerakan lemon scroll yang terverifikasi dan tidak menambahkan gerakan untuk yang BELUM (panel About buka instan tanpa klaim transisi).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi / easing gerakan lemon saat scroll (blur/stretch) — digerakkan JS, tidak ada di CSS.
- Durasi buka panel About (frame perantara tidak tertangkap); nilai CSS `clip-path` 150ms (delay 350ms) tercatat di section INSPEKSI TERMINAL prompt.md sebagai nilai terukur, bukan sebagai durasi §8A.
- Durasi loading thumbnail proyek.
- Paragraf intro homepage (tidak terbaca di screenshot).
- Perilaku klik "WORK" dan "CONTACT".
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
