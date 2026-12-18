# Laporan Beda — Stillwater Goods Studio (gabungan No. 744)

Perbandingan antara situs asli (laporan inspeksi batch 109) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | "Up to 30% off this Black Friday" / "Enjoy up to 30% off site-wide on our award-winning haircare. No code required - saving already applied. While stocks last." / "Shop Now" / "Take our hair quiz" / "Scroll ↓" / foto perempuan berambut gelap + botol serum cokelat, latar peach pucat dan krem | Dibangun apa adanya; foto diganti label placeholder [GAMBAR …] | Tidak |
| 2 | Homepage | Press strip | "BAZAAR" / "VOGUE" / "marie claire" / "SHEERLUXE" | Dibangun apa adanya | Tidak |
| 3 | Homepage | About | Teks asal-usul "Stillwater Goods Studio (pronounced shar-pour)…" + foto besar kiri | Dibangun apa adanya; foto diganti label placeholder [GAMBAR …] | Tidak |
| 4 | Homepage | Doshas | Tiga panel tinggi abu-abu / peach / oranye burnt; "Meet the Doshas, your guides to great hair." / "Are you Vata, Pitta or Kapha?" / "Discover your Dosha" | Dibangun apa adanya sebagai tiga panel warna | Tidak |
| 5 | Homepage | Popular products | "Popular products" / "Save 20%" / 3 produk + harga verbatim "£18.00 £14.40" / "£18.50 £14.80" / rating "4.8 (621)" / "4.6 (70)" / "4.7 (80)" / "Add to Bag" | Dibangun apa adanya; kartu produk statis berdampingan + dots | Tidak |
| 6 | Homepage | Serum + ingredients | "Pitta Growth Serum" / "A highly concentrated scalp serum, designed to promote healthy hair growth." / "Clean ingredients" / "No nasties" / "Cruelty Free" / "Vegan" / "Sulphate Free" / "Paraben Free" / "Silicone Free" / "Mineral Oil Free" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Quiz + Journal | "Find your Dosha" / "Take our 2-minute quiz…" / "The Stillwater Goods Studio Journal" / 3 judul artikel | Dibangun apa adanya; foto artikel diganti label placeholder [GAMBAR …] | Tidak |
| 8 | Homepage | Trustpilot | "See what over 400,000 customers have to say" / "Excellent" / "Based on 13,383 reviews" / "Trustpilot" / 4 review + "Showing our 4 & 5 star reviews" | Dibangun apa adanya; 2 review terpotong hanya bagian terlihatnya, sisanya tidak dilengkapi | Tidak |
| 9 | Homepage | Footer | "Made in the UK" / "Free UK delivery on orders over £35" / "30 day guarantee" / "© 2026 Stillwater Goods Studio. All rights reserved." | Dibangun apa adanya | Tidak |
| 10 | Homepage | Load appear (§8A r1) | Foto dan headline muncul saat load; tidak ada fade yang tertangkap dalam dua keadaan | Build menampilkan konten yang sudah settle; tanpa animasi | Tidak — §8A r1 BELUM |
| 11 | Homepage | Carousel produk (§8A r2) | Kartu produk dan dots, kemungkinan bergeser; tidak ada pergantian slide yang tertangkap | Kartu statis + dots; tidak ada geser yang dibangun | Tidak — §8A r2 BELUM |
| 12 | Homepage | Hover "Journal" (§8A r3) | Underline muncul di bawah "Journal" (2×) | Underline hover tanpa gerakan | Tidak — §8A r3 BELUM, durasi tidak tercatat |
| 13 | Homepage | Hover "Shop Now" (§8A r4) | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 14 | Homepage | Header sticky (§8A r5) | Header tetap di atas saat scroll, tanpa gerakan | Header sticky tanpa gerakan | Tidak — §8A r5 BELUM |
| 15 | Homepage | Statis (§8A r6) | Review Trustpilot dan panel Dosha statis | Tidak ada animasi | Tidak — §8A r6 BELUM |
| 16 | Halaman kedua /blogs/blog | "The Stillwater Goods Studio Journal" | "The Stillwater Goods Studio Journal" / "A selection of curated articles inspired by culture, art, nature and science." / "Overview" / "Brand Origins" / "Hair Masterclass" / "Life & Style" / "Ingredients" | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Load appear (§8A baris 1, BELUM): tidak ada fade yang tertangkap dalam dua keadaan; terminal: `hero-Loader` 0× di HTML (loader tidak ada di homepage ini), `FadeIn .3s ease` hanya gambar fallback — tidak dibangun sebagai animasi.
- Carousel produk (§8A baris 2, BELUM): tidak ada pergantian slide yang tertangkap; terminal: keen-slider tanpa transition-duration (geser digerakkan JS), `vendor-keen-slider.css` 404. Kartu dibangun statis.
- Hover underline "Journal" (§8A baris 3, BELUM): underline terlihat muncul saat hover; terminal-only: underline geser masuk 0,4 detik ease-in-out — jangan isi §8A. Build hanya underline hover tanpa durasi terukur.
- Hover "Shop Now" (§8A baris 4, BELUM): tidak ada perubahan terlihat; terminal-only: sweep overlay hitam 0,5 detik — jangan isi §8A.
- Header sticky (§8A baris 5, BELUM): header tetap di atas tanpa gerakan menurut observasi; terminal: kandidat (ragu) — CSS menyembunyikan header saat scroll ke bawah (transform 0,3 detik), bertentangan dengan observasi. Dibangun sebagai header sticky tanpa gerakan; §8A tetap "tidak tercatat".
- Strip cookie kecil hitam bawah (§12): hanya terlihat di 2 load pertama, tidak menutupi konten utama — TIDAK DIBANGUN, teksnya hanya dicatat di spesifikasi §12.
- Review Trustpilot terpotong (§12): "I have only used the shampoo and [terpotong]" dan "Although this was a gift for my mum and [terpotong]" terpotong di tepi screenshot — tidak dilengkapi; di build hanya bagian terlihat yang ditulis.
- Foto hero, foto about, foto produk, foto artikel Journal: diganti label placeholder [GAMBAR …].
- Stand-in §11: TIDAK ADA (0 Terverifikasi).
