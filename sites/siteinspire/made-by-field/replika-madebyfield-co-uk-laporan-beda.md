# Laporan Beda — Haven Supply Craft by Haven Supply Craft (gabungan No. 498)

Perbandingan antara situs asli (laporan inspeksi batch 60) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load fade/blur-to-sharp | Load pertama: halaman putih kosong, lalu headline dan hero muncul; reload kedua: hanya gradien blur setelah 4 detik | Animasi load lqip-in 0.6s cubic-bezier(.215,.61,.355,1) pada headline, pil, dan hero (nilai terukur inspeksi terminal) | Tidak |
| 2 | Homepage | Scroll reveal | Section muncul saat masuk viewport | Reveal via IntersectionObserver, transisi 1s, stagger 0.15s (nilai terukur inspeksi terminal) | Tidak |
| 3 | Homepage | Hover "Learn more" / "Get in touch" | "Learn more": fill lingkaran abu-abu terang muncul di bawah kursor; "Get in touch": tidak ada perubahan terlihat | Statis, tanpa efek hover (status BELUM TERAMATI) | Tidak — gerakan tidak terukur |
| 4 | Homepage | Foto hero dan proyek | Blur colour wash di semua screenshot; foto asli tidak teramati tajam | Placeholder blur (gradien colour wash berlabel) | Tidak — foto asli tidak tersedia |
| 5 | Homepage | Teks ponsel hero | Laporan mengutip "£239 Tailored Linen Blazer" dan "Add to bag", tetapi foto hero dinyatakan tetap blur colour wash | Tidak dibangun sebagai copy tajam; hero hanya placeholder blur berlabel | Tidak — kontradiksi dicatat di §12 |
| 6 | Homepage | Statistik carousel | "+12% Revenue YoY" dan "+6% New Customer CVR YoY" terlihat; angka berubah antar tampilan (carousel); angka lain tidak teramati | Kedua angka ditampilkan statis; rotasi tidak direplika | Tidak — angka lain + interval tidak teramati |
| 7 | Homepage | Notis cookie | Notis kecil kiri bawah: "By continuing to browse our website, you agree to the use of cookies. Learn more. Okay with me" | Tidak ada di build (§12 saja) | Tidak — konvensi banner cookie |
| 8 | /projects | Halaman kedua | Latar hitam, headline abu-abu, Filter (All, Storefront, Digital, Identity), tile The Tailor Circle / Hanna Wren / Pembrook | Tampilan kedua dengan headline, Filter, dan 3 tile + placeholder blur | Tidak |
| 9 | Semua | H1 HTML vs headline layar | H1 HTML: "Distinctive Storefront experiences with an uncompromising attention to detail"; headline layar: "We're a Storefront Plus agency that builds the best websites for the best brands." | Headline layar dipakai di build; teks H1 HTML hanya di §12 | Tidak — kontradiksi dicatat dua arah |
| 10 | Semua | Nama klien | "HANA WREN" (kartu) vs "HANNA WREN" (strip logo) vs "Hanna Wren" (/projects); "Kalberg" (kartu) vs "Kälberg" (strip logo) | Masing-masing bentuk dipakai di tempatnya seperti teramati | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero dan semua foto proyek: diganti placeholder blur berlabel; foto asli tidak teramati tajam di screenshot mana pun.
- Rotasi carousel statistik dan angka selain "+12% Revenue YoY" dan "+6% New Customer CVR YoY": tidak teramati, tidak direplika.
- Notis cookie: hanya di §12, tidak pernah direplika di build.
- Isi menu "Menu": tidak dibuka saat observasi, tidak teramati.
- Nilai durasi marquee logo (`--duration`): tidak ditemukan di inspeksi terminal, tidak tercatat.
