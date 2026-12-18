# Spesifikasi Replika 1:1 — nat & nin — https://loomfieldhouse.example

Gabungan No. 326 (DPS batch 26, Godly). Diobservasi live 27 Nov 2026 (19:22–19:46 Makkah, Environment 1). Homepage dimuat 2× (load awal + reload, redirect ke /en), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Black Friday / MID SEASON SALES). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Loom & Field House
- URL: https://loomfieldhouse.example (teramati di https://loomfieldhouse.example).
- Judul halaman: "nat & nin: trendy Parisian leather goods | Loom & Field House".
- Jenis: toko e-commerce (tas dan barang kulit Paris), homepage + halaman koleksi.
- Bahasa: Inggris (homepage di /en); pesan bar pengumuman pertama dalam bahasa Prancis.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Halaman putih dengan teks hitam; hero krem/beige pucat dengan tas burgundy-merah dan sofa merah bermotif.
- Heading dalam gaya serif besar; teks navigasi dan footer dalam sans-serif kapital kecil.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Bar pengumuman di paling atas; pesannya berubah antar load (lihat §8).
- Header putih: navigasi kiri "MID SEASON SALES", "BAGS", "ACCESSORIES", "LEATHER", "ABOUT"; wordmark "nat & nin" di tengah; kanan pemilih bahasa "EN" (dengan pilihan "EN Français"), ikon search, account, wishlist, dan bag.
- Tidak ada menu dropdown yang dibuka selama observasi.

## 4. Hero

- Carousel lebar penuh, dua slide seperti teramati, dengan titik slide dan penghitung "1 / 2".
- Slide 1: "MID SEASON SALES", "jusqu'à -50 %".
- Slide 2: gambar split — kotak hadiah di kiri, wanita bersweater putih di kanan — tanpa teks headline yang terlihat.

## 5. Isi homepage

- Slider produk, seperti terlihat (nama, diskon, harga coret, harga jual, jumlah warna):
  - "Rejina Brown Tobacco -50% 140,83€ 70,42€ +3"
  - "Alice Medium Ebony -20% 187,50€ 150€ +2"
  - "Leopard Print Dress -30% 165,83€ 116,08€ +4"
  - "Bowie Aubergine -30% 137,50€ 96,25€ +3"
  - Kontrol: "Prev slide" dan "Next slide".
- Banner lebar: "L'ART D'OFFRIR", "DISCOVER", "SEE ALL".

## 6. Footer

- Newsletter: "Subscribe to our newsletter and stay in the loop: be the first to discover our new collections, private sales, and events.", field "Email address", tombol "SIGN UP" (tidak dipakai).
- Keuntungan: "SUSTAINABLE PACKAGING", "SECURE PAYMENT", "FREE SHIPPING IN FRANCE FROM €60", "FREE RETURN WITHIN 14 DAYS", "FREE GIFT FROM €250".
- Tautan: "FAQ", "DELIVERY & RETURNS", "CONTACT", "OUR STORES", "TRACK MY ORDER", "SIZE GUIDE", "PRIVACY POLICIES", "LEGAL NOTICE", "GTC", "LOYALTY PROGRAM", "FOLLOW US".
- Pemilih bahasa "FRANCE"; "©2026 nat & nin".
- "Payment methods" dengan ikon Apple Pay, PayPal, Visa, Mastercard, American Express, dan Klarna.

## 7. Halaman kedua — Black Friday / MID SEASON SALES (https://loomfieldhouse.example)

- Judul: "Black Friday Women's Handbags and Leather Goods | nat & nin".
- Menampilkan "39 results", "Sort by", "Best sellers", dan filter "TYPE", "COLOUR", "PRICE", "MATERIAL", "SIZE".
- Produk yang terlihat (nama dan harga hanya bila harganya terlihat di layar):
  - "MINI MACY PÉCAN" (tanpa harga terlihat)
  - "MINI MACY NOIR 199,00 €"
  - "BARBARA NOIR 289,00 €"
  - "MINI MACY TABAC MARRON" (tanpa harga terlihat)
  - "TINA AUBERGINE 230,00 €"
  - "MACY MARINE" (tanpa harga terlihat)
  - "MACY NOIR 239,00 €"
  - "MICRO MACY NOIR" (tanpa harga terlihat)
  - "REJINA TABAC MARRON" (tanpa harga terlihat)
  - "MOREEN AUBERGINE 199,00 €"
  - "TINA MARINE 230,00 €"
  - "TINA NOIR 230,00 €"
  - "POUCH NATUREL 69,00 €"
  - "POUCH NOIR 69,00 €"
  - "POUCH TOBACCO 69,00 €"
  - "POUCH BLUE 69,00 €"
  - "POUCH GREY 69,00 €"
  - "POUCH COGNAC 69,00 €"
  - "POUCH AUBERGINE 69,00 €"
- Harga katalog dari API toko (wilayah FR, EUR) untuk produk yang sama ada di §12 — bukan harga yang terlihat di layar, dan tidak menggantikan harga di atas.

## 8. Animasi

- Bar pengumuman berputar: teksnya berubah antar load — load pertama "Payez en 3x sans frais, avec Paypal.", load berikutnya "All returns are extended through January 4, 2027, inclusive." Ini mengindikasikan pengumuman berputar, tapi tidak ada gerakan rotasi yang teramati sedang berlangsung di tangkapan. Durasi dari inspeksi terminal: interval 5 detik antar pesan, fade 0.5s ease-in-out (lihat section INSPEKSI TERMINAL pada prompt.md).
- Klik "Next slide" pada hero: hero berubah dari slide 1 ke slide 2; perubahan tampak instan di tampilan yang tertangkap — tidak ada crossfade atau gerakan slide yang terukur.
- Load: gambar dan headline hero muncul saat load; tidak ada gerakan fade/slide yang terukur secara visual.
- Scroll: section produk dan banner muncul saat scroll; tidak ada gerakan fade/slide yang terukur secara visual.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Announcement bar rotates between messages ("Payez en 3x sans frais, avec Paypal." → "All returns are extended through January 4, 2027, inclusive.") | Automatic, top announcement bar | Terverifikasi | 5s (interval antar pesan; fade 0.5s ease-in-out) |
| 2 | Hero slide changes on clicking Next slide (slide 1 "MID SEASON SALES / jusqu'à -50 %" → slide 2 gift box + woman in white sweater) | Click Next slide, hero | BELUM TERAMATI (change appeared instant in captured view; no crossfade or slide motion measured) | tidak tercatat |
| 3 | Hero images and headline appear on load | Load, hero | BELUM TERAMATI (no fade/slide motion measured) | tidak tercatat |
| 4 | Product slider and banner appear on scroll | Scroll, product section and banner | BELUM TERAMATI (no fade/slide motion measured) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: bar pengumuman → header → hero carousel (2 slide) → slider produk → banner "L'ART D'OFFRIR" → footer panjang dengan newsletter. Klik "MID SEASON SALES" di navigasi — halaman Black Friday (39 hasil, filter, daftar produk). Klik "Prev slide"/"Next slide" — ganti produk di slider (tanpa gerakan terukur). Tombol "SIGN UP" newsletter tidak dipakai.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Rotasi bar pengumuman: browser hanya melihat teks berubah antar load, bukan gerakan rotasi yang sedang berlangsung; durasi 5s dan fade 0.5s berasal dari CSS/atribut terminal (data-delay-between-slides="5", oa-announcement-bar), bukan dari pengukuran visual.
- Marquee standar 20s linear infinite hanya berlaku bila class `.animated` dipakai — elemen live memakai `oa-announcement-bar`, bukan class itu; nilai 20s tidak dipakai untuk rotasi bar ini.
- Struktur hero berisi 5 slide (`slideshow__slide`) di HTML mentah, tapi hanya 2 slide yang teramati di browser (penghitung "1 / 2") — build memakai 2 slide yang teramati.
- Warna bar pengumuman tidak tercatat dalam laporan observasi — build memakai bar netral gelap dengan teks terang, dicatat sebagai aproksimasi di laporan-beda.
- Harga yang terlihat di layar bisa berbeda dari harga katalog menurut wilayah pengunjung — harga katalog hanya di §12, tidak di build.
- Tidak ada cookie banner yang teramati; tidak ada banner yang direplika.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Harga katalog dari API toko (wilayah FR, EUR, semua in stock, satu varian "Default Title" masing-masing): Mini Macy Pécan €199.00 → €99.50; Mini Macy Noir €199.00; Barbara Noir €289.00; Mini Macy Tabac marron €199.00 → €99.50; Tina Aubergine €230.00; Macy Marine €239.00 → €119.50; Macy Noir €239.00; Micro Macy Noir €179.00 → €107.40; Rejina Tabac marron €169.00 → €84.50; Moreen Aubergine €199.00.
- Pesan bar pengumuman ketiga yang hanya ada di HTML mentah (inspeksi terminal): "-10 % supplémentaires sur les produits déjà remisés avec le code MSS10" (aktif di HTML mentah). Pesan "Payez en 3x sans frais, avec Paypal." yang terlihat di browser saat load pertama TIDAK ada di HTML mentah — pesan bar kemungkinan dirotasi server-side; daftar pesan lengkap tidak tercatat.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- Variabel `--animation-slide-in` (scroll-trigger slide-in) tidak terdefinisi di CSS maupun HTML yang terunduh — durasinya tidak tercatat.
