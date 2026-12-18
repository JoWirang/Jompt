# Laporan Beda — Alder Systems One (Alder Systems One 150 Years) (replika vs situs asli)

- **URL:** https://aldersystemsone.example
- **JENIS SITUS:** Microsite pengalaman interaktif / perayaan 150 tahun
- **Tanggal observasi:** 29 Nov 2026, 18:13–18:26 +03
- **Sumber:** laporan inspeksi DPS batch-164-dps-awwwards (laporan-inspeksi-batch-164-dps.md) + replika-150years-aldersystemsone-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; modal sambutan + ruangan Mechanical Secrets + menu Experiences + halaman Beating Heart sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Ruangan Mechanical Secrets | Mekanisme spiral | Mekanisme jam spiral emas mawar dan tembaga asli (3D/interaktif) | Lingkaran konsentris placeholder warna emas/tembaga (CSS, tanpa aset eksternal) | Ganti placeholder dengan tangkapan/model asli bila tersedia | Medium |
| 2 | Ruangan Mechanical Secrets | Kelinci putih | Kelinci putih kecil asli di atas pedestal di kanan bawah | Bentuk putih placeholder (CSS) | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 3 | Ruangan Mechanical Secrets | Bagian jam menggantung | Bagian jam asli menggantung di ruangan | Blok placeholder bentuk jam (CSS) | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 4 | Semua | Semua | Warna dan font persis dari stylesheet situs (theme.css 404 lewat terminal — tidak tersedia) | Warna memakai nama warna CSS deskriptif (krem, biru navy gelap, emas, cokelat — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Semua | Semua | Homepage + pengalaman sebagai SPA (URL berbeda per pengalaman) | Satu file index.html; Beating Heart sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Semua | Cookie | Strip cookie putih bawah dengan teks + tombol "Cookie settings" "Reject all cookies" "Accept all cookies" | Strip TIDAK DIBANGUN — teks hanya di §12 spesifikasi | Tidak ada — strip sengaja tidak dibangun sesuai aturan program | — |
| 7 | Semua | Footer | Footer (tidak terlihat di screenshot manapun) | Tidak ada footer di build (BELUM TERAMATI — tidak dibuat karangan) | Amati footer di situs asli dan tambahkan isinya | Medium |
| 8 | Menu Experiences | LIBRARY | Section "LIBRARY" dengan kartu di bawah area terlihat | Hanya heading "LIBRARY" (kartu tidak dibangun — isinya BELUM TERAMATI) | Amati kartu LIBRARY di situs asli dan tambahkan | Low |
| 9 | Semua | Menu | Tautan menu "Alder Systems One", "150 YEARS OF AS", "YOUR AS LOCKER 0", "VISIT US", "LANGUAGE" dan pengalaman menu selain Beating Heart | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 10 | Ruangan Mechanical Secrets | Hotspot "+" | Penanda "+" bulat (hotspot; klik tidak teramati) | Penanda "+" tampil saja, tidak berfungsi (klik hotspot tidak teramati) | Amati aksi klik hotspot di situs asli | Low |
| 11 | Ruangan Mechanical Secrets | "SURPRISE ME" | Tombol "SURPRISE ME" (klik tidak teramati; hover tanpa perubahan) | Tombol tampil saja, tidak berfungsi (klik tidak teramati) | Amati aksi klik "SURPRISE ME" di situs asli | Low |
| 12 | Modal sambutan | "LOG IN TO SAVE YOUR JOURNEY" | Tombol login (tidak diklik; butuh akun) | Tombol tampil saja, tidak berfungsi (login tidak dipakai) | Tidak ada — login tidak dipakai sesuai observasi | Low |
| 13 | Halaman Beating Heart | "ASSEMBLE THE TOURBILLON" | Tombol (klik tidak teramati) | Tombol tampil saja, tidak berfungsi (klik tidak teramati) | Amati aksi klik tombol di situs asli | Low |
| 14 | Semua | Reload | Reload final mula-mula layar biru gelap dengan gambar garis samar rumah, lalu kembali ke ruangan tanpa modal (entry guest diingat) | Reload di build langsung menampilkan modal sambutan lagi (tidak ada ingatan guest; layar biru gelap tidak dibangun) | Simpan status guest di build bila diinginkan | Low |
| 15 | Halaman Beating Heart | Chrome navigasi | Header halaman Beating Heart tidak dideskripsikan terpisah di observasi | Tombol "MENU" di halaman Beating Heart memakai ulang chrome ruangan (membuka overlay menu yang sama) | Amati header halaman Beating Heart di situs asli | Low |
| 16 | Ruangan Mechanical Secrets | Tombol menu | Laporan hanya menyebut "menu button" (label terlihatnya tidak dikutip) | Tombol diberi label fungsional "MENU" agar bisa diklik; bukan copy situs yang dikutip | Amati label tombol menu di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Layar kosong krem "WELCOME TO Alder Systems One" persis, lalu modal sambutan "WELCOME TO THE / HOUSE OF Alder Systems One", teks sambutan, "LOG IN TO SAVE YOUR JOURNEY", "TIME TO EXPLORE!" persis.
- Masuk sebagai guest via "TIME TO EXPLORE!" ke ruangan Mechanical Secrets persis.
- Header ruangan "150 YEARS", "Alder Systems One" "Val Orne", "SURPRISE ME", badge "0", "MECHANICAL SECRETS" persis.
- Menu Experiences: navigasi "EXPERIENCES" "Alder Systems One" "150 YEARS OF AS" "YOUR AS LOCKER 0" "VISIT US", "LANGUAGE", section ASTRONOMY ("NEW" "ORIGINS OF TIME" "From First Measures to Modern Mastery"; "NEW" "THE 150 HERITAGE" "An Ultra-Complication Perpetuating 'Métiers d'Art'"), MECHANICAL ("OPENWORKED PERPETUAL CALENDAR", "THE RESTORATION WORKSHOP", "BEATING HEART", "RABBIT RACER", "INTRICATE COM..."), DESIGN ("THE ÉTABLISSEURS", "THE FRAME JUMPING HOUR", "AS#5", "MIX & MATCH", "SHAPING MATE..."), "LIBRARY" persis.
- Halaman Beating Heart: "BEATING HEART", paragraf tantangan, "ASSEMBLE THE TOURBILLON" persis.
- Animasi §8A: 0/5 Terverifikasi — build tidak memakai durasi karangan; semua pergantian view instan.
- Tidak ada banner cookie di build (teks strip hanya di §12); tidak ada audio di build.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi semua animasi r1–r5 (tidak tercatat).
- Tujuan tautan menu "Alder Systems One", "150 YEARS OF AS", "YOUR AS LOCKER 0", "VISIT US", "LANGUAGE".
- Tujuan pengalaman menu selain Beating Heart.
- Isi kartu section "LIBRARY".
- Teks lengkap "INTRICATE COM..." dan "SHAPING MATE...".
- Footer.
- Aksi klik hotspot "+", "SURPRISE ME", "ASSEMBLE THE TOURBILLON".
- Tablet dan mobile: not verified.
