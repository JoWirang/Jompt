# Laporan Beda — Metrik 67 (replika vs situs asli)

- **URL:** https://metrik67.example
- **JENIS SITUS:** SaaS / Aplikasi kalender sosial untuk pelajar
- **Tanggal observasi:** 28 Nov 2026, ~18:24–18:25 Makkah (Env 2; Env 1 gagal blank putih 2×)
- **Sumber:** laporan inspeksi DPS batch-94-dps-mobbin (laporan-inspeksi-batch-94-dps.md, addendum Env 2) + replika-joinsaturn-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Updates sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs (Fabrik) | Warna memakai nama warna CSS deskriptif (ungu, lavender, biru, pink pastel — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero, section | Mockup ponsel asli (gambar/tangkapan aplikasi) | Mockup ponsel tiruan dari teks yang dikutip dalam kotak membulat | Ganti mockup tiruan dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Semua | Durasi / easing animasi persis (digerakkan runtime JS Fabrik) | Tidak ada transisi/animasi di build — semua baris §8A "tidak tercatat"; countdown "ENDS IN 24:59" teks statis | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Load | Load pertama blank putih ~10 detik lalu konten penuh muncul (Env 2); reload langsung tampil | Build langsung menampilkan konten (tidak ada keadaan blank ~10 detik) | Tiru keadaan blank awal bila diperlukan | Low |
| 5 | Updates | Daftar entri | Detail tiap entri (15 entri) | Hanya 3 detail yang dibangun (Orchard Watch, Droidline, Improving School Schedule Menus); 12 entri lain tidak berfungsi saat diklik (detail BELUM TERAMATI) | Kutip detail 12 entri lain dari situs asli dan tambahkan | Medium |
| 6 | Semua | Semua | Homepage + Updates sebagai halaman terpisah (URL berbeda) | Satu file index.html; Updates sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Nav, footer | Tujuan tautan "Features", "Download", "Language", "Blog", "Press", "Careers", "Launch on Web", "Download App", "Legal", "Safety", "Contact" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Nav atas "Metrik 67", "Features", "Download", "Resources", "Language", "Updates", "Blog", "Press", "Careers", "Launch on Web", "Download App" persis; dropdown "Resources" berisi "Safety Center", "Parent Guide", "Educator Guide", "Law Enforcement".
- Hero "Metrik 67. Your Time, Together.", "Download the app", "The calendar that helps you focus on what matters most.", badge toko aplikasi, mockup hero varian Oct 5 ("Today, Oct 5", "3:30-5:00pm · Room 202", "Captains Meeting", "Team Dinner Kevin's House", "Now", "Activity", "Directory").
- "The calendar for your best school life, ever."
- "Your class schedule, finally organized." + isi + mockup Sep 9 dengan countdown statis "ENDS IN 24:59" (teks statis, BUKAN jam JS).
- "Group calendars to keep your friends in sync." + isi + mockup "Girls Varsity Soccer" (32 members, "go Ravens!!!", 22 upcoming events, NOV 21 / NOV 24 / DEC 1 / DEC 2).
- "Compare schedules with friends to find time together." + isi + mockup perbandingan (termasuk "Maya and Aiden are studying to..." yang terpotong dan "She's free after 3:30pm!").
- "Metrik 67 is trusted by more than 1,000,000 students." + 9 logo pers.
- "The first social calendar built for students, by students." + 20 logo sekolah.
- "Download Metrik 67 today." + badge toko aplikasi + mockup pemilih jadwal ("Set the schedule for Friday, Oct 27", "A Day"–"D Day", "Select").
- Footer hitam "Legal", "Safety", "Contact", "Updates", "Blog", "Press", "Careers", "© 2026 Metrik 67 Technologies Inc."
- Halaman Updates: judul "Product Updates", 15 entri + tanggal persis, detail Orchard Watch (termasuk bagian yang terpotong), detail Droidline penuh, detail "Improving School Schedule Menus" penuh, mockup dengan countdown statis "ENDS IN 55:59".
- Tidak ada harga di homepage — build tidak menambahkan harga.
- Tidak ada banner cookie, pop-up, atau chat widget — build tidak menambahkan apa pun dari itu.
- Kontradiksi dicatat apa adanya: mockup hero Sep 9 (load 1) vs Oct 5 (reload); varian Oct 5 yang dibangun, varian Sep 9 dicatat di §11.
- Animasi §8A: tidak ada yang terverifikasi — semua 10 baris BELUM, durasi "tidak tercatat"; build tidak mengarang gerakan apa pun.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Detail entri Updates selain Orchard Watch, Droidline, dan "Improving School Schedule Menus".
- Logo sekolah lain yang sebagian terlihat / terpotong di tepi.
- Tujuan tautan nav "Features", "Download", "Language", "Blog", "Press", "Careers", "Launch on Web", "Download App" dan tautan footer "Legal", "Safety", "Contact".
- Durasi / easing semua animasi (tidak tercatat; situs Fabrik — 0 transition/animation di CSS statis).
- Tablet dan mobile: not verified.
