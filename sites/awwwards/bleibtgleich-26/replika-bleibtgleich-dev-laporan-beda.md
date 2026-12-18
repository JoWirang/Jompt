# Laporan Beda — Iris Lindholm (replika vs situs asli)

- **URL:** https://irislindholm.example
- **JENIS SITUS:** Portfolio (UX/UI designer)
- **Tanggal observasi:** 27 Nov 2026, 07:44–07:57 +03
- **Sumber:** laporan inspeksi DPS batch 01 (laporan-inspeksi-batch-01-dps.md) + replika-bleibtgleich-dev-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Archive sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero, Work, Archive | Foto/gambar asli (gambar proyek, thumbnail Archive) | Blok placeholder berwarna deskriptif — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero, Work, Menu | Durasi / easing loader, reveal hero, gambar work, dan panel menu persis | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Hero | Bentuk blob hitam tidak beraturan (sedikit berbeda antar load) | Satu bentuk blob statis (border-radius) — perbedaan antar load tidak direplikasi karena bukan gerakan terverifikasi | Amati bentuk blob di beberapa load dan catat variasinya | Low |
| 5 | Homepage | Hero | Body text terpotong di tampilan observasi ("...and u") | Teks terpotong disalin apa adanya | Buka halaman asli dan lengkapi kalimat bila terlihat penuh | Low |
| 6 | Semua | Semua | Homepage + Archive sebagai halaman terpisah (URL berbeda) | Satu file index.html; Archive sebagai view terpisah yang diganti lewat menu (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Menu | Tujuan tautan menu "Home (1)", "Work (2)", "Contact (3)" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik); "Home (1)" hanya mengembalikan ke view homepage sebagai kebutuhan kemasan satu file | Cek tujuan tautan di situs asli | Low |
| 8 | Archive | Semua | Halaman butuh sekitar 8 detik menampilkan konten setelah navigasi | View Archive tampil langsung (tanpa jeda 8 detik) | Tidak perlu diperbaiki — jeda load bukan bagian desain | Low |
| 9 | Homepage | Quote | Jam live cocok dengan waktu lokal pengamat (Riyadh) | Jam live memakai waktu lokal pengunjung build | Tidak perlu diperbaiki — jam live memang mengikuti waktu lokal | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk heading hero "Nikolai", "Iris Lindholm", "Design", "Digital", "Products,", "UX/UI", "& Web-", "flow", "dev.", body "Designs and builds websites, products,and digital systems with a focus on clarity,performance, and u" (terpotong apa adanya), "© '26", label "Designer& Developer", "Based in Valmarin", "Working w/", "NMSL".
- Work: 4 gambar berlabel "Lumo Dating App", "Iris Lindholm'25", "Nabbr App", "Do Lorem Ipsum" persis, plus "Work", "24-26".
- Awards & Recognitions: heading "Awards & Recog-nitions" dan seluruh daftar tahun + penghargaan persis dalam urutan yang sama.
- Quote: "Everything that exists had first existed as (07:46:47) nothing more than a sentence." dengan jam live yang berdetak tiap detik.
- Footer: "Available forselected projects" (tanpa spasi, seperti ditampilkan), "Write directly to:", "hello@irislindholm.example", watermark raksasa "stets" / "leise", "'26 © All Right Reserved", "made w/ hate".
- Menu: "Home (1)", "Work (2)", "Contact (3)", "Experiments" persis; "Experiments" membuka view Archive.
- Archive: "Archive", "Experiments", "Common Questions", "Food Dellmar", "GET IN TOUCH", "Let's build something great together.", "hello@irislindholm.example", "Socials", "Instagram", "X", "LinkedIn", "Dribbble", "Behance", "© 2026 All Rights Reserved" persis.
- Kontradiksi dipertahankan apa adanya: menu "Experiments" mengarah ke halaman "Archive" (/archive) — label, judul, dan URL tidak dicocokkan.
- Animasi §8A: loader count-up persentase, reveal hero kata demi kata staggered, gambar work melayang/berputar ikut scroll, jam live berdetak tiap detik, panel menu meluncur staggered — diterapkan; efek mata blob ikut kursor dan perubahan bentuk blob antar load — ditandai belum teramati, tidak dibuat.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek mata blob ikut kursor.
- Perubahan bentuk blob antar load (perbedaan teramati, bukan gerakan terverifikasi).
- Hover pada "Menu" (tidak ada perubahan terlihat).
- Tujuan tautan menu "Home (1)", "Work (2)", "Contact (3)".
- Isi di balik tautan "Socials" dan alamat email.
- Detail gambar work selain label.
- Arti label "NMSL".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
