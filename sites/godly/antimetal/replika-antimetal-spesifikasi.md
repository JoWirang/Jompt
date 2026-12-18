# Spesifikasi Replika 1:1 — Threadline House

- Website URL: https://threadlinehouse.example
- JENIS SITUS: SaaS / AI ops — company profile / landing page multi-halaman (autonomous system for production)
- Tanggal observasi: 26 Nov 2026, 09:21–09:35 +03 (Asia/Riyadh), observasi visual live desktop oleh Agot (Environment 1)
- Catatan: semua nilai hex di dokumen ini adalah perkiraan visual, bukan nilai dari stylesheet.
- Sumber: laporan inspeksi visual batch 16 (`inspeksi-visual-batch16-2026-11-26.md`, bagian "Threadline House") saja. Tidak ada observasi tambahan.
- Varian kanonis: VARIAN TERANG (terulang pada reload 09:35). Varian gelap yang teramati 09:21–09:34 didokumentasikan lengkap di §12 dan TIDAK dicampur ke dalam build varian terang.

---

## 1. IDENTITAS

- Nama situs: Threadline House
- URL: https://threadlinehouse.example
- Jenis situs: SaaS / AI ops — landing page multi-halaman (company profile + blog + book-a-demo + careers eksternal Ashby)
- Judul tab homepage: "Threadline House"
- Tanggal observasi: 26 Nov 2026, 09:21–09:35 +03 (Asia/Riyadh), desktop, Environment 1
- Tidak ada sign-in, pembelian, pengisian/pengiriman formulir, atau klik tombol cookie/persetujuan selama observasi.

## 2. PETA SITUS

- Situs BANYAK HALAMAN.
- Halaman utama yang direplika:
  - Homepage — https://threadlinehouse.example (varian terang, kanonis)
  - Blog — https://threadlinehouse.example — judul "Blog · Threadline House"
  - Book a Demo — https://threadlinehouse.example — judul "Book a demo · Threadline House"
  - Careers — tertaut ke eksternal https://threadlinehouse.example — judul "Threadline House Jobs" (direplika sebagai halaman daftar peran)
  - Halaman 404 — untuk /pricing, /about, /contact (ketiganya menghasilkan 404 yang sama)
- Halaman yang TIDAK dibuka / TIDAK direplika isinya: Docs, Guides, Glossary, Integrations, Trust Center, Terms, Privacy (hanya tertaut di footer, tidak dibuka); apa pun di balik "Sign In" (tidak diklik); halaman produk terpisah Anvil / Warden / Patrol / Finch (tidak ada tautan halaman tersendiri yang terlihat — produk tersebut tampil sebagai tab/seksi di homepage).
- Hierarki: Homepage → Blog, Careers, Book a Demo (dari header); Homepage → semua halaman footer; /pricing, /about, /contact tidak tertaut di header/footer — hanya dibuka langsung dan menghasilkan 404.

## 3. PALET WARNA

Semua hex adalah PERKIRAAN VISUAL dari tangkapan layar, bukan nilai dari stylesheet.

- Latar utama varian terang: putih / putih hangat — perkiraan #FFFFFF / #FAFAF7.
- Teks utama: hitam pekat / abu sangat gelap — perkiraan #111111 / #1A1A1A.
- Teks sekunder: abu-abu sedang — perkiraan #6B7280.
- Aksen oranye (titik-titik animasi hero, aksen produk): oranye terang — perkiraan #F97316 / #EA580C.
- Latar hero: gradien gelap oranye / cokelat / hijau — perkiraan #2A1A0E (cokelat gelap) → #C2410C (oranye gelap) dengan sentuhan hijau gelap perkiraan #3F6212. Gradien berubah saat pemuatan (lihat §8A).
- Panel demo produk: latar terang dengan kartu putih dan garis pemisah tipis abu-abu — perkiraan #F3F4F6 (garis).
- Tombol utama: gelap (teks putih di atas latar gelap) — perkiraan #111111; tombol sekunder: latar terang dengan garis.
- Footer: latar terang, sama dengan badan halaman (tidak ada footer gelap yang tercatat pada varian terang).

## 4. TIPOGRAFI

- Font display (H1 hero dan judul section): sans-serif grotesque, berat medium (teramati) — jenis huruf persis tidak tercatat.
- Font isi: sans-serif, berat regular — jenis huruf persis tidak tercatat.
- Font mono/label: tidak ada font mono yang teridentifikasi secara pasti — tidak tercatat.
- H1 hero: besar, rata kiri (teramati pada varian terang). Ukuran persis tidak tercatat.
- Judul section: ukuran sedang-besar, rata kiri (teramati).
- Alignment umum: rata kiri untuk teks badan dan judul.
- Line-height, ukuran relatif persis, dan nama font: tidak tercatat.

## 5. LAYOUT UMUM

- Container tengah dengan lebar maksimum — lebar persis tidak tercatat; padding sisi ada di kiri-kanan (tidak diukur).
- Section disusun vertikal dari atas ke bawah, satu kolom utama; panel demo produk di bawah hero.
- Garis pemisah tipis antar-section tertentu — tebal persis tidak tercatat.
- Radius sudut: kartu/panel bersudut membulat kecil (perkiraan, tidak diukur); tombol berbentuk pil / bersudut membulat.
- Bayangan: panel demo produk memakai bayangan lembut (perkiraan visual).
- Full-bleed: hero memakai latar gradien yang membentang penuh; konten teks di dalam container.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (varian terang, kanonis)

1. Header (logo "Threadline House", nav "Blog", "Careers", "Sign In", tombol "Book a Demo")
2. Hero — H1 "Production that runs itself.", subteks, tombol "Book a Demo"
3. Panel demo produk — "Why is checkout slower?" + kartu statistik demo
4. Strip "Trusted by engineering teams at" — Logitech, Wendy's, Infinite Machine, Hanover Park, Pocket
5. "How Threadline House works"
6. Kisah pelanggan Pocket — "Threadline House helps us stay focused on product by resolving issues as they come in."
7. "Patrol finds what your alerts don't." + tab produk Patrol
8. "Understand how your environment works."
9. "Your system, at your command."
10. Kisah pelanggan Finch Legal
11. Kutipan Ben Lutch (Google) + tombol "Play the video with sound"
12. "Put Threadline House to work." + tombol "Try Now"
13. "From the research log" + karusel artikel
14. Footer

### 6.2 Blog (/blog)

1. Header (sama seperti homepage)
2. Area arsip — heading tertinggi yang terlihat "Archive"
3. Artikel unggulan — "We used Threadline House to resolve 76% of our production errors in one day"
4. Filter — "All", "Engineering", "Product", "Research", "Browse all topics", "Archive"
5. Daftar artikel
6. Kolom "Search posts"
7. Footer (sama seperti homepage)

### 6.3 Book a Demo (/book-a-demo)

1. Header (sama seperti homepage)
2. H1 "Book a demo" + teks pengantar + daftar "What you get:"
3. Formulir demo
4. Footer (sama seperti homepage)

### 6.4 Careers (Ashby eksternal, https://threadlinehouse.example)

1. H1 "Open roles"
2. Teks pengantar + "Explore roles"
3. "9 open roles", "All offices", "New York"
4. Kolom "Search" dan "Filter by Team"
5. Daftar lowongan (10 peran teramati — lihat §7.4 dan §12)
6. Footer Ashby — tidak tercatat

### 6.5 Halaman 404 (/pricing, /about, /contact)

1. "Page not found"
2. "The page you are looking for does not exist."
3. "Back home"

## 7. PER SECTION

### 7.1 Header (semua halaman, varian terang)

- Logo (kiri): "Threadline House".
- Nav (tengah/kanan): "Blog", "Careers", "Sign In".
- Tombol CTA (kanan): "Book a Demo".
- Tidak ada dropdown, kolom pencarian, atau ikon keranjang/akun di header yang tercatat.
- Perilaku header saat scroll: tidak tercatat.

### 7.2 Hero (homepage, varian terang)

- H1 (verbatim): "Production that runs itself."
- Subteks (verbatim): "The autonomous system for production that diagnoses, fixes, and prevents issues across your environment."
- Tombol hero (satu saja pada varian terang): "Book a Demo".
- Latar hero: gradien gelap oranye/cokelat/hijau yang berubah saat pemuatan; teks muncul dengan animasi titik oranye yang membentuk huruf (lihat §8A).
- Foto asli hero: tidak ada foto hero yang teridentifikasi — latar gradien + teks.

### 7.3 Panel demo produk (homepage, di bawah hero)

- Pertanyaan demo (verbatim): "Why is checkout slower?"
- Kartu/statistik demo (verbatim, semuanya adalah CONTOH demo produk, bukan harga produk):
  - "7 Patrols running"
  - "5 Errors found"
  - "$1,200 Savings" (contoh demo produk — beri label contoh demo)
  - "24 Events"
  - "Today's issues 3"
  - "Today's improvements 2"
  - "Checkout falling 0.9% of requests since deploy v3.2.1"
- Panel berupa panel aplikasi dengan kartu Issues/Improvements dan indikator. Foto produk asli diganti panel placeholder berlabel.

### 7.4 Strip kepercayaan (homepage)

- Label (verbatim): "Trusted by engineering teams at"
- Logo/nama (verbatim, urutan seperti teramati): Logitech, Wendy's, Infinite Machine, Hanover Park, Pocket.
- Logo berupa teks/nama merek; tidak ada angka statistik di strip ini.

### 7.5 "How Threadline House works" (homepage)

- Judul (verbatim): "How Threadline House works"
- Teks (verbatim): "Threadline House automates production engineering so your team can focus on building."
- Empat langkah (verbatim, urutan seperti teramati):
  1. "Models your environment"
  2. "Triages incoming signals"
  3. "Shows what needs attention"
  4. "Fixes and verifies"
- Teks tambahan (verbatim): "See Threadline House in action."
- Tombol (verbatim): "Get Started" (tombol ini tidak diklik; perilakunya tidak tercatat).

### 7.6 Kisah pelanggan Pocket (homepage)

- Kutipan (verbatim): "Threadline House helps us stay focused on product by resolving issues as they come in."
- Nama (verbatim): "Mihir Penugonda"
- Jabatan (verbatim): "Head of Engineering, Pocket"
- Statistik (verbatim, nilai awal yang teramati): "0 % fewer recurring incidents"
- Catatan jujur: angka awal 0%; teks alt gambar menyebut "the after field is 45% emptier", sehingga kemungkinan menghitung naik ke 45% — nilai akhir TIDAK terverifikasi live (lihat §8A dan §12).

### 7.7 "Patrol finds what your alerts don't." (homepage)

- Judul (verbatim): "Patrol finds what your alerts don't."
- Teks (verbatim): "Put Patrol to work"
- Tab produk (verbatim, urutan seperti teramati): Ledger, Surveyor, Tuner, Medic, Planner, Sentinel, Sleuth.
- Panel tab — angka/teks yang teramati (verbatim):
  - "412 checks"
  - "22% idle"
  - "~$840/mo in projected savings" (contoh demo produk — beri label contoh demo)
  - "Right-size idle staging capacity"
  - "3.2× more capacity than the workload needs."
- Tab mana yang aktif saat observasi dan isi panel per tab: tidak tercatat (lihat §12).

### 7.8 "Understand how your environment works." (homepage)

- Judul (verbatim): "Understand how your environment works."
- Tiga poin (verbatim, urutan seperti teramati):
  - "Connects the dots."
  - "Knows who owns what."
  - "Remembers your decisions."
- Teks isi lebih panjang / deskripsi tiap poin: tidak tercatat (terpotong / tidak terbaca dalam ekstraksi).

### 7.9 "Your system, at your command." (homepage)

- Judul (verbatim): "Your system, at your command."
- Teks (verbatim):
  - "Ask questions. Direct the work."
  - "Works where you work."
- Teks isi lebih panjang: tidak tercatat.

### 7.10 Kisah pelanggan Finch Legal (homepage)

- Kutipan (verbatim): "Compared to our internal bot, Threadline House is more comprehensive and connects the dots across our data"
- Nama (verbatim): "Armando Canals"
- Jabatan (verbatim): "Applied ML, Finch Legal"
- Statistik (verbatim, nilai awal yang teramati): "0 % less time spent investigating issues"
- Catatan jujur: angka awal 0%; teks alt gambar menyebut "declining by 82%", sehingga kemungkinan menghitung naik ke 82% — nilai akhir TIDAK terverifikasi live (lihat §8A dan §12).

### 7.11 Kutipan Ben Lutch + video (homepage)

- Kutipan (verbatim, TERPOTONG dalam ekstraksi — jangan lengkapi): "You may be able to build software rapidly, but if people can't depend on it, if you can't figure ou"
- Nama (verbatim): "Ben Lutch"
- Jabatan (verbatim): "VP of Engineering"
- Perusahaan (verbatim): "Google"
- Tombol (verbatim): "Play the video with sound" (tidak diklik).
- Video: TIDAK ada elemen `<video>` yang teridentifikasi dalam ekstraksi halaman. Tombol direplikasi sebagai panel berlabel; video tidak diputar; durasi tidak tercatat.

### 7.12 "Put Threadline House to work." (homepage)

- Judul (verbatim): "Put Threadline House to work."
- Teks (verbatim, TERPOTONG dalam ekstraksi — jangan lengkapi): "Threadline House works alongside your team to understand your environment, keep it running, and make it bet"
- Tombol (verbatim): "Try Now" (tidak diklik; perilakunya tidak tercatat).

### 7.13 "From the research log" (homepage)

- Judul (verbatim): "From the research log"
- Tautan (verbatim): "View all articles"
- Tombol karusel (verbatim): "Previous articles", "Next articles" (tidak diklik).
- Artikel (verbatim, urutan seperti teramati):
  1. "Denoising production alerts to make on-call easier" — Oct 23, 2026
  2. "Compressing Production Telemetry for Agents" — Aug 3, 2026
  3. "We used Threadline House to resolve 76% of our production errors in one day" — Jun 10, 2026
  4. "How we automated technical implementation" — Engineering, Jun 5, 2026
  5. "Introducing Threadline House for Coding Agents" — Product, Apr 16, 2026
- Kategori artikel 1–3: tidak tercatat. Gambar kartu artikel: tidak tercatat secara detail — diganti panel placeholder berlabel.

### 7.14 Footer (semua halaman)

- Kolom "Company" (verbatim): "Careers", "Blog"
- Kolom "Resources" (verbatim): "Docs", "Guides", "Glossary", "Integrations"
- Kolom "Compliance" (verbatim): "Trust Center", "Terms", "Privacy"
- Baris status (verbatim): "All Systems Normal"
- Teks (verbatim): "Built in NYC"
- Tagline (verbatim): "The Autonomous System for Production"
- Teks kepatuhan (verbatim): "SOC 2, GDPR, and HIPAA compliant."
- Tautan (verbatim): "Threadline House"
- Alamat jalan, email, nomor telepon: TIDAK ADA di footer.
- Baris copyright: tidak tercatat / tidak terlihat.

### 7.15 Blog (/blog)

- Judul halaman: "Blog · Threadline House"
- H1: tidak tercatat / tidak terlihat (heading tertinggi yang terlihat: "Archive").
- Artikel unggulan (verbatim):
  - "We used Threadline House to resolve 76% of our production errors in one day"
  - "Meet Threadline House — the autonomous system for production"
  - "Introducing Threadline House for Coding Agents"
- Filter (verbatim): "All", "Engineering", "Product", "Research", "Browse all topics", "Archive"
- Formulir: kolom "Search posts" (tidak diisi).
- Harga: tidak ada.
- Daftar artikel lengkap di luar tiga unggulan di atas: tidak tercatat.

### 7.16 Book a Demo (/book-a-demo)

- Judul halaman: "Book a demo · Threadline House"
- H1 (verbatim): "Book a demo"
- Teks pengantar (verbatim): "Tell us a little about yourself and your infrastructure. We'll take it from there."
- Daftar "What you get:" (verbatim):
  - "A live walkthrough of Threadline House on your infrastructure"
  - "A scoped plan for your first issue and improvement"
  - "Answers from an engineer, not a sales rep"
- Formulir (field, urutan seperti teramati; tidak diisi; tombol "Submit" tidak diklik):
  - "First name"
  - "Last name"
  - "Work email"
  - "Company name"
  - "Job title"
  - "Company size"
  - "What do you want Threadline House to do for you? (optional)"
  - "I agree to receive marketing emails" (checkbox)
  - Tombol: "Submit"
- Harga: tidak ada.
- Placeholder tiap field dan mana yang wajib: tidak tercatat.

### 7.17 Careers (Ashby eksternal — https://threadlinehouse.example)

- Judul halaman: "Threadline House Jobs"
- H1 (verbatim): "Open roles"
- Teks (verbatim): "We're rebuilding production engineering from the ground up, with AI."
- Teks (verbatim): "If you want to work on hard problems with a world-class team, this is the place."
- Tautan (verbatim): "Explore roles"
- Header daftar (verbatim): "9 open roles", "All offices", "New York"
- Formulir: kolom "Search" dan "Filter by Team" (tidak diisi).
- Daftar lowongan (verbatim; gaji adalah GAJI, bukan harga produk — beri label gaji):
  1. "Applied ML Engineer, Platform" — gaji $200K–$400K — New York
  2. "Applied ML Engineer, World Model" — gaji $200K–$400K — New York
  3. "Applied ML Engineer, Anvil" — gaji $200K–$400K — New York
  4. "Applied ML Engineer, Warden" — gaji $200K–$400K — New York
  5. "Applied ML Engineer, Patrol" — gaji $200K–$400K — New York
  6. "ML/Platform Engineer" — gaji $200K–$400K — New York
  7. "Software Engineer, Security & Compliance" — gaji $200K–$400K — New York
  8. "Visual Designer" — gaji tidak tercatat — New York
  9. "Technical SDR" — gaji $100K–$200K — Remote - US
  10. "Marketing Manager" — gaji $150K–$250K — Remote - US
- ANOMALI: header Ashby menulis "9 open roles" tetapi daftar yang teramati berisi 10 peran (lihat §12). Replika mempertahankan teks header "9 open roles" apa adanya dan menampilkan ke-10 peran seperti teramati.

### 7.18 Halaman 404 (/pricing, /about, /contact)

- Ketiga URL menghasilkan halaman 404 yang sama (judul tab: "Threadline House").
- Teks (verbatim):
  - "Page not found"
  - "The page you are looking for does not exist."
  - "Back home"
- Tidak ada harga di halaman mana pun dari ketiganya. TIDAK ADA harga produk Threadline House yang dipublikasikan — jangan buat halaman pricing dengan harga.

## 8. KOMPONEN & INTERAKSI

- Header: nav statis; tombol "Book a Demo" menuju /book-a-demo; "Sign In" tidak diklik (di balik sign-in, tidak direplika isinya).
- Panel demo produk: panel statis dengan kartu Issues/Improvements dan indikator; perilaku animasi indikator tidak teramati.
- Tab produk Patrol: tujuh tombol (Ledger / Surveyor / Tuner / Medic / Planner / Sentinel / Sleuth) yang dapat diperluas/diciutkan — perilaku klik tidak terverifikasi (tombol tidak diklik).
- Karusel "From the research log": tombol "Previous articles" / "Next articles" — perilaku klik tidak terverifikasi (tidak diklik).
- Filter blog: "All" / "Engineering" / "Product" / "Research" — perilaku klik tidak terverifikasi.
- Formulir Book a Demo: field terlihat, tidak diisi; tombol "Submit" tidak diklik.
- Tombol video: "Play the video with sound" — tidak diklik; tidak ada elemen `<video>` yang teridentifikasi.
- Tombol "Get Started" (§7.5) dan "Try Now" (§7.12): tidak diklik; perilaku tidak tercatat.
- Scroll-reveal / hover: tidak tercatat (tidak diukur secara terpisah).
- Cookie banner / pop-up / modal: TIDAK ADA yang terlihat di halaman mana pun yang dibuka.

## §8A. ANIMASI / GERAKAN

Satu baris per gerakan. Status: V = terverifikasi, B = belum teramati, X = tidak ada di situs.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Urutan pemuatan awal homepage | Pemuatan awal halaman | Layar pertama hitam kosong, lalu gradien oranye/cokelat, lalu teks hero muncul dengan animasi titik-titik oranye | tidak tercatat | V |
| 2 | Pemuatan ulang homepage | Reload halaman | Layar putih kosong sesaat, lalu hero muncul | tidak tercatat | V |
| 3 | Animasi titik oranye hero | Pemuatan hero | Teks hero muncul dengan animasi titik-titik oranye yang membentuk huruf (terlihat "Pro…" dengan titik-titik pada pemuatan awal) | .1s ease-out both per huruf (hdx-mint-stream-letter-in, CSS); .32s cubic-bezier(.22,1,.36,1) both (hdx-wf-text-out, CSS) | V |
| 4 | Perubahan gradien latar hero | Pemuatan halaman | Latar hero gradien gelap oranye/cokelat/hijau berubah saat pemuatan | tidak tercatat | V |
| 5 | Penghitung "0 % fewer recurring incidents" (kisah Pocket) | Scroll ke section kisah Pocket | Angka awal 0%; kemungkinan menghitung naik ke 45% (teks alt gambar menyebut "the after field is 45% emptier") — nilai akhir tidak terverifikasi live | tidak tercatat | B |
| 6 | Penghitung "0 % less time spent investigating issues" (kisah Finch Legal) | Scroll ke section kisah Finch Legal | Angka awal 0%; kemungkinan menghitung naik ke 82% (teks alt gambar menyebut "declining by 82%") — nilai akhir tidak terverifikasi live | tidak tercatat | B |
| 7 | Karusel "From the research log" | Klik "Previous articles" / "Next articles" | Karusel artikel bergeser ke artikel sebelumnya / berikutnya | tidak tercatat | B |
| 8 | Tab produk Patrol (Ledger / Surveyor / Tuner / Medic / Planner / Sentinel / Sleuth) | Klik tab | Tab diperluas/diciutkan dan panel konten berganti | patrol-lib-dot-in .35s, patrol-lib-fade-in .8s .3s, patrol-lib-result-in .6s .9s — cubic-bezier(.22,1,.36,1) (CSS) | B |
| 9 | Scroll-reveal section | Scroll halaman | Section muncul saat masuk viewport | .8s cubic-bezier(.22,1,.36,1) backwards (scroll-reveal, CSS) | B |
| 10 | Efek hover (tombol, tautan, kartu) | Hover kursor | Perubahan visual saat hover | 150ms (default transition, --default-transition-duration:.15s, CSS) | B |
| 11 | Indikator panel demo produk | Pemuatan / berjalan | Kartu Issues/Improvements dan indikator panel aplikasi berubah | ctx-type 1.1s ease-in-out infinite, ctx-caret 1s step-end infinite, ctx-flow .6s linear infinite (CSS) | B |
| 12 | Loader spinner / persentase / progress bar | Pemuatan halaman | Tidak ada logo, teks, persentase, spinner, atau progress bar loader yang terlihat | tidak tercatat | X |
| 13 | Marquee strip "Trusted by engineering teams at" | Pemuatan / berjalan | Tidak ada gerakan marquee yang teramati pada strip kepercayaan | tidak tercatat | X |
| 14 | Pemutaran video di balik tombol "Play the video with sound" | Klik "Play the video with sound" | Tidak ada elemen `<video>` yang teridentifikasi; tombol tidak diklik; autoplay dan durasi tidak tercatat | tidak tercatat | X |

Terdokumentasi: 4 gerakan. Belum teramati: 10 gerakan/elemen.

## 9. ALUR

### 9.1 Alur Book a Demo

1. Pengguna membuka /book-a-demo (dari tombol "Book a Demo" di header/hero).
2. Pengguna membaca "What you get:" (3 butir).
3. Pengguna mengisi field: First name → Last name → Work email → Company name → Job title → Company size → "What do you want Threadline House to do for you? (optional)" → checkbox "I agree to receive marketing emails".
4. Pengguna menekan "Submit".
5. Langkah setelah submit: tidak tercatat (tombol tidak diklik; formulir tidak diisi).

### 9.2 Alur pencarian Blog

1. Pengguna mengetik di kolom "Search posts".
2. Hasil pencarian: tidak tercatat (kolom tidak diisi).

### 9.3 Alur Careers (Ashby)

1. Pengguna membuka https://threadlinehouse.example dari tautan "Careers".
2. Pengguna membaca "Open roles" dan daftar 10 peran.
3. Pengguna dapat memakai kolom "Search" dan "Filter by Team".
4. Langkah lamaran: tidak tercatat (tidak ada lamaran yang dimulai).

### 9.4 Alur navigasi 404

1. Pengguna membuka /pricing, /about, atau /contact langsung.
2. Halaman "Page not found" tampil dengan teks "The page you are looking for does not exist."
3. Pengguna menekan "Back home" untuk kembali ke homepage.

## 10. RESPONSIF

- Observasi hanya desktop (tangkapan layar 1919×998, Environment 1).
- Tata letak tablet: tidak tercatat / belum terverifikasi.
- Tata letak mobile: tidak tercatat / belum terverifikasi.
- Perilaku header, hero, panel demo, dan tab Patrol di layar kecil: tidak tercatat — jangan ditebak.

## 11. YANG TIDAK ADA

- TIDAK ADA harga, paket, tier, atau tabel harga produk di halaman mana pun yang dibuka (homepage, blog, Book a Demo, Careers).
- TIDAK ADA halaman pricing yang berfungsi — /pricing menghasilkan 404.
- TIDAK ADA halaman /about atau /contact yang berfungsi — keduanya menghasilkan 404.
- TIDAK ADA loader/preloader dengan logo, teks, persentase, spinner, atau progress bar.
- TIDAK ADA elemen `<video>` yang teridentifikasi di halaman mana pun yang dibuka.
- TIDAK ADA banner cookie, pop-up, atau modal di halaman mana pun yang dibuka.
- TIDAK ADA kolom pencarian di header; TIDAK ADA newsletter di homepage.
- TIDAK ADA alamat jalan, email, atau nomor telepon di footer.
- TIDAK ADA baris copyright yang tercatat di footer.
- TIDAK ADA halaman produk terpisah untuk Anvil / Warden / Patrol / Finch.
- TIDAK ADA marquee yang teramati pada strip kepercayaan.
- TIDAK ADA H1 yang tercatat di halaman /blog (heading tertinggi yang terlihat: "Archive").

## 12. YANG BELUM PASTI

- **DUA varian homepage teramati — varian GELAP (09:21–09:34) vs varian TERANG (terulang di reload 09:35).** Mana yang kanonis: tidak tercatat. Build memakai varian TERANG sebagai kanonis. Isi varian GELAP yang teramati (lengkap, untuk arsip — JANGAN dicampur ke build varian terang):
  - Nav sama, tetapi tombol hero: "Get Started" DAN "Book a Demo" (dua tombol, bukan satu).
  - Strip kepercayaan: "Trusted by product teams running on" — Amazon Web Services, Cloudflare, Google Cloud, Datadog, Databricks, Snowflake, Vercel.
  - Seksi: "Every environment, finally legible".
  - Seksi: "Ask it anything."
  - Tab produk: Anvil / Warden / Patrol / Finch (bukan Ledger / Surveyor / Tuner / Medic / Planner / Sentinel / Sleuth).
  - Seksi: "Your system, always in safe hands" (bukan "Your system, at your command.").
  - Perlu dicek ulang: varian mana yang tampil secara konsisten, dan apakah varian gelap adalah A/B test, tampilan berdasarkan waktu/sesi, atau halaman yang berbeda.
- **Statistik count-up:** "0 % fewer recurring incidents" kemungkinan menghitung naik ke 45% dan "0 % less time spent investigating issues" kemungkinan menghitung naik ke 82% (berdasarkan teks alt gambar: "the after field is 45% emptier" dan "declining by 82%") — nilai akhir TIDAK terverifikasi live; durasi animasi tidak tercatat.
- **Teks terpotong dalam ekstraksi (jangan lengkapi dengan karangan):**
  - Kutipan Ben Lutch: "You may be able to build software rapidly, but if people can't depend on it, if you can't figure ou"
  - "Put Threadline House to work.": "Threadline House works alongside your team to understand your environment, keep it running, and make it bet"
  - Deskripsi tiap poin di "Understand how your environment works." dan "Your system, at your command." tidak tercatat.
- **Tab Patrol:** tab mana yang aktif saat observasi dan isi panel untuk tiap tab (Ledger / Surveyor / Tuner / Medic / Planner / Sentinel / Sleuth) tidak tercatat; hanya satu set angka panel yang teramati ("412 checks", "22% idle", "~$840/mo in projected savings", "Right-size idle staging capacity", "3.2× more capacity than the workload needs.").
- **Video:** apakah elemen `<video>` benar-benar ada di balik tombol "Play the video with sound" tidak terverifikasi (tombol tidak diklik); durasi dan autoplay tidak tercatat.
- **Careers — jumlah peran:** header Ashby menulis "9 open roles" tetapi daftar yang teramati berisi 10 peran. Perlu dicek ulang apakah satu peran ganda/tertutup atau headernya memang tidak sinkron.
- **Careers — gaji Visual Designer:** tidak tercatat.
- **Blog:** H1 tidak tercatat; daftar artikel lengkap di luar tiga unggulan tidak tercatat; kategori artikel 1–3 di "From the research log" tidak tercatat; isi tiap artikel tidak dibuka.
- **Halaman yang tidak dibuka:** Docs, Guides, Glossary, Integrations, Trust Center, Terms, Privacy; apa pun di balik "Sign In"; tombol "Get Started" dan "Try Now" (perilaku tidak tercatat).
- **Semua durasi animasi:** tidak tercatat.
- **Tata letak mobile/tablet:** tidak tercatat.
- **Ketersediaan/harga produk:** tidak ada harga produk yang dipublikasikan di halaman yang dibuka — tidak dapat diverifikasi dari observasi ini.
- **Selama sesi, semua tab sempat tertutup setelah membuka tab baru (09:33)** dan pekerjaan dilanjutkan dengan membuka ulang homepage di tab baru; tidak ada formulir yang terisi akibat kejadian itu.
