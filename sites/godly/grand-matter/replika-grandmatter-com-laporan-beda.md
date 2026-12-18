# Laporan Beda — Margin Works West (gabungan No. 1074)

Perbandingan antara situs asli (laporan inspeksi batch 175) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero reveal (§8A r1) | Layar krem pucat → portrait pink + judul muncul antar screenshot load 1, tanpa frame mid-transition | Dibangun: hero pink full-bleed + judul langsung tampil, tanpa animasi reveal + §11 | Tidak — BELUM (demote parent) |
| 2 | Homepage | Hover ikon hamburger (§8A r2) | Menu tidak terbuka, ikon tanpa perubahan tertangkap | Tanpa efek hover; ikon data-dead + §11 | Tidak — BELUM |
| 3 | Homepage | Hover logo "GM" (§8A r3) | Tanpa perubahan tertangkap | Tanpa efek hover + §11 | Tidak — BELUM |
| 4 | Homepage | Grid artis + judul section (§8A r4) | Tampil saat scroll | Dibangun sebagai konten statis; tanpa animasi reveal + §11 | Tidak — BELUM, scroll-driven |
| 5 | Homepage | Pop-up "Creative Cuppa" (§8A r5) | Muncul di satu screenshot, hilang di scroll berikutnya, tanpa transisi tertangkap | TIDAK dibangun; teks pop-up hanya di §12 spec/prompt + §11 | Tidak — BELUM, bukan cookie |
| 6 | Homepage | Hero | "Margin Works West" / "Margin Works West" / "Meaningful" / "Creativity" putih di atas portrait pink full-bleed | Dibangun apa adanya; portrait berupa placeholder di atas latar pink | Tidak |
| 7 | Homepage | Intro | "Hello we're an artist agency globally representing a select roster of creatively curious illustrators and animators." + "Our friendly and close-knit team helps provide creative production and art consultancy." + "Learn More" | Dibangun apa adanya; "Learn More" data-dead | Tidak |
| 8 | Homepage | Grid artis | 22 nama + filter "All" / "UK" / "US" + ilustrasi persegi warna-warni | Dibangun apa adanya; filter data-dead; ilustrasi berupa placeholder | Tidak |
| 9 | Homepage | Huruf di dalam karya | "PAKS", "Deli at 80", "Lulu's CARIBBEAN CUISINE", "GOOD VIBES", "NATURE", "DINER", "Bison Burgers", "MAINE", "LOBSTER ROLLS", "Coffee", "Not-So-Local IPA'S", "HONKY TONK", "Alabama WHITE Wings", "PO' BOYS", "NASHVILLE HOT CHICKEN", "Dancin' COWBOYS", "COUNTRY HAM", "Call Your Mother", "OH!" | TIDAK dibangun sebagai teks terpisah — bagian dari gambar + §11 | Tidak — in-artwork lettering |
| 10 | Homepage | Section animasi | "Bring your ideas to life." + "Animation in all shapes and sizes, together with our in-house motion partner Plastic Horse and sound designer..." (terpotong) + "Find out more" | Dibangun apa adanya; fragmen terpotong dibiarkan apa adanya tanpa marker | Tidak |
| 11 | Homepage | New Margin Works West & Beyond | 4 kartu berita dengan deskripsi terpotong di tepi kanan | Dibangun apa adanya; fragmen terpotong dibiarkan apa adanya tanpa marker | Tidak |
| 12 | Homepage | GM Studio | "GM Studio" + "Our space for collaboration, creative exploration and design activism, in pursuit of meaningful creativity." + "Balance for Better" + "To the Girls" + huruf karya "Human.", "FIERCE", "MY BODY MY CHOICE", "QUEENS!" | Dibangun apa adanya di atas latar hitam; huruf karya bagian dari gambar, tidak dibangun sebagai teks terpisah | Tidak |
| 13 | Homepage | Alamat + newsletter | London "Somerset House", "The Exchange, Strand", "London, WC2R 1LA", "hello@marginworkswest.example"; New York "The Yard ,South Williamsburg", "195 Broadway, 4th Floor", "Brooklyn, NY 11211"; "Monthly Margin Works West", "Email address", "Subscribe" | Dibangun apa adanya; field tidak diisi, tombol "Subscribe" data-dead | Tidak |
| 14 | Homepage | Footer | "Cookie & Privacy Policy", "Terms of Use", "© Margin Works West 2026" | Dibangun apa adanya; tautan data-dead | Tidak |
| 15 | Aiste Stancikaite | Halaman kedua | TIDAK ada teks halaman yang terlihat — hanya portrait leopard pink full-bleed; judul tab "Aiste - Margin Works West"; satu view halaman pucat kosong | Dibangun sebagai view terpisah: portrait placeholder saja + catatan build + §11 | Tidak — tidak ada teks halaman yang teramati |

## Yang tidak bisa direplika (dan kenapa)

- Hero reveal (§8A r1, BELUM, demote parent): tanpa frame mid-transition — hero dibangun langsung tampil, tanpa animasi.
- Hover (r2, r3) dan reveal saat scroll (r4): BELUM — tanpa efek hover / animasi reveal di build.
- Pop-up "Creative Cuppa" (§8A r5, BELUM): bukan cookie, tidak diklik, hilang saat scroll — tidak dibangun; teksnya hanya di §12 spec/prompt.
- Huruf di dalam karya (in-artwork lettering): bagian dari gambar, tidak dibangun sebagai teks terpisah.
- Halaman kedua Aiste Stancikaite: tidak ada teks halaman yang terlihat di screenshot — dibangun sebagai view portrait saja + catatan build.
- H1 terminal ("Bring your ideas to life.", "New Margin Works West & Beyond") adalah judul seksi, bukan hero; judul hero tidak ada di body HTML — build mengikuti screenshot.
- Stand-in berangka di build ini: TIDAK ADA (§8A semua BELUM, tanpa fill).
