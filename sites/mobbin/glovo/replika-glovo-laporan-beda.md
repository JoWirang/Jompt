# Laporan Beda — Terra & Clay Studio (iOS Shop & Storefront)

- **URL Mobbin:** https://terraclaystudio.example
- **JENIS:** Layar aplikasi iOS — shop & storefront (satu layar; bagian bawah layar terlihat penuh sampai home indicator)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Foto hero | Foto makanan (burger / sandwich dalam bungkus kertas di permukaan gelap) | Blok placeholder warna gelap (darkslategrey), tanpa foto asli | gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Layar aplikasi | Thumbnail promo | Foto sandwich merah muda persegi kecil | Blok placeholder warna (lightpink), tanpa foto asli | gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 3 | Layar aplikasi | Thumbnail strip nama toko | Tiga thumbnail lingkaran kecil, sebagian terlihat | Tiga lingkaran placeholder warna (burlywood), sebagian terpotong di tepi | gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 4 | Layar aplikasi | Isi badge putih di foto hero | Kartu kecil putih membulat di kiri bawah foto; isinya tidak dicatat di laporan | Badge ditampilkan sebagai kartu putih kosong | Amati isi badge lalu bangun | Low |
| 5 | Layar aplikasi | Deskripsi promo 2 | Terpotong di tengah kalimat ("A dirty dawg (homemade sausage roll with mushrooms and caramelized onions, ...") | Deskripsi ditampilkan terpotong persis seperti di capture | Amati deskripsi penuh lalu bangun | Medium |
| 6 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 7 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 8 | Layar aplikasi | Perilaku tombol "+" promo | Tidak diuji saat observasi | Tombol "+" tidak melakukan apa-apa saat diklik (perilaku belum teramati) | Observasi perilaku tambah item lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Foto hero full-width sekitar seperempat atas layar dengan badge putih kecil di kiri bawah foto.
- Nama toko "The Dirty Vegans" besar bold gelap, rating "4.7 (1k+)" dengan bintang gelap, "20-35 min • 2.7 km", "Free delivery on orders above 20,00 €".
- Search field pill abu-abu muda lebar penuh: "Search in The Dirty Vegans".
- Heading "Promotions" bold gelap dengan ikon tag / diskon kecil kekuningan di kiri dan panah ">" di kanan.
- Promo 1: "The dirty vegan lunch deal" / "13,68 €" / "17,10 €" dicoret / "-20%" di atas highlight kuning pucat / "Sandwiches, desserts and drinks" + tombol "+" hijau pucat.
- Promo 2: "The dirty combo, homemade sausage roll + sandwich" / "12,72 €" / "15,90 €" dicoret / "-20%" / deskripsi terpotong "A dirty dawg (homemade sausage roll with mushrooms and caramelized onions, ..." + tombol "+" hijau pucat.
- Baris bawah "Reach 10,00 € to save 1,99 € in fees!" rata tengah di strip sangat pucat.
- Home indicator gelap pendek di tengah paling bawah; tidak ada tab bar bawah.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — umpan balik ketuk search field, umpan balik ketuk baris "Promotions", umpan balik ketuk tombol "+" promo, scroll daftar promo, perubahan baris bawah fees; semua durasi "tidak tercatat".
- Perilaku search field, baris "Promotions", dan tombol "+" promo.
- Promo di bawah promo 2 (jika ada).
- Kelanjutan deskripsi promo 2 — terpotong di tengah kalimat.
- Perubahan baris fees saat item ditambah ke keranjang.
- Isi badge putih kecil di kiri bawah foto hero.
- Ukuran persis frame ponsel dan tiap elemen.
