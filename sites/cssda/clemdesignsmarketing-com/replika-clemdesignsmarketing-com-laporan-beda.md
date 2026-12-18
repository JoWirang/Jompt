# Laporan Beda — Fieldnotes House (gabungan No. 961)

Perbandingan antara situs asli (laporan inspeksi batch 153) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Marquee layanan | Strip teal bergeser ke kiri antar screenshot di posisi scroll sama ("Paid Advertising" keluar tepi kiri, "Media Planning & Buying" masuk ke tepi kiri) | Marquee dengan nilai TERUKUR terminal: geser −50% dalam 20 detik, ease none (linear), loop tak berhingga, play saat masuk viewport / pause saat keluar, fade-in strip 0,4 detik stagger 0,1 detik + §11 | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Thumbnail video hero | "Fieldnotes House Designs 3rd2016 - Services" dengan tombol play; video tidak diputar | Dibangun sebagai placeholder video statis ("Video placeholder — Fieldnotes House Designs 3rd2016 - Services") + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Carousel testimoni | Kartu testimoni + panah atas/bawah; tidak diklik, kutipan yang sama tetap terlihat | Dibangun statis: satu kutipan Jennifer Skerritt + panah atas/bawah tanpa fungsi geser + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover tombol footer | "BOOK A FREE 2 HOUR CONSULTATION" dan "CONTACT US" — tidak ada gerak yang jelas teramati | Dibangun tanpa efek gerak saat hover + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Expand "Read more" About Us | Klik memperluas teks di tempat (pertukaran instan); paragraf yang diperluas terpotong di screenshot | "Read more" dibangun sebagai teks statis — TIDAK mengembang, teks terpotong TIDAK dilengkapi + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Header sticky | Bar navigasi tetap di atas saat scroll | Header dibangun sticky + §11 | Tidak — §8A r6 BELUM |
| 7 | Homepage | Typo "avaiable." | "He is conscientious, helpful and very avaiable." (Jennifer Skerritt) | Dibangun verbatim "avaiable." + §11 — TIDAK diperbaiki | Tidak |
| 8 | Homepage | Nav anchor | "Home", "About You", "Works", "Testimonials", "Awards", "Contact us" = anchor ke section halaman yang sama | Nav dibangun sebagai anchor ke section, BUKAN view + §11 | Tidak |
| 9 | Homepage | "Read More" In the media | Membuka artikel eksternal campaignbrief.com di tab baru | Hanya tautan ke URL eksternal yang teramati yang dibangun; isi artikel TIDAK dibangun + §11 | Tidak |
| 10 | Homepage | Work | "Work", "Click on image previews to view live website" — preview mengarah ke situs live eksternal | Dibangun apa adanya dengan placeholder [GAMBAR]; situs live eksternal TIDAK dibangun + §11 | Tidak |
| 11 | Homepage | Awards | "Special Kudo Award", "Site of the Day", "Ultra Music Demo" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer / kontak | "Let's bring your vision to life", "BOOK A FREE 2 HOUR CONSULTATION", "CONTACT US", "0421 867 212", "hello@fieldnoteshouse.example", "9am - 5pm", "Level 1/41-43 Stewart St,", "Richmond VIC 3121", "LinkedIn", "Facebook" | Dibangun apa adanya | Tidak |
| 13 | — | Halaman kedua | TIDAK ADA halaman internal kedua yang ditemukan | Tidak ada view kedua yang dibangun + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Marquee (§8A r1, Terverifikasi): durasi TERUKUR dari terminal (20 detik, −50%, ease none, loop tak berhingga, play/pause viewport, fade-in 0,4 detik stagger 0,1 detik) — BUKAN stand-in; build memakai nilai itu + §11.
- Thumbnail video (§8A r2, BELUM): video tidak diputar — dibangun placeholder statis, bukan video.
- Carousel testimoni (§8A r3, BELUM): tidak diklik saat observasi — dibangun statis; `speed:300` di bundle Swiper adalah default library, BUKAN konfigurasi situs, jadi tidak dipakai sebagai durasi.
- Hover tombol footer (§8A r4, BELUM): tidak ada gerak teramati — dibangun tanpa efek gerak.
- Expand "Read more" (§8A r5, BELUM): paragraf yang diperluas terpotong di screenshot — TIDAK dilengkapi; build tidak mengembang.
- Header sticky (§8A r6, BELUM): sticky/fixed — dibangun sticky; 1× `sticky` di CSS terminal dicatat tanpa pemetaan durasi.
- Typo "avaiable." (§11): dibangun verbatim, TIDAK diperbaiki.
- Artikel eksternal campaignbrief.com (§9/§11): didokumentasikan saja, TIDAK dibangun.
- Tidak ada cookie banner, strip, atau modal di homepage; tidak ada tautan privacy yang terlihat di screenshot.
- Stand-in: TIDAK ADA — tidak ada nilai simulasi yang dipakai di build; satu-satunya durasi di build adalah nilai marquee yang terukur dari terminal.
