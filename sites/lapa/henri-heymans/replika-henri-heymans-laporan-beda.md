# LAPORAN PERBEDAAN — Replika vs Situs Asli: Iris Lindholm Group (irislindholmgroup.example)
# URL: https://irislindholmgroup.example
# JENIS SITUS: Portofolio — creative developer, portfolio 2025
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: SEMUA hex adalah PERKIRAAN VISUAL, bukan nilai stylesheet. Tidak ada hex atau
# nama font yang dipublikasikan situs ini; tidak ada nilai third-party reported.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/20-henri-heymans/henri-heymans/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-henri-heymans-spesifikasi.md) dan kedua berkas
# sumber (prompt.md Tole + lapa-fase-0-batch2-2026-11-22.md bagian 10), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 34 (9 gerakan terdokumentasi, 5 belum teramati — blob gate morph/berputar, entry instan, nav pinned + hover WORKS, transisi putih ke /works, hero statis; Gallery/Contact/proyek individual/footer belum teramati).

## Ringkasan
- File replika: henri-heymans/index.html (satu halaman, ~18 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (H1 "HEY. I'M Iris Lindholm Group - A 29 YEARS OLD FRENCH CREATIVE DEVELOPER", "CLICK TO ENTER",
  "RECOGNITIONS & AWARDS (15)", 7× "SITE OF THE DAY PIXELLAURELS" + 7× "DEVELOPER AWARD PIXELLAURELS"
  + "INDEPENDENT OF THE YEAR NOMINEE" — total 15 baris award, "hello@irislindholmgroup.example",
  "DESIGNED BY ELIAS PARROW", "Iris Lindholm Group — 2025", "JAVASCRIPT / VUE / NUXT / THREEJS /
  GSAP / HEADLESS CMS", marquee "CREATIVE DEVELOPMENT PORTFOLIO 2025 SHOWCASE OF Iris Lindholm Group",
  paragraf bio lengkap huruf kapital, label "A, CREATIVE WEB, DEVELOPMENT, SHOWCASE",
  "IOTY 2024 PIXELLAURELS", "— SAY HELLO! ✌️").
- Yang paling merusak kemiripan: isi Works (8 proyek) dan Gallery TIDAK tercatat di kedua sumber
  (berada di balik gerbang entry saat observasi Tole; Fase 0 hanya mencatat jumlah 8), sehingga
  kedua section itu hanya slot + penanda; dan ada KONFLIK CASING antara catatan Tole
  (sentence-case, dari DOM fetch lapisan pra-masuk) dan Fase 0 (HURUF KAPITAL, dari browser live)
  yang diputuskan mengikuti Fase 0 — keputusan ini perlu verifikasi live.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Works (8) | Delapan proyek dengan judul, gambar, dan tautan (berada di balik gerbang entry) | Delapan slot kosong + penanda "[Work N of 8 — title, image and link not recorded]" | Observasi live pasca-masuk (klik "CLICK TO ENTER", catat judul/gambar/tautan kedelapan proyek verbatim), lalu bangun isi Works | Critical |
| 2 | Homepage | Gallery | Galeri dengan item dan gambar | Hanya judul "GALLERY" + penanda — isi tidak dibangun | Observasi live pasca-masuk, catat jumlah item, gambar, dan caption galeri verbatim, lalu bangun | Critical |
| 3 | Homepage | Hero, Bio, Technologies, Contact, Awards — casing | KONFLIK SUMBER: Fase 0 (browser live) merekam teks HURUF KAPITAL; catatan Tole (DOM fetch) merekam sentence-case ("Hey. I'm Iris Lindholm Group…", "Javascript / Vue / Nuxt / ThreeJS / GSAP/ headless-CMS", "hello@irislindholmgroup.example", "Recognitions & Awards (15)") | Build mengikuti Fase 0 (HURUF KAPITAL) | Observasi ulang live dan tentukan casing tampil yang benar (kemungkinan DOM sentence-case di-render uppercase lewat CSS, atau lapisan pra/pasca-masuk berbeda casing); samakan bila ternyata sentence-case | High |
| 4 | Homepage | Intro gate | Blob fluid hitam-putih animasi WebGL (Three.js) menutupi halaman saat tiba | Overlay gelap + blob pendekatan CSS (blur + animasi drift) + tombol "CLICK TO ENTER" | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa WebGL asli — blob CSS adalah pendekatan yang ditandai, bukan WebGL. Perbaikan terbaik: bangun blob fluid dengan canvas/WebGL sederhana bila perilaku aslinya teramati rinci | High |
| 5 | Homepage | Hero / Bio | Foto potret besar Iris Lindholm Group (headless-CMS-hosted, 2396×3594) | Stand-in SVG/gradien abu-abu dengan siluet + label "PORTRAIT — STAND-IN" | Foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 6 | Homepage | Awards — "See live" | Tiap item awards adalah tautan "See live" ke proyek eksternal | Tautan "See live" dengan href "#" (URL tidak tercatat) | Observasi ulang dan catat URL tiap tautan "See live", lalu isi href-nya | Medium |
| 7 | Homepage | Awards — casing per baris | Casing tiap baris di catatan Tole bercampur ("Site of the day" vs "SITE OF THE DAY", "Developer award" vs "developer award") | Jenis award memakai casing Fase 0 ("SITE OF THE DAY PIXELLAURELS" / "DEVELOPER AWARD PIXELLAURELS"); nama proyek dan teks "See live" per baris dipertahankan seperti catatan Tole | Observasi ulang live dan catat casing tiap baris persis seperti tampil; samakan bila berbeda | Medium |
| 8 | Homepage | Bio — penempatan paragraf | Per Fase 0 paragraf bio ada di hero; per catatan Tole paragraf yang sama ada di bawah label "MYSELF" pada lapisan pra-masuk | Paragraf lengkap SATU KALI di hero; section Bio berisi label "MYSELF", potret, TECHNOLOGIES, dan awards | Observasi ulang live: apakah paragraf bio tampil dua kali (hero + Bio) atau sekali; pindahkan/duplikasi sesuai hasil observasi | Medium |
| 9 | Homepage | Header/nav, Awards | URL anchor nav (BIOGRAPHY/WORKS/GALLERY/CONTACT) dan URL "See live" tidak tercatat | Nav memakai anchor in-page (#biography, #works, #gallery, #contact) sebagai pendekatan; "See live" memakai href "#" | Catat URL anchor dan URL eksternal yang benar dari live site; ganti pendekatan | Medium |
| 10 | Homepage | Animasi GSAP, marquee | Animasi GSAP (reveal saat scroll/masuk viewport) dan marquee footer strip dengan kecepatan/arahan tertentu | Animasi masuk sederhana (fade + translateY via IntersectionObserver) + marquee 22s linear; keduanya ditandai sebagai pendekatan | Amati efek reveal dan marquee live (trigger, durasi, arah, kecepatan); samakan bila terverifikasi | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#0a0a0a, #ffffff, #111111, dst.) adalah PERKIRAAN VISUAL; font adalah sans-serif sistem generik (tidak ada nama font yang dipublikasikan) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Low |
| 12 | Semua halaman | Responsif, header saat scroll | Layout tablet/mobile dan perilaku header saat scroll (fixed? menyusut?) | Fallback responsif dasar (media query: kolom ditumpuk, nav membungkus) — layout ini ASUMSI, bukan hasil observasi; perilaku header saat scroll tidak dibangun | Amati situs asli di viewport tablet dan mobile serta perilaku header saat scroll, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Intro gate: overlay gelap menutupi halaman saat tiba + tombol "CLICK TO ENTER" yang saat diklik menyingkap konten; setelah masuk konten TERANG (latar putih, tipe hitam); tanpa toggle gelap/terang.
- Hero: H1 verbatim huruf kapital + paragraf bio lengkap verbatim huruf kapital; tanpa tombol CTA lain.
- Nav: "BIOGRAPHY", "WORKS", "GALLERY", "CONTACT", "TWITTER", "INSTAGRAM", "LINKEDIN", "EMAIL" + label "A, CREATIVE WEB, DEVELOPMENT, SHOWCASE".
- Bio: label "MYSELF"; TECHNOLOGIES "JAVASCRIPT / VUE / NUXT / THREEJS / GSAP / HEADLESS CMS".
- Awards: judul "RECOGNITIONS & AWARDS (15)" + 15 baris lengkap (1 nominasi "IOTY 2024 PIXELLAURELS", 7× SITE OF THE DAY, 7× DEVELOPER AWARD) dengan nama proyek verbatim dari catatan Tole dan casing "See live" per baris dipertahankan.
- Contact: "hello@irislindholmgroup.example — SAY HELLO! ✌️" + sosial EMAIL / TWITTER / INSTAGRAM / LINKEDIN.
- Footer: marquee "CREATIVE DEVELOPMENT PORTFOLIO 2025 SHOWCASE OF Iris Lindholm Group" + "Iris Lindholm Group — 2025" + "DESIGNED BY ELIAS PARROW".
- Urutan section: intro gate → hero → Bio → Works (8) → Gallery → Contact (satu halaman, anchor in-page).
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, video, audio, peta, pengalih bahasa, atau login/paywall.
- Perbaikan audit format lama Tole (tambah works preview strip di landing layer, normalisasi casing awards, H1 tunggal sebagai "fix") SENGAJA tidak diterapkan sebagai penambahan — aturan Moy: Works hanya slot + penanda (bukan judul karangan), casing mengikuti Fase 0, H1 tunggal sudah sesuai hasil visual Fase 0.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang pasca-masuk untuk menutup item 1, 2, 3, 6, 7, 8, 9, 10, 12 (isi Works dan Gallery, casing tampil, URL "See live" dan anchor nav, penempatan paragraf bio, animasi GSAP/marquee, layout tablet/mobile, perilaku header saat scroll).

## Batasan yang jujur
- Isi di balik gerbang entry (Works dan Gallery) tidak teramati pada pass ini — hanya jumlah Works (8) yang tercatat; replika menampilkan slot + penanda, bukan isi karangan.
- Foto potret berhak cipta tidak disalin mentah — replika memakai stand-in SVG/gradien, dicatat sebagai perbedaan (item 5).
- Blob intro WebGL asli tidak direplikasi — replika memakai pendekatan CSS yang ditandai, dicatat sebagai perbedaan (item 4).
- Hex dan nama font: perkiraan visual / generik — bukan nilai stylesheet, dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Data yang ditampilkan adalah snapshot observasi 22 Nov 2026.
