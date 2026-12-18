# Laporan Beda — Loom & Field Works (replika vs situs asli)

- **URL:** https://loomfieldworks.example
- **JENIS SITUS:** Toko e-commerce alas kaki & pakaian outdoor — Loom & Field Works
- **Tanggal observasi:** 27 Nov 2026, ~12:42–13:02 UTC (15:42–16:02 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 19 (laporan-inspeksi-batch-19-dps.md) — bagian No. 291 — + replika-merrell-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Blog dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Countdown Black Loom & Field Works | Countdown live berdetak per detik menuju akhir sale ("2 days 16 hours 11 minutes" lalu "02 days 16 h 11 m 06 s") | Countdown JS live berdetak per detik; target dihitung dari sisa waktu yang teramati saat load (2 hari 16 jam 11 menit 6 detik) karena tanggal berakhir sale tidak tercatat di laporan | Catat tanggal berakhir sale yang sebenarnya dari situs asli bila tersedia, lalu ganti target placeholder | Low |
| 2 | Homepage | Bar promo atas | Empat pesan berotasi ("Black Loom & Field Works — Up to 50% off hundreds of favorites" dst.) | Empat pesan yang sama berotasi via JS (interval rotasi adalah placeholder — durasi asli "tidak tercatat") | Ukur interval rotasi persis dari situs asli bila memungkinkan | Low |
| 3 | Homepage | Hero | Dua foto outdoor miring + grafik pita putih | Dua panel placeholder berlabel + label "White ribbon graphic"; bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 4 | Homepage | Featured Collections | Kalimat deskriptif tiap koleksi (terpotong di tampilan browser) | Hanya kalimat Ridgeway 3 yang tercatat ("Backed by 40 years of trail innovation, the Ridgeway remains the world’s #1 hiking boot. Its trusted tra…") yang ditampilkan sampai titik potong; koleksi lain hanya heading; tombol tab inert | Lengkapi kalimat bila teks lengkap tersedia; uji perilaku tab | Low |
| 5 | Homepage | Loom & Field Works's Most Loved | Baris carousel horizontal dengan kontrol Previous/Next (perpindahan slide tidak teramati) | Ketujuh produk tampil dalam satu baris; kontrol Previous/Next ada tetapi inert | Uji perpindahan slide di situs asli bila memungkinkan | Low |
| 6 | Homepage | Cozy Season Gifts | Empat tombol persona ("For Hikers" dst.) dan heading produk | Tombol persona inert; heading produk tampil | Uji perilaku tab di situs asli bila memungkinkan | Low |
| 7 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, oranye — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 8 | Semua | Semua gambar | Foto/gambar situs asli (hero, produk, banner) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 9 | Homepage | Tengah halaman | Pada satu scroll, halaman sempat menunjukkan area putih kosong yang besar dan beberapa gambar dilaporkan pending/unavailable dalam pengecekan browser | Semua section tampil normal di build (tidak direproduksi kegagalannya) | Tidak perlu diperbaiki — kegagalan itu kemungkinan lingkungan observasi | Low |
| 10 | Semua | Overlay chrome | Tombol mengambang "ASK AI - AI Assistant Beta" dan tab "Feedback" di tepi kanan | TIDAK dibangun (overlay chrome — hanya di §12 spesifikasi) | Tidak perlu diperbaiki — sesuai aturan, overlay chrome tidak direplika | Low |
| 11 | Homepage | Pasangan produk-warna | Jumlah warna ("3 Colors", "9 Colors", "7 Colors", "12 Colors") tercatat tanpa pasangan produk satu per satu | Jumlah warna ditampilkan sebagai teks pada empat kartu pertama, tanpa dipasangkan ke produk tertentu | Pasangkan jumlah warna ke produk yang benar bila datanya tersedia | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar promo atas: keempat pesan berotasi + kontrol "Previous slide" / "Next slide".
- Header: "HELP", "Locate a Store", "Guest User", "Wishlist", "Offers" (badge "7"), "View Cart"; navigasi utama "Men", "Women", "Kids", "Collections", "Explore", "Black Loom & Field Works"; kotak "Search for products".
- Countdown berdetak per detik dengan cincin oranye (statis) + tile kategori "Hiking", "Waterproof", "Winter Boots", "Winter Gifts", "Cozy Favorites", "Slip-Ons", "Winter Layers".
- Hero: "Up to" / "BLACK Loom & Field Works" / "50% off" — "Black Loom & Field Works: up to 50% off" — "Save big on outdoor favorites." — "MEN", "WOMEN", "KIDS" — "Shop the Black Loom & Field Works Sale: up to 50% off".
- "Shop Holiday Gifts" (by recipient dan by price), "Featured Collections" (enam tombol + enam heading), "Cozy Season Gifts" (empat tombol persona + empat heading produk).
- Banner "Doorbusters" / "Reliable Warmth & Protection" / "All Bundled Up" dan blok fitur "Frostpack 3 Thermo Mid Waterproof" / "Tern 4 Thermo Lace Waterproof" dengan teks lengkap.
- "Gift the what if" (01/02/03) dan "Loom & Field Works's Most Loved" (tujuh nama produk + jumlah warna).
- Footer lengkap: newsletter "Join the trail", kolom MY ACCOUNT / CUSTOMER SERVICE / POPULAR LINKS / RESOURCES, "© 2026 Loom & Field Works All rights reserved", wordmark raksasa "Loom & Field Works".
- Halaman Blog: "The Outside Report", lima kategori, 15 artikel dengan judul dan subjudul seperti tercatat.
- Animasi §8A: rotasi promo dan countdown berdetak diterapkan; cincin oranye, hover nav, carousel, kemunculan section, dan gerakan hero ditandai BELUM TERAMATI dan tidak dibuat sebagai animasi.
- Tidak ada audio di build (tidak ada tag audio, tidak ada autoplay).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan cincin oranye countdown (apakah cincin berkurang/berputar mengikuti countdown) — cincin hanya tampil statis.
- Efek hover nav "Black Loom & Field Works" (oranye + underline) — tanpa gerakan; hover "Men" — tanpa perubahan terlihat.
- Perpindahan slide carousel "Loom & Field Works's Most Loved" — kontrol hanya tampil, tidak berpindah.
- Fade/slide section saat scroll — section hanya tampil.
- Gerakan gambar/video hero — foto statis.
- Perilaku tab "Featured Collections" dan "Cozy Season Gifts" saat diklik — tidak diuji.
