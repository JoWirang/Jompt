# Laporan Beda — Margin Journal 52 (replika vs situs asli)

- **URL:** https://marginjournal52.example
- **JENIS SITUS:** Company profile / studio desain produk (Industrial Design and Product Design)
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-11-siteinspire (laporan-inspeksi-batch-11.md) + replika-blond-cc-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Office sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto / video interior studio terang (orang bekerja, tanaman, kayu hangat) | Blok placeholder berwarna deskriptif (gradient hangat + wordmark "Margin Journal 52" kuning-hijau pucat) — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Grid proyek | Foto proyek besar tiap kartu | Blok placeholder berwarna deskriptif tiap kartu — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Grid proyek | Banyak kartu proyek dengan caption "Margin Journal 52 · ..." | Hanya 6 caption yang terbaca yang ditampilkan; kartu lain memakai placeholder tanpa caption karangan (caption lain BELUM TERAMATI) | Baca caption lain di situs asli dan tambahkan | Medium |
| 4 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage, Office | Grid proyek, pernyataan, hero Office | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Homepage | Banner cookie | Banner cookie muncul di load pertama (teks lengkap + tombol "Reject all", "Settings", "Accept all") | Banner TIDAK ditampilkan (sudah ditolak saat observasi — elemen sekali muncul) | Tidak perlu — sesuai keputusan observasi | Low |
| 7 | Homepage | "Let's talk", "Go to top" | Tautan / kontrol dengan tujuan dan perilaku | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan dan perilaku di situs asli | Low |
| 8 | Semua | Semua | Homepage + Office sebagai halaman terpisah (URL berbeda) | Satu file index.html; Office sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Office | Body, "Our process" | Baris body panjang dan deskripsi langkah proses yang lengkap | Hanya kalimat yang terbaca yang ditampilkan; ujung yang terpotong di ekstraksi tidak dilengkapi (BELUM TERAMATI) | Baca ujung teks di situs asli dan tambahkan | Medium |
| 10 | Semua | Header | Halaman "News" dan "Contact" | Tidak ada (tidak dibuka saat observasi) | Buka halaman di situs asli dan tambahkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Nav atas: "Margin Journal 52", "Office", "News", "Contact"; kontrol "Go to top".
- Hero: wordmark raksasa "Margin Journal 52" kuning-hijau pucat, sans-serif berat membulat huruf kecil; tanpa headline kalimat.
- Grid proyek: dua kolom; 6 caption terbaca persis ("Margin Journal 52 · Smart Insulin Pen", "Margin Journal 52 · Tassimo", "Margin Journal 52 · The EdgeSlick", "Margin Journal 52 · Margin Journal 52 Laboratories", "Margin Journal 52 · Gillette Labs", "Margin Journal 52 · Function Health").
- Daftar klien: 25 nama dengan urutan persis.
- Pernyataan penutup: 8 baris verbatim + "Let's talk".
- Footer: "Margin Journal 52", "London, UK", "London", "Studio", "Work", "hello@marginjournal52.example", "Instagram", "LinkedIn", "Privacy Policy", "Terms and Conditions", "© 2026 Margin Journal 52", nav "Office", "News", "Contact".
- Halaman Office: 3 paragraf intro verbatim; "Our process" 4 langkah dengan kalimat pertama persis; footer yang sama.
- Animasi §8A: kartu fade/slide saat scroll, pernyataan baris demi baris, fade-in hero Office — diterapkan; video hero dan "Go to top" — tidak ditebak.
- Tidak ada harga di situs mana pun — tidak dibuatkan.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Judul proyek di grid selain 6 caption yang terbaca.
- Ujung baris body panjang halaman Office dan deskripsi langkah "Our process".
- Apakah hero homepage foto diam atau video bergerak pelan.
- Tujuan tautan "Let's talk" dan perilaku "Go to top".
- Isi halaman "News" dan "Contact".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
