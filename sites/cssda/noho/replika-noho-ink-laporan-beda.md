# Laporan Beda — Kanso Objects Digital

- **URL:** https://kansoobjectsdigital.example
- **JENIS SITUS:** E-commerce furnitur (kursi) direct-to-consumer, Selandia Baru
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-18-cssda + replika-noho-ink-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Header | Header minimal: titik hitam / logo kecil + wordmark "Kanso Objects Digital" + nav (daftar nav lengkap TIDAK terbaca di ekstraksi) | Wordmark "Kanso Objects Digital" + catatan bahwa daftar nav lengkap tidak terbaca | Tidak ada — jangan karang nav lengkap | — |
| 2 | Homepage | Kursor | Kursor custom lingkaran hitam besar mengikuti mouse, label "Close", "Drag", "View photo" — menutupi teks di bawahnya | Lingkaran hitam mengikuti mouse dengan label yang berganti sesuai elemen | Tidak ada | — |
| 3 | Homepage | Hero | Kolase playful: kursi 3D hijau gelap besar (Kanso Objects Digital Move) tengah + foto kecil sekeliling (orang duduk, objek kuning, orang bergaun merah, ruangan pink, kursi bergaris hitam-putih); kedua load screenshot pertama putih kosong hanya titik hitam | Blok placeholder berwarna + teks; hero fade/scale masuk saat load | Foto asli tidak bisa disalin mentah; model 3D asli diganti blok placeholder | Medium |
| 4 | Homepage | Kanso Objects Digital Lighty | "From $329", "Pick a color", "Learn more" (mati ke "#none"), "Buy"; kutipan "He ain't heavy" + teks terpotong; review Josh L; "Why Lighty" 3 poin terpotong; "All purpose chair" terpotong | Semua disalin; "Learn more" mengarah ke https://kansoobjectsdigital.example (perilaku mati direplikasi) | Tidak ada — teks terpotong jangan dilengkapi | — |
| 5 | Homepage | Kanso Objects Digital Move | "From $450", "Pick a color", "Learn more" (mati ke "#none"), "Buy"; kutipan "Never sit still" + teks terpotong; review Michael M; "Why Move" 3 poin terpotong | Semua disalin; "Learn more" mengarah ke #none | Tidak ada | — |
| 6 | Homepage | Chairs that care | Teks lengkap + statistik "01 — 99% recycled nylon", "02 — 82% renewable electricity", "03 — 5-year warranty" + link "Make a order" (sic) | Semua disalin persis termasuk "Make a order" | Tidak ada — typo jangan diperbaiki | — |
| 7 | Homepage | People stories | 5 kartu testimoni (teks terpotong) + "View photo" tiap kartu | 5 kartu disalin; "View photo" tidak melakukan apa-apa | Foto testimoni tidak dibuka saat observasi | Low |
| 8 | Homepage | Kuis | "What's your main reason for purchasing a chair?" + 4 opsi radio + "Next 1/4" (tidak diisi) | Radio + "Next 1/4" tidak melakukan apa-apa | Langkah kuis berikutnya BELUM TERAMATI | — |
| 9 | Homepage | A few words about us | Kent Parker + Chris Bisman + teks terpotong | Semua disalin | Tidak ada | — |
| 10 | Homepage | Awards & Recognitions | Move 5 + Lighty 4 + Media 4 (yang sama dicantumkan lagi) | Semua disalin, termasuk pengulangan Media | Tidak ada | — |
| 11 | Homepage | Kanso Objects Digital stories | Carousel horizontal 5 artikel + "Read article"; klik "Read article" pertama ditolak sebagai "covered" (overlay kursor/carousel); klik judul kartu berhasil | Carousel scroll horizontal + tombol panah; judul "A Good-Goodbye" membuka panel slide-over | Artikel lain tidak dibuka saat observasi | — |
| 12 | Homepage | FAQ | Accordion 7 Q&A, jawaban terlihat di ekstraksi (termasuk typo "Yes, the Kanso Objects Digital Chairs comes with...") | Accordion berfungsi; jawaban disalin persis | Interaksi buka/tutup asli tidak diuji klik di observasi — di build accordion bisa dibuka | Low |
| 13 | Homepage | Instagram | 3 post dengan waktu relatif | 3 post disalin | Tidak ada | — |
| 14 | Homepage | Newsletter | Placeholder "Enter your email adres" (sic) + "Subscribe to our news" (tidak diisi) | Placeholder disalin persis; submit tidak mengirim apa-apa | Tidak ada — typo jangan diperbaiki | — |
| 15 | Homepage | Footer | "hello@kansoobjectsdigital.example", "(US): +1 (720) 738-4447", "About/Price/Blog/FAQ", sosial, "Back to top", "happymodern", "Privacy Policy", "Terms of Service", "Designed by Eugene More"; TIDAK ADA tahun copyright | Semua disalin; tanpa tahun copyright | Tidak ada — jangan tambahkan tahun | — |
| 16 | Artikel blog | A Good-Goodbye | Panel slide-over sisi kanan di atas homepage (bukan halaman baru penuh), panah "←"/"→" + "×"; foto pria membawa kursi Lighty; teks lengkap; teks terpotong di tepi kanan viewport; homepage di belakang redup; satu gambar "unavailable — loading or decoding failed" | Panel slide-over kanan + overlay redup + tombol tutup; teks disalin; gambar gagal dimuat tidak ditampilkan | Panah "←"/"→" panel tidak berfungsi di build (artikel sebelum/sesudah tidak teramati) | Low |
| 17 | Semua halaman | Warna & font | Latar putih/krem + abu-abu pucat, teks hitam, kartu tan/beige, kursi hijau gelap, foto warna-warni; heading sans-serif bold membulat | Nama warna CSS deskriptif + keluarga generik (sans-serif) | Tidak ada — hex dan nama font tidak dipublikasikan | — |

## Batasan yang jujur

- Foto (kolase hero, foto testimoni, foto artikel, post Instagram) dan model kursi 3D diganti blok placeholder berwarna deskriptif — aset berhak cipta tidak disalin mentah; replika ini untuk belajar.
- Banyak akhir paragraf terpotong di ekstraksi teks browser dan tepi kanan panel blog memotong ujung baris — build tidak melengkapinya.
- Daftar nav header lengkap TIDAK terbaca di ekstraksi — build tidak mengarang nav lengkap.
- Satu gambar di panel blog "unavailable — loading or decoding failed" — gambar itu BELUM TERAMATI.
- Link "Learn more" Lighty dan Move mati ke "#none" di situs asli — perilaku mati ini direplikasi, bukan "diperbaiki".
- Alur "Buy", kuis ("Next 1/4"), "View photo", newsletter, link footer, panah panel "←"/"→": BELUM TERAMATI (tidak diklik/diisi).
- Toko AS tutup 15 Mei 2025 menurut artikel "A Good-Goodbye" di situsnya sendiri — dicatat apa adanya.
- Durasi/easing semua animasi: tidak tercatat; durasi di build adalah placeholder.
- Perilaku mobile / tablet: not verified.
