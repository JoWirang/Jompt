# LAPORAN PERBEDAAN — Replika vs Situs Asli: Elena Vance North (elenavancenorth.example)
# URL: https://elenavancenorth.example
# JENIS SITUS: Company profile / landing page (studio kreatif, "Design & Development as a Service")
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 13 — 9 gerakan terverifikasi, 6 belum/tidak terverifikasi; marquee ticker dan parallax hero TIDAK terverifikasi (0,00% piksel berubah), model 3D orbit Inkwell masih "[LOADING 3D MODEL…]".
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/05-joyco/joyco-studio/) terhadap dokumen spesifikasi
# Fase 2 (replika-joyco-studio-spesifikasi.md) dan berkas observasi
# (lapa-research-2026-11-22.md §5 dan lapa-fase-0-batch1-2026-11-22.md §5),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 12).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.
#
# CATATAN KONTEKS: catatan observasi untuk situs ini SINGKAT — satu bullet
# research + satu bagian Fase 0. Karena itu sebagian besar perbedaan di bawah
# ini BUKAN kesalahan build, melainkan kekosongan data observasi: banyak detail
# tidak terekam verbatim dan sengaja TIDAK dikarang di replika.

## Ringkasan
- File replika: index.html (homepage, 11 KB), showcase.html, project.html (Anomark), about.html
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("A NEW GENERATION OF REBELS", "3D • MOTION • DEVELOPMENT • DESIGN", "Waiting...",
  "Featured Work", "Reach out now", "SOUND: OFF", "Hire the squad", "Talk to a human",
  "…No account managers. No endless meetings. You talk straight to the people building
  your product.", "no PMs or HR") dan ke-16 judul Featured Work (Anomark, Nexum,
  Lumen Labs, Finch Sweep, Grovewell, Yours, Tonal, Clymb, Pika, Noa, X, Tonic, Noosaa, Flossum,
  Replix, Bridgely).
- Yang paling merusak kemiripan: (1) hero WebGL asli diganti panel pengganti
  ("Waiting..." + bentuk biru abstrak) karena isi scene tidak terverifikasi;
  (2) teks manifesto lengkap tidak terekam, jadi hanya tiga kata tooltip yang
  teramati yang dibangun; (3) tag layanan dan tahun tiap baris Featured Work
  tidak terekam; (4) isi halaman Showcase/proyek/About tidak terekam dan hanya
  dibangun sebagai kerangka minimal.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Hero WebGL/canvas interaktif (isi scene tidak terverifikasi; saat capture masih "Waiting…" / memuat bentuk biru) | Panel pengganti: label "Waiting..." + dua bentuk biru abstrak di atas latar abu bergaris diagonal | Observasi ulang hero sampai WebGL selesai memuat; catat isi scene dan interaksinya, lalu bangun scene yang sama. Jangan karang isi scene | Critical |
| 2 | Homepage | Manifesto | Teks manifesto lengkap dengan kata-kata bergaris bawah yang menampilkan pop-up definisi saat di-hover | Hanya tiga kata tooltip yang teramati ("rebels", "no PMs or HR", "human") yang ditampilkan; kalimat manifesto lengkap tidak ada | Observasi ulang: salin teks manifesto lengkap verbatim + isi tiap pop-up definisi, lalu bangun teks lengkapnya | Critical |
| 3 | Homepage | Featured Work | Tiap baris: nomor di kotak biru + judul + tag layanan + tahun | Nomor + judul saja; kolom tag layanan dan tahun berisi placeholder "[service tags not recorded]" / "[year not recorded]" | Observasi ulang tabel: catat tag layanan dan tahun tiap baris (01–16), lalu isi kolomnya | High |
| 4 | Showcase | Daftar proyek | 11 halaman proyek (judul lengkap tidak terekam) | Hanya 5 judul yang ditampilkan di homepage (Jot, Stems, Pika, In The Mood For Games, My Mind) + catatan "[The other 6 project titles were not recorded…]" | Observasi ulang /showcase/: catat ke-11 judul proyek + layout halamannya, lalu lengkapi | High |
| 5 | Halaman proyek | Isi proyek | Halaman proyek Anomark (isi tidak terekam) | Hanya nomor "01" + judul "Anomark" + placeholder "[Project page content was not recorded…]"; semua baris Featured Work menaut ke halaman proyek yang sama ini | Observasi ulang satu halaman proyek: catat judul, deskripsi, gambar, dan strukturnya; verifikasi tujuan klik tiap baris Featured Work (16 baris vs 11 halaman proyek — lihat item 9) | High |
| 6 | About | Isi halaman | Halaman /about (isi tidak terekam) | Hanya judul "About" + placeholder "[About page content was not recorded…]" | Observasi ulang /about: salin teks dan catat strukturnya, lalu bangun | High |
| 7 | Homepage | Tooltip definisi | Pop-up definisi untuk "rebels", "no PMs or HR", dan "human" (isi pop-up hanya satu kutipan yang terekam) | Kutipan terverifikasi ("…No account managers. No endless meetings. You talk straight to the people building your product.") dipasang pada "no PMs or HR"; "rebels" dan "human" menampilkan "[definition not recorded]" | Observasi ulang: catat isi pop-up tiap kata dan pastikan pemetaannya (kutipan yang terekam kemungkinan milik "no PMs or HR", tapi tidak terkonfirmasi) | Medium |
| 8 | Semua halaman | Navigasi | Dua set nav: header (Showcase, Blog, Hub, Agents & CEOs, About, Contact) dan bar bawah fixed (Work, About, Services, Open Code, Journal); href tiap item tidak terverifikasi satu per satu | Work → showcase.html, About → about.html; Blog, Hub, Contact, Services, Open Code, Journal, Agents & CEOs, Developers, Privacy memakai href "#" (tujuan tidak terverifikasi); halaman Blog/Hub/Contact tidak dibangun | Observasi ulang: verifikasi href tiap item nav dan bangun halaman Blog, Hub, Contact (Blog: 7 artikel termasuk seri "Agents & CEOs", Nov 2026) | Medium |
| 9 | Homepage | Featured Work vs Showcase | KONFLIK: 16 baris Featured Work vs 11 halaman proyek Showcase; 5 judul homepage (Jot, Stems, In The Mood For Games, My Mind) tidak ada di daftar 16 baris; "Pika" ada di keduanya | Replika menampilkan kedua daftar apa adanya (16 baris di homepage, 5 judul di Showcase) dan mencatat konflik di spesifikasi §12 | Observasi ulang: tentukan apakah tiap baris Featured Work menaut ke halaman proyek, dan dari mana judul Jot/Stems/In The Mood For Games/My Mind berasal | Medium |
| 10 | Semua halaman | Toggle SOUND | Toggle "SOUND: OFF/ON" (berubah ke ON selama kunjungan); letaknya tidak sepenuhnya pasti (research: bersama bar bawah; Fase 0: "di header"); perilaku audio sebenarnya tidak terverifikasi | Toggle di bar bawah fixed, berfungsi OFF ↔ ON saat diklik; tidak ada audio yang diputar | Verifikasi letak toggle yang sebenarnya dan apakah ada audio yang diputar saat ON | Medium |
| 11 | Semua halaman | Responsif | Layout desktop/tablet/mobile tidak terverifikasi (ukuran viewport observasi tidak terekam) | Replika punya fallback responsif dasar (media query ≤760px: nav merapat, padding mengecil, kolom placeholder disembunyikan) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport desktop, tablet, dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | CTA & footer | CTA "Hire the squad" / "Talk to a human" (posisi dan bentuk persis tidak terekam); tombol "Reach out now" (tujuan klik tidak terekam); footer tanpa copyright/email/telepon/sosial yang terekam | "Hire the squad" (hitam) dan "Talk to a human" (putih) sebagai tautan dengan href "#"; "Reach out now" href "#"; footer hanya berisi 8 tautan nav | Observasi ulang: catat posisi/bentuk CTA, tujuan klik "Reach out now", dan isi footer lengkap (copyright, kontak, sosial) | Low |
| 13 | Semua halaman | Tipografi & warna | Typeface: neutral grotesk sans; warna White/Blue; hex perkiraan visual | Font stack 'neutral grotesk sans', 'sans-serif', sans-serif (tanpa webfont — neutral grotesk sans tidak dimuat dari CDN agar self-contained); biru ~#0000FF, latar abu ~#E9E9E9 | Bila nama font teridentifikasi dan tersedia, muat neutral grotesk sans yang sebenarnya; hex tetap perkiraan visual — jangan klaim sebagai nilai stylesheet | Low |
| 14 | Homepage | Hero — logo | Logo geometris Elena Vance North hitam raksasa + wordmark "Elena Vance North" hitam tebal (bentuk geometris persis tidak dideskripsikan) | Bentuk geometris abstrak dari CSS (kotak hitam + potongan + segitiga biru) + wordmark "Elena Vance North" weight 900 | Observasi ulang bentuk logo geometris yang persis dan tiru bentuknya; logo berhak cipta — jangan salin file aslinya mentah | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Ticker biru: bar ~#0000FF, teks putih tebal, marquee berjalan, teks verbatim "A NEW GENERATION OF REBELS — 3D • MOTION • DEVELOPMENT • DESIGN —".
- Hero: latar abu terang bergaris diagonal halus, logo geometris hitam raksasa + wordmark "Elena Vance North" hitam tebal, label "Waiting..." di tengah hero.
- Bar bawah putih fixed: nav Work / About / Services / Open Code / Journal + tombol hitam "Reach out now" + toggle "SOUND: OFF" yang berfungsi beralih ke "SOUND: ON".
- Featured Work: judul section, tabel bersudut tajam, 16 baris bernomor di kotak biru (01–16) dengan judul verbatim; baris yang di-hover berubah biru solid dengan teks putih.
- Manifesto: kata "rebels", "no PMs or HR", "human" bergaris bawah dengan pop-up definisi saat hover; kutipan definisi verbatim "…No account managers. No endless meetings. You talk straight to the people building your product.".
- CTA: teks "Hire the squad" dan "Talk to a human" ada; tanpa pricing di mana pun (studio).
- Footer: tautan Showcase, Blog, Hub, Agents & CEOs, About, Contact, Developers, Privacy.
- Yang TIDAK ADA tetap tidak ada: tidak ada pricing, form, popup, banner cookie, newsletter, login, keranjang, video player, peta, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1–9 dan 12 (isi hero WebGL, teks manifesto lengkap + isi pop-up, tag/tahun Featured Work, 11 judul Showcase, isi halaman proyek dan About, href nav, konflik 16-vs-11, isi footer).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada harga/stok/feed live di situs ini; satu-satunya elemen dinamis yang teramati adalah hero WebGL (loading) dan toggle Sound — keduanya dicatat sebagai belum terverifikasi.
- Foto/gambar dan logo berhak cipta tidak disalin mentah — replika memakai pengganti abstrak dan mencatatnya sebagai perbedaan (item 1 dan 14).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
