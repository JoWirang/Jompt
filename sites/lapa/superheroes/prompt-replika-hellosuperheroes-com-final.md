# Prompt Replika 1:1 — Forma Lab House (formalabhouse.example)

Replika situs Forma Lab House (gabungan No. 409) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Forma Lab House (formalabhouse.example)

- Nomor gabungan: 409 (DPS-500 #209)
- Sumber: Lapa
- Jenis: Situs agensi kreatif/periklanan ("Forma Lab House").
- URL: https://formalabhouse.example
- Diobservasi live (observasi ulang, screenshot-only): 27 November 2026 (batch 42). Homepage dimuat 2× (load awal + reload), scroll atas-bawah, hover 2× pada tautan kunci, satu halaman kedua dibuka (Work — https://formalabhouse.example). Banner cookie dibiarkan tak tersentuh di kedua load; tidak ada formulir yang diisi, tidak ada login yang dicoba. Laporan observasi pertama batch 42 TERKONTAMINASI dan hanya jejak audit — TIDAK dipakai; semua copy di bawah ini dari laporan observasi ulang.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Forma Lab House
- Deskripsi: situs agensi kreatif/periklanan; homepage dengan hero biru dan kartu-kartu proyek.
- Bahasa tampilan: Inggris.
- Judul halaman: "Forma Lab House - Saving the world from boring advertising" (judul `<title>` menurut inspeksi terminal; hero sendiri adalah gambar, bukan teks HTML — lihat §12).

## 2. Peta Situs

- Homepage: https://formalabhouse.example
- Halaman kedua yang dibuka: Work — https://formalabhouse.example
- Navigasi (header): "ABOUT", "WORK", "NEWS", "CULTURE", "BORING", "CONTACT", sakelar "BORE ME" ("OFF" / "ON").

## 3. Header & Navigasi

- Pita pengumuman di paling atas: "Ad Age Small Agency of the Year 2025!" (sebagian terpotong di tepi screenshot).
- Header putih dengan logo besar "Forma Lab House" di kiri dan menu di kanan: "ABOUT" "WORK" "NEWS" "CULTURE" "BORING" "CONTACT".
- Sakelar "BORE ME" dengan label "OFF" dan "ON" terlihat sebagai ikon tombol di kanan header; fungsinya tidak diuji → §12.
- Hover (masing-masing 2× pada "ABOUT" dan "WORK"): warna tautan berubah hitam menjadi biru secara instan, tanpa gerakan bertahap yang tertangkap.
- Aksen biru pada tautan aktif ("WORK" berwarna biru saat di halaman Work).

## 4. Hero

- Hero biru dengan headline raksasa dan gambar/media besar.
- Headline verbatim: "WE SAVE THE WORLD FROM BORING ADVERTISING." — kata "BORING" digaris luar (outline) di dalam gelembung bergaris.
- Media hero berganti adegan: pada tangkapan awal hero menampilkan globe bergaris di latar biru dengan headline; pada tangkapan berikutnya hero menampilkan foto pria berambut keriting memegang karton "VITA COCO" (adegan berbeda dari media yang sama). Jenis pastinya (GIF/video/slideshow) tidak dapat dipastikan dari screenshot.
- Muat pertama dan reload: gambar hero besar lambat dimuat — pada tangkapan awal area hero tampak biru kosong (1 gambar tercatat masih loading), baru kemudian gambar globe/teks tampil penuh.
- Catatan terminal: TIDAK ADA `<h1>` di homepage HTML (0 buah). Judul hero adalah GAMBAR (`home_hero.png` + GIF `home_video2.gif` di `#hero`), bukan teks. Teks caption hero di HTML — "Culture. Creators. Creativity. Tech. We build brands for what's next." — TIDAK disebut di laporan observasi ulang → §12, tidak dibangun.

## 5. Bagian Homepage

- "OUR SUPERPOWERS" — "Check out our superpowers and see how we save the world from boring advertising."
- Lima kartu layanan (judul verbatim, urutan tampil): "CREATIVE", "STRATEGY", "MEDIA & DATA", "SOCIAL & CONTENT", "PRODUCTION".
- Kalimat-kalimat berikut terlihat di section ini, dalam urutan tampil (pemetaan kalimat ke kartu TIDAK tercatat di laporan — lihat §11): "We make stuff people want to watch, love and share." — "SEE WHAT WE DID" — "ADVERTISING" — "We make ads people actually want to watch." — "BRANDED ENTERTAINMENT" — "We make content that people actually want to watch."
- "LATEST WORK" — "OUR WORK" (dua judul terlihat berurutan di screenshot).
- Kartu-kartu proyek (judul + deskripsi, verbatim, urutan tampil):
  1. "ODE TO THE ORDINARY" — "A Musical Serenade About the Things We Take for Granted"
  2. "MARC JACOBS BEAUTY: HOW TO NEW YORK" — "NYC Gets a Marc Jacobs Beauty x Google Makeover"
  3. "LIFE BY COHABS" — "Moving in is just the beginning"
  4. "GOOGLE DEEPMIND" — "One City. Five Artists. 10.000 MTA screens. Endless imagination."
- Tombol: "LOAD MORE".
- Kalimat penengah: "Our work is aimed at Gen Z and young millennials, although age doesn't really matter."
- Kartu-kartu proyek lanjutan (judul + deskripsi, verbatim, urutan tampil):
  5. "THE FOOTBALL FILES" — "Stories every football fan should know"
  6. "THE HINGE REALITY CHECK" — "Our Not Boring Guide to Modern Romance"
  7. "CREATIVE FLOW: ACTIVATED!" — "Envato puts creatives in the zone, no matter the chaos..."
  8. "BUICK ENVISTA GOES MAIN CHARACTER ENERGY" — "Beyond the hero film: Buick's new campaign is a first in automotive"
  9. "PUMA X FENTY" — "Kicking a winning sneaker launch"
  10. "POLAROID" — "Bringing the real to Polaroid"
- Tombol: "Load more...".
- Kalimat penutup: "We simply craft ideas and campaigns that people enjoy looking at, and love to engage with."
- Teks besar di bawah (terpotong di tepi screenshot): "Forma Lab House" [terpotong] — "Gen Z loves our work. So do" [terpotong].
- Gambar kartu proyek di homepage sebagian gagal dimuat: kartu tampil sebagai latar kuning berbutir dengan 2 gambar tercatat gagal (unavailable).
- Footer (alamat, email, telepon, tautan sosial, newsletter): TIDAK tertangkap screenshot → §12, tidak dibangun.

## 6. Work (Halaman Kedua)

- URL: https://formalabhouse.example
- Navigasi sama; "WORK" berwarna biru (aktif).
- Judul raksasa "WORK" (terpotong di tepi atas screenshot).
- Subjudul verbatim: "We are known for our not boring creative."
- Kartu proyek yang terlihat: "ODE TO THE ORDINARY" — "A Musical Serenade About the Things We Take for Granted"; "MARC JACOBS BEAUTY: HOW TO NEW YORK" [terpotong: "MARC JAC..."].
- Tombol: "Load more...".
- Gambar hero halaman Work (foto pria dengan karton Vita Coco) sama seperti adegan hero di homepage.
- Gambar kartu proyek sebagian gagal dimuat (latar biru berbintik, 2 gambar tercatat gagal).
- Animasi halaman kedua: tidak ada animasi tambahan yang terverifikasi.
- Footer halaman Work: TIDAK tertangkap screenshot → §12, tidak dibangun.

## 7. Footer

- TIDAK tertangkap screenshot di homepage maupun halaman Work (alamat kantor, email, telepon, tautan sosial, newsletter — tidak terlihat) → §12, tidak dibangun. Build TIDAK memiliki footer.

## 8. Animasi & Interaksi

- Otomatis: media hero berganti adegan (globe bergaris → foto pria berambut keriting memegang karton "VITA COCO") → TERVERIFIKASI, tidak tercatat. Jenis pastinya (GIF/video/slideshow) tidak dapat dipastikan dari screenshot.
- Load: gambar hero lambat dimuat (area biru kosong lalu terisi gambar) — indikator loading, bukan animasi → BELUM TERAMATI.
- Hover tautan "ABOUT" dan "WORK" 2×: warna berubah hitam menjadi biru secara instan, tanpa gerakan bertahap yang tertangkap → BELUM TERAMATI.
- Pita atas "Ad Age Small Agency of the Year 2025!": gerakan berjalan tidak terverifikasi dari tangkapan → BELUM TERAMATI.
- Scroll atas-bawah: kartu tampil utuh di setiap posisi scroll; tidak ada gerakan fade/slide yang tertangkap → BELUM TERAMATI.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Otomatis: media hero berganti adegan (globe bergaris → foto pria berambut keriting memegang karton "VITA COCO") — jenis pastinya (GIF/video/slideshow) tidak dapat dipastikan | Otomatis, hero homepage | TERVERIFIKASI | tidak tercatat |
| 2 | Load: gambar hero lambat dimuat (area biru kosong lalu terisi) — indikator loading | Load dan reload, hero homepage | BELUM TERAMATI (indikator loading) | tidak tercatat |
| 3 | Hover tautan "ABOUT"/"WORK": hitam → biru secara instan, tanpa gerakan bertahap | Hover 2×, tautan navigasi | BELUM TERAMATI (perubahan keadaan tanpa gerakan terukur) | tidak tercatat |
| 4 | Pita atas "Ad Age Small Agency of the Year 2025!": gerakan berjalan tidak terverifikasi | Pita atas, seluruh halaman | BELUM TERAMATI | tidak tercatat |
| 5 | Scroll: kartu tampil utuh di setiap posisi, tidak ada fade/slide yang tertangkap | Scroll atas-bawah, kartu proyek | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1. Belum teramati: 4.

## 9. Warna & Tipografi

- Latar biru cerah pada hero, putih pada section bawah, kartu kuning bertekstur.
- Headline raksasa hitam, sangat tebal, huruf tanpa kait, huruf besar semua; kata "BORING" digaris luar (outline) di dalam gelembung.
- Judul kartu hitam tebal huruf besar; deskripsi memakai huruf berkait (serif) pada beberapa kalimat.
- Aksen biru pada tautan aktif ("WORK" berwarna biru saat di halaman Work).
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Work

- URL: https://formalabhouse.example (lihat §6 untuk seluruh teks).
- Animasi di sana: gambar hero sama seperti adegan hero di homepage; tidak ada animasi tambahan yang terverifikasi; durasi tidak tercatat.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Media hero di build diwakili dua adegan statis (globe bergaris dan foto pria berambut keriting memegang karton "VITA COCO") yang berganti secara instan lewat timer stand-in 5 detik — interval ini adalah stand-in build, BUKAN durasi asli; durasi asli "tidak tercatat" dan §8A #1 tetap "tidak tercatat".
- Pemuatan lambat gambar hero di build tidak direplika sebagai loading (area biru kosong saat load tidak dibangun sebagai perilaku) — §8A #2 tetap "tidak tercatat".
- Hover tautan nav di build: hitam → biru secara instan (tanpa transisi berdurasi), sesuai observasi perubahan keadaan; §8A #3 tetap "tidak tercatat".
- Gambar kartu proyek di build berupa blok placeholder netral kuning bertekstur (tanpa foto asli); 2 gambar yang tercatat gagal dimuat di situs asli diwakili blok placeholder yang sama — judul dan teks memakai verbatim laporan.
- Footer TIDAK dibangun (tidak tertangkap screenshot — lihat §12).
- Banner cookie TIDAK dibangun (lihat §12).
- Semua tombol/tautan data-dead (tidak berfungsi); tidak ada elemen audio di build.
- Pemetaan kalimat deskripsi ke kartu "OUR SUPERPOWERS" TIDAK tercatat di laporan observasi ulang: kalimat "We make stuff people want to watch, love and share.", "We make ads people actually want to watch.", dan "We make content that people actually want to watch." tampil di section itu, tetapi laporan tidak menyatakan kalimat mana milik kartu mana. Build menampilkan kelima judul kartu, lalu ketiga kalimat verbatim dalam urutan tampil sebagai blok teks section — BUKAN sebagai deskripsi kartu tertentu. "SEE WHAT WE DID", "ADVERTISING", dan "BRANDED ENTERTAINMENT" ditampilkan verbatim dalam urutan tampil yang sama.
- Dua label tombol muat tercatat apa adanya: "LOAD MORE" (setelah 4 proyek pertama) dan "Load more..." (setelah 10 proyek) — keduanya dibangun, bukan disatukan.
- Teks terpotong ("Ad Age Small Agency of the Year 2025!" sebagian terpotong; "Forma Lab House" dan "Gen Z loves our work. So do" terpotong) dibangun verbatim + penanda [terpotong], tanpa dilengkapi.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Banner cookie — HANYA §12, TIDAK di build. Teks verbatim: "YUM COOKIES!" — "We use cookies to make your experience less boring. Like when we put pineapple on our freshly baked cookies." — tombol: "Privacy Policy" — "That's okay" — "Decline". Banner dibiarkan tak tersentuh, tidak diterima atau ditutup.
- Footer homepage dan halaman Work (alamat kantor, email, telepon, tautan sosial, newsletter) — TIDAK tertangkap screenshot → BELUM TERAMATI, jangan dikarang, tidak dibangun.
- Sakelar "BORE ME / OFF ON" — terlihat di header tetapi fungsinya TIDAK diuji → BELUM TERAMATI. Build menampilkan sakelar sebagai kontrol data-dead tanpa fungsi.
- Isi halaman ABOUT, NEWS, CULTURE, BORING, CONTACT — TIDAK diamati → BELUM TERAMATI, jangan dikarang.
- Detail gambar kartu yang gagal dimuat — TIDAK diamati → BELUM TERAMATI.
- Teks caption hero di HTML menurut inspeksi terminal — "Culture. Creators. Creativity. Tech. We build brands for what's next." — TIDAK disebut di laporan observasi ulang → tidak dibangun.
- Judul hero "WE SAVE THE WORLD FROM BORING ADVERTISING." — TERKONFIRMASI terlihat di screenshot observasi ulang (observasi pertama benar di bagian ini), meskipun TIDAK ADA sebagai teks HTML karena hero adalah gambar (`home_hero.png` + `home_video2.gif`); judul `<title>` situs ("Forma Lab House - Saving the world from boring advertising") konsisten dengan kalimat tersebut. Dibangun sebagai teks headline.
- Judul dari laporan observasi pertama yang SALAH dan TIDAK dibangun: "FEATURED WORK" (0× di homepage HTML termasuk payload RSC) dan "FROM BORING TO BRILLIANT" (0× di homepage HTML termasuk payload RSC). Yang benar menurut observasi ulang: "LATEST WORK" / "OUR WORK" + section "OUR SUPERPOWERS" (5 kartu: CREATIVE, STRATEGY, MEDIA & DATA, SOCIAL & CONTENT, PRODUCTION).
- Nilai terminal 600ms (transisi `#hero img.hero_image, #hero video`) dan 300ms (transisi `.navigation a, .navigation span`) HANYA tercatat di section INSPEKSI TERMINAL sebagai nilai terminal-only dan TIDAK dipetakan ke §8A (pergantian adegan hero adalah media GIF — tidak ada durasi CSS; hover nav adalah perubahan keadaan instan — lihat §11).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://formalabhouse.example — dicek terminal 27 Nov 2026 19:25 UTC (22:25 Riyadh / 02:25 WIB 28 Nov), homepage 66.631 byte, HTTP 200, 7 file CSS tertaut (semua HTTP 200):
  - `/_next/static/css/e555454f231f3a34.css` — 18.627 byte
  - `/_next/static/css/219d2883363ae456.css` — 5.131 byte
  - `/_next/static/css/a28a9a33feb11f1f.css` — 3.554 byte
  - `/_next/static/css/3974829449019d7d.css` — 5.870 byte
  - `/_next/static/css/72fdda11b5252d04.css` — 6.454 byte
  - `/_next/static/css/28604cd466a0a93a.css` — 6.709 byte
  - `/_next/static/css/5cf56e4087fcffcd.css` — 16.835 byte
  - Catatan: 7 URL CSS lain di HTML adalah duplikat escaped dari 7 file yang sama. Tidak ada blok `<style>` inline.
- Durasi (dihitung ulang dengan regex ketat; hitungan kasar "6s ×11" adalah artefak `.6s` — SUDAH dikoreksi): 0,6 s (×10), 0,4 s (×5), 0,3 s (×4), 1 s (×3), 0,5 s (×3), 0,1 s (×2), 1,6 s (×1), 1,2 s (×1). Angka "2s–6s" tunggal adalah `animation-delay` menu mobile (1 s–6 s berjenjang, lihat bawah).
- Transisi/animasi ber-selector (terpilih):
  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | `#hero img.hero_image, #hero video` — transition all | **600ms** | ease-in-out | file CSS |
  | `#hero .caption` — transition all | **400ms** | ease-in-out | file CSS |
  | `#hero.loaded .caption` — transition-delay | **1000ms** (delay) | — | file CSS |
  | `#loader-in` — transition opacity | **400ms** | ease-in-out | file CSS |
  | `#loader-in span.shape` — transition all | **1600ms** | cubic-bezier(.94,-.03,.83,.14) | file CSS |
  | `#loader-in.out span.shape` — transition-duration | **1000ms** | — | file CSS |
  | `#loader-out` — transition all | **300ms** | cubic-bezier(.94,-.03,.83,.14) | file CSS |
  | `#site_header` — transition all | **1200ms** | ease | file CSS |
  | `.navigation a, .navigation span` — transition all | **300ms** | ease | file CSS |
  | `.mobile_navigation` + link `a:nth-child(1n–6n)` — transition all | **600ms** | ease | file CSS |
  | `.mobile_navigation` link — animation-delay berjenjang | **1000ms / 2000ms / 3000ms / 4000ms / 5000ms / 6000ms** | — | file CSS |
  | `#cookies` — transition all | **500ms** | ease-in-out | file CSS |
  | `.link_cards .link_card`, `.article_card` — transition top | **500ms** | cubic-bezier(.4,0,.2,1) | file CSS |
  | `.article_card .image img/video` — transition all | **600ms** | cubic-bezier(.4,0,.2,1) | file CSS |
  | `.article_card .details .caption h3`, `#footer .social_links a` | **300ms** | ease | file CSS |
  | `#footer .contact a` | **400ms** | ease | file CSS |
  | `.button`, `.form button` | **100ms** | ease | file CSS |
- Class `navigation` ADA di homepage HTML — header memakai class ini.
- Easing: `ease` (×17), `ease-in-out` (×5), `cubic-bezier(.4,0,.2,1)` (×3), `cubic-bezier(.94,-.03,.83,.14)` (×2, loader).
- @keyframes (1): `bg-animation` — translate mengembara (0%→10%→…→100%: translate 0 / −2% / −4%,5% / 2%,−10% / … / 5%). PENTING: keyframes ini DIDEFINISIKAN tetapi TIDAK PERNAH dirujuk oleh deklarasi `animation:` mana pun di CSS yang diunduh (dead CSS — tidak ada durasi yang terikat padanya).
- Font: Helvetica/sans-serif (×13), "PP Editorial New" (×11+4), "Circular Std Book" (×10, @font-face ×3), "degular-display" (×6), "slick" (@font-face ×1, ikon carousel).
- Warna (teratas): #000 (×54), #FFF (×21), #2F68DC (biru hero, ×7+6), #FDFF3E (kuning, ×4), #F73736 (merah, ×4), #E7E7E7 (×3), #747474 (×3), #FFFFFF, #3069DD, #656565, #1D1D20.
- Breakpoint: 768 px (×16), 1024 px (×7), 1200 px (×6), 1300 px (×3), 1600 px (×3), 1366 px / 570 px / 1400 px / 3000 px (×2), 550 / 576 / 900 / 1250 / 1450 / 2200 px.
- Border-radius: 50 px (×6), 0 (×5), 48 px (×5), 50% (×3), 48px 48px 0 0 / 0 0 48px 48px (×3), 12 px (×3), 40 px (×2), 35 px, 28 px.
- Ukuran teks: 4 rem (×10), 20 px (×9), 24 px (×8), 50 px (×8), 2 rem (×7), 36 px (×7), 5 rem (×6), 70 px (×6), 80 px (×5), 40 px (×5), 1,35 rem (×5), 60 px (×5), 30 px (×5), 1,2 rem (×5), 18 px / 32 px / 16 px / 2,5 rem (×5), 13 rem (×1, display terbesar).
- H1: TIDAK ADA `<h1>` di homepage HTML (0 buah). Judul hero adalah GAMBAR (`home_hero.png` + GIF `home_video2.gif` di `#hero`), bukan teks. Teks caption hero di HTML: "Culture. Creators. Creativity. Tech. We build brands for what's next." — kalimat ini TIDAK disebut di laporan observasi ulang.
- Container/grid: `.container` — `max-width: 1920px; margin: auto; padding: 0 30px`; `.wrapper`, `.articles_wrapper`, `.card_wrapper`.
- Kaitan dengan §8A — OVERRIDE (aturan keras, mengalahkan saran pemetaan file terminal):
  - §8A #1 (media hero berganti adegan: globe bergaris → foto pria berambut keriting memegang karton "VITA COCO") — TERVERIFIKASI, tetap "tidak tercatat". Media hero adalah GIF (`home_video2.gif`); pergantian adegan adalah isi media, bukan durasi CSS. Nilai terminal `#hero img.hero_image, #hero video { transition: all .6s ease-in-out; }` = **600ms** dicatat di sini sebagai nilai terminal-only (transisi munculnya gambar hero saat load, bukan durasi pergantian adegan). TIDAK dipetakan ke §8A. Pendukung terminal-only: `#hero.loaded .caption` 400 ms dengan `transition-delay: 1s` (caption muncul 1 detik setelah hero berstatus loaded).
  - §8A #2 (load: gambar hero lambat dimuat — area biru kosong lalu terisi) — BELUM TERAMATI, tetap "tidak tercatat". "Lambat"-nya adalah waktu jaringan, bukan durasi CSS; loader `#loader-in` (shape 1,6 s + keluar 1 s, opacity 0,4 s) adalah terminal-only dan tidak disebut di §8A laporan ulang.
  - §8A #3 (hover tautan "ABOUT"/"WORK": hitam → biru instan) — BELUM TERAMATI, tetap "tidak tercatat". Nilai terminal `.navigation a, .navigation span { transition: all .3s ease; }` = **300ms** dicatat di sini sebagai nilai terminal-only. TIDAK dipetakan ke §8A: hover yang teramati adalah perubahan warna instan tanpa gerakan bertahap.
  - §8A #4 (pita atas "Ad Age Small Agency of the Year 2025!") — BELUM TERAMATI, tetap "tidak tercatat". Tidak ada nilai terminal yang teratribusi ke pita ini.
  - §8A #5 (scroll: kartu tampil utuh) — BELUM TERAMATI, tetap "tidak tercatat". Nilai terminal kartu artikel (top 0,5 s / gambar 0,6 s) adalah terminal-only; gerakan kartu saat scroll tidak tertangkap observasi ulang.
  - Terminal-only, tidak dipetakan: `#site_header` 1,2 s, `.mobile_navigation` 0,6 s + delay 1–6 s, `#cookies` 0,5 s, `bg-animation` (keyframes tanpa durasi — dead CSS).
- Anti-fabrikasi (terminal): HIT — "Ad Age Small Agency of the Year 2025!" (bar pengumuman, ×4 di payload), "Ode to the Ordinary", "Marc Jacobs Beauty", "YUM COOKIES", teks cookie "We use cookies to make your experience less boring…". ABSENT dari homepage HTML (raw + token-sequence, termasuk payload RSC) — "WE SAVE THE WORLD FROM BORING ADVERTISING" (PENJELASAN: hero situs ini adalah GAMBAR, jadi judul ini sangat mungkin tertulis DI DALAM gambar dan dibaca dari screenshot oleh observasi browser — ketidakhadiran di teks HTML saja TIDAK membuktikan fabrikasi untuk string ini; judul `<title>` situs konsisten dengan kalimat tersebut); "FEATURED WORK" (judul section lazimnya teks HTML, bukan gambar — di-flag); "FROM BORING TO BRILLIANT" (tidak ada di seluruh HTML termasuk payload RSC — di-flag). Penilaian terminal: hero gambar menjelaskan 1 dari 3 string yang hilang; 2 judul section ("FEATURED WORK", "FROM BORING TO BRILLIANT") tetap tidak terverifikasi di homepage HTML.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Forma Lab House sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan: pita atas "Ad Age Small Agency of the Year 2025!" [terpotong]; header putih dengan logo besar "Forma Lab House" dan menu "ABOUT", "WORK", "NEWS", "CULTURE", "BORING", "CONTACT" plus sakelar data-dead "BORE ME" ("OFF" / "ON"); hero biru dengan headline raksasa "WE SAVE THE WORLD FROM BORING ADVERTISING." (kata "BORING" digaris luar di dalam gelembung) dan dua adegan media yang berganti instan lewat timer stand-in 5 detik — adegan 1 globe bergaris di latar biru, adegan 2 foto pria berambut keriting memegang karton "VITA COCO" (keduanya sebagai blok placeholder, tanpa foto asli); section "OUR SUPERPOWERS" + "Check out our superpowers and see how we save the world from boring advertising." + lima kartu "CREATIVE", "STRATEGY", "MEDIA & DATA", "SOCIAL & CONTENT", "PRODUCTION" lalu blok teks verbatim dalam urutan tampil: "We make stuff people want to watch, love and share.", "SEE WHAT WE DID", "ADVERTISING", "We make ads people actually want to watch.", "BRANDED ENTERTAINMENT", "We make content that people actually want to watch."; section "LATEST WORK" — "OUR WORK" dengan 10 kartu proyek verbatim (ODE TO THE ORDINARY, MARC JACOBS BEAUTY: HOW TO NEW YORK, LIFE BY COHABS, GOOGLE DEEPMIND, lalu "LOAD MORE", lalu kalimat "Our work is aimed at Gen Z and young millennials, although age doesn't really matter.", lalu THE FOOTBALL FILES, THE HINGE REALITY CHECK, CREATIVE FLOW: ACTIVATED!, BUICK ENVISTA GOES MAIN CHARACTER ENERGY, PUMA X FENTY, POLAROID, lalu "Load more...") sebagai blok placeholder kuning bertekstur; kalimat "We simply craft ideas and campaigns that people enjoy looking at, and love to engage with."; teks besar "Forma Lab House" [terpotong] dan "Gen Z loves our work. So do" [terpotong]. Tambahkan tampilan kedua "Work" di file yang sama (tautan nav "WORK"): judul raksasa "WORK" [terpotong], "We are known for our not boring creative.", kartu "ODE TO THE ORDINARY" dan "MARC JACOBS BEAUTY: HOW TO NEW YORK" [terpotong: "MARC JAC..."], tombol "Load more...", hero dengan adegan foto pria dengan karton Vita Coco; nav "WORK" berwarna biru saat tampilan ini aktif. Hover tautan nav: hitam → biru secara instan (tanpa transisi berdurasi). JANGAN bangun footer (tidak tertangkap screenshot). JANGAN bangun banner cookie "YUM COOKIES!" — hanya §12. JANGAN bangun "FEATURED WORK" atau "FROM BORING TO BRILLIANT" (salah, 0×). JANGAN bangun elemen video atau audio. Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
