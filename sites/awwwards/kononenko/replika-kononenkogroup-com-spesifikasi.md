# Spesifikasi Replika 1:1 — Studio Vesper Digital

- **URL:** https://studiovesperdigital.example
- **JENIS SITUS:** Portofolio studio arsitektur / banyak halaman (homepage + halaman Work; homepage satu halaman panjang dengan carousel proyek)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-29-awwwards (laporan-inspeksi-batch-29.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Studio Vesper Digital
- URL: https://studiovesperdigital.example
- Judul tab: "Studio Vesper Digital"
- Jenis situs: Portofolio studio arsitektur, banyak halaman
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- BANYAK HALAMAN. Homepage (https://studiovesperdigital.example) + halaman Work (https://studiovesperdigital.example).
- Navigasi header (di semua halaman): "Index, Work, About, Contact" (tiap kata diikuti koma kecuali "Contact").
- Halaman Work dicapai via klik "Work" di nav; halaman "Index", "About", "Contact" terdaftar di nav tapi efek kliknya BELUM TERAMATI (tidak diklik saat observasi).
- Footer nav: "Index, Work, About, Contact" dan "Services, Projects, Stats, From sketch to implementation, Awards, Publications, Publications, Contact, Order desgin".
- Halaman di balik login: tidak ada login yang dibutuhkan untuk melihat situs; tidak ada halaman di balik login yang teramati.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar halaman putih.
- Teks body hitam, kecil, sans-serif.
- Heading hitam besar, serif-style.
- Satu wordmark "Studio Vesper Digital" sangat besar ber-outline/transparan di kaki homepage.
- Fotografi muted — abu-abu, beige, hijau, kayu gelap.
- Hero: foto rumah/gedung berlapis logam abu-abu dengan langit pucat; teks putih di kiri bawah.
- Layar loading: putih polos dengan angka hitam besar di kiri bawah.

## 4. TIPOGRAFI

(described, no font names published)

- Heading serif-style besar (judul hero dan judul seksi).
- Body sans-serif hitam kecil.
- Wordmark header tiga baris serif-style: "Studio Vesper Digital / Studio Vesper Digital / Studio Vesper Digital".
- Angka statistik besar dengan "+" / "K" kecil ("15+", "490+", "40K", "80+", "20+").
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Load 1 dan load 2 (reload): keduanya pertama menampilkan layar putih polos dengan angka hitam besar di kiri bawah yang menghitung naik — "77" terlihat di load 1, "67" di reload, "60" di teks halaman — lalu, setelah beberapa detik, foto hero fade in. Identik di kedua load.
- Header: kiri atas wordmark tiga baris "Studio Vesper Digital / Studio Vesper Digital / Studio Vesper Digital"; kanan atas satu baris "Index, Work, About, Contact".
- Hero: foto layar penuh; di kiri bawah teks serif-style putih besar "Studio Vesper Digital".
- Homepage: seksi Services, Projects (carousel foto), Stats, "From sketch to implementation", Awards (duplikat), Publications (duplikat), Contact, footer dengan wordmark "Studio Vesper Digital" ber-outline besar.
- Halaman Work: juga pertama dimuat sebagai halaman putih kosong, lalu setelah ~5 detik ter-render grid dua kolom berselang-seling foto proyek besar di atas putih, dengan pill toggle kecil "Grid / List / Gallery" di tengah bawah.
- Tidak ada banner cookie yang terlihat.
- Tidak ada harga (hanya luas dalam meter persegi).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://studiovesperdigital.example)
1. Layar loading (putih polos + angka hitam besar di kiri bawah menghitung naik; lalu foto hero fade in)
2. Header (wordmark "Studio Vesper Digital / Studio Vesper Digital / Studio Vesper Digital" + "Index, Work, About, Contact")
3. Hero (foto layar penuh rumah/gedung berlapis logam abu-abu + "Studio Vesper Digital" di kiri bawah)
4. "Services" ("Architecture, Interior design, Exterior design, Landscape design, Art direction, Project documentation" + paragraf intro)
5. "Projects" (carousel foto proyek + "View all projects")
6. "Stats" ("15+ Years of experience", "490+ Completed projects", "40K Total area covered", "Over 80+ awards", "Over 20+ publications")
7. "From sketch to implementation" (3 paragraf)
8. "Awards" (blok "Addcrest" — muncul DUA KALI, identik)
9. "Publications" (muncul DUA KALI, identik)
10. "Contact" (teks + "Call us: +7 000 000-00-00" + 14 kantor)
11. Footer (nav footer + "© 2026 Studio Vesper Digital" + "All rights reserved" + wordmark "Studio Vesper Digital" ber-outline besar)

### Halaman Work (https://studiovesperdigital.example)
1. Layar putih kosong (~5 detik, lalu grid ter-render)
2. Header (sama seperti homepage)
3. Grid dua kolom berselang-seling foto proyek besar (10 proyek) + pill toggle "Grid / List / Gallery" di tengah bawah

## 7. PER SECTION

### 7.1 Layar loading

- Layar putih polos dengan angka hitam besar di kiri bawah yang menghitung naik.
- "77" terlihat di load 1, "67" di reload, "60" di teks halaman.
- Ini counter loading sungguhan, bukan persentase yang pernah terlihat mencapai 100 di screenshot.
- Setelah beberapa detik, foto hero fade in.

### 7.2 Header / navigasi

- Kiri atas, tiga baris dengan muka serif-style: "Studio Vesper Digital / Studio Vesper Digital / Studio Vesper Digital" (wordmark juga ter-render sebagai satu string "StudioVesperDigitalBureau" di halaman).
- Kanan atas, satu baris: "Index, Work, About, Contact" (tiap kata diikuti koma kecuali "Contact").
- Efek klik "Index", "About", "Contact": BELUM TERAMATI (tidak diklik saat observasi).
- Klik "Work" membuka halaman Work (teramati).

### 7.3 Hero

- Foto layar penuh rumah/gedung berlapis logam abu-abu dengan langit pucat.
- Di kiri bawah, teks serif-style putih besar: "Studio Vesper Digital".

### 7.4 Services

- Heading: "Services".
- Daftar: "Architecture, Interior design, Exterior design, Landscape design, Art direction, Project documentation".
- Paragraf intro: "Studio Vesper Digital — from sketch to implementation. The Studio Vesper Digital brings together architecture, landscape design, interior design, and art direction, offering comprehensive design and engineering of residential buildings, hotels, and public spaces."

### 7.5 Projects (carousel homepage)

- Heading: "Projects".
- Link: "View all projects" (efek kliknya BELUM TERAMATI).
- Nama/luas proyek (carousel homepage, tanpa koma ribuan):
  - "Millenium Private Park — 1360 m²"
  - "Aksu Hotel — 58079 m²"
  - "Vostok — 8200 m²"
  - "Kuznitsa — 16488 m²"
  - "Riverside Restaurant — 1226 m²"
  - "Eli House — 435 m²"
  - "Lesnoye — 611 m²"
  - "KNS Sosnovo — 3345 m²"
  - "Vision — 991 m²"
  - "Zarechye — 334 m²"
- Catatan: nama dan luas proyek di carousel homepage berbeda penulisan dengan halaman Work (lihat §7.10) — kedua sisi dicatat apa adanya.

### 7.6 Stats

- Heading: "Stats".
- "15+ Years of experience"
- "490+ Completed projects"
- "40K Total area covered" [tidak ada satuan untuk "40K"]
- "Over 80+ awards" ["Over 80+" seperti ditampilkan — frasa redundan]
- "Over 20+ publications"
- Angka ditulis "15+", "490+", "40K", "80+", "20+" dengan "+" / "K" kecil.

### 7.7 From sketch to implementation

- Heading: "From sketch to implementation".
- Paragraf 1: "An architecture Studio Vesper Digital from Veresk, founded in 2011 by architects Anton Studio Vesper Digital and Maria Studio Vesper Digital. Over 15 years, the Studio Vesper Digital has completed hundreds of projects for private clients, property developers, and institutional partners in Veresk, Mirado, Aktana, Kypria, and other cities in Europe and Asia. The Studio Vesper Digital’s projects are featured on the covers of leading Studio Vesper Digital publications."
- Paragraf 2: "In 2017, Studio Vesper Digital was included in the shortlist of the prestigious international competition for the development of concept for the Central Park in Veresk (Northfield), organised by Verskarchitecture. In 2018, a member of the Studio Vesper Digital was awarded the title ‘Young Architect of the Year’ at the ARC Awards."
- Paragraf 3: "Precision, proportion, and a deep understanding of the context define our approach to architecture. We believe that a space should not merely be beautiful, it should inspire, elevate, and become a place where history is written. This is the foundation of our philosophy and the basis of our design."

### 7.8 Awards (muncul DUA KALI, identik)

- Heading: "Awards".
- Blok yang sama muncul dua kali di homepage, identik:
  - "Sitehonors 2025 Site of the Day 2025"
  - "Sitehonors 2025 Honorable Mention 2025"
  - "Sitehonors 2025 Developer Award 2025"
  - "Addcrest 2024 Grand Prize 2024"
  - "Addcrest 2024 Gold 2024"
  - "LUMA of the Day 2025 LUMA of the Day 2025"

### 7.9 Publications (muncul DUA KALI, identik)

- Heading: "Publications".
- Blok yang sama muncul dua kali di homepage, identik:
  - "Archweekly 2024"
  - "Salon 2024"
  - "GP 2024"
  - "AH 2024"
  - "Maison Decor 2024"
  - "AH 2024"
  - "Sublime Quarterly 2024"

### 7.10 Contact

- Heading: "Contact".
- "For inquiries, please contact us at the following addresses or through the form on this page. We will respond to you shortly."
- "Call us: +7 000 000-00-00"
- Kantor (14, verbatim):
  - "Veresk — 1st Linden Lane, 3"
  - "Mirado — Tower Point, Downtown Mirado"
  - "Port Kypria — 16 Harbour Street"
  - "Aksu — 44 Orchard Street"
  - "Aktana — 1a Steppe Avenue"
  - "Lombra — Via Monte Alto, 8"
  - "Aubenne — 21 Rue des Tilleuls"
  - "Calder — 1 Alder Square"
  - "Port Selat — 1 Quay Place, Tower 2"
  - "Hoshigawa — 1-1-1 Midori"
  - "Berlau — Lindenallee 77"
  - "Ubaya — Jalan Raya Sawah, 17"
  - "Tbisari — 4 Vine Street"
  - "Marisol — Coast Boulevard, 102"
- Form kontak disebut di teks ("through the form on this page") — isi formnya BELUM TERAMATI (tidak diisi saat observasi).

### 7.11 Footer

- Nav footer: "Index, Work, About, Contact".
- Nav footer kedua: "Services, Projects, Stats, From sketch to implementation, Awards, Publications, Publications, Contact, Order desgin" ["desgin" salah eja seperti ditampilkan].
- "© 2026 Studio Vesper Digital"
- "All rights reserved"
- Wordmark "Studio Vesper Digital" sangat besar ber-outline/transparan di kaki homepage.

### 7.12 Halaman Work (halaman kedua)

- Judul tab: "Work ― Studio Vesper Digital".
- URL: https://studiovesperdigital.example
- Juga pertama dimuat sebagai halaman putih kosong, lalu setelah ~5 detik ter-render grid dua kolom berselang-seling foto proyek besar di atas putih, dengan pill toggle kecil "Grid / List / Gallery" di tengah bawah.
- Efek toggle "Grid / List / Gallery": BELUM TERAMATI (tidak diklik saat observasi).
- Proyek (10, DENGAN koma ribuan):
  - "Lesnoye Private House — 611 m²"
  - "Millenium Private Park — 1,360 m²"
  - "Vostok Residential — 8,200 m²"
  - "KNS Sosnovo — 3,345 m²"
  - "Kuznitsa Kinetics — 16,488 m²"
  - "Vision Mansion — 991 m²"
  - "Aksu Hotel Ornament Stone — 58,079 m²"
  - "Eli House Corner Plot — 435 m²"
  - "Riverside Restaurant — 1,226 m²"
  - "Zarechye Mansion — 334 m²"
- Tiap kartu membawa label "Visit" di teks halaman yang tidak terlihat di screenshot (hover-only).
- Catatan kontradiksi: carousel homepage menulis "Aksu Hotel — 58079 m²" sementara halaman Work menulis "Aksu Hotel Ornament Stone — 58,079 m²" — luas sama, nama/puntuasi berbeda — kedua sisi dicatat apa adanya.

## 8. KOMPONEN & INTERAKSI

- Layar loading: angka hitam besar di kiri bawah menghitung naik di layar putih, lalu foto hero fade in.
- Carousel proyek: foto proyek slide horizontal saat scroll.
- Wordmark "Studio Vesper Digital" ber-outline besar bergerak di bagian bawah saat scroll.
- Homepage terasa lambat/berat — gambar fade in hanya setelah menunggu.
- Klik "Work" di nav membuka halaman Work.
- Klik "Index", "About", "Contact", "View all projects", toggle "Grid / List / Gallery", kartu proyek / label "Visit", form kontak, dan link footer nav: efek kliknya BELUM TERAMATI.
- Tidak ada banner cookie, tidak ada harga.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Angka loading menghitung naik di layar putih, lalu foto hero fade in | Load — homepage | Terverifikasi | tidak tercatat |
| 2 | Reload identik (angka menghitung naik lagi, lalu foto hero fade in) | Reload — homepage | Terverifikasi | tidak tercatat |
| 3 | Foto proyek slide horizontal dalam carousel | Scroll — seksi "Projects" | Terverifikasi | tidak tercatat |
| 4 | Teks "Studio Vesper Digital" ber-outline besar bergerak di bagian bawah | Scroll — kaki homepage | Terverifikasi | tidak tercatat |
| 5 | Gambar-gambar fade in hanya setelah menunggu (homepage lambat/berat) | Load/scroll — homepage | Terverifikasi | tidak tercatat |
| 6 | Halaman Work: layar putih kosong, lalu setelah ~5 detik grid proyek ter-render | Load — halaman Work | Terverifikasi | tidak tercatat |
| 7 | Klik "Work" di nav membuka halaman Work | Klik — header | Terverifikasi | tidak tercatat |
| 8 | Klik "Index", "About", "Contact" di nav header | Klik — header | BELUM TERAMATI | tidak tercatat |
| 9 | Klik "View all projects" | Klik — seksi "Projects" | BELUM TERAMATI | tidak tercatat |
| 10 | Toggle "Grid / List / Gallery" di halaman Work | Klik — halaman Work | BELUM TERAMATI | tidak tercatat |
| 11 | Klik kartu proyek / label "Visit" (hover-only) di halaman Work | Klik/hover — halaman Work | BELUM TERAMATI | tidak tercatat |
| 12 | Form kontak ("through the form on this page") | Isi/kirim — seksi "Contact" | BELUM TERAMATI | tidak tercatat |
| 13 | Klik link footer nav ("Services", "Projects", "Stats", "Awards", "Publications", "Order desgin", dst.) | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 14 | Angka akhir counter loading (tidak pernah terlihat mencapai 100 di screenshot) | Load — homepage | BELUM TERAMATI | tidak tercatat |
| 15 | Durasi animasi apa pun di situs ini | — | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 7 gerakan. Belum teramati: 8 gerakan/elemen.

## 9. ALUR

1. Buka homepage (https://studiovesperdigital.example) → layar putih + angka hitam besar menghitung naik di kiri bawah ("77" di load 1, "67" di reload) → foto hero fade in ("Studio Vesper Digital") → scroll → "Services" → "Projects" (carousel 10 proyek) → "Stats" (15+ / 490+ / 40K / 80+ / 20+) → "From sketch to implementation" (3 paragraf) → "Awards" (duplikat) → "Publications" (duplikat) → "Contact" (14 kantor) → footer ("© 2026 Studio Vesper Digital" + "All rights reserved").
2. Klik "Work" di nav → halaman Work (https://studiovesperdigital.example) → layar putih kosong ~5 detik → grid dua kolom 10 proyek + toggle "Grid / List / Gallery".
- Tidak ada form yang diisi, tidak ada keranjang, tidak ada checkout di situs ini.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada harga di mana pun di situs ini (hanya luas dalam meter persegi).
- Tidak ada banner cookie.
- Tidak ada form yang diisi, keranjang, atau checkout.
- Tidak ada isi halaman di balik login (tidak ada login yang dibutuhkan).
- Tidak ada angka akhir counter loading yang terlihat mencapai 100.

## 12. YANG BELUM PASTI

- Angka akhir counter loading: BELUM TERAMATI (tidak pernah terlihat mencapai 100 di screenshot; "77", "67", "60" hanya angka yang sempat terlihat).
- Efek klik "Index", "About", "Contact", "View all projects", toggle "Grid / List / Gallery", kartu proyek / label "Visit", form kontak, dan link footer nav: BELUM TERAMATI.
- Isi form kontak: BELUM TERAMATI.
- Tablet dan mobile: not verified.
