# Laporan Beda — Bramble & Oak Digital (gabungan No. 304)

Perbandingan antara situs asli (laporan inspeksi batch 21 + inspeksi terminal batch 21) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero slide 1 | Split: wanita berjaket krem berbulu di sofa cokelat / tujuh pria bermantel redup latar abu-abu | Dua placeholder berlabel | Tidak — foto asli tidak tersedia |
| 2 | Homepage | Hero slide 2 | Panel abu-abu "B & O" + crest asosiasi sepak bola, kaki di karpet hijau | Panel abu-abu "B & O" + placeholder crest/karpet | Tidak — foto asli tidak tersedia |
| 3 | Homepage | Pergantian slide hero | Slide berbeda terlihat saat scroll; pemicu tidak dipastikan | Berganti otomatis tiap 6 detik via JS | Tidak — interval adalah placeholder implementasi (durasi asli "tidak tercatat") |
| 4 | Homepage | Hover WOMEN / MEN | Terblokir cookie modal, tidak teramati | Menu tampil statis, tanpa dropdown | Tidak — hover tidak terverifikasi |
| 5 | Homepage | Cookie modal | Modal tengah "Cookies: We need your consent" + toggle + "Save Settings" / "Accept All" | Tidak direplika; teks hanya di §12 | Tidak — cookie modal tidak pernah direplika |
| 6 | Homepage | Top bar | "25% BLACK WEEK SPECIAL" dengan chevron | Sama, statis | Tidak — chevron tidak diuji |
| 7 | Women | Hero | Latar hitam, lettering blok putih staggered "25% BLACK WEEK SPECIAL", "Shop now →" | Sama, staggered statis | Tidak |
| 8 | Women | Tiles | "Bramble & Oak Digital \| SOFTCELL™ Discover now", "NEW BODYWEAR Discover now" | Sama, verbatim | Tidak |
| 9 | Footer | "Repairments & Replacements" | Teks footer verbatim | Sama, verbatim | Tidak |
| 10 | Footer | "© 2026 Bramble & Oak Digital All rights reserved" | Verbatim | Sama, verbatim | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Semua foto: diganti placeholder berlabel.
- Interval pergantian slide hero di build (6 detik) adalah placeholder implementasi — durasi asli "tidak tercatat" dan pemicu pergantian tidak dipastikan; sistem token animasi terminal (.15s–.5s) tidak terikat ke slide hero secara spesifik.
- Cookie modal tidak direplika.
- Menu hover WOMEN/MEN tidak direplika sebagai dropdown (hover terblokir saat observasi).
