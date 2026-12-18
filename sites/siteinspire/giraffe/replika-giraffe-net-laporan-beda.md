# Laporan Beda — Orchard Roasters Nine (replika vs situs asli)

- **URL:** https://orchardroastersnine.example
- **JENIS SITUS:** Restoran (world food / all-day dining) — homepage + halaman Menu
- **DPS:** DPS #268 (gabungan No. 468)
- **Tanggal observasi:** 28 Nov 2026, ~00:53–01:01 +03
- **Sumber:** laporan inspeksi DPS batch-54-dps-siteinspire (laporan-inspeksi-batch-54-dps.md) + replika-giraffe-net-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Menu sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, Menu | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (cornsilk, tomato, black, white — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto semangkuk makanan (blank pada load pertama; pada load kedua hanya bagian atas yang muncul) | Blok placeholder kosong tanpa foto — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Tiga tile | Tiga foto tile ("Delivery", "Menus", "Find a Orchard Roasters Nine") — blank/pending saat observasi | Blok placeholder kosong tanpa foto | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 4 | Menu | Hero | Foto di separuh kanan hero blank/pending | Blok placeholder kosong tanpa foto | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 5 | Homepage, Menu | Semua | Homepage + Menu sebagai halaman terpisah (URL berbeda) | Satu file index.html; Menu sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Footer | Bagian bawah footer sebagian tertutup banner cookie (banner tidak ditutup) | Footer tampil penuh tanpa banner cookie (banner cookie TIDAK PERNAH direplika — sesuai aturan) | Tidak ada — banner cookie memang tidak direplika | Low |
| 7 | Semua | Header, footer | Tujuan tautan "Book Now", "Delivery", "Find a Orchard Roasters Nine", dan tautan footer; isi hamburger menu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik / tidak dibuka) | Cek tujuan tautan dan isi menu di situs asli | Low |
| 8 | Menu | Footer | Grup tautan footer halaman Menu (hanya dari page data) | Tidak dibangun (hanya §12, sesuai aturan) | Verifikasi lewat screenshot bila tersedia | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: logo kecil "Orchard Roasters Nine", "Book Now", hamburger menu tiga garis hitam.
- Hero homepage persis: "Welcome to" di atas "Orchard Roasters Nine" besar merah koral, tautan "VIEW MENU" di bawah headline.
- Tiga tile persis: "Delivery", "Menus", "Find a Orchard Roasters Nine".
- Footer homepage persis: "We can't wait to see you", "Explore our world", "Get in touch", "Franchising Opportunities", "Careers", "Gift Cards", "FAQs", "Contact", "Privacy Policy", "Terms and Conditions", "Allergen Information", "Nutritional Information", "Modern Slavery Statement", "Gender Pay Gap Report".
- Halaman Menu persis: "Explore our Menu" ("Explore" dan "our" hitam, "Menu" besar merah koral) + kontrol "Scroll down".
- Kontradiksi dicatat dua arah: "Explore our world" lengkap dan "Explore our" terpotong keduanya dicatat; foto hero blank total di load pertama dan muncul sebagian di load kedua keduanya dicatat.
- Animasi §8A: image loading, hover tile, scroll — ketiganya BELUM (0/3); fade Vue 1s di CSS TIDAK diisi ke §8A karena itu loading.
- Tidak ada banner cookie di build (banner hanya §12).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi hamburger menu.
- Tujuan tautan "Book Now", "Delivery", "Find a Orchard Roasters Nine", dan tautan footer.
- Grup tautan footer halaman Menu (hanya dari page data).
- Durasi/easing semua animasi (fade Vue 1s dan hover 0.25s hanya di INSPEKSI TERMINAL).
- Page title homepage dan halaman Menu.
- Tablet dan mobile: not verified.
