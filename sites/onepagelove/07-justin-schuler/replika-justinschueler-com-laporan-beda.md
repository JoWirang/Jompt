# LAPORAN PERBEDAAN — Replika vs Situs Asli: Nolan Reyes 76
# URL: https://nolanreyes76.example
# JENIS SITUS: Portofolio (situs personal founder & designer, Leipzig)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 15 (10 gerakan terdokumentasi, 5 belum teramati); accordion Services 01, hover preview Sonelle, fade-in scroll, dan klik "Available" (salin email) terverifikasi live; video film Sonelle tidak main di sesi ini ("Unable to play media."); pill "Available" belum dipastikan hubungannya dengan pill "Open for new projects" di spesifikasi.
# Catatan: TIDAK ADA hex yang terlihat di situs asli — warna dideskripsikan sebagaimana terlihat, hex TIDAK diinventarisasi.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/07-justin-schuler/nolanreyes76/)
# terhadap dokumen spesifikasi Fase 2 (replika-justinschueler-com-spesifikasi.md) dan
# berkas observasi (onepagelove-research-2026-11-22.md bagian 7,
# onepagelove-fase-0-batch1-2026-11-22.md bagian 07), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 15.784 byte), projects/sonelle.html (3.356 byte), thoughts/prompting-naturally.html (3.373 byte)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup, tidak ada mismatch).
- Sintaks JS: lolos `node --check` (skrip inline index.html).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Nolan Reyes 76", "Founder & Designer" — sebagai entitas `&amp;` yang dirender
  benar, "simply know what is good", "Open for new projects", "Draw on this page (E)",
  "Nolan Reyes 76", "I am the founder of Tinyfolk and Folkhaus",
  "I lead Daybreak Mechanics as the Head of Design", "I build Tinyfolk and Folkhaus",
  "Leipzig's creative home. A community of 200+ freelancers and startups in Leipzig.",
  "We design and build digital products — focused, fast and beautiful.",
  "Sonelle", "Design engineer", "2025–Present", "glimpses.example", "2018–Present",
  keempat judul Services, kedua judul Thoughts termasuk "Let me be bold: We need the new…",
  "hello@nolanreyes76.example", "Privacy", "Imprint", "ProLink", "Orbitboard",
  "Werka", "Handbook", "amae", "hoova").
- String konflik yang TIDAK BOLEH muncul: "hello@nolanreyes76.example" muncul 0 kali,
  "Read.cv"/"Are.na" muncul 0 kali — benar, spesifikasi mengikuti research.
- Yang paling merusak kemiripan: paragraf hero tidak terekam lengkap (hanya fragmen),
  isi accordion Services tidak terekam, isi dialog Artifacts tidak terekam, isi halaman
  anak tidak terekam, dan foto footer diganti stand-in.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Paragraf editorial panjang yang lengkap | Hanya tiga fragmen yang terekam verbatim, dipisah "[…]" (bagian tengah tidak terekam); frasa highlight kuning "simply know what is good" ditempatkan di akhir paragraf karena posisi persisnya di dalam kalimat tidak terekam | Observasi ulang paragraf hero dan salin lengkap verbatim; tempatkan frasa highlight pada posisi aslinya | High |
| 2 | Homepage | Services | Empat baris accordion bernomor dengan isi saat dibuka | Accordion berfungsi buka/tutup dengan chevron, tapi isi terbukanya berisi penanda "[Service detail not captured verbatim in the observation notes]" | Observasi ulang: klik tiap baris 01–04, salin isi verbatim, ganti penanda | High |
| 3 | Homepage | Artifacts | Banyak tombol kecil yang membuka dialog (poster, motion, brand trailer, dst.) | Tiga tombol sesuai tiga kategori yang terekam; dialog berisi penanda "[Artifact content not captured verbatim…]" | Observasi ulang: catat semua label tombol dan isi tiap dialog verbatim, lalu lengkapi | High |
| 4 | /projects/sonelle | Halaman studi kasus | Halaman studi kasus Sonelle lengkap (deskripsi, gambar, hasil) | Hanya judul "Sonelle" + "Design engineer — 2025–Present" + penanda "[Case-study content not captured verbatim…]" | Observasi ulang halaman /projects/sonelle dan salin isinya verbatim | High |
| 5 | /thoughts/prompting-naturally | Halaman tulisan | Halaman tulisan lengkap (judul + isi) | Hanya slug + penanda "[Thought content not captured verbatim…]"; judul tidak dikarang dari slug | Observasi ulang halaman /thoughts/prompting-naturally dan salin judul + isi verbatim | High |
| 6 | Homepage | Footer | Foto + signature Nolan Reyes 76 | Foto diganti kotak stand-in abu ("photo (stand-in)"); signature diganti penanda "[signature — not captured verbatim]" | gunakan mockup atau gambar generated sebagai pengganti foto
| 7 | Homepage | Thoughts | Dua kartu blog dengan tanggal/author/ringkasan/gambar (bila ada) | Kartu hanya berisi judul; judul kedua tetap terpotong "Let me be bold: We need the new…" sesuai catatan | Observasi ulang kartu Thoughts: catat tanggal, author, ringkasan, gambar; lengkapi akhir judul kedua | Medium |
| 8 | Homepage | Own products | Werka, Manual, amae, hoova (deskripsi/tautan/gambar bila ada) | Hanya keempat nama sebagai daftar teks, tanpa deskripsi/tautan/gambar | Observasi ulang section Own products; tambahkan hanya yang teramati | Medium |
| 9 | Homepage | Projects | Enam entri (bentuk visual tiap entri tidak terekam spesifik) | Daftar baris sederhana (nama + peran bila ada + tanggal), tanpa gambar; hanya Sonelle yang ditautkan ke halaman anak (lima lainnya tidak punya URL anak yang terekam) | Observasi ulang bentuk visual entri Projects dan URL anak masing-masing | Medium |
| 10 | Homepage | Header / responsif | Layout tablet/mobile tidak teramati; apakah header fixed saat scroll tidak terekam | Replika punya fallback responsif dasar (media query: kartu Thoughts jadi satu kolom, nav membungkus) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Homepage | Hero / warna | Highlight kuning pada frasa "simply know what is good"; TIDAK ADA hex yang terlihat di situs | Replika memakai kuning generik (#ffe45e) untuk highlight dan hitam/putih literal — ketiganya PENDEKATAN, bukan nilai stylesheet | Tidak ada perbaikan tanpa akses stylesheet — jangan klaim nilai ini sebagai nilai asli | Low |
| 12 | Homepage | Draw on page | Menekan "E" / tombol mengaktifkan menggambar di halaman (warna/ketebalan garis, cara menghapus tidak terekam) | Canvas overlay aktif dengan garis hitam tipis 2 px; tidak ada cara menghapus — pendekatan | Amati perilaku menggambar asli (warna, ketebalan, hapus/keluar mode) dan samakan | Low |
| 13 | Semua halaman | Tipografi | Sans-serif restrained, tanpa nama font yang dipublikasikan | Font sistem (Helvetica/Arial stack) sebagai pendekatan; berat regular–medium | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "Nolan Reyes 76" (tanpa umlaut, seperti tercatat) kiri; nav "About" / "Companies" / "Projects" / "Services" / "Thoughts" / "Artifacts" kanan; tautan "Let's talk".
- Hero: nama "Nolan Reyes 76" (dengan umlaut) sebagai tipe terbesar; "Founder & Designer" small caps di bawahnya; frasa highlight kuning "simply know what is good" ada.
- Now: "I lead Daybreak Mechanics as the Head of Design" dan "I build Tinyfolk and Folkhaus".
- Companies: dua kartu "folkhaus" / "tinyfolk" dengan kalimat deskripsi verbatim lengkap, termasuk "200+".
- Own products: keempat nama "Werka" / "Handbook" / "amae" / "hoova".
- Projects: keenam entri dengan tanggal verbatim ("2025–Present", "2025", "2025", "2025", "2023", "2018–Present") dan peran "Design engineer" hanya pada Sonelle.
- Services: empat baris accordion bernomor 01–04 dengan judul verbatim dan ikon chevron-down — model interaksi accordion dipertahankan (bukan tampil semua).
- Thoughts: dua kartu blog putih rounded berbayangan lembut dengan posisi vertikal staggered; judul pertama lengkap verbatim; judul kedua dipertahankan terpotong, tidak dilengkapi.
- Artifacts: tombol membuka DIALOG (bukan navigasi) — model interaksi dipertahankan.
- Footer: email "hello@nolanreyes76.example" (mengikuti research, bukan "hello@nolanreyes76.example" dari Fase 0); "tinyfolk", "Contact", "Privacy", "Imprint"; sosial ProLink/X/Photogram/Orbitboard (mengikuti research).
- Bottom bar fixed: tombol "Draw on this page (E)" dan pill "Open for new projects" — tombol "E" mengaktifkan mode menggambar.
- Animasi: blur-to-sharp text reveal (teks mulai blur + abu-abu muda, menajam jadi hitam baris demi baris saat load/scroll) dan fade bawah halaman ke putih (mask) — teks akhir yang bisa dibaca adalah teks verbatim, bukan keadaan blur yang dibekukan.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 7, 8, 9, 10 (paragraf hero lengkap, isi accordion, isi dialog Artifacts, isi halaman anak, detail kartu Thoughts, detail Own products, bentuk visual Projects, layout tablet/mobile).
16. Selesaikan KONFLIK research vs Fase 0 di situs asli (item di §12 spesifikasi): email footer (hello@nolanreyes76.example vs hello@nolanreyes76.example), daftar sosial (ProLink/X/Photogram/Orbitboard vs ProLink/Photogram/Read.cv/Are.na), daftar proyek (Sonelle/Werka/Manual/glimpses.example/amae/hoova vs sonelle/dyra/vexa/sunwake/mondo/somna), dan urutan/nama section homepage.

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada yang terekam — semua konten statis sejauh yang teramati.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 6).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Halaman legal /privacy dan /imprint tidak dibangun pada pass ini karena isinya tidak terekam — hanya tautan footernya yang tercatat.
