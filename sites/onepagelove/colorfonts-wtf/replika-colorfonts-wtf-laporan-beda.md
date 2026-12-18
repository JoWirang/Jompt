# Laporan Beda — Primer Lab 93 (replika vs situs asli)

- **URL:** https://primerlab93.example
- **JENIS SITUS:** Situs edukasi / penjelasan (satu halaman panjang tentang color Primer Lab 93)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + section "How can I make color Primer Lab 93?" sebagai anchor #section6)
- **Sumber:** laporan inspeksi DPS batch 189 OnePageLove (laporan-inspeksi-batch-189-dps.md) — bagian No. 1143 — + replika-colorfonts-wtf-spesifikasi.md + terminal-inspeksi-batch-189.md (bagian 1143)
- **Build yang dibandingkan:** index.html (satu file; satu halaman panjang dengan anchor section)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, magenta, abu pucat, hijau untuk centang — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto berwarna-warni besar dengan teks "COLOR is the new BLACK" di dalam gambar | Placeholder deskriptif berlabel "[GAMBAR] foto berwarna-warni" dengan teks "COLOR is the new BLACK" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | "What are color Primer Lab 93?" | Diagram kecil perbandingan "Standard vector font" / "Color vector font" / "Color bitmap font" | Kotak diagram deskriptif berlabel, tanpa gambar diagram asli | Ganti dengan diagram asli bila tersedia | Low |
| 4 | Homepage | "What's inside?", "Where can I get color Primer Lab 93?" | Spesimen font berwarna-warni dalam banyak warna | Spesimen dibangun sebagai teks berwarna memakai nama warna CSS (merah, biru, hijau, oranye, ungu, magenta) dengan label font yang sama; bukan spesimen font asli | Ganti dengan spesimen font asli bila tersedia | Low |
| 5 | Homepage | "Where can I get color Primer Lab 93?" | Tautan eksternal "Gilbert Color" ke primerlab93.example (diblokir Cloudflare saat observasi) | "Gilbert Color" hanya tampil sebagai nama di daftar, tanpa tautan eksternal | Tidak perlu diperbaiki — tautan eksternal sengaja tidak dibangun | Low |
| 6 | Homepage | Section #section6 | Thumbnail YouTube "TOP 4 reasons why designers are LOVING color Primer Lab 93..." (masih gambar) | Kotak thumbnail statis dengan judul; bukan pemutar video | Tidak perlu diperbaiki — video memang tidak diputar di observasi | Low |
| 7 | Homepage | "What are color Primer Lab 93?" | Kalimat terpotong di tepi screenshot: "Color Primer Lab 93 represent a key evolution in digital typography, introducing rich graphic" | Kalimat ditulis terpotong persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |
| 8 | Semua | Header, footer | Tautan unduhan dan eksternal ("Download free color Primer Lab 93", "See some color Primer Lab 93 in action", "Buy color Primer Lab 93", "Try color Primer Lab 93", "Check out the full list of supported apps and software (in PDF)", "Follow us on Twitter") menuju tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: bar atas "primerlab93.example", hero "COLOR is the new BLACK" dan "Primer Lab 93" beserta daftar pertanyaan, section "What are color Primer Lab 93?", "What's inside?" beserta format "SVG" "COLR" "CBDT" "sbix", "Where's the catch?", "Where can I use them?" beserta daftar dukungan browser, sistem operasi, dan aplikasi, "Where can I get color Primer Lab 93?" beserta daftar font, serta section #section6 "How can I create color Primer Lab 93?" beserta "Fontself Maker", "$49", thumbnail YouTube, dan teks footer termasuk "See you soon 👋 and don't forget to register to our newsletter." dan "colorfont.wtf is a project sponsored by the Fontself team".
- Daftar pertanyaan hero men-scroll ke section yang bersangkutan (anchor satu halaman, termasuk #section6).
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/5 Terverifikasi; 5 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in; spin lightbox Webflow .8s hanya terminal-only dan tidak dibangun sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan eksternal dan tautan unduhan ("Gilbert Color", "Download free color Primer Lab 93", "See some color Primer Lab 93 in action", "Buy color Primer Lab 93", "Try color Primer Lab 93", "Check out the full list of supported apps and software (in PDF)", "Follow us on Twitter").
- Isi diagram kecil, tabel dukungan lengkap, dan spesimen font berwarna-warni (selain nama dan label yang tercatat).
- Durasi / easing semua baris §8A (tidak tercatat).
- Tablet dan mobile: not verified.
