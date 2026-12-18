# Laporan Beda — Lumen Craft 27 (replika vs situs asli)

- **URL:** https://lumencraft27.example
- **JENIS SITUS:** Situs restoran India Selatan (South Indian) — tiga lokasi di Berlin + satu di Cascais, Portugal
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua Menu Berlin)
- **Sumber:** laporan inspeksi DPS batch 188 OnePageLove (laporan-inspeksi-batch-188-dps.md) — bagian No. 1138 — + replika-chutnify-com-spesifikasi.md + terminal-inspeksi-batch-188.md (bagian 1138)
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman Menu Berlin tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero, foto restoran | Foto makanan dan restoran asli; pada load awal foto abu-abu / pending (slow load), baru terlihat setelah kembali dari halaman menu dan pada reload final | Placeholder deskriptif berlabel "[FOTO]" — foto asli tidak disalin; foto dibangun apa adanya (bukan keadaan grey/pending) | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Band "Behind the Brand" / "Our Restaurants" | Band bergerak (komponen scrolling: arah kiri, kecepatan relatif 2, tidak pause saat hover; durasi detik tidak tercatat) | Teks band statis berulang (gerak tidak tertangkap di screenshot; durasi detik tidak tercatat) | Observasi ulang gerak band bila ada; sampai saat itu biarkan statis | Low |
| 3 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (teal gelap, krem, merah, kuning — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Hero, header | Efek hover generik platform pada tombol (tidak teratribusi ke tombol tertentu; tidak ada perubahan terlihat di screenshot) | Tidak ada efek hover di build | Tidak perlu diperbaiki — sesuai observasi | Low |
| 5 | Halaman Menu Berlin | Semua | Halaman menu dengan harga (Starters/Dosas/Biryani/Tandoori dan tab Curries, Thalis, Side Dishes, Desserts, Drinks) | Tidak dibangun (halaman kedua eksternal, didokumentasi saja di §7.9 spesifikasi) | Tidak perlu diperbaiki — sesuai tugas | Low |
| 6 | Homepage | Header, footer | Tautan "RESERVE TABLE", "ORDER ONLINE", "ORDER NOW", "PICKUP", "DELIVERY", "+INFO" menuju tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 7 | Homepage | Band | Teks band terpotong di tepi kanan ("Behind the Bra", "Our R") | Teks band ditulis berulang penuh; pemotongan terjadi alami di tepi layar bila lebar tidak cukup | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header, hero ("A Family of Lumen Craft 27 Restaurants", "Your favourites, freshly made.", "Order from our regular menu.", "Reusable looks good on you.", "Fresh Indian food. Pickup only.", "PICKUP", "DELIVERY", "+INFO", "ORDER NOW"), tiga paragraf brand beserta sub-judul "Every bite tells a story" dan "Made with love, served with a smile", "Explore our restaurants" / "Discover our Restaurants", keempat blok restoran beserta alamat, telepon dan email, strip makanan "DOSAS", "GOL GAPPA", "MASALA BAINGAN", "BANGALORE BREEZE", "CATERING", serta keempat blok footer.
- Blok footer Charlottenburg dibangun TANPA nomor telepon, sementara tiga blok footer lain menampilkannya; blok restoran Charlottenburg tetap memakai "+49 3047009731" — sesuai laporan, dicatat kedua arah.
- Ejaan "UHLANDSTRAßE 157" (blok restoran) vs "UHLANDSTRASSE 157" (footer) dipertahankan apa adanya, tidak diseragamkan.
- Hero image wobble 1.88 detik linear infinite (terminal-only) diimplementasikan pada foto hero, dengan prefers-reduced-motion yang mematikannya.
- Tidak ada banner cookie / privacy di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/6 Terverifikasi; 6 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "RESERVE TABLE", "ORDER ONLINE", "ORDER NOW", "PICKUP", "DELIVERY", "+INFO", dan tombol "MENU" lokasi selain Prenzlauerberg.
- Isi seksi menu Berlin di bawah "Tandoori" (mis. "Curries", "Thalis", "Side Dishes", "Desserts", "Drinks").
- Durasi / easing semua baris §8A (tidak tercatat).
- Tablet dan mobile: not verified.
