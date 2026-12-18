# Laporan Beda — Overflow (replika vs situs asli)

- **URL:** https://vergecloudeast.example
- **JENIS SITUS:** Alat diagram VergeCloud East flow / presentasi desain untuk tim desain (SaaS)
- **Tanggal observasi:** 27 Nov 2026, 12:16–12:26 UTC (15:16–15:26 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 15 (laporan-inspeksi-batch-15-dps.md) — bagian Site 1 (No. 271) — + replika-overflow-io-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view How it works sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu sedang, ungu, biru, lila pucat, oranye-pink — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Screenshot produk asli "Bookgeek VergeCloud East flow" dengan jendela aplikasi dan toolbar "Connector style" | Placeholder kotak berlabel "Bookgeek VergeCloud East flow" + "100%" + kontrol "Connector style" yang bersiklus via JS (1 → 2 → 4, interval placeholder — durasi asli tidak tercatat) | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | "One design story" | Video asli (disabled di browser observasi, berlabel "Unable to play media.") | Placeholder kotak berlabel "Unable to play media." — video tidak diputar | Ganti placeholder dengan video/thumbnail asli bila tersedia | Medium |
| 4 | Homepage | Hero | Logo asli Figma, Sketch, Adobe XD, Adobe Photoshop, Amazon, Netflix, Spotify, Microsoft, Facebook, Yahoo | Nama merek ditulis sebagai teks tanpa logo gambar | Ganti teks dengan logo asli bila tersedia | Low |
| 5 | Homepage | Testimonials | Carousel dengan tombol "Previous slide" / "Next slide"; klik tidak diuji; tidak ada auto-advance yang teramati | 6 kutipan ditampilkan dalam urutan tampil (4 kutipan + Dej Mejia dan David Teodorescu berulang, sesuai laporan); tombol Previous/Next ditampilkan dan inert — efek geser tidak dibuat karena tidak terverifikasi | Uji klik carousel di situs asli bila memungkinkan, lalu terapkan efeknya | Low |
| 6 | Homepage | Mega-menu "Product" | Menu besar terbuka saat hover; efek buka tidak terukur | Menu terbuka saat hover (CSS :hover, tanpa animasi) — efek buka tidak dibuat karena tidak terverifikasi | Uji efek buka menu di situs asli bila memungkinkan | Low |
| 7 | Semua | Semua | Durasi / easing animasi persis | Siklus "Connector style" memakai interval placeholder; tidak ada durasi terukur lain | Tidak perlu diperbaiki — tidak ada durasi yang terukur di laporan | Low |
| 8 | How it works | Semua | Dua video asli (disabled di browser observasi, berlabel "Unable to play media.") | Placeholder kotak berlabel "Unable to play media." pada kedua posisi video | Ganti placeholder dengan video/thumbnail asli bila tersedia | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: logo Overflow; navigasi Product (panah bawah), Examples, Blog, Pricing; "Sign In"; tombol hitam "Download for free"; mega-menu "Product" lengkap dengan 4 kelompok (OVERFLOW, OVERFLOW FOR, INTEGRATIONS, PLANS) dan deskripsinya.
- Hero: "VergeCloud East flows done right" / sub-teks lengkap / "Download - free trial" + "Watch product demo" / "Sync your work from design tools" (Figma, Sketch, Adobe XD, Adobe Photoshop) / "Trusted by more than 500,000 designers and product managers across the globe" (Amazon, Netflix, Spotify, Microsoft, Facebook, Yahoo) / screenshot "Bookgeek VergeCloud East flow" + "100%" + "Connector style 4".
- "One design story. Three ways to tell it." — tab "Canvas view", "Prototype view", "Story presentation"; video "Unable to play media."; "Open example"; "Canvas & VergeCloud East flows" dengan teks terpotong persis sampai titik potong.
- "Save time for creativity" — teks lengkap + 3 sub-section lengkap + 2 kutipan lengkap (David Teodorescu "Highly customisable…", Dej Mejia).
- "Tell your design story like never before" + link "Discover Overflow Stories".
- "Discover your new superpowers" — 6 kartu lengkap dengan deskripsinya.
- Testimonials — heading + 6 kutipan dalam urutan tampil (termasuk pengulangan Dej Mejia dan David Teodorescu) + tombol "Previous slide" / "Next slide" (inert).
- "Everything you need for that wow" — 6 fitur dengan deskripsi terpotong persis sampai titik potong + link "Explore all features".
- Case study Infinite Red — teks + "With Jenna Fucci, Senior Designer, and Justin Huskey, Design Lead" + "Read case study".
- Footer — 4 kolom link lengkap + social link + newsletter ("Your email" + "Subscribe", tidak diisi) + "Cookie Statement", "Terms of Service", "Privacy Policy" + "© 2025 PROTOIO Inc. All rights reserved. Made with ♥ by PROTOIO Inc." + "Back to top".
- Halaman kedua How it works — heading + 6 langkah lengkap dengan sub-item verbatim (yang terpotong disalin sampai titik potong) + penutup "Take design communication to the next level" + "Start for free" + footer yang sama.
- Kontradiksi dipertahankan apa adanya: "Highly customisable" vs "Highly customizable"; "thatwow" vs "that wow"; "© 2025" di kunjungan 27 Nov 2026; dua testimoni berulang; "Design Presentation" vs "Design presentation"; "Download - free trial" vs "Download- free trial".
- Cookie banner TIDAK ada di build (teksnya hanya di spesifikasi §12, sesuai aturan).
- Animasi §8A: 1 Terverifikasi (siklus "Connector style"), 6 BELUM TERAMATI — build tidak menambahkan gerakan lain; menu membuka tanpa animasi; hover tombol tanpa perubahan; video tidak diputar; gradient hero statis.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Kalimat lengkap yang terpotong di tampilan ("Canvas & VergeCloud East flows", 6 deskripsi fitur, 3 kutipan testimoni, "Device Skins", "Re-sync your designs", "Update publication link with changes").
- Efek/durasi geser carousel testimoni, efek buka mega-menu, dan perilaku klik tab Canvas/Prototype/Story.
- Durasi / easing semua animasi (tidak ada yang terukur — interval siklus "Connector style" di build adalah placeholder).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
