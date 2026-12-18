# LAPORAN PERBEDAAN — Replika vs Situs Asli: Tomasz Novak East (tomasznovakeast.example)
# URL: https://tomasznovakeast.example
# JENIS SITUS: Portfolio (multidisciplinary designer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:30 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari deskripsi "tema abu terang" —
# tidak ada hex atau nama font yang dipublikasikan oleh galeri maupun situs live.
# Entri galeri Lapa Ninja dipublikasikan 31 Mar 2025; spesifikasi dan build mengikuti
# LIVE SITE SAAT INI (22 Nov 2026), bukan deskripsi galeri Maret 2025.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/09-oliver-gareis/oliver-gareis/) terhadap
# dokumen spesifikasi Fase 2 (replika-oliver-gareis-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + lapa-fase-0-batch1-2026-11-22.md), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text, whitespace-normalized). Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A direvisi dari inspeksi animasi batch 12 — 12 gerakan (4 Terverifikasi, 3 BELUM TERAMATI, 5 TIDAK terverifikasi); tipografi raksasa scroll-linked + dialog MENU terverifikasi live; ke-23 video tetap tidak main ("Unable to play media").

## Ringkasan
- File replika: index.html (homepage, ~19 KB), about.html (~5 KB), typomonday.html (~8 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  "Tomasz Novak East", "Great design turns information into experience",
  "Award winning Germany-Based Multidisciplinary Designer, specializing in web design & interaction design.",
  "AVAILABLE FOR FREELANCE",
  "Services, Web Design, Interaction Design, E-Commerce, Visual Design, Product",
  kesembilan judul proyek + tahun + creative fields + paragraf About lengkap
  (termasuk "Development by jonasarleth" dan counter "01 / 04" — "01" untuk Luxury Presence),
  footer homepage lengkap termasuk "N 12.59019° / W 52.14375°",
  About: "Bio", paragraf pertama lengkap, 16 nama klien (termasuk "Henessey" apa adanya),
  riwayat kerja 2020–Now / 2017–2020 / 2013–2017, tiga penghargaan,
  hello@tomasznovakeast.example; TypoMonday: Week 153–181 (29 entri), "Aeonik",
  "Minion Pro & NB International", promo kursus lengkap,
  "Designed & Crafted with Love by Tomasz Novak East", "©2026 Tomasz Novak East. All rights reserved.",
  "Imprint", "Privacy Policy".
- Cek negatif lolos: tidak ada isi video karangan (tile hanya berlabel "Video placeholder");
  tidak ada "Let's work together", tidak ada filter tahun/bidang, tidak ada chip layanan,
  tidak ada kontrol carousel prev/next, tidak ada animasi word-by-word — semua rekomendasi
  format lama Tole yang bukan situs asli SENGAJA tidak dibangun.
- Yang paling merusak kemiripan: isi 23 video homepage TIDAK TERVERIFIKASI (semuanya
  "Unable to play media" saat Fase 0), sehingga seluruh strip media hanya placeholder jujur;
  dan ada konflik sumber Tole-vs-Fase 0 soal sifat strip media (gambar vs video) yang belum
  terselesaikan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Strip media, semua 9 proyek | 23 video (per Fase 0) — isi tidak bisa diputar di browser observasi; Tole mencatat strip "4-image" dengan counter "01 / 04" | 36 tile placeholder netral berlabel "Video placeholder" + counter "01 / 04" ("01" untuk Luxury Presence) + catatan "Video — content not verified" | Observasi ulang dengan video yang bisa diputar; tentukan apakah strip itu video/gambar/campuran, distribusi 23 video ke 9 proyek, dan isi tiap video; ganti placeholder dengan media asli/stand-in yang mirip | Critical |
| 2 | Homepage | Strip media | KONFLIK SUMBER: Tole (text fetch) menyebut strip 4 gambar, 47 gambar di halaman; Fase 0 (browser) menyebut 23 video "Unable to play media" | Mengikuti Fase 0 untuk sifat media (video, isi tak terverifikasi) dan Tole untuk counter; jumlah tile (9 × 4 = 36) TIDAK sama dengan 23 video | Selesaikan konflik dengan observasi live ulang (buka tiap strip, hitung media per proyek, putar videonya) | Critical |
| 3 | Semua halaman | Header | Bentuk wordmark/logo header live | Teks "Tomasz Novak East" sebagai wordmark (pendekatan — bentuk pastinya tidak tercatat) | Observasi ulang header; samakan bentuk wordmark/logo (teks vs "Tomasz Novak East") | High |
| 4 | Homepage | Hero | Urutan tampilan persis wordmark "Tomasz Novak East" vs quote vs intro vs "AVAILABLE FOR FREELANCE" | Wordmark di atas, lalu quote, intro, status (urutan pendekatan) | Verifikasi urutan/posisi persis di live site; susun ulang bila berbeda | High |
| 5 | Online Course, Hire Me, Course Login, Imprint, Privacy Policy | Halaman anak | Halaman-halaman tersebut ada di situs asli | TIDAK dibangun; tautan nav/footer memakai href="#" | Observasi tiap halaman dan salin isinya verbatim, lalu bangun | High |
| 6 | TypoMonday Club | Arsip Week 153–179 | Tiap entri menyebut font-nya | 27 entri memakai penanda "[font not recorded]" (hanya Week 181 "Aeonik" dan Week 180 "Minion Pro & NB International" yang tercatat) | Observasi arsip /year/2026 dan salin font tiap week verbatim; ganti penanda | High |
| 7 | TypoMonday Club | Arsip | Judul/teks tiap poster tipografi | Tidak dibangun (tidak tercatat) | Observasi tiap poster; salin judul/teks verbatim bila ada | Medium |
| 8 | TypoMonday Club | Promo kursus | Promo "LEARN AWARD-WINNING WEB DESIGN…" berulang di halaman | Satu blok promo (frekuensi/posisi pengulangan tidak tercatat) | Observasi posisi dan jumlah pengulangan promo; samakan | Medium |
| 9 | About | Daftar klien / riwayat / penghargaan | Heading section dan urutan relatif ketiga daftar | Daftar polos tanpa heading, urutan mengikuti urutan tercantum Fase 0 (klien → riwayat → penghargaan) | Observasi halaman /about; catat heading tiap daftar + urutan persis; tambahkan heading bila ada | Medium |
| 10 | Homepage | Footer | Kata terakhir "visual [design]" — ekstraksi Fase 0 terpotong | Dipertahankan "[design]" apa adanya (tidak dilengkapi) | Observasi ulang footer; lengkapi kata itu verbatim bila terverifikasi | Medium |
| 11 | Semua halaman | Footer, nav | URL tautan Reach Out / Linkedin / X / Instagram, Online Course, Hire Me, Course Login, Imprint, Privacy Policy | href="#" (URL tidak tercatat) | Observasi dan isi URL persis tiap tautan | Medium |
| 12 | Homepage | Strip media | Perilaku strip (carousel yang diklik? scroll horizontal? statis?) | Deret placeholder statis; TIDAK ada kontrol prev/next | Amati perilaku strip di live site; replikasi interaksinya bila terverifikasi (jangan jadikan carousel bila aslinya statis) | Medium |
| 13 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#e8e8e6, #1a1a1a, dst.) adalah PERKIRAAN VISUAL dari deskripsi "tema abu terang"; nama font tidak dipakai (tidak ada yang dipublikasikan) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 14 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: wordmark mengecil, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 15 | Homepage | Hero, strip media | Animasi (reveal saat scroll? hero quote word-by-word? hover judul?) | TIDAK ada animasi yang dibangun | Amati animasi di live site; replikasi hanya yang terverifikasi (rekomendasi animasi generation prompt Tole BUKAN observasi — jangan dibangun dari prompt itu) | Low |
| 16 | Semua halaman | Loader | Halaman kosong ~8–10 detik sebelum ter-render (Fase 0) | Tidak ada loader yang dibangun (loader tidak terverifikasi sebagai elemen) | Amati dari frame pertama (reload 2×) apakah ada layar loader; bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: Portfolio (anchor), About, TypoMonday Club, Online Course, Hire Me, Course Login — mengikuti Fase 0 (bukan "Work / About / Contact" yang disarankan Tole dari text fetch yang tidak memverifikasi nav).
- Hero: wordmark "Tomasz Novak East", quote, intro, "AVAILABLE FOR FREELANCE" — verbatim, TANPA tombol CTA (sesuai situs asli).
- Services: baris verbatim lengkap "Services, Web Design, Interaction Design, E-Commerce, Visual Design, Product" — sebagai baris teks, BUKAN chip (chip adalah rekomendasi audit format lama Tole, bukan situs asli).
- Sembilan studi kasus dalam urutan benar (2025 → 2024 → 2023) dengan tahun, creative fields, dan paragraf About lengkap verbatim; counter "01 / 04" (dan "01" untuk Luxury Presence, seperti tercatat).
- Footer homepage: teks lengkap termasuk "Available for freelance projects.", "Reach Out", "Linkedin", "X", "Instagram", "N 12.59019° / W 52.14375°"; TANPA heading kolom; TANPA quote testimonial (terkonfirmasi tidak ada).
- About: "Bio", paragraf pertama lengkap, 16 klien (ejaan "Henessey" dipertahankan), riwayat kerja, tiga penghargaan, hello@tomasznovakeast.example.
- TypoMonday Club: 29 entri Week 153–181, font Week 181/180 verbatim, promo kursus verbatim, footer "TYPOMONDAY CLUB / Designed & Crafted with Love by Tomasz Novak East / ©2026 Tomasz Novak East. All rights reserved." + Imprint, Privacy Policy.
- Tema abu terang; Inggris saja; tanpa toggle gelap/terang; tanpa pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada closing contact section "Let's work together", tidak ada filter tahun/bidang, tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, atau pemutar media yang berfungsi.
- Perbaikan audit format lama Tole (tambah contact section, footer, filter, chip, kontrol carousel, animasi) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16 (isi video, konflik media, wordmark header, urutan hero, halaman anak, font Week 153–179, poster, promo, heading About, kata footer terpotong, URL tautan, perilaku strip, layout tablet/mobile, animasi, loader).

## Batasan yang jujur
- Isi 23 video homepage TIDAK TERVERIFIKASI — semuanya menampilkan "Unable to play media" di browser Fase 0; replika memakai placeholder jujur, bukan isi video karangan, dan mencatatnya sebagai perbedaan (item 1).
- Isi di balik login (Course Login): isi tidak teramati, tidak dibangun; hanya tautan nav-nya yang direplikasi.
- Foto/gambar/video berhak cipta tidak disalin mentah — replika memakai placeholder dan stand-in gradien netral, dicatat sebagai perbedaan (item 1).
- Hex adalah perkiraan visual dari deskripsi "tema abu terang" — bukan nilai stylesheet; nama font tidak ada yang dipublikasikan, dicatat sebagai perbedaan (item 13), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
- Galeri Lapa Ninja (Mar 2025) vs live site saat ini: live site sudah berubah; replika mengikuti live site 22 Nov 2026.
