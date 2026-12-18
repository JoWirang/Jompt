# Laporan Beda — Oakhaven Studio Plus (replika vs situs asli)

- **URL:** https://oakhavenstudioplus.example
- **JENIS SITUS:** Portfolio / company profile (Creative director, Montréal)
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-11-siteinspire (laporan-inspeksi-batch-11.md) + replika-fredericlord-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Information sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Index | Gambar preview kecil di kanan baris saat hover (mis. lampu untuk Luminaire Authentik, poster untuk Mtl you're so fly, storefront untuk Bélanger) | Blok placeholder kecil berwarna deskriptif di kanan baris saat hover — gambar asli tidak disalin | Ganti placeholder dengan gambar preview asli bila tersedia | Medium |
| 2 | Information | Profile | Foto portrait "Portrait of Oakhaven Studio Plus" | Blok placeholder olive gelap — persis seperti saat capture (foto masih loading, tidak terlihat) | Cek portrait di situs asli bila termuat | Medium |
| 3 | Homepage, Information | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage, Information | Index, jam | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Header, footer | Dialog "Message Fred" dan "Let's make it make sense." | Tombol terlihat; dialog tidak ada (TIDAK dibuka — BELUM TERAMATI) | Buka dialog di situs asli dan tambahkan | Medium |
| 6 | Information | Contact | Dialog "Talk to me about your project" | Tombol terlihat; dialog tidak ada (TIDAK dibuka — BELUM TERAMATI) | Buka dialog di situs asli dan tambahkan | Medium |
| 7 | Homepage | Header | Jam live "MTL" yang berdetak | Jam ditulis statis "22:28" sesuai capture terakhir (jam aslinya berjalan) | Buat jam berjalan bila replika mengharuskan live | Low |
| 8 | Semua | Semua | Homepage + Information sebagai halaman terpisah (URL berbeda) | Satu file index.html; Information sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Semua | Index | 50 halaman proyek individual | Tidak ada (tidak dibuka saat observasi) | Buka halaman proyek di situs asli dan tambahkan | Low |
| 10 | Homepage | Header | Perilaku tautan bahasa "EN" / "FR" | Tautan terlihat; tidak berfungsi di build (TIDAK diklik — BELUM TERAMATI) | Cek perilaku bahasa di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: titik merah kecil + "Fred Oakhaven Studio Plus"; "Business, Design & Technology"; nav "Index" dan "Information"; "MTL" + jam.
- Intro: teks verbatim penuh; "Business, Design & Technology"; tautan "Index" / "Information"; tombol "Message Fred".
- Index: 50 proyek bernomor 001–050 dengan nama dan tahun persis, urutan persis; hover menampilkan preview kecil di kanan baris.
- Approach: 3 paragraf verbatim penuh.
- Footer: "Thanks for scrolling by.", "Let's make it make sense.", "2026 © Oakhaven Studio Plus", "All rights reserved.", "EN", "FR", tautan "Index" / "Information", tombol "Message Fred".
- Halaman Information: Profile (3 paragraf verbatim); Capabilities (3 kolom, 14 item); Past Clients (51 nama, urutan alfabetis); Recognition (14 baris); Speaking & Juries (4 baris); Contact ("Talk to me about your project", "hello@oakhavenstudioplus.example", "LinkedIn", "Instagram", "Montréal, QC, Canada").
- Animasi §8A: preview hover dan jam MTL berdetak — diterapkan (jam sebagai nilai statis capture terakhir); dialog dan reveal Approach — tidak ditebak.
- Tidak ada harga di situs mana pun — tidak dibuatkan; tidak ada banner cookie — tidak dibuatkan.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Foto portrait "Portrait of Oakhaven Studio Plus" (masih loading saat capture).
- Isi dialog "Message Fred", "Let's make it make sense.", dan "Talk to me about your project".
- Isi halaman proyek individual (50 tautan Index).
- Perilaku tautan bahasa "EN" / "FR".
- Animasi reveal section Approach saat scroll.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
