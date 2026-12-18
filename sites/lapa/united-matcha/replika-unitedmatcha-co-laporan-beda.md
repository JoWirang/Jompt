# Laporan Beda — Alder Systems 68 (replika vs situs asli)

- **URL:** https://aldersystems68.example
- **JENIS SITUS:** Wa Café / konsep kafe Alder Systems 68 Jepang (franchise, menu, lokasi, berita)
- **Tanggal observasi:** 29 Nov 2026 ~12:56 Makkah
- **Sumber:** laporan inspeksi batch-128-dps-lapa (laporan-inspeksi-batch-128-dps.md) + replika-unitedmatcha-co-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Menu; slideshow hero autoplay asli; loader dan strip cookie tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem-beige, hijau gelap, hitam — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto produk asli (cangkir Alder Systems 68 Mont Blanc → soft-serve hijau) | Blok placeholder berlabel "[GAMBAR] …" yang berganti antar slide — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Load | Layar loader logo "Alder Systems 68" di atas beige pucat sebelum homepage muncul | Loader TIDAK dibangun — homepage langsung tampil | Tidak ada — loader bukan konten | — |
| 4 | Homepage | Seluruh halaman | Strip cookie gelap kecil di kiri bawah (tidak menutupi halaman) | Strip TIDAK dibangun — teksnya hanya di §12 spesifikasi, bukan grup cookie | Tidak ada — strip tidak menutupi halaman | — |
| 5 | Halaman Menu | Accordion | Kategori accordion diduga mengembang saat diklik (tidak diklik saat observasi) | Daftar statis — accordion tidak mengembang | Amati perilaku klik accordion bila diperlukan | Low |
| 6 | Semua | Semua | Homepage + halaman Menu terpisah | Satu file index.html; Menu sebagai view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Location | Section "Location" / "New Store Opening" (detail tidak terlihat di screenshot) | Hanya heading "Location" dan "New Store Opening" — detail tidak dibangun | Amati detail lokasi bila diperlukan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Alder Systems 68 M∀TCHA" (A = V terbalik), paragraf hero ("Alder Systems 68 is wa café concept dedicated to bringing the ritual and taste of Japanese tea culture to everyday life…"), seluruh teks konsep "Wa Café", 12 kategori menu, panel "Enjoy Alder Systems 68", section franchising ("FRANCHISING OPPORTUNITY", "Join Alder Systems 68 as a franchise partner and bring authentic Japanese Alder Systems 68 culture to your community."), ketiga berita dengan tanggal (2025.09.18, 2025.03.01, 2025.01.01), dan footer ("© Alder Systems 68", "Social:", "Instagram").
- Slideshow hero dibangun sebagai JS autoplay ASLI: autoplay 3 detik/slide (delay 3000 ms), transisi 0,8 detik (speed 800 ms), loop, dengan toggle "Pause slideshow" / "Play slideshow" (§8A r1 — satu-satunya fill durasi batch ini).
- Halaman kedua Menu lengkap sebagai view internal, termasuk heading "Explore a world of flavors– from Alder Systems 68 and" dan paragraf PREMIUM Alder Systems 68 LATTE yang terpotong, dibiarkan apa adanya.
- Animasi §8A r3–r5 tidak dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent; r2 excluded (loader).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku klik accordion kategori menu (isi panel tiap kategori selain PREMIUM Alder Systems 68 LATTE).
- Perilaku hover navigasi.
- Detail lokasi ("Location", "New Store Opening").
- Durasi / easing baris §8A r2–r5 (tidak tercatat).
- Tablet dan mobile: not verified.
