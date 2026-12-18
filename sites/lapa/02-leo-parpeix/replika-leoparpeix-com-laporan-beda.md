# LAPORAN PERBEDAAN — Replika vs Situs Asli: Julian Weber Craft
# URL: https://julianwebercraft.example (redirect ke https://julianwebercraft.example)
# JENIS SITUS: Portofolio (art director & desainer interaktif)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Chrome 23 Nov 2026 (13 gerakan terverifikasi, 5 belum teramati, 0 TIDAK terverifikasi; DevTools tidak terbuka — semua durasi/easing tidak tercatat).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/02-leo-parpeix/leoparpeix-com/) terhadap dokumen
# spesifikasi Fase 2 (replika-leoparpeix-com-spesifikasi.md) dan berkas observasi
# (design-prompts/lapa-research-2026-11-22.md §2; lapa-fase-0-batch1-2026-11-22.md §2),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan. Basis observasi situs ini tipis: hero WebGL tidak pernah
# ter-render di sesi observasi, dan isi halaman Work/proyek/About tidak terekam —
# jadi daftar perbedaan di bawah didominasi keterbatasan observasi, bukan
# kesalahan build.

## Ringkasan
- File replika: index.html (homepage, ~10 KB), work.html, project.html, about.html
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("CLICK TO ENABLE SOUND", "Julian Weber Craft — Art director & interactive designer",
  "Driven by detail. Obsessed with seamless motion.", "World building",
  "Selected Work", "©2026 Julian Weber Craft", "Scroll down", "Art director",
  "Rebel Tape", "Kryo", "Hatbox", "Sora Choc", "Gallery 20", "Let's talk").
- Yang paling merusak kemiripan: scene WebGL hero asli tidak terverifikasi dan
  diganti stilasi CSS/SVG; isi halaman proyek dan About tidak terobservasi sama
  sekali; URL tujuan nav dan href footer tidak terverifikasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — scene WebGL | Ruangan 3D krem/beige hangat, jendela melengkung, cahaya biru langit, patung bunga krem raksasa, teks 3D gelap "©2026 Julian Weber Craft" (dari rekaman Lapa; tidak terverifikasi live) | Pengganti stilasi: panel krem CSS, 3 jendela lengkung biru langit, bentuk bunga abstrak SVG krem, teks "©2026 Julian Weber Craft" datar dengan bayangan | Tidak ada perbaikan yang menghilangkan perbedaan ini tanpa akses ke scene WebGL asli — observasi ulang di browser yang bisa me-render WebGL, lalu bangun ulang scene dari pengamatan itu; sampai saat itu pengganti stilasi ini adalah batasnya dan dicatat sebagai pengganti | Critical |
| 2 | Homepage | Preloader — perilaku selesai | Bar "World building" TIDAK SELESAI di sesi observasi; perilaku setelah selesai tidak teramati | Bar terisi penuh lalu preloader menghilang (fade); klik "CLICK TO ENABLE SOUND" juga menutup preloader | Observasi ulang sampai bar selesai dan catat apa yang terjadi (apakah preloader hilang sendiri, apakah klik suara yang menutupnya); samakan perilaku replika dengan hasil observasi | High |
| 3 | Semua halaman | Navigasi — Playground | Kontrol "Playground" ada di nav (tombol tanpa href di DOM) | Tombol "Playground" TIDAK menavigasi ke mana-mana (sengaja, seperti DOM asli) — tidak ada halaman Playground di lingkup replika ini | Putuskan: bila Playground adalah halaman tersendiri, observasi URL + isinya dan bangun playground.html; bila bukan halaman, catat sifat aslinya. Perintah tugas ("bangun sebagai tombol yang menavigasi ke halaman yang sesuai") terpenuhi untuk Work dan About; untuk Playground bertentangan dengan aturan keras "jangan tambah halaman" karena tidak ada halaman Playground di daftar deliverable — konflik ini dicatat di sini, bukan diselesaikan diam-diam | High |
| 4 | Halaman proyek | Case study (project.html) | Halaman case-study terpisah per proyek (isi tidak terekam) | Hanya nama "Rebel Tape" + penanda "[Project case-study content not observed — page structure only.]" | Observasi halaman proyek Rebel Tape dan salin isinya verbatim (deskripsi, gambar, peran, tahun, hasil); isi halaman | High |
| 5 | About | Isi halaman | Isi halaman About (tidak terekam) | Hanya judul "About" + penanda "[About page content not observed — page structure only.]" | Observasi halaman About dan salin isinya verbatim; isi halaman | High |
| 6 | Semua halaman | Footer — href | Tautan Email, Network, Photos, X, CV, "Let's talk" (href tidak terverifikasi) | Semua tautan memakai href="#" (placeholder) | Observasi href tiap tautan footer dari DOM situs asli dan ganti placeholder dengan href asli | Medium |
| 7 | Homepage | Selected Work — proyek lanjutan | Daftar "tak berujung": Rebel Tape, Kryo, Hatbox, Sora Choc, Gallery 20, dst. (nama setelah Gallery 20 tidak dienumerasi) | Hanya 5 nama yang tercatat; tidak ada proyek tambahan | Observasi daftar lengkap dan tambahkan nama proyek yang kurang (verbatim, sesuai urutan asli); bila daftar memang tak berujung, catat mekanisme pemuatannya | Medium |
| 8 | Homepage | Selected Work — layout & tautan | Layout daftar (grid/list, thumbnail, tahun/kategori) dan model interaksi baris tidak tercatat | Daftar vertikal teks besar; hanya "Rebel Tape" menaut ke project.html, 4 nama lain berupa teks biasa | Observasi layout daftar dan tautan tiap baris; samakan layout; tautkan tiap proyek ke halaman case-study-nya masing-masing | Medium |
| 9 | Homepage | Header — "Julian Weber Craft" & "Art director" | "Julian Weber Craft" kiri, "Art director" tengah — apakah tautan atau teks biasa tidak terverifikasi | "Julian Weber Craft" menaut ke index.html (asumsi logo → homepage); "Art director" teks biasa | Verifikasi dari DOM apakah keduanya tautan; samakan | Low |
| 10 | Homepage | Preloader — bar "World building" | Label + bar loading; posisi/ukuran persis tidak tercatat | Label di bawah-tengah (bottom: 96px) dengan bar 180×1 px di bawahnya — posisi/ukuran ini ASUMSI | Observasi posisi/ukuran bar yang sebenarnya dan samakan | Low |
| 11 | Semua halaman | Tipografi | grotesk display sans, geometric sans, Sans-Serif (nama dari Lapa); berat tidak tercatat | Font stack sistem (grotesk display sans/geometric sans bila tersedia, fallback sans-serif/sans-serif) — nama font tidak terpasang di mesin ini sehingga fallback yang tampil | Bila font berlisensi tersedia, pasang dan pakai; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati; ukuran viewport observasi tidak tercatat | Replika punya fallback responsif dasar (media query ≤700px: "Art director" tengah disembunyikan, jendela/bunga diperkecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Preloader: latar putih, teks hitam kecil — "CLICK TO ENABLE SOUND" tengah, "Julian Weber Craft — Art director & interactive designer" kiri bawah, "Work / About / Playground" kanan bawah, bar loading "World building".
- Header/nav atas: "Julian Weber Craft" kiri, "Art director" tengah, "Work / About / Playground" kanan.
- Hero: teks verbatim "©2026 Julian Weber Craft", "Driven by detail. Obsessed with seamless motion.", "Scroll down" — tanpa tombol tambahan.
- Selected Work: judul "Selected Work" + nama proyek verbatim berurutan "Rebel Tape", "Kryo", "Hatbox", "Sora Choc", "Gallery 20".
- Footer: tautan verbatim "Email", "Network", "Photos", "X", "CV", "Let's talk".
- Kontrol Work/About: tombol (bukan tautan href) di DOM asli — di replika dibangun sebagai tombol yang menavigasi ke work.html / about.html, sesuai perintah tugas; penyimpangan ini dicatat (item 3 untuk Playground).
- Yang TIDAK ADA tetap tidak ada: tidak ada pricing, form, popup, banner cookie, newsletter, login, keranjang, video player, peta, embed sosial, pengalih bahasa, toggle gelap/terang, atau angka persen di preloader.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 2, 4, 5, 6, 7, 8, 12 (scene WebGL, perilaku preloader, isi proyek & About, href footer, daftar proyek lengkap, layout daftar, layout tablet/mobile). Perlu browser yang bisa me-render WebGL — di sesi ini scene tidak ter-render.

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada konten dinamis yang teramati di situs ini (selain loading WebGL).
- Scene WebGL / foto & gambar proyek berhak cipta tidak disalin mentah — replika memakai pengganti stilasi dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- KONFLIK CATATAN yang memengaruhi replika: berkas Fase 0 menulis "(desain biru gelap/hitam)" — bertentangan dengan preloader putih live dan ruangan krem/beige dari rekaman Lapa. Replika mengikuti preloader live + rekaman Lapa; frasa tersebut tidak dipakai sebagai dasar warna (lihat spesifikasi §12).
