# Laporan Beda — PixelDrift Studio (replika vs situs asli)

- **URL:** https://pixeldriftstudio.example
- **JENIS SITUS:** Company profile / landing page (macOS app — kompresi video & gambar, oleh PixelDrift Studio)
- **Tanggal observasi:** 26 Nov 2026, 05:07–05:16 +03
- **Sumber:** laporan inspeksi batch-05-landbook (laporan-inspeksi-batch-05.md) + replika-squeeze-pixeldrift-agency-agency-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; satu halaman + view PixelDrift Studio agency)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero, Download CTA | Foto asli bukit berbulu/berumput (teal, ungu, oranye) + retro all-in-one desktop retro biru transparan + laptop dengan UI PixelDrift Studio | Blok placeholder berwarna deskriptif (gradien teal–ungu–oranye) — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, kuning-hijau terang, teal, ungu, oranye, lime — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif / monospace (serif piksel didekati dengan monospace) | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero, workflow, semua section | Durasi / easing blur-to-sharp, scramble/distort-in, dan fade in persis | Transisi blur-to-sharp di build kini 0.85s cubic-bezier(.23,1,.32,1) (terukur dari CSS, revealIn); scramble/distort-in dan fade in masih placeholder | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Workflow | Gambar di tiap fitur bernomor (01–04) | Blok placeholder (konten gambar tidak dideskripsikan detail di laporan) | Cek gambar tiap fitur di situs asli | Low |
| 5 | Homepage | Workflow | Blok before/after interaktif dengan drag handle (drag TIDAK diuji) | Blok before/after statis dengan pembatas visual; drag tidak diimplementasikan sebagai klaim | Uji drag di situs asli dan terapkan bila terverifikasi | Medium |
| 6 | Homepage | About | Foto portrait anggota tim PixelDrift Studio di studio | Blok placeholder (foto asli tidak disalin) | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 7 | PixelDrift Studio | Semua | Halaman PixelDrift Studio lengkap (hanya hero yang dicatat singkat di observasi) | Hanya view hero (nav + headline + subtext); isi lain BELUM TERAMATI | Buka halaman PixelDrift Studio lengkap di situs asli | Medium |
| 8 | Semua | Semua | Homepage + PixelDrift Studio sebagai halaman terpisah (tab baru) | Satu file index.html; PixelDrift Studio sebagai view terpisah yang diganti lewat tautan footer (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "Stop compressing like it's 1996" (kata "1996" serif piksel pada highlight kuning-hijau terang), subtext "Drop any file into PixelDrift Studio and get it web-ready in seconds — smaller, sharper, and ready to share. No subscriptions, no uploads, no compromise.", heading "Your workflow is broken, so we fixed it", "Made for people who hate waiting.", "Questions & answers", dan "Get PixelDrift Studio" + "One-time purchase. Yours forever."
- Typo asli dipertahankan persis dan TIDAK diperbaiki: "fileand" ("Just drag and drop any fileand get it web-ready in seconds"), "Saveonly" ("Saveonly when you're happy with the result"), "tools,no" ("No extra tools,no extra costs").
- Header: logo "PixelDrift Studio" (mark kotak putih + wordmark putih), nav anchor "Old vs new", "Features", "About", "FAQ", tombol pill putih "Get the app".
- Empat fitur bernomor (01 Drop any file, 02 See the difference, 03 Save only when you're happy, 04 Replace your toolbox) dengan teks verbatim.
- "Old vs new": kartu kiri abu-abu "Without PixelDrift Studio" (X merah: "Multiple apps", "30+ minutes", "Clunky workflows"), kartu kanan "With PixelDrift Studio" (centang hijau: "1 app", "< 3 minutes", "Simple & fast", label highlight kuning-hijau terang), nav kiri sticky yang memperbarui item aktif.
- FAQ: lima item bernomor dengan jawaban verbatim; item 01 terbuka secara default (angka lime); single-open.
- Download CTA: tombol "Download PixelDrift Studio for macOS", teks "macOS 12 or later · Apple Silicon & Intel", "Made with ♡ by PixelDrift Studio".
- PixelDrift Studio: tema hitam, nav "Services ▾", "Our Work ▾", "Company ▾", "Resources ▾", label "AVAILABLE FOR Q4", tombol "Let's talk growth", headline "GROWTH DESIGN AND DEVELOPMENT FOR B2B TECH" + subtext verbatim.
- TIDAK ADA harga $39.99 di homepage — sesuai aslinya (harga hanya dari alur PixelDrift agency/download).
- Animasi §8A: hero blur-to-sharp, heading scramble/distort-in, fade in section, nav sticky aktif, FAQ expand — diterapkan; drag handle before/after — tidak diklaim.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku drag handle before/after.
- Alur download ("Get the app" / "Download PixelDrift Studio for macOS") dan harga di alur tersebut ($39.99 one-time — asal dari alur PixelDrift agency/download).
- Gambar di tiap fitur bernomor (01–04).
- Isi halaman PixelDrift Studio selain hero.
- Durasi / easing sebagian animasi (hero blur-to-sharp kini terukur 850ms cubic-bezier(.23,1,.32,1); nav aktif 500ms cubic-bezier(.175,.885,.32,1.275); sisanya tidak tercatat).
- Tablet dan mobile: not verified.
