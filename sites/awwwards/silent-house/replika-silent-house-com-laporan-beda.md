# Laporan Beda — Broadsheet (gabungan No. 706)

Perbandingan antara situs asli (laporan inspeksi batch 102) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video hero | Frame video berubah — lighting panggung, close-up, asap hijau, kembang api, gradient oranye-merah-biru | Placeholder video gelap dengan label frame deskriptif yang berganti tiap 12 detik (stand-in §11) | Tidak — §8A r1 Terverifikasi, durasi "tidak tercatat" (mekanisme terpetakan terminal, BUKAN fill); siklus 12 detik stand-in |
| 2 | Homepage | Carousel karya | Slide berganti, tertangkap "1/4" → "2/4" → "3/4" → "4/4" | Carousel 4 karya teramati, berganti tiap 8 detik/slide (stand-in §11) + tombol prev/next | Tidak — §8A r2 Terverifikasi, durasi "tidak tercatat" (Slider tanpa autoplay terpetakan terminal, BUKAN fill); interval 8 detik stand-in |
| 3 | Homepage | Dropdown "Work" | Panel muncul instant, "Work" bergaris bawah; "Concert Tours" "Streaming" "Residencies" "Feature Films" "Sports Entertainment" "Festivals" "Broadcast" "↳ All Work" | Dropdown tampil instant saat hover, tanpa slide/fade | Tidak — §8A r3 BELUM |
| 4 | Homepage | "Browse all work" | Tidak ada perubahan yang terlihat saat hover 2× | Tanpa efek hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Loading | Blank putih sebentar saat load pertama dan reload | Tidak dibangun sebagai animasi loading | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hero | "Three unique companies under one roof, creating experiences you'll never forget." / "Browse all work" / "Play Reel" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Divisi 1 Studios | "1" "Studios" "We collaborate with artists and brands to redefine the visual experience. ↳ Learn More" "Ashby Vale — Championship Halftime Show" "Studios" | Dibangun apa adanya; foto diganti label placeholder [GAMBAR — …] | Tidak |
| 8 | Homepage | Divisi 2 Productions | "2" "Productions" "We develop and produce innovative programming across all film, streaming, broadcast & digital media. ↳ Learn More" "Streamly Premiere 2025" "Productions, Studios" | Dibangun apa adanya; foto diganti label placeholder [GAMBAR — …] | Tidak |
| 9 | Homepage | Divisi 3 Touring | "3" "Touring" "We deliver extraordinary live experiences to audiences across the globe. ↳ Learn More" "Marlow Brothers — Greetings from Your Hometown Tour" "Touring, Studios" | Dibangun apa adanya; foto diganti label placeholder [GAMBAR — …] | Tidak |
| 10 | Homepage | Press | "Press" "View all Press" + 3 item press (GENTRY, Chartline, Tumbling Rock) dengan "Read ↗" | Dibangun apa adanya | Tidak |
| 11 | Homepage | "Types of work" | Judul section + empat foto besar; label dan deskripsi di bawah foto tidak terbaca | Judul + 4 label placeholder [GAMBAR — …] saja; label/deskripsi tidak dibangun | Tidak — §12 |
| 12 | Homepage | Footer | "Have a project in mind? We're ready to collaborate." "hello@broadsheet.example" "Discover" "Work" "About" "Press" "Divisions" "Studios" "Productions" "Touring" | Dibangun apa adanya | Tidak |
| 13 | /about | Halaman kedua | "From our house to the world's stage." "Broadsheet is a global award-winning production company & design firm that operates as a hub for creative excellence." "Meet our team" "26" | Dibangun sebagai view kedua di file yang sama (klik "About"); nama tim tidak dibangun | Tidak — nama tim §12 |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (§8A baris 1, Terverifikasi, durasi "tidak tercatat"): video asli tidak bisa di-embed — build sebagai placeholder video dengan frame deskriptif berganti + §11. Siklus 12 detik adalah STAND-IN (preseden 610), BUKAN nilai terukur. Mekanisme terpetakan terminal (`<video loop muted playsinline>` + parallax scroll) tidak menghasilkan angka durasi — BUKAN fill.
- Carousel karya (§8A baris 2, Terverifikasi, durasi "tidak tercatat"): interval 8 detik/slide adalah STAND-IN (preseden 585), BUKAN nilai terukur. Mekanisme terpetakan terminal (Slider, tombol prev/next) tanpa konfigurasi autoplay — BUKAN fill.
- Strip cookie kecil di bawah — teksnya hanya di §12 spec, tidak dibangun, tidak ada kontrolnya yang diklik.
- Label dan deskripsi section "Types of work" — tidak terbaca di screenshot — tidak dikutip, tidak dibangun.
- Nama tim di halaman About — tidak terbaca di screenshot — tidak dikutip, tidak dibangun.
- Foto-foto asli — diganti label placeholder "[GAMBAR — …]" sesuai konvensi.
