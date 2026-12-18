# Laporan Beda — Kopi Senja Group

- **URL:** https://kopisenjagroup.example
- **JENIS SITUS:** E-commerce / edukasi suplemen tiroid (pre-order)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-18-cssda + replika-duyucare-dops-agency-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Render 3D toples suplemen melayang (label krem/beige, aksen oranye) + bentuk soft-focus besar; animasi intro (halaman mulai hampir seluruhnya putih, teks bergeser/masuk terpotong di bawah) | Blok toples placeholder dengan animasi float CSS + fade/slide-in teks | Render 3D asli tidak disalin mentah | Medium |
| 2 | Homepage | Hero counter | Counter "%" besar dengan digit bergulir (1, 2, 8, 9, 0, dst.); nilai yang diekstrak masih "0" saat capture — angka akhir TIDAK terbaca | Counter menggulir digit 1/2/8/9/0 berulang + catatan angka akhir tidak terbaca | Tidak ada — jangan karang angka akhir | — |
| 3 | Homepage | You are not alone | 6 kartu statistik, masing-masing dengan counter "0" di ekstraksi; kartu "20%" dan "100%" saling bertentangan | 6 kartu disalin apa adanya, termasuk kontradiksi 20% vs 100% + catatan | Tidak ada — kontradiksi dicatat kedua sisi | — |
| 4 | Homepage | THYROID HERO® | Teks intro + 13 bahan + "THE SCIENCE BEHIND THYROID HERO®" | Teks + 13 bahan disalin | Tidak ada | — |
| 5 | Homepage | Our Story | Cerita founder Raluca (34 tahun, hypothyroidism 18 tahun sejak usia 16) + "Get to know us" | Semua teks disalin | Tidak ada | — |
| 6 | Homepage | Our formula | 3 pertanyaan + carousel "1 / 5"–"5 / 5" (Iodine, Selenium, Zinc, Vitamin B12, Ashwagandha) | 3 pertanyaan + carousel berfungsi dengan 5 kartu disalin | Tidak ada | — |
| 7 | Homepage | Reviews | 6 review (Mara, Dana, Sofia, Denisa, Alexandra, Elena) | 6 review disalin | Tidak ada | — |
| 8 | Homepage | How we can help you | Heading muncul dua kali di ekstraksi; teks + "Pre-order Thyroid Hero®" + newsletter | Teks disalin; heading ditulis sekali + catatan duplikasi di spek | Tidak ada | — |
| 9 | Homepage | FAQ | Accordion 11 pertanyaan, tertutup default; JAWABAN TIDAK DIBUKA selama observasi | Accordion berfungsi; jawaban menampilkan catatan "not opened — not invented" | Tidak ada — jangan karang jawaban | — |
| 10 | Homepage | HELPING YOU | "Feel better, consistently." + teks terpotong "Subscribing to Kopi Senja Group ensures y[ou]..." + "Subscribe Now" / "Contact Us" | Teks terpotong disalin persis | Tidak ada — jangan dilengkapi | — |
| 11 | Homepage | Footer | Logo "Kopi Senja Group", "Follow us on Instagram" + 3 gambar "inst_gallery", teks Contact Us, 8 link, "© 2026 Kopi Senja Group Limited. All rights Reserved." (sic); tanpa alamat/telepon/email | Semua disalin; galeri diganti 3 blok placeholder | Gambar galeri tidak dideskripsikan di laporan | Low |
| 12 | Science | Hero | Bentuk abstrak 3D biru-abu lembut raksasa + kata "Science" putih besar sebagian terpotong + H1 + tombol "SCROLL" | Blok hero biru-abu + "Science" + H1 + tombol SCROLL (scroll ke seksi Impact) | Bentuk 3D asli disederhanakan | Low |
| 13 | Science | Impact accordion | Accordion 10 item tertutup; hanya baris pertama tiap item yang terlihat; jawaban tidak dibuka | Accordion berfungsi; tiap item menampilkan baris pertama + catatan jawaban tidak dibuka | Tidak ada — jangan karang jawaban | — |
| 14 | Science | How we approach thyroid care | Carousel 5 kartu dengan teks lengkap (termasuk typo "filing nutrient gaps" dan "250 billion tonnes") | Carousel berfungsi; 5 teks disalin lengkap | Tidak ada — typo jangan diperbaiki | — |
| 15 | Science | Why filling nutrient gaps | Poin "[01]"–"[04]" terpotong di ekstraksi | Poin disalin persis dengan potongan | Tidak ada — jangan dilengkapi | — |
| 16 | Science | Our process | Intro + 5 langkah ("Step 1: Research" s/d "Step 5: Laboratory Testing") + 3 prinsip | Semua disalin | Tidak ada | — |
| 17 | Science | THE SCIENCE BEHIND THYROID HERO | Carousel 13 bahan (nama + baris pertama, terpotong) | Carousel berfungsi; 13 bahan disalin | Tidak ada | — |
| 18 | Science | Our Scientific Community | Intro + 3 orang (Hannah Brown, Dr. Rajna Golubic, Dr. Melissa Wickremasinghe + afiliasi) | Semua disalin | Tidak ada | — |
| 19 | Semua halaman | Harga | TIDAK ADA harga di homepage atau halaman Science — hanya tombol "Pre-order Thyroid Hero®" (tidak ada Buy/Checkout yang diklik) | Tidak ada harga di build; tombol Pre-order tidak melakukan apa-apa | Tidak ada | — |
| 20 | Semua halaman | Warna & font | Latar putih, teks hitam, tombol pill hijau gelap/hitam, bentuk biru-abu lembut, aksen oranye, latar seksi hijau/biru pucat; heading sans-serif bold membulat | Nama warna CSS deskriptif + keluarga generik (sans-serif) | Tidak ada — hex dan nama font tidak dipublikasikan | — |

## Batasan yang jujur

- Render 3D toples dan bentuk abstrak 3D diganti blok placeholder berwarna — aset berhak cipta tidak disalin mentah; replika ini untuk belajar.
- Angka akhir counter "%" hero dan counter tiap kartu statistik BELUM TERAMATI (nilai yang diekstrak masih "0") — build tidak mengarang angkanya.
- Jawaban FAQ homepage (11 pertanyaan) dan jawaban accordion Science (10 item) TIDAK DIBUKA selama observasi — build tidak mengarang jawabannya.
- Beberapa paragraf panjang terpotong di ekstraksi — build tidak melengkapinya.
- Kontradiksi "20%" vs "100%" populasi terdampak dicatat kedua sisi, tidak diselesaikan.
- Halaman "Our Story", "Community", "Contact Us", "Privacy Policy", "Terms & Conditions", "Cookie Policy" tidak dibuka — build tidak menebaknya.
- Tidak ada harga di situs asli — build tidak menambah harga.
- Durasi/easing animasi: intro hero terukur dari inspeksi terminal (500ms, lihat §8A baris 1); durasi lainnya tidak tercatat; durasi di build adalah placeholder.
- Perilaku mobile / tablet: not verified.
