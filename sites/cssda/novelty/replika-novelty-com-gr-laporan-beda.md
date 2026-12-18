# Laporan Beda — Northbound Systems (gabungan No. 1160)

Perbandingan antara situs asli (laporan inspeksi batch 192) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Slideshow hero (§8A r1) | Slide berubah dalam satu load: slide 1 → slide 2 → slide 4 → slide 1 | Dibangun sebagai slideshow 4 slide placeholder yang berganti tiap 6000 ms (tanpa transisi) + indikator 01–04 + §11 | Tidak — §8A r1 Terverifikasi (interval 6000 ms / 6 detik); transisi 300 ms adalah default Swiper, bukan durasi situs |
| 2 | Homepage | Headline hero | TIDAK terbaca di screenshot mana pun | TIDAK dibangun; hero foto saja tanpa headline + §11 | Tidak — teks page-data tidak dikutip; H1 "Luxury is in each detail" hanya dicatat di §12 |
| 3 | Homepage | Hover logo / "01" / "Scroll Down" (§8A r2) | Tidak ada perubahan warna, underline, slide, atau fade yang tertangkap mid-transition | Dibangun tanpa efek hover + §11 | Tidak — §8A r2 BELUM |
| 4 | Homepage | Pergantian testimoni (§8A r3) | Testimoni berbeda pada posisi scroll berbeda, tetapi tidak ada pergantian yang tertangkap pada satu viewport | Dibangun sebagai dua blok testimoni statis + §11 | Tidak — §8A r3 BELUM; terminal: testimonial Swiper delay 8000 ms, speed 200 ms (kandidat, status tetap BELUM) |
| 5 | Homepage | Reveal section saat scroll (§8A r4) | Konten muncul saat di-scroll ke dalam viewport; scroll-driven | Dibangun dalam keadaan settled/statis + §11 | Tidak — §8A r4 BELUM; scroll-driven |
| 6 | Homepage | Baris logo hotel (§8A r5) | Tidak ada pergerakan logo yang tertangkap dalam dua state screenshot | Dibangun sebagai baris statis + §11 | Tidak — §8A r5 BELUM |
| 7 | Homepage | Area putih besar saat loading (§8A r6) | Area putih besar muncul di beberapa screenshot saat section sedang loading/revealing; tidak ada fade yang tertangkap mid-transition | Section dibangun apa adanya (konten lengkap, settled) + §11 | Tidak — §8A r6 BELUM; bukan animasi berdurasi |
| 8 | Homepage | Header | "Northbound Systems" / "Unique Destination & Lifestyle Concepts" / tombol menu bundar | Dibangun verbatim + §11 | Tidak |
| 9 | Homepage | Intro + Services | "We create your perfect journey." / "What makes us different" / paragraf / "DISCOVER US" / "Our Services" / "Hotel & Villa Booking" / "Your Trip From A - Z" / "Customized Itinerary" / "Event planning" | Dibangun verbatim + §11 | Tidak |
| 10 | Homepage | Hotel collaborations | "HOTEL COLLABORATIONS" / paragraf / "DOMES" / "THE LUXURY COLLECTION" / "MYKONOS GRAND" / "MYKONOS RIVIERA" / "One&Only" / "PĀROCKS" | Dibangun verbatim sebagai baris nama logo + §11 | Tidak |
| 11 | Homepage | Destinations | "Our Destinations" / "Athens" / "Crete" / "Mykonos" / "Naxos" / "Paros" / "Santorini" / "Milos" / paragraf / "Discover our destinations" | Dibangun verbatim + §11 | Tidak |
| 12 | Homepage | Testimonials | "C STORIES FROM OUR CLIENTS" / 2 testimoni + "Catherine Crosslin" / "Bryn Frazier" | Dibangun verbatim (judul "C STORIES FROM OUR CLIENTS" apa adanya) + §11 | Tidak — pasangan nama–kutipan mengikuti urutan laporan; huruf awal judul terpotong di screenshot |
| 13 | Homepage | Exclusive events | "Exclusive Events" / "Memorable Events" / "Let your dreams take flight with Northbound Systems!" / "SEE ALL EVENTS" | Dibangun verbatim + §11 | Tidak |
| 14 | Homepage | Footer | "C CONTACT US" / "Please feel free to contact us with any questions about our services." / "CALL US +30 6986910249" / "EMAIL US hello@northboundsystems.example" / "DESTINATIONS" + daftar / "Licensed by the Greek Ministry of Tourism" / "(MHTE: 0725E60000029400)" / "© 2022 Northbound Systems. All rights reserved." / "Privacy Policy" / "Design & Development by" / "Ruler Digital Agency" | Dibangun verbatim + §11 | Tidak |
| 15 | Halaman kedua | Services (atas) | "SERVICES" / "Travel designers for the discerning travelers" / paragraf intro (terpotong di "And we") | Dibangun sebagai view kedua di file yang sama (dibuka lewat "Our Services") + §11 | Tidak — kelanjutan paragraf tidak diketahui |
| 16 | Homepage + halaman kedua | Strip cookie hitam kecil | "We use cookies to ensure that we give you the best experience on our website." + "Accept" / "Privacy policy" / "×" | TIDAK dibangun; teks hanya di §12 spesifikasi/prompt + §11 | Tidak — aturan cookie: teks §12 saja |
| 17 | Homepage | Video hero terpisah (terminal-only) | Terminal: `novelty-hero.mp4` durasi 32,60 detik, diputar sekali, tanpa loop | TIDAK dibangun + §11 | Tidak — terminal-only, BUKAN slideshow §8A r1 |

## Yang tidak bisa direplika (dan kenapa)

- Headline hero: TIDAK terbaca di screenshot mana pun — TIDAK dibangun; hero foto saja tanpa headline + §11. H1 "Luxury is in each detail" (HTML mentah) hanya dicatat di §12, tidak dikutip sebagai copy situs.
- Slideshow hero (r1, Terverifikasi): interval 6000 ms — dibangun berganti tiap 6000 ms tanpa transisi (transisi 300 ms adalah default Swiper, bukan durasi situs, jadi tidak diklaim di build); slide 3 dibangun sebagai placeholder tanpa deskripsi adegan karena adegannya tidak terdeskripsi di observasi + §11.
- Hover logo / "01" / "Scroll Down" (r2, BELUM): tidak ada perubahan terlihat — dibangun tanpa efek hover + §11.
- Pergantian testimoni (r3, BELUM): tidak tertangkap pada satu viewport — dibangun sebagai dua blok statis; terminal delay 8000 ms / speed 200 ms hanya kandidat + §11.
- Reveal section (r4, BELUM): scroll-driven — dibangun settled/statis + §11.
- Baris logo hotel (r5, BELUM): tidak ada pergerakan tertangkap — dibangun statis + §11.
- Area putih besar saat loading (r6, BELUM): bukan animasi berdurasi — section dibangun apa adanya + §11.
- Strip cookie hitam kecil: TIDAK dibangun; teks hanya di §12 + §11.
- Video hero terpisah `novelty-hero.mp4` (32,60 detik): terminal-only, bukan slideshow §8A r1 — tidak dibangun + §11.
- Judul "C STORIES FROM OUR CLIENTS" dan "C CONTACT US": huruf pertama terpotong di tepi kiri screenshot — dibangun verbatim apa adanya; huruf awal aslinya tidak ditebak + §11.
- Paragraf intro halaman Services terpotong di "And we" — kelanjutan tidak diketahui + §11.
- Tujuan klik tombol menu bundar, "DISCOVER US", "Discover our destinations", dan "SEE ALL EVENTS": BELUM TERAMATI (tidak diklik) — dibangun data-dead + §11.
