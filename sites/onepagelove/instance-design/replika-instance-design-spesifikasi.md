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
