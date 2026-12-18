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
