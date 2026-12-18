# Prompt Replika 1:1 — Sable & Co Systems Design — https://sablecosystems.example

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
9. Halaman kedua eksternal (Google Calendar booking) didokumentasikan di §9 saja (URL), TIDAK dibangun sebagai view di build. Tombol chat TIDAK dibangun. Jawaban FAQ TIDAK dibangun.

# Spesifikasi Replika 1:1 — Sable & Co Systems Design — https://sablecosystems.example

Gabungan No. 552 (DPS batch 71, OnePageLove; DPS #352). Diobservasi live 28 Nov 2026 ~04:37–04:44 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tombol pink "Book an intro call", satu halaman kedua dibuka (Google Calendar booking, eksternal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Sable & Co Systems
- URL: https://sablecosystems.example
- Jenis: situs studio desain produk — hero + galeri portofolio, layanan, audiens, harga, FAQ; satu homepage panjang + halaman kedua booking eksternal (Google Calendar).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman hitam dengan teks putih.
- Bilah atas: logo "✦ sablecosystems.example" di kiri dan tombol pink "Book an intro call" di kanan.
- Hero: kolom teks kiri dengan headline besar, di samping galeri gambar portofolio dua kolom.
- Di bawah hero: layanan (grid), audiens, dua kartu harga, "Who's behind Sable & Co Systems?", daftar "Questions" (FAQ), footer.
- Tombol chat duduk di kanan bawah halaman.
- Urutan halaman: bilah atas — hero + galeri — layanan — audiens — harga — Who's behind Sable & Co Systems? — Questions — footer.

## 3. Warna

- Latar hitam; teks putih.
- Tombol call-to-action pink terang.
- Kartu layanan abu-abu gelap.
- Gambar portofolio besar berwarna-warni (mockup aplikasi HP dengan latar pink pucat, biru pucat, dan teal).
- Huruf polos tegak.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline besar memakai huruf polos tegak.
- Isi memakai huruf polos tegak yang lebih kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero dua kolom: kolom teks kiri, galeri gambar portofolio dua kolom di kanan.
- Layanan dalam grid kartu.
- Harga dalam dua kartu berdampingan.
- FAQ sebagai daftar pertanyaan.
- Footer satu baris.

## 6. Komponen

- Bilah atas: "✦ sablecosystems.example" dan tombol pink "Book an intro call".
- Galeri portofolio: gambar mockup aplikasi HP (pink pucat, biru pucat, teal).
- Grid layanan 4 kartu: "Mobile app design", "Web app design", "Framer website", "Design audit".
- Audiens: "Early-stage founders", "In-house design teams", "Software agencies".
- Dua kartu harga: "Subscription" dan "Project".
- Daftar "Questions" (6 pertanyaan, jawaban tidak dibuka).
- Footer: "© 2024 Sable & Co Systems. All rights reserved".
- Tombol chat di kanan bawah (tidak dibuka).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Bilah atas: "✦ sablecosystems.example" / "Book an intro call"
- "Your product design partner — to transform your product ideas into modern, clean & functional design."
- "What are our services?"
- "Mobile app design" — "We'll design a clean and functional mobile app that's delightful to use"
- "Web app design" — "We'll design a sleek, responsive and easy-to-use web application"
- "Framer website" — "We'll design & build beautiful landing pages using Framer for your business"
- "Design audit" — "We'll help to review and uncover design issues in your existing product"
- "Who do we work with?" — "Early-stage founders" / "In-house design teams" / "Software agencies"
- "What's our rate?"
- "Subscription" — "$2,299 / month" — "Best for ongoing projects that require continuous design needs" — "One request at a time" / "Average 1-3 days delivery" / "Unlimited requests & revisions" / "Free to pause or cancel anytime"
- "Project" — "From $6,299" — "Suitable for bigger design projects that requires flexible packages & fixed timeline."
- "Prices are displayed in USD. Parity pricing is available for Malaysia-based startups & businesses."
- "Who's behind Sable & Co Systems?"
- "Questions" — "How to get started?" / "What tools are you using?" / "How async communication works?" / "How many design can I request?" / "How fast will I get my design?" / "What if I don't like the design?"
- Footer: "© 2024 Sable & Co Systems. All rights reserved"

## 8. Animasi

- Scroll: layout galeri bergeser antar langkah scroll; seksi-seksi masuk ke pandangan saat di-scroll. Perubahan transisi antar langkah tidak tertangkap di screenshot diam.
- Hover 2× pada tombol pink "Book an intro call": tidak ada perubahan terlihat.
- Load: layout sama pada kedua load.
- Video: tidak ada video yang teramati memutar; mockup HP adalah gambar diam.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi baris Terverifikasi pun "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing |
| 1 | Scroll — galeri portofolio dan seksi-seksi | Terverifikasi | tidak tercatat |
| 2 | Hover — tombol pink "Book an intro call" | BELUM TERAMATI | tidak tercatat |
| 3 | Load — seluruh halaman | BELUM TERAMATI | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Halaman kedua

- Booking — EKSTERNAL (Google Calendar): https://sablecosystems.example
- Dibuka lewat tombol "Book an intro call" di bilah atas.
- Teks verbatim yang terlihat:
  - "Gaddafi Rusli" / "Sable & Co Systems Design - Intro call" / "30 min appointments" / "Google Meet video conference info added after booking" / "Let's talk to see if sablecosystems.example is a good fit for you and your project." / "Select an appointment time" / "(GMT+03:00) Arabian Standard Time - Riyadh" / "November 2026" / "No availability during these days" / "Jump to the next bookable date"
- Halaman ini EKSTERNAL dan didokumentasikan saja — TIDAK dibangun di build (tombol "Book an intro call" di build adalah tautan mati/data-dead; URL di atas hanya didokumentasikan di sini).

## 10. Responsif

- Hanya ukuran desktop yang dicek (viewport 1919×998). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Galeri bergeser saat scroll (§8A Terverifikasi) di build diimplementasikan sebagai urutan langkah scroll: 3 mockup tampil satu per satu mengikuti posisi scroll (3 langkah sama besar sepanjang track hero — stand-in, pemetaan langkah tidak terukur) — stand-in/simulasi dengan nilai aktual: pergeseran mengikuti posisi scroll, tanpa durasi (durasi "tidak tercatat" di §8A). Tidak ada transisi berdurasi yang dipakai.
- Gambar-gambar portofolio di build memakai placeholder berlabel "[Gambar] ..." — bukan gambar asli.
- "9:41" yang tampil di mockup HP adalah teks gambar statis, bukan jam live — di build ditulis sebagai teks statis di dalam placeholder mockup.
- Isi "Who's behind Sable & Co Systems?" sebagian terpotong di screenshot dan tidak dilengkapi — di build hanya judulnya yang tampil, tanpa isi.
- Daftar "Questions" di build tampil sebagai daftar pertanyaan saja; jawabannya tidak dibuka saat observasi, jadi tidak ada jawaban yang dibangun dan tidak ada interaksi accordion.
- Tombol chat kanan-bawah tidak dibuka dan tidak pernah dibangun (chat widget, lihat §12).
- Kandidat terminal (TIDAK dipetakan ke §8A): tidak ada deklarasi transition/animation di CSS situs ini. Satu-satunya konteks gerak adalah konfigurasi spring di JS inline framer-motion (stiffness 400 / damping 30 / mass 1) — itu BUKAN durasi dalam detik dan tidak dipetakan ke elemen galeri, jadi §8A baris scroll tetap "tidak tercatat". Warna varian tombol tercatat di rule tombol, tapi konteks state-nya tidak tertulis di CSS, jadi tidak dipetakan ke baris hover.
- Headline visual "Your product design partner …" BUKAN tag `<h1>` di HTML mentah (0 tag h1; berupa elemen teks biasa) — hanya dicatat di sini; di build headline tetap tampil sebagai judul utama halaman.
- Harga dikutip verbatim: Subscription "$2,299 / month", Project "From $6,299", USD, parity pricing untuk Malaysia.
- Tidak ada kontradiksi internal yang teramati antara teks-teks di atas.

## 12. Yang TIDAK direplika / tidak teramati

- Jawaban FAQ ("Questions"): accordion tidak dibuka — tidak dibangun.
- Isi "Who's behind Sable & Co Systems?": sebagian terpotong di screenshot dan tidak dilengkapi — tidak dibangun; hanya judulnya yang tampil di build.
- Panel chat: tombol chat kanan-bawah tidak dibuka — chat widget TIDAK PERNAH dibangun.
- Halaman booking Google Calendar (§9): eksternal, didokumentasikan saja — TIDAK dibangun sebagai view di build.
- Gambar portofolio asli: aset gambar; di build memakai placeholder berlabel.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat menutupi halaman; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + bedah CSS dengan python3). Homepage HTTP 200, 208.694 byte. CSS: 0 file eksternal — situs Framer, CSS inline di HTML, 1 blok `<style>`, 109.014 karakter dianalisis.

- Durasi terukur: TIDAK ADA. Deklarasi `transition`/`animation` di CSS: tidak tercatat (nol). Yang ada hanya konfigurasi spring di JS inline (framer-motion, 4×, BUKAN CSS dan BUKAN durasi detik): `transition:{"damping":30,"delay":0,"mass":1,"stiffness":400,"type":"spring"}` — dicatat di sini sebagai konteks, bukan nilai terukur.
- Keyframes: tidak tercatat.
- Font: `Inter` (133×) — font utama; `Plus Jakarta Sans` (4×, @font-face) — headline.
- Warna: latar `#000` (18×); teks `#fff`; pink CTA `#f0115f` (background tombol "Book an intro call", 2×) + gradient `#f0115f → rgb(255,0,106)`; varian tombol `#c90449`; lain `#07172f`, `#e8edf4`, `#ffffff14`, `#0000000d`.
- Breakpoint: `809px`, `1279px`, `1799px`, `1800px`.
- Radius: `10px` (16×, kartu layanan), `9px` / `8px` (tombol), `12px` (2×), `48px` (2×), `100px` (1×).
- Ukuran teks: Headline (BUKAN `<h1>` — 0 tag h1 di HTML; berupa elemen `.framer-text`): 34px desktop / 30px / 26px, letter-spacing -1px, line-height 130%, warna rgb(255,255,255). Body: 15px (30×); lain 18px (8×), 14px, 12px, 20px.
- H1/container/grid: `<h1>`: tidak ada (0 tag). Container: `framer-*-container` (banyak, mis. `framer-q5i3y8-container` 6×). Inline style: 61 atribut mengandung `transform:none`; total 238 atribut `style=`.
- CATATAN PEMETAAN §8A: §8A-(1) scroll — kandidat, belum dipetakan (tidak ada durasi CSS; satu-satunya konteks gerak adalah spring JS framer-motion stiffness 400 / damping 30 / mass 1, tanpa satuan detik dan tanpa pemetaan ke elemen galeri — bukan nilai §8A). §8A-(2) hover tombol pink — kandidat, belum dipetakan (tidak ada transition CSS pada tombol; warna `#c90449` ada di rule tombol, tapi konteks state-nya tidak tertulis di CSS, jadi tidak dipetakan). §8A-(3) load — tidak ada kandidat (tidak ada keyframe/transition load di CSS).
