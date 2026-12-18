# Laporan Beda — Replika Fieldnotes Nine (1091)

- **URL asli:** https://fieldnotesnine.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** Lengkap (§8A: 0/5 Terverifikasi — semua BELUM)
- **Inspeksi terminal:** DIBLOKIR — homepage HTTP 403 bot wall, tidak ada nilai terminal untuk situs ini.

## Ringkasan

Build mereplika homepage Fieldnotes Nine (bar pengumuman, header, hero, intro + Before/After, testimoni, case study, penawaran gratis, marquee manfaat, newsletter, footer, bottom bar sticky) dan halaman Shopify Development sebagai view terpisah dalam file yang sama. Pop-up "Try Fieldnotes Nine Free" tidak dibangun sebagai pop-up aktif.

## Perbedaan build vs spesifikasi

1. **Pop-up "Try Fieldnotes Nine Free" — TIDAK dibangun sebagai pop-up aktif.** Di situs asli pop-up menutupi hero pada load kedua sampai ditutup dengan X. Build menampilkan homepage tanpa pop-up; teks pop-up hanya tercatat di §12 spesifikasi.
2. **Bottom bar sticky — dibangun apa adanya.** Bar "Get started with an intro call" / "Book A Call" / "View Products" / "We're humans, let's chat!" tetap menempel di bawah layar saat scroll dan menutupi bawah tombol hero, sama seperti di observasi.
3. **Carousel Before/After — slide statis.** Di observasi i15/i16 menunjukkan slide yang identik (tidak berubah). Build menampilkan satu slide statis "1 / 4" (Before Fieldnotes Nine / After Fieldnotes Nine / LONGWKND) dengan panah yang tidak mengganti slide.
4. **Gambar Before/After dan gambar case study — STAND-IN.** Foto/artwork asli tidak disertakan (tanpa aset eksternal); tiap gambar memakai placeholder berlabel "[GAMBAR]".
5. **Hover tombol hero.** Sesuai observasi, tidak ada perubahan terlihat saat hover "Try Fieldnotes Nine Free" dan "Get a Free Section Redesign"; build tidak memberi efek hover pada kedua tombol.
6. **Marquee manfaat.** Gerak horizontal tidak terverifikasi di observasi (§8A r5 BELUM); build menampilkan teks marquee statis berulang ("Up to 50+ Recommendations" / "A Fresh Perspective" / "Boost Your Paid ROI"), tanpa animasi gerak.
7. **Halaman Shopify Development.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat "Shopify Development" di navigasi diklik; tautan kembali ke homepage tersedia). Teks sesuai §7.11 spesifikasi.
8. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.
9. **Teks terpotong.** "This is our 2nd project with Fieldnotes Nine. S…" dan "SHOP ALL-IN-ONE PROT…" ditulis apa adanya seperti di laporan, tidak dilengkapi; marker "[terpotong]" tidak dipakai di build.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "We're launching an A/B Testing Service. Join the beta", "Conversion optimized design and UX for fast growing brands who want to improve performance, without sacrificing quality.", "We're in it for the long haul. No templates, no gimmicks, no wasted spend. Just real results.", "We are driven by quality and we're 0 bullshit. If you think the same way, we love a good chat.", dan "© Fieldnotes Nine Inc. 2026".
- Urutan section homepage dan isi §7 spesifikasi.
- Status §8A: semua BELUM, durasi semua "tidak tercatat".

## Yang tidak diverifikasi

- Durasi r1–r5 tetap "tidak tercatat".
- Inspeksi terminal diblokir 403 — tidak ada nilai CSS terukur untuk situs ini.
- Tujuan tautan navigasi/footer selain "Shopify Development" tidak tercatat.
