# Laporan Beda — Marlow Hale (gabungan No. 308)

Perbandingan antara situs asli (laporan inspeksi batch 22) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Foto wanita berbusana atasan emas gelap transparan dengan latar tirai abu-abu pucat | Placeholder berlabel "[Placeholder image: hero photograph]" | Tidak — foto asli tidak tersedia |
| 2 | Homepage | Hero | Foto masih memuat (latar krem polos) pada load pertama, ter-decode pada reload | Placeholder selalu ditampilkan | Tidak — load lambat adalah kondisi lingkungan, bukan animasi |
| 3 | Homepage | Dropdown Ready-to-Wear + hero fade | Panel terbuka saat hover; foto hero memudar menjadi pucat (washed-out) di belakang panel | Direplika via JS: panel muncul saat hover pada "Ready-to-Wear" dan hero meredup (opacity) — durasi di build kini 200 ms ease, terukur dari terminal (animateMenuOpen var(--duration-default), --duration-default: 0.2s) | Tidak — durasi kini terukur (200 ms ease) |
| 4 | Homepage | Hover "Shop Now" | Tidak ada perubahan yang terlihat | Tidak ada perubahan (tombol statis) | Tidak |
| 5 | Homepage | Foto produk / koleksi / butik | Foto asli | Placeholder berlabel "[Placeholder image]" | Tidak — foto asli tidak tersedia |
| 6 | Homepage | Bilah pengumuman | "THE SEASONAL SALE IS HERE" (di data halaman "THE SEASONAL SALE ISHERE") | "THE SEASONAL SALE IS HERE" (bentuk yang terlihat di layar); varian data halaman dicatat di §12 | Tidak |
| 7 | Homepage | Bilah pengumuman | Teks statis, tidak ada gerakan | Statis | Tidak |
| 8 | Homepage | Scroll reveal | Tidak ada fade/slide yang terlihat | Tidak ada reveal | Tidak |
| 9 | Footer | "All Rights Reserved©2026" | Tanpa spasi, verbatim | Tanpa spasi, verbatim | Tidak |
| 10 | About | Paragraf riwayat merek | 4 paragraf lengkap | 4 paragraf lengkap | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Semua foto (hero, produk, koleksi, butik): diganti placeholder berlabel.
- Durasi fade hero saat dropdown Ready-to-Wear dibuka kini 200 ms ease di build — terukur dari terminal (animateMenuOpen var(--duration-default), --duration-default: 0.2s).
- Tidak ada cookie banner yang direplika (tidak ada yang terlihat saat observasi).
