# Prompt Replika 1:1 — Craft Cohort One — https://craftcohortone.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

---

# Spesifikasi Replika 1:1 — Craft Cohort One — https://craftcohortone.example

Gabungan No. 449 (DPS batch 50, SiteInspire). Diobservasi live 28 Nov 2026 (~00:28–00:35 +03, browser task, Env 1, desktop). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Craft Cohort One School, domain terpisah). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Craft Cohort One
- URL: https://craftcohortone.example
- Jenis: halaman pintu ganda (dua pintu: Studio / School), satu layar penuh, tanpa headline.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Kiri: latar belakang hampir hitam, teks dan gambar garis kuning mustard.
- Kanan: latar belakang kuning mustard, teks dan gambar garis hitam.
- Jenis huruf sans italic besar dan membulat untuk "Studio" dan "School"; sans italic kecil untuk "2015 - 2022".
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Tidak ada navigation bar, tidak ada logo, tidak ada footer pada homepage.
- Satu-satunya tautan adalah kedua belah halaman itu sendiri.

## 4. Hero

- Homepage tidak memiliki kalimat headline sama sekali. Halaman adalah satu layar penuh yang terbagi menjadi dua belah sama besar:
  - Belah kiri, latar belakang hitam, gambar garis kuning berupa batu nisan retak bertuliskan "2015 - 2022", di bawahnya dengan huruf italic sans besar berwarna kuning: "← Studio"
  - Belah kanan, latar belakang kuning mustard, gambar garis hitam berupa pensil besar, di bawahnya dengan huruf italic sans besar berwarna hitam: "School →"
- Tidak ada teks lain pada halaman ini.

## 5. Isi homepage

- Tidak ada konten lain — halaman tepat setinggi satu viewport, tidak bisa di-scroll.

## 6. Footer

- Tidak ada footer pada homepage.

## 7. Halaman kedua — Craft Cohort One School (https://craftcohortone.example)

- Catatan: halaman ini adalah situs TERPISAH (craftcohortone.example), dibuka di tab baru dari "School →" — didokumentasikan sebagai halaman kedua, bukan dibangun sebagai sub-halaman craftcohortone.example.
- Header: logo "Craft Cohort One School" kiri atas; nav "Home" "Program" "Learn" "About" "Shop"; tombol "Donate" (biru terang, kanan atas).
- Hero, kiri: "non-traditional animation school. free for students." (sans hitam kecil) dan di bawahnya, dalam blok besar bergaya stabilo kuning: "ANIMATION IS FOR EVERYONE" (huruf kapital hitam). Kanan: foto berwarna besar sebuah ruang kelas dengan headline "WE'RE BUILDING A NEW TYPE OF SCHOOL." dan di bawahnya "Applications are open! We are currently accepting students for our Fall 2026 Cohort."
- Bagian-bagian selanjutnya, terverifikasi tangkapan layar:
  - "A new type of school" / "Aspiring students are often met with a paywall at art schools, making it difficult to have a diverse" [terpotong] / "Craft Cohort One finds empty seats at animation studios and offers a curriculum that is free for students to l" [terpotong] / "We are looking for like-minded people to help us expand our method to a network of participating stu" [terpotong] / "Our Method"
  - "From Studio to School" / "Craft Cohort One started as an animation studio in Detroit and quickly became a valued partner to many top For" [terpotong] / "After being acquired by Duolingo, the Craft Cohort One name lives on with a new mission — to change the world" [terpotong] / "Our Story"
  - "Be part of our growth." / "We want our curriculum in hundreds of studios nationwide, supplementing their internship programs or" [terpotong] / "The more studios that opt in, the more opportunities there are for students." / "And we don't want to stop there. The more support we have, the more impact we can have on the future" [terpotong] / "Our Roadmap"
  - "Hear from our students." / "I liked the workflow here more than my internship because it was formatted in a sense that you had to really be self-motivated, but the resources and the direction were much stronger." / "— Taylor Stanislawski" / "Our Students" (tombol biru)
  - "Help us out!" (putih di atas biru terang) / "We're a 501c(3) non-profit organization, which means we rely on community and industry support to keep us running." / "All your donations go directly to expanding our program, keeping the curriculum relevant to the industry, and providing students with the tools and software they need to succeed." / "❤ Donate" (tombol kuning, kanan bawah).
- Blok footer/kontak halaman ini tidak tertangkap dalam tangkapan layar, sehingga alamat dan daftar tautannya tidak dikutip di sini.

## 8. Animasi

- Load fade/brighten: pada kedua load, halaman mula-mula tampak sangat gelap/redup (kedua belah meredup, kuning menjadi zaitun kusam, teks samar), lalu mencerah ke kontras penuh hitam/mustard. Terlihat identik pada kedua load.
- Hover pada "← Studio": tidak ada perubahan yang terlihat pada tangkapan layar — tidak ada perluasan, perubahan warna, tooltip, atau pergeseran belah mana pun.
- Hover pada "School →": tidak ada perubahan yang terlihat pada tangkapan layar.
- Tidak ada animasi scroll, carousel, atau gerakan lain yang terlihat; halaman tidak bisa di-scroll.
- Durasi load fade/brighten tidak terukur — "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load fade/brighten (redup → kontras penuh) | Page load dan reload, kedua belah halaman | Terverifikasi | tidak tercatat |
| 2 | Hover on "← Studio" | Hover, belah kiri | BELUM (tidak ada perubahan yang terlihat) | tidak tercatat |
| 3 | Hover on "School →" | Hover, belah kanan | BELUM (tidak ada perubahan yang terlihat) | tidak tercatat |
| 4 | Scroll animation / carousel / other motion | Scroll, homepage | BELUM (halaman tidak bisa di-scroll; tidak ada gerakan lain yang terlihat) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: satu layar, dua belah yang bisa diklik — "← Studio" (kiri, hitam) dan "School →" (kanan, mustard). Halaman kedua Craft Cohort One School (domain terpisah craftcohortone.example): header "Craft Cohort One School" — hero "ANIMATION IS FOR EVERYONE" / "WE'RE BUILDING A NEW TYPE OF SCHOOL." — "A new type of school" — "From Studio to School" — "Be part of our growth." — "Hear from our students." — "Help us out!" / "❤ Donate".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Gambar batu nisan dan pensil adalah gambar garis (line drawing); di build digambar ulang sebagai SVG garis sederhana — bukan gambar asli.
- Foto ruang kelas pada halaman School diganti placeholder berlabel (bukan foto asli).
- Teks yang terpotong pada halaman School ditulis apa adanya seperti terlihat, tidak dilengkapi.
- Durasi load fade/brighten di build adalah placeholder implementasi (durasi asli "tidak tercatat").
- Belah "← Studio" tidak memiliki halaman tujuan yang terdokumentasi (studio disajikan sebagai selesai, "2015 - 2022"); di build belah ini tidak mengarah ke halaman mana pun.
- Warna latar belakang halaman School tidak dideskripsikan dalam laporan observasi; di build dipakai putih sebagai latar netral.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun, baik di craftcohortone.example maupun di halaman Craft Cohort One School.
- Deskripsi tautan "Legacy Studio Work" (untuk "← Studio") dan "Craft Cohort One School" (untuk "School →") hanya ada di data halaman, bukan teks yang terlihat di tangkapan layar; tidak dibangun.
- Blok footer/kontak halaman Craft Cohort One School tidak tertangkap dalam tangkapan layar; alamat dan daftar tautannya tidak dikutip dan tidak dibangun.
- Tidak ada harga yang terlihat di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://craftcohortone.example — dicek terminal 28 Nov 2026, homepage 12.633 byte (HTTP 200), CSS 1 file, `_next/static/css/e7b3766840cff319.css` 20.960 byte, total 20.956 karakter.
- Platform: Next.js (static export, `__NEXT_DATA__` buildId `UEBcKdxafc3VakZJURBh8`).
- Font: **`Transcript`** (sans utama: `Transcript,ui-sans-serif,system-ui,…`), **`GT-Alpina-Condensed`, serif**, **`ABC Monument Grotesk Mono`, monospace**. Tidak ada file woff2 di HTML.
- Warna token: `--color-black: #262626`, `--color-yellow: #ffc846`, `--color-white: #fff`, `--color-grey: #999`.
- Durasi & easing:

| elemen | durasi | easing | sumber |
|---|---|---|---|
| transition opacity (aturan umum) | .3s | cubic-bezier(.5,1,.9,1) | next.css |
| transition opacity (aturan umum) | .1s | ease | next.css |
| transition transform | .32s | cubic-bezier(.445,.05,.55,.95) | next.css |
| transition all / background-color / color | .3s | ease | next.css |
| transition-duration | .15s (1×) | — | next.css |
| link hover opacity | — | opacity .3 saat hover (`.link--opacity:hover{opacity:.3}`) | next.css |

- Keyframes: **tidak ada** (`@keyframes` 0).
- Easing tersering: ease 25×, cubic-bezier(.5,1,.9,1) 2×, cubic-bezier(.23,1,.32,1) 1×, cubic-bezier(.445,.05,.55,.95) 1×.
- Layout & mobile: **grid `grid-cols-1`, `800:grid-cols-2`** (dua pintu); link "← Studio" / "School →": `text-48`, `800:text-62`, `1200:text-72`, `1400:text-96`, italic, tengah; `body class="bg-black text-yellow"`; section `px-20`, `h-half-screen`, `800:h-full-screen`, `gap-20`, `800:gap-30`. Breakpoint: 800px / 1000px / 1200px / 1400px. Radius tersering: 100px 3×, 100% 1×, 4px 1×. Font-size di CSS: 4.8rem / 6.2rem / 7.2rem / 9.6rem (masing-masing 1× — cocok dengan skala text-48→96). Tidak ada H1 (halaman memang tanpa headline).
- Terkait §8A laporan:
  - Load fade/brighten: **tidak tercatat** durasinya — bukti awalnya ada: `<main style="opacity:0">` (halaman mulai transparan, lalu di-fade-in oleh JS — chunk `pages/index-*.js`, kemungkinan framer-motion); di CSS hanya ada transition opacity .3s cubic-bezier(.5,1,.9,1) yang **tidak dapat dipastikan** pasangannya dengan `<main>`, jadi durasi fade tetap tidak tercatat.
  - Hover Studio / School: tidak ada perubahan tercatat di CSS selain opacity .3 pada `.link--opacity:hover` (aturan generik, bukan khusus dua pintu ini).
- Yang belum teramati: durasi load fade-in (di JS, bukan CSS); ukuran teks "2015 - 2022" di tombstone (bagian dari SVG, bukan teks HTML).
