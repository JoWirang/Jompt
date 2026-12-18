# Laporan Beda — Commonplace Works (replika vs situs asli)

- **URL:** https://commonplaceworks.example
- **JENIS SITUS:** Company profile / studio arsitektur dan desain interior
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-11-siteinspire (laporan-inspeksi-batch-11.md) + replika-maximalestudio-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Studio sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Grid proyek | Foto arsitektur besar tiap proyek (interior dinding putih, kayu hangat, batu, halaman, atap genteng merah, kolam renang, ruangan ubin) | Blok placeholder berwarna deskriptif tiap proyek; beberapa tampil sebagai celah putih / placeholder abu-abu seperti saat capture (gambar masih pending) — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Footer | Foto besar lanskap blur saat sunset / sunrise (langit pucat, bukit lembut) + wordmark raksasa "Commonplace Works" | Blok placeholder gradient pucat + wordmark raksasa "Commonplace Works" biru-abu sangat pucat — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Studio | Body | Foto co-founders Cristina Garau dan Pablo Delgado | Blok placeholder — persis seperti saat capture (foto masih pending, tidak terlihat) | Cek foto di situs asli bila termuat | Medium |
| 4 | Homepage, Studio | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage, Studio | Intro, grid, header, Studio | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Semua | Semua | Homepage + Studio sebagai halaman terpisah (URL berbeda) | Satu file index.html; Studio sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Studio | Body, Methodology | Kalimat terakhir body dan paragraf Methodology yang lengkap | Hanya awal yang terbaca yang ditampilkan; ujung yang terpotong di ekstraksi tidak dilengkapi (BELUM TERAMATI) | Baca ujung teks di situs asli dan tambahkan | Medium |
| 8 | Semua | Header | Halaman "Projects", "News", "Contact", "Press", "Jobs" | Tidak ada (tidak dibuka saat observasi) | Buka halaman di situs asli dan tambahkan | Low |
| 9 | Homepage | Header, footer | Tujuan tautan "Instagram", "Linkedin", "Privacy Policy", "Legal Advice" dan kontrol "EN" / "ES" | Tautan terlihat; tidak berfungsi di build (TIDAK diklik — BELUM TERAMATI) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: wordmark "Commonplace Works" serif blackletter huruf kecil; nav "Studio,", "Projects,", "News,", "Contact" (dengan koma di akhir tiap label); info "Architecture and interior design studio", "C/ Vallehermoso 94, 28003 Madrid", "+34 911 530 314", "EN", "ES", "Instagram", "Linkedin", "Privacy Policy", "Legal Advice", "© 2026 Commonplace Works".
- Pernyataan intro: verbatim penuh dengan tautan inline "Studio", "Projects", "News", "Contact" bergaris bawah.
- Grid proyek: 15 proyek dengan caption (judul, tipe, lokasi) urutan persis, termasuk "Casa CG" — "Garós" — "Residental" [sic]; hitung "15".
- Footer: foto lanskap + wordmark raksasa "Commonplace Works" biru-abu sangat pucat; header berganti gelap ke terang saat scroll ke footer; teks footer mengulang info studio.
- Halaman Studio: header hitam + sub-nav "About, Press, Jobs"; heading utama verbatim; 3 paragraf body verbatim + kalimat terakhir yang terpotong; caption "Commonplace Works's co-founders Cristina Garau and Pablo Delgado. Captured by David Zarzoso" dan "Commonplace Works's Office"; Methodology (heading + "Process-Driven", "Intentional", "Precise", "Sensitive" + awal paragraf); footer Studio.
- Animasi §8A: fade-in intro/header, fade/slide gambar proyek, flip header gelap→terang, fade-in teks Studio — diterapkan; foto yang masih pending — tidak ditebak.
- Tidak ada harga di situs mana pun — tidak dibuatkan; tidak ada banner cookie — tidak dibuatkan.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Foto co-founders di halaman Studio (masih pending saat capture).
- Beberapa gambar proyek grid sebagai gambar (tampil celah putih / placeholder abu-abu saat pending).
- Ujung kalimat terakhir body Studio dan ujung keempat paragraf Methodology.
- Isi halaman "Projects", "News", "Contact", "Press", dan "Jobs".
- Tujuan tautan "Instagram", "Linkedin", "Privacy Policy", "Legal Advice", dan kontrol "EN" / "ES".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
