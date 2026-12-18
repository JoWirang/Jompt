# Spesifikasi Replika — Margin Works House (#95)

- **URL:** https://marginworkshouse.example
- **JENIS SITUS:** Company profile / studio multi-halaman (design and technology studio)
- **Tanggal observasi:** 26 Nov 2026, 10:20–10:22 +03 (observasi visual live Agot; desktop)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 19 (`inspeksi-visual-batch19-2026-11-26.md`), bagian Margin Works House. Tidak ada pembukaan situs asli, tidak ada fetch web, tidak ada karangan. Yang tidak terverifikasi ditulis "tidak tercatat".

## 1. IDENTITAS

- **Nama situs:** Margin Works House
- **URL:** https://marginworkshouse.example
- **Judul homepage:** "Margin Works House is a design and technology studio. We build digital products, from zero to launch. – Margin Works House & Baeck"
- **JENIS SITUS:** Company profile / studio multi-halaman — design and technology studio
- **Tanggal observasi:** 26 Nov 2026
- **Sifat konten:** statis sebagian besar; tidak ada harga live, stok, atau feed dinamis yang teramati. Bahasa: Inggris. Mode gelap/terang: tidak tercatat.
- **Harga:** TIDAK ADA angka uang sama sekali di situs. Tidak ada halaman pricing, tidak ada matriks harga, tidak ada gaji, fee, atau contoh harga di halaman mana pun yang dikunjungi. Jangan karang harga.

## 2. PETA SITUS

Situs BANYAK HALAMAN.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://marginworkshouse.example | logo / home |
| Work (indeks case) | https://marginworkshouse.example | header "Work", link "All projects" di homepage |
| About | https://marginworkshouse.example | header "About" |
| Clients | https://marginworkshouse.example | header "Clients" |
| Join us | https://marginworkshouse.example (redirect dari /careers) | header "Join us" |
| A-Z | https://marginworkshouse.example | header "A-Z", footer "A-Z", halaman Join us ("Dive in") |
| Journal (indeks blog) | https://marginworkshouse.example | footer "Journal" |
| 404 (Page not found) | dipakai untuk /pricing, /blog, /contact | URL langsung (tidak ada tautan Pricing/Blog/Contact di header/footer) |

- **TIDAK ADA halaman pricing:** /pricing = 404. JANGAN buat pricing.html.
- **TIDAK ADA halaman blog mandiri:** /blog = 404; padanannya adalah Journal (/journal). JANGAN buat blog.html.
- **TIDAK ADA halaman contact:** /contact = 404; tidak ada halaman kontak dan tidak ada form kontak. JANGAN buat contact.html. Pengganti: tombol "Get in touch" menyalin hello@marginworkshouse.example, dan footer mencantumkan tiga alamat email.
- **TIDAK ADA halaman careers mandiri:** /careers redirect ke /join. JANGAN buat careers.html.
- **Halaman case-study individual tidak dibuka:** hanya indeks Work dan URL link Sierra (https://marginworkshouse.example) yang dicek. JANGAN buat halaman case individual karangan — kartu case di replika menaut ke "#" berlabel.
- **Halaman yang tidak dibuka / tidak terverifikasi:** artikel Journal individual, entri A-Z individual, halaman footer Team / Tech blog / AI, halaman Privacy, dan link sosial eksternal (X, Bluesky, Instagram, Github, LinkedIn). Halaman-halaman itu hanya dicatat namanya/URL-nya dari footer; isinya tidak tercatat. Di replika, tautan-tautan itu memakai "#" berlabel.
- **Halaman utama yang direplika:** index (homepage), work, about, clients, journal, join, a-z, not-found.

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | latar utama semua halaman kecuali A-Z |
| Hitam / teks utama | #111111 | teks utama, judul |
| Hitam (tombol) | #000000 | tombol "Get in touch" (hitam) |
| Abu-abu teks sekunder | #6B7280 | teks sekunder, label, meta (perkiraan visual) |
| Abu-abu garis | #E5E5E5 | garis pemisah, border kartu/panel (perkiraan visual) |
| Abu-abu muda (panel placeholder) | #F5F5F5 | panel placeholder foto/video (pilihan build, bukan warna asli) |
| Kuning limau | #D9F24F | latar halaman A-Z (perkiraan visual) |

- Tema keseluruhan: putih/terang, teks hitam, tombol hitam, satu halaman berlatar kuning limau (A-Z).
- Warna aksen persis tidak tercatat — tidak tercatat.

## 4. TIPOGRAFI

- **Font:** sans-serif grotesque (nama font persis tidak tercatat — tidak tercatat).
- **Berat:** judul besar medium–bold (teramati); isi regular; label kecil regular–medium. Jangan dibuat extra-bold.
- **H1 homepage:** "Margin Works House is a design and technology studio. We build digital products, from zero to launch." — besar, rata kiri (teramati).
- **H1 Work:** "Our work. An overview of recent case studies, as well as a selection of our self-initiated projects."
- **H1 About:** "About. Using tech and design as our tools, we help companies break new grounds."
- **H1 Clients:** "Clients. We team up with ambitious founders and companies across the globe."
- **H1 Journal:** "Journal. An evolving snapshot of perspectives and ideas taking shape within BB."
- **H1 Join us:** "Join us. We believe the best teams are driven by people with small egos and huge hearts."
- **H1 A-Z:** "A–Z. An overview of our culture, values, and guiding principles. Everything you need to know about BB can be found here."
- **H1 404:** "404. The page you were looking for doesn't exist. You may have mistyped the address or the page may have moved."
- **Alignment:** umumnya rata kiri.

## 5. LAYOUT UMUM

- Layout container dengan lebar maksimum (nilai persis tidak tercatat — tidak tercatat), padding sisi, jarak antar-section.
- Garis pemisah tipis antar-section; radius sudut kecil pada kartu/panel (nilai persis tidak tercatat).
- Header satu baris: logo kiri, menu tengah, tombol hitam "Get in touch" kanan. Ada link "Skip to content".
- Footer multi-kolom: grup kontak (3 email), lima kantor, baris copyright, deret link footer.
- Layout mobile/tablet tidak terverifikasi (hanya desktop).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (index.html)
1. Header/nav (logo, Work, About, Clients, Join us, A-Z, tombol "Get in touch") + link "Skip to content"
2. Hero — H1 (tanpa subtext terpisah, tanpa tombol hero kedua)
3. Strip logo klien (logo sebagai gambar; nama tidak terbaca sebagai teks)
4. Karya pilihan — Sierra, Parallel, Lassie, Google Deepmind + link "All projects"
5. "Capabilities. Strategy, design, and code — all under one roof." — tiga kolom + link "Learn more"
6. Testimoni Clay Bavor (Sierra)
7. CTA penutup — "Want to work with us? We'd love to hear from you!" + tombol hitam lebar "Get in touch"
8. Footer

### Work (work.html)
1. Header/nav
2. H1 "Our work. An overview of recent case studies, as well as a selection of our self-initiated projects."
3. Daftar 20 case (lihat §7)
4. Footer

### About (about.html)
1. Header/nav
2. H1 "About. Using tech and design as our tools, we help companies break new grounds."
3. Foto kantor besar (placeholder berlabel di replika)
4. Capabilities (daftar yang sama seperti homepage)
5. "Who we are. We're a team of designers and developers with a solid understanding of how to build, position and ship products." + 4 statistik
6. "Artificial Intelligence. Combining PhDs with practical know-how, we've been working with AI for the last 10+ years." + link "Read more"
7. Footer

### Clients (clients.html)
1. Header/nav
2. H1 "Clients. We team up with ambitious founders and companies across the globe."
3. Testimoni Chris Kalani (Phantom)
4. "Our role. We can act as your in-house team or strengthen your existing one. Wherever you are in your journey, we got you covered." — "Guide your team", "Be your team", "Boost your team"
5. Gambar globe bertitik (placeholder berlabel di replika)
6. Footer

### Journal (journal.html)
1. Header/nav
2. H1 "Journal. An evolving snapshot of perspectives and ideas taking shape within BB."
3. Daftar entri Journal (lihat §7)
4. Blok "Tech" — "A deep dive into our unapologetically technical reflections." + link "Read more"
5. Footer

### Join us (join.html)
1. Header/nav
2. H1 "Join us. We believe the best teams are driven by people with small egos and huge hearts."
3. Tabel peran (Role / Contract / Team / Location), 8 baris
4. Kolase foto (placeholder berlabel di replika)
5. "Guiding principles. What we stand for, simply put." — 3 prinsip
6. "A-Z. Explore our culture, values, and fundamentals." + link "Dive in"
7. Footer

### A-Z (a-z.html)
1. Header/nav
2. H1 "A–Z. An overview of our culture, values, and guiding principles. Everything you need to know about BB can be found here."
3. 4 grup: Core, DEI, Perks, Working Together (lihat §7)
4. Footer

### 404 (not-found.html)
1. Header/nav
2. H1 "404. The page you were looking for doesn't exist. You may have mistyped the address or the page may have moved."
3. Footer

## 7. PER SECTION

### 7.1 Header / navigasi (semua halaman)
- Logo "Margin Works House & Baeck" (home).
- Menu: Work, About, Clients, Join us, A-Z.
- Tombol hitam "Get in touch" — dilabeli di halaman sebagai Copy "hello@marginworkshouse.example" ke clipboard. Tombol tidak diklik saat observasi.
- Link "Skip to content" ada di halaman.
- Tidak ada dropdown, tidak ada kolom pencarian, tidak ada ikon keranjang/akun, tidak ada pemilih bahasa.

### 7.2 Homepage — Hero
- H1: "Margin Works House is a design and technology studio. We build digital products, from zero to launch."
- Tidak ada subtext hero terpisah atau tombol hero kedua yang terlihat; "Get in touch" di header adalah satu-satunya CTA di area hero.

### 7.3 Homepage — Strip logo klien
- Logo klien ditampilkan sebagai gambar; nama tidak terbaca sebagai teks — tidak dicatat verbatim.
- Di replika: panel berlabel "Client logos — shown as images on the original; names not recorded".

### 7.4 Homepage — Karya pilihan
- Kartu: "Sierra" (Brand / Web / Product), "Parallel" (Brand / Web / Product), "Lassie" (Brand / Web / Product), "Google Deepmind" (Brand).
- Kartu Sierra, Parallel, Lassie berisi video (elemen `<video>` di situs asli, tombol "Pause video" terlihat; sebagian media dilaporkan "Unable to play media"). Di replika: panel berlabel dengan tombol "Pause video", TANPA tag `<video>`.
- Kartu Google Deepmind berisi gambar — di replika panel placeholder berlabel.
- Link "All projects" menuju work.html.
- Label di dalam gambar case Sierra (hanya terlihat di gambar, bukan harga): "0s / 500s / 1000s" dan "242ms / 231ms".

### 7.5 Homepage & About — Capabilities
- Judul: "Capabilities. Strategy, design, and code — all under one roof."
- Tiga kolom:
  - **Strategy:** "Brand Narrative", "Positioning Strategy", "Tone of Voice", "Product Vision", "Rapid Prototyping".
  - **Design:** "Creative Direction", "Visual Identity", "Motion Systems", "Design Systems", "Micro Interactions".
  - **Code:** "Creative Coding", "Full-Stack Development", "CMS Implementation", "Deployment", "QA", "Model Integration".
- Heading mengulang kata "Strategy Strategy Strategy", "Design Design Design", "Code Code Code" sebagai teks bertumpuk; tidak ada gerakan kata-kata itu yang teramati.
- Link "Learn more" (tujuan tidak dibuka — replika "#" berlabel).

### 7.6 Homepage — Testimoni
- Kutipan: "The challenge we gave to BB was: how do we express the power of conversational AI for sophisticated enterprises? BB nailed it." — "Clay Bavor, co-founder of Sierra".

### 7.7 Homepage — CTA penutup
- Teks: "Want to work with us? We'd love to hear from you!"
- Tombol hitam lebar "Get in touch" (menyalin hello@marginworkshouse.example — tidak diklik saat observasi).

### 7.8 Footer (sama di semua halaman yang dikunjungi)
- Grup kontak: "General — hello@marginworkshouse.example", "New Business — hello@marginworkshouse.example", "Press & Media — hello@marginworkshouse.example".
- Lima kantor:
  - "(oslo) Trondheimsveien 135, 0570 Oslo, Norway"
  - "(amsterdam) Korte Prinsengracht 42H, 1013 GT Amsterdam, The Netherlands"
  - "(bonn) Bornheimer Str. 35A, 53111 Bonn, Germany"
  - "(london) 23 Englefield RD, London N1 4JX, United Kingdom"
  - "(barcelona) C. De Pamplona 59, 08005 Barcelona, Spain"
- Baris copyright: "© 2011–2026 Margin Works House".
- Link footer: "A-Z", "Team", "Journal", "Tech blog", "AI", "X", "Bluesky", "Instagram", "Github", "LinkedIn", "Privacy". A-Z menuju a-z.html; Journal menuju journal.html; sisanya "#" berlabel (halaman tidak dibuka).

### 7.9 Halaman Work (work.html)
- Judul: "Our work — Margin Works House & Baeck". H1: "Our work. An overview of recent case studies, as well as a selection of our self-initiated projects."
- 20 case (nama + tag persis seperti ditampilkan):
  1. Sierra — Brand, Web, Product
  2. Parallel — Brand, Web, Product
  3. n8n — Brand, Web
  4. Wysp — Brand, Web, Product
  5. Legora — Product
  6. Google Deepmind — Brand
  7. IKEA Voice — Brand, Product
  8. IKEA Studio — Brand, Product
  9. Ramp — Brand
  10. Lassie — Brand, Web, Product
  11. World Labs — Product
  12. Phantom — Brand, Web
  13. CoinTracker — Brand, Web
  14. Photonycle — Brand, Web
  15. Sanity — Product
  16. Pio — Web, Product
  17. Carbon Banks — Brand
  18. Carbo Culture — Brand, Web, Product
  19. På(fyll) — Brand, Web, Product
  20. Starline — Brand
- Kartu Sierra, Parallel, Lassie berisi video di situs asli — di replika panel berlabel dengan tombol "Pause video", TANPA tag `<video>`. Kartu lain berisi gambar — di replika panel placeholder berlabel.
- Link case pertama terverifikasi sebagai https://marginworkshouse.example Halaman case-study individual tidak dibuka — kartu case di replika menaut ke "#" berlabel.
- Label di dalam gambar case Sierra (bukan harga): "0s / 500s / 1000s" dan "242ms / 231ms".

### 7.10 Halaman About (about.html)
- Judul: "About — Margin Works House & Baeck". H1: "About. Using tech and design as our tools, we help companies break new grounds."
- Foto kantor besar — di replika panel placeholder berlabel.
- Capabilities (daftar yang sama seperti §7.5).
- "Who we are. We're a team of designers and developers with a solid understanding of how to build, position and ship products." dengan 4 statistik (BUKAN harga — beri label statistik):
  - "60+ people, 5 offices"
  - "3 disciplines, 1 roof"
  - "15 years, 500+ clients"
  - "100% independent"
- "Artificial Intelligence. Combining PhDs with practical know-how, we've been working with AI for the last 10+ years." dengan link "Read more" (tujuan tidak dibuka — replika "#" berlabel).

### 7.11 Halaman Clients (clients.html)
- Judul: "Clients — Margin Works House & Baeck". H1: "Clients. We team up with ambitious founders and companies across the globe."
- Testimoni: "What started as a rebrand became the foundation for Phantom's expanding product universe. BB helped us shape a brand built for growth" — "Chris Kalani, CPO + Co-founder".
- "Our role. We can act as your in-house team or strengthen your existing one. Wherever you are in your journey, we got you covered." dengan "Guide your team", "Be your team", "Boost your team" (ringkasan dalam teks halaman, tanpa harga).
- Gambar globe bertitik — di replika panel placeholder berlabel; tidak menunjukkan gerakan di tampilan yang diambil.

### 7.12 Halaman Journal (journal.html)
- Judul: "BB Journal". H1: "Journal. An evolving snapshot of perspectives and ideas taking shape within BB."
- Entri yang teramati, terbaru dulu:
  - "June 25, 2026 — Design at Margin Works House"
  - "January 15, 2026 — Optimising a delivery process"
  - "December 18, 2025 — Q&A: Sanity"
  - "November 19, 2025 — New Generation's Logo"
  - "June 18, 2025 — Q&A: On Voice"
  - "April 9, 2025 — Q&A: CoinTracker"
  - "March 26, 2025 — CoinTracker on TBI"
  - "April 16, 2024 — AI: Notions + Narratives"
  - Desember 2023: "Carbo Culture on TBI", "Q&A: Carbo Culture", "G.O.A.T.", "Q&A: Looking at AI", "On Spatial Computing" (tanggal persis dalam bulan tidak tercatat)
  - "December 12, 2022 — Machine Windows"
- Artikel individual tidak dibuka — judul entri di replika menaut ke "#" berlabel.
- Blok "Tech": "A deep dive into our unapologetically technical reflections." / link "Read more" (tujuan tidak dibuka — replika "#" berlabel).

### 7.13 Halaman Join us (join.html)
- Judul: "Join us". H1: "Join us. We believe the best teams are driven by people with small egos and huge hearts."
- Tabel peran (Role / Contract / Team / Location), 8 baris, TANPA gaji:
  1. "Lead Product Designer — Permanent — Product — (amsterdam) (barcelona) (berlin) (bonn) (london) (oslo)"
  2. "Senior Brand Designer — Permanent — Brand — (amsterdam) (barcelona) (berlin) (bonn) (london) (oslo)"
  3. "Strategists and Copywriters — Freelance — Brand, Web — (remote)"
  4. "Product Designers — Freelance — Product — (remote)"
  5. "Product Managers — Freelance — Brand, Web, Product — (remote)"
  6. "Senior Art Director — Freelance — Brand, Web — (amsterdam) (barcelona) (berlin) (bonn) (london) (oslo)"
  7. "Senior Digital Designer — Freelance — Web — (remote)"
  8. "Senior Motion Designer — Freelance — Brand, Web, Product — (remote)"
- Kolase foto — di replika panel placeholder berlabel.
- "Guiding principles. What we stand for, simply put." — "We trust and deliver", "We are better together", "We nerd over craft".
- "A-Z. Explore our culture, values, and fundamentals." / link "Dive in" menuju a-z.html.

### 7.14 Halaman A-Z (a-z.html)
- Judul: "A–Z — Margin Works House & Baeck". H1: "A–Z. An overview of our culture, values, and guiding principles. Everything you need to know about BB can be found here."
- Latar kuning limau.
- 4 grup:
  - **Core:** "Accessibility", "Deep sea divers", "Independence", "New grounds", "One BB", "Technology-driven", "Transdisciplinary", "Zig zag"
  - **DEI:** "Blind spots", "Differences", "Diversity", "Equity", "Inclusion", "Intersectionality", "Subtle blows"
  - **Perks:** "BBBees", "Food", "Hobby fund", "Learning", "Mental health", "Offices", "Parental kit", "Power-ups", "Relocation", "Staying active", "Tools"
  - **Working Together:** "Connections", "Flexibility", "Hanging out", "Hybrid work", "Language", "Listen up", "Lucidity", "Making space", "Messiness", "Tight-knit"
- Entri individual tidak dibuka — entri di replika menaut ke "#" berlabel.

### 7.15 Halaman 404 (not-found.html)
- Judul: "404 - Not Found". H1: "404. The page you were looking for doesn't exist. You may have mistyped the address or the page may have moved."
- Teks 404 yang sama muncul untuk /pricing, /blog, dan /contact.

## 8. KOMPONEN & INTERAKSI

- Tombol "Get in touch": dilabeli menyalin hello@marginworkshouse.example ke clipboard; tidak diklik saat observasi. Di replika tombol menyalin email dan menampilkan umpan balik singkat "Copied to clipboard".
- Tombol "Pause video" di kartu work (Sierra, Parallel, Lassie): terlihat di situs asli; tidak diklik saat observasi. Di replika tombol ada pada panel berlabel dan mengganti label menjadi "Play video" saat diklik (tidak ada video asli yang diputar — panel berlabel jujur).
- Link "Learn more" (Capabilities) dan "Read more" (AI di About, Tech di Journal): tujuan tidak dibuka; replika "#" berlabel.
- Link entri Journal, entri A-Z, dan kartu case individual: tidak dibuka; replika "#" berlabel.
- Link footer Team / Tech blog / AI / Privacy / sosial (X, Bluesky, Instagram, Github, LinkedIn): tidak dibuka; replika "#" berlabel.
- Link "Skip to content": menuju konten utama.
- Harga: TIDAK ADA angka uang di situs — jangan tulis harga di mana pun di build. Statistik "60+ people, 5 offices" dan "15 years, 500+ clients" bukan harga — beri label statistik.
- Loader: TIDAK terlihat — jangan buat preloader.
- Cookie banner / pop-up / modal / form: TIDAK ada — jangan buat.
- Video: ADA elemen `<video>` di grid homepage/Work situs asli, tapi di replika TIDAK BOLEH ada tag `<video>` — ganti panel berlabel dengan tombol "Pause video" dan catatan jujur.
- Tidak ada marquee, carousel, kata berputar, atau counter animasi yang terverifikasi. Strip logo klien dan gambar globe bertitik di Clients tidak menunjukkan gerakan. Heading Capabilities mengulang kata sebagai teks bertumpuk statis.
- Efek hover, efek scroll, dan gerakan apa pun pada kontrol yang tidak diklik tidak tercatat — tidak diuji.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Konten video bergerak di kartu work (Sierra, Parallel, Lassie) | Load halaman | Konten video bergerak di kartu work, dengan kontrol "Pause video" yang terlihat | tidak tercatat | V |
| 2 | Tombol "Pause video" di kartu work | Klik tombol "Pause video" | Menjeda video di kartu work | tidak tercatat | B |
| 3 | Tombol "Get in touch" menyalin email ke clipboard | Klik "Get in touch" | Menyalin hello@marginworkshouse.example ke clipboard | tidak tercatat | B |
| 4 | Autoplay / durasi video | Load halaman | Status autoplay tidak bisa diverifikasi (sebagian media dilaporkan "Unable to play media"); durasi video tidak tercatat | tidak tercatat | B |
| 5 | Efek hover / efek scroll | Hover / scroll | Tidak diuji saat observasi | tidak tercatat | B |
| 6 | Link "Learn more" (Capabilities) / "Read more" (AI di About, Tech di Journal) | Klik link | Membuka halaman tujuan | tidak tercatat | B |
| 7 | Link entri Journal / entri A-Z / kartu case individual | Klik entri / kartu | Membuka artikel, entri, atau case-study individual | tidak tercatat | B |
| 8 | Loader / preloader | Load halaman | Tidak ada layar loading yang teramati | tidak tercatat | X |
| 9 | Marquee / carousel / kata berputar / counter animasi | Scroll / load halaman | Tidak ada marquee, carousel, kata berputar, atau counter animasi yang terverifikasi; heading Capabilities mengulang kata "Strategy Strategy Strategy", "Design Design Design", "Code Code Code" sebagai teks bertumpuk statis; strip logo klien dan gambar globe bertitik di Clients tidak menunjukkan gerakan | 50s linear infinite (marquee-2 — strip logo klien memakai class animate-[marquee-2_50s_linear_infinite] di HTML mentah; gerakan tidak terverifikasi live saat observasi) | X |
| 10 | Cookie banner / pop-up / modal / form | Load halaman | Tidak ada cookie banner, pop-up, modal, atau form yang teramati | tidak tercatat | X |
| 11 | Elemen `<video>` di luar grid Work (About, Clients, Journal, Join us) | Load halaman | Tidak ada elemen `<video>` yang terkonfirmasi di halaman-halaman tersebut | tidak tercatat | X |

Terdokumentasi: 1 gerakan. Belum teramati: 10 gerakan/elemen.

## 9. ALUR

- **Jelajah situs:** header/footer → Homepage / Work / About / Clients / Journal / Join us / A-Z / 404 untuk /pricing, /blog, /contact.
- **Get in touch:** klik tombol "Get in touch" → menyalin hello@marginworkshouse.example ke clipboard (tidak diklik saat observasi; di replika menyalin dan menampilkan "Copied to clipboard").
- **Pause video:** klik "Pause video" di kartu work → video dijeda (tidak diklik saat observasi; di replika tombol mengganti label menjadi "Play video").
- **Careers:** /careers redirect ke /join.
- Tidak ada alur form, keranjang/checkout/pembelian, atau sign-in.

## 10. RESPONSIF

- Observasi hanya desktop. Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build, bukan sebagai fakta teramati.

## 11. YANG TIDAK ADA

- Tidak ada halaman pricing (TIDAK ADA harga di situs mana pun); /pricing = 404.
- Tidak ada halaman blog mandiri (/blog = 404; padanannya Journal); tidak ada halaman contact (/contact = 404); tidak ada halaman careers mandiri (/careers redirect ke /join).
- Tidak ada form kontak, tidak ada form apa pun.
- Tidak ada subtext hero terpisah atau tombol hero kedua di homepage.
- Tidak ada loader/preloader.
- Tidak ada banner cookie/consent, pop-up, atau modal.
- Tidak ada marquee, carousel, kata berputar, atau counter animasi yang terverifikasi.
- Tidak ada sign-in.
- Tidak ada angka uang, simbol mata uang, atau kode mata uang di halaman mana pun.

## 12. YANG BELUM PASTI & ANOMALI

### Anomali (terverifikasi saat observasi — dicatat jujur)
- TIDAK ada halaman pricing (/pricing = 404).
- /blog dan /contact = 404 (padanan Blog = Journal /journal; Contact tidak ada — hanya tombol "Get in touch" yang menyalin hello@marginworkshouse.example).
- /careers redirect ke /join (8 peran, tanpa gaji).
- TIDAK ada cookie banner/pop-up/modal/form; TIDAK ada loader.
- Video ADA di grid homepage/Work (kartu Sierra, Parallel, Lassie dengan tombol "Pause video", sebagian media "Unable to play media") — replika sebagai panel berlabel dengan tombol "Pause video", tanpa tag `<video>`.
- Halaman A-Z berlatar kuning limau dengan 4 grup (Core, DEI, Perks, Working Together).
- 5 kantor (Oslo, Amsterdam, Bonn, London, Barcelona) + 3 email (hello@ / partnerships@ / hello@marginworkshouse.example).
- 20 case di indeks Work (Sierra, Parallel, n8n, Wysp, Legora, Google Deepmind, IKEA Voice, IKEA Studio, Ramp, Lassie, World Labs, Phantom, CoinTracker, Photonycle, Sanity, Pio, Carbon Banks, Carbo Culture, På(fyll), Starline).

### Yang belum pasti
- Layout mobile/tablet.
- Halaman case-study individual (hanya indeks Work dan URL link Sierra yang dicek).
- Artikel Journal individual, entri A-Z individual, halaman footer Team / Tech blog / AI / Privacy, dan link sosial eksternal (X, Bluesky, Instagram, Github, LinkedIn) — tidak ada yang dibuka.
- Link "Read more" AI di About dan "Learn more" di Capabilities.
- Hover state, kontrol "Pause video", dan aksi copy "Get in touch" (tidak diklik saat observasi).
- Nama logo klien persis (ditampilkan sebagai gambar tanpa alt text yang terbaca).
- Autoplay/durasi video; durasi loader apa pun.
- Apa pun di balik sign-in (tidak ada yang ditemui — situs tidak menunjukkan sign-in).
- Nama font persis; hex persis; lebar container persis; ukuran font/line-height persis.
- Isi di balik gambar (foto kantor About, kolase foto Join us, gambar globe bertitik Clients, gambar case) — hanya deskripsi singkat yang tercatat.
- Teks paragraf panjang yang diringkas di laporan inspeksi, bukan dikutip penuh (mis. deskripsi "Our role" di Clients).
