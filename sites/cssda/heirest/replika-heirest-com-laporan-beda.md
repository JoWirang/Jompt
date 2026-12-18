# Laporan Beda — Arunika

- **URL:** https://arunika.example
- **JENIS SITUS:** Toko online fine jewellery / e-commerce (bahasa Inggris)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-17-cssda + file spesifikasi replika
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Popup | Popup "Win Your Wishlist" muncul di load pertama saja; di load kedua tidak muncul lagi | Tampil saat file dimuat; tombol "SIGN UP" / "NO, THANKS" menutupnya | Di build popup muncul di setiap load file (satu file statis tidak membedakan load pertama/kedua) | Low |
| 2 | Homepage | Header | Bar pengumuman burgundy menghilang saat scroll, header putih tetap | JS menyembunyikan bar pengumuman saat scrollY > 120 | Tidak ada | — |
| 3 | Homepage | Header | Pemilih mata uang "USD ▾" berlabel "Translation missing: en.localization.currency_label" (bug situs yang terlihat) | "USD ▾" + label bug ditampilkan sebagai teks kecil | Tidak ada — bug disalin persis, jangan diperbaiki | — |
| 4 | Homepage | Teaser | Teaser newsletter persisten kanan atas di tampilan scroll: "KEEP UP TO DATE WITH ALL THINGS Arunika — SUBSCRIBE NOW" + "Close" ("Translation missing: en.accessibility.close") | Muncul setelah scrollY > 400; "Close" menutupnya | "Close" tidak diklik di observasi — di build menutup teaser agar halaman bisa dipakai | Low |
| 5 | Homepage | Hero | Foto lebar penuh (wanita berkemeja putih di meja kayu, surat "Dear Arunika, thank you for my ring…", vas, wadah batu hitam, piring buah hijau) | Blok placeholder tan dengan wordmark Arunika + deskripsi foto | Foto asli tidak bisa disalin mentah | Medium |
| 6 | Homepage | AUTHOR THE FEED | Kartu produk dengan foto cincin/kalung/anting pada model dan di latar putih | Blok placeholder dengan label produk + harga | Foto asli tidak bisa disalin mentah | Medium |
| 7 | Homepage | THE Arunika STANDARD | Teks + 4 blok standar ("01 \| Honest Prices" dst.) + "OUR STANDARDS" / "SHOP ALL RINGS" | Teks dan 4 blok disalin lengkap | Tidak ada | — |
| 8 | Homepage | SHOP BY CATEGORY | Grid 6 tile kategori dengan foto perhiasan | Blok linen dengan nama kategori | Foto asli tidak bisa disalin mentah | Medium |
| 9 | Homepage | Strip grup | Grup bernomor GROUP 13–18, termasuk typo "BEZEL GRADUATED TENNIS NECKALCE" | Disalin persis termasuk "NECKALCE" | Tidak ada — jangan diperbaiki | — |
| 10 | Homepage | Band gelap | Model bergaun gelap di latar gelap + "Fine jewellery, authored by you." + "SHOP ALL" | Blok dimgrey + teks + tombol | Foto asli tidak bisa disalin mentah | Medium |
| 11 | Homepage | Marquee | Strip "CLARITY AND TRANSPARENCY…" bergerak (4 frasa diulang) | Animasi CSS scroll (marquee) | Durasi animasi di build adalah placeholder (tidak tercatat) | Low |
| 12 | Homepage | REVIEWS | Kartu review + kontrol ">" (perpindahan tidak teramati) | Kartu review ROSALIND + ">" statis | Tidak ada — perpindahan tidak teramati, jadi tidak diimplementasikan | Low |
| 13 | Homepage | THE JOURNAL | 3 kartu artikel dengan foto | Blok placeholder dengan deskripsi foto | Foto asli tidak bisa disalin mentah | Medium |
| 14 | Homepage | BESPOKE | Gambar gelap kotak cincin beludru biru / cincin | Blok midnightblue dengan deskripsi | Foto asli tidak bisa disalin mentah | Medium |
| 15 | Homepage | SHOP THE LOOK | 4 cincin TOI ET MOI (foto cincin berlian di latar putih) | Blok placeholder dengan label | Foto asli tidak bisa disalin mentah | Medium |
| 16 | Homepage | Footer | Footer dari TEKS HALAMAN (scroll visual tidak sampai ke paling bawah) + jam live ("08:09:06 AM" / "08:09:18 AM") | Footer dari teks halaman + jam live JS yang berubah tiap detik | Tidak ada — sumber footer dicatat di spek | — |
| 17 | Halaman Our Story | Foto | Foto besar wanita tua berambut abu-abu perak, tangan penuh cincin, pakaian bertrim bulu gelap | Blok placeholder dengan deskripsi foto | Foto asli tidak bisa disalin mentah | Medium |
| 18 | Halaman Our Story | Isi | 4 paragraf isi + "Our Values" (4 nilai) | Disalin lengkap verbatim | Tidak ada | — |
| 19 | Semua halaman | Warna & font | Warna dan font asli | Nama warna CSS deskriptif + keluarga generik (serif untuk heading, sans-serif untuk label/tombol) | Tidak ada — hex dan nama font tidak dipublikasikan | — |

## Batasan yang jujur

- Foto (hero, kartu produk, tile kategori, band gelap, jurnal, bespoke, foto Our Story) diganti blok placeholder berwarna deskriptif — foto berhak cipta tidak disalin mentah; replika ini untuk belajar.
- Footer diambil dari teks halaman — scroll visual tidak sampai ke paling bawah di screenshot (seksi sticky tinggi); jangan dilengkapi dari tebakan.
- Typo "BEZEL GRADUATED TENNIS NECKALCE" ("NECKALCE") disalin persis — jangan diperbaiki.
- Bug situs "Translation missing: en.localization.currency_label" dan "Translation missing: en.accessibility.close" disalin persis — jangan diperbaiki.
- Jam live di footer ("08:09:06 AM" / "08:09:18 AM") adalah jam yang berubah — tampilkan sebagai jam live, bukan baris tetap.
- Isi dropdown "SHOP" hanya terlihat di teks halaman; halaman "BESPOKE", "ENGAGEMENT", "OUR STANDARDS", halaman produk individual, "Journal", "FAQ" tidak dibuka — build tidak menebaknya.
- Perpindahan baris produk / review (kontrol ">") dan gerakan video hero: BELUM TERAMATI.
- Alur tombol "SHOP ALL" / "START YOUR BESPOKE JOURNEY" / "SUBSCRIBE", pemilih mata uang, teaser newsletter: BELUM TERAMATI (tidak diklik).
- TIDAK ADA cookie banner di situs ini — build tidak menambahkannya.
- Perilaku mobile / tablet: not verified.
