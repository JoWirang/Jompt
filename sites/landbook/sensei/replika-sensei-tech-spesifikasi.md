# Spesifikasi Replika — VergeCloud Lab (vergecloudlab.example)

- URL: https://vergecloudlab.example
- JENIS SITUS: Company profile / landing page multi-halaman (retail otonom AI)
- Tanggal observasi: 26 Nov 2026 (~08:35–08:43 +03, desktop, Environment 1, observasi live oleh Agot)
- Proyek: 2145 template, batch 13, situs #61 (Landbook)
- Catatan: semua nilai hex warna dan nama font di dokumen ini adalah PERKIRAAN VISUAL dari laporan inspeksi, bukan nilai dari stylesheet situs asli. Laporan inspeksi visual batch 13 adalah sumber kebenaran satu-satunya; kalau ada pertentangan, laporan menang.

## 1. IDENTITAS

- Nama situs: VergeCloud Lab
- URL: https://vergecloudlab.example
- Judul tab homepage: "VergeCloud Lab - Technology for Retail Experiences"
- Jenis: company profile / landing page multi-halaman untuk teknologi retail otonom (AI).
- Bahasa situs: Inggris. Tidak ada multi-bahasa yang teramati. Tidak ada mode gelap/terang yang teramati.
- Loader: TIDAK ADA. Homepage langsung ke hero (awal frame abu-abu muda polos, lalu video hero diputar). Jangan buat loader.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama adalah homepage (https://vergecloudlab.example).

Halaman yang teramati (dibangun di replika):

| Halaman | URL asli | File replika |
|---|---|---|
| Homepage | / | index.html |
| Experiences | /experiences | experiences.html |
| Clients | /clients | clients.html |
| Partners | /partners | partners.html |
| Company / About | /company | company.html |
| Insights | /insights | insights.html |
| Book a demo | /book-a-demo | book-a-demo.html |
| Supermarkets | /industries/supermarkets | supermarkets.html |
| Pod | /solutions/pod | pod.html |
| Careers | /careers | careers.html |

Peta navigasi (dari dropdown header):

- Industries → /industries/supermarkets, /industries/workplaces, /industries/mobility, /industries/education, /industries/hospitality, /industries/leisure, /industries/health-and-wellness
- Formats → /experiences, /industries/supermarkets#store, /solutions/pod, /solutions/cabinet, /solutions/lane
- Company → /company, /careers
- Header juga: Clients (/clients), Partners (/partners), Insights (/insights), tombol "Let's talk" → /book-a-demo (di beberapa subpage tombol yang sama tampil hitam dengan teks "Book a demo").

Halaman yang TIDAK dibuka saat observasi (Workplaces, Mobility, Education, Hospitality, Leisure, Health and Wellness, Cabinet, Lane, cerita client individual, artikel Insights individual, Privacy Policy / Terms & Conditions / Funding) → di replika mengarah ke not-observed.html (placeholder jujur "tidak terverifikasi"), JANGAN inventarisasi isinya.

## 3. PALET WARNA

Semua hex di bawah ini PERKIRAAN VISUAL (laporan tidak mencatat nilai hex persis).

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama halaman, kartu, kotak cookie banner |
| Hitam / nyaris hitam | #0D0D0D | Teks utama, tombol "Reject", tombol "Book a demo" di subpage, hero hitam halaman Company |
| Kuning aksen | #FFD800 | Tombol "Let's talk" / "Accept" |
| Abu-abu muda | #EDEDED | Frame pertama video hero (abu-abu muda polos), latar section selingan |
| Abu-abu teks sekunder | #6B6B6B | Teks sekunder / label (perkiraan) |
| Abu-abu garis | #E0E0E0 | Garis pemisah (perkiraan) |

## 4. TIPOGRAFI

- Font: sans-serif grotesque modern (perkiraan visual — laporan tidak mencatat nama font persis). Replika memakai tumpukan sans-serif sistem.
- H1: besar, tebal (bold), rata kiri.
- H2 / subtext hero: ukuran sedang, berat regular/medium, rata kiri.
- Label kecil / eyebrow: huruf kapital, ukuran kecil.
- Berat font: medium–bold untuk judul, regular untuk isi. Jangan memakai extra-bold/heavy.
- Alignment: rata kiri secara umum.

## 5. LAYOUT UMUM

- Layout: container dengan lebar maksimum (perkiraan visual), padding sisi, section berjarak lega.
- Header: satu baris; fixed; saat scroll mengecil menjadi bar kompak (mark "S", "Let's talk", ikon hamburger).
- Dropdown header (Industries, Formats, Company): overlay layar penuh.
- Radius sudut: kecil–sedang (perkiraan visual); tombol berbentuk pill/kotak membulat ringan.
- Bayangan: minimal (perkiraan visual).
- Footer: kolom-kolom tautan + baris bawah copyright/legal.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)

1. Header (logo "VergeCloud Lab", nav, tombol "Let's talk")
2. Hero — video latar + H1 "Retail intelligence your entire business can run on" + subtext (H2)
3. Logo client: "CORVA", "Pintassilgo", "NEARCORNER", "NUVO", "GRUPO MERCATTO", "continua", "Malteria", "galvex"
4. "The best version of retail is intelligent" (gambar toko/ruang tumpang tindih + ruang wireframe)
5. Statistik (konteks terpotong): "100,000+ products", "10,000+ hours saved"
6. Toggle "Retailers" / "Shoppers" + 3 kartu
7. "What the future has in store" / "A VergeCloud Lab experience for every industry" — daftar 7 industri
8. "An ecosystem of solutions" — carousel "1 / 4": "STORE", "POD", "CABINET", "LANE"
9. "Commercial spaces come in many formats. Our technology adapts to all of them." + link "View all solutions"
10. "Stories that justify the hype" — 4 kartu cerita
11. "The team behind the tech"
12. CTA footer "Become Autonomous" + "Book a demo"
13. Footer
14. Cookie banner (kanan bawah, semua halaman)

### 6.2 Experiences (/experiences)

1. Header
2. Hero H1 "Seamless, smart solutions for every shopping journey"
3. Toggle Retailers/Shoppers; H3 "Adaptable to your needs", "Efficient and scalable", "Reliable"
4. Statistik beranimasi ("11", "617", "175", "minutes", "we've given back to shoppers" — label persis tidak tercatat)
5. H2 "Solutions based on experience"
6. CTA "Let's work together to build an experience that fits your business."
7. Footer + cookie banner

### 6.3 Clients (/clients)

1. Header
2. H1 "Leading the field"
3. H2 "Some of the world's most innovative and customer-centric businesses work with VergeCloud Lab to improve customer journeys and streamline operational efficiency."
4. Filter "All", "Supermarkets", "Workplaces", "Mobility"
5. Kartu cerita: "Parapharmacy Store", "Leisure Pod & Cab", "Supermarket Store", "Cab & Pod", "Galvex HQ Pod & Cab"
6. Footer + cookie banner

### 6.4 Partners (/partners)

1. Header
2. H1 "We're looking for partners to help us scale our Retail AI solutions worldwide"
3. Tombol "Apply to become a partner" (×2), "Apply now"
4. Carousel kutipan 1/4–4/4
5. Accordion: "Next-gen Retail AI Advantage", "Recurring revenue", "Enterprise-ready scale", "Open ecosystem integrations"
6. "How it works": "Apply & qualify", "Define joint go-to-market", "Enable your teams", "Deploy & scale"
7. "Apply to become a VergeCloud Lab Partner" / "Tell us about your company, and how you'd like to build on top of VergeCloud Lab technology" + iframe "Web Forms" (field di dalamnya tidak tercatat)
8. Footer + cookie banner

### 6.5 Company (/company)

1. Header
2. Hero hitam + tombol/link melingkar "open lightbox" (tidak dibuka; isi video dan durasi tidak tercatat)
3. H1 "They say big things start small."
4. H2 "They don't. They start silly. Yup, that's us."
5. Statistik: "Percentage of PHDs 10%", "Employees 70+", "Offices 4", "Geographies 5", "Active Points of Sale +100", "Raised 25M$"
6. "The Dreamers and Doers" — filter All/Readers/Athletes/Creators/Foodies/Gamers; mis. "Tomás Rocha" CEO & Co-founder, "Rui Antunes" CTO & Co-founder, "Carla Moreira" People & Culture, "Inês Duarte" Product Designer
7. Awards 2025–2026, mis. "Global Retail Honours 2026 — Retail Technology Initiative of the Year", "2025 Global Economic Summit — Technology Pioneer"
8. Carousel Investors 1/4
9. Footer + cookie banner

### 6.6 Insights (/insights)

1. Header
2. H1 "Insights"
3. Unggulan 21 Oct 2026, News: "Taking retail AI beyond the checkout: a new Mercatto Go in Curitiba", "Read more" / "Open Insight"
4. Artikel: "VergeCloud Lab Wins Gold at the Retail Innovation Award 2026", "Vincent Pallard on the Real Test of Autonomous Retail"
5. Filter berlabel "Email Form": "All", "News", "Events", "Articles" + tombol "Load more"
6. Footer + cookie banner

### 6.7 Book a demo (/book-a-demo)

1. Header
2. H1 "Seeing is believing"
3. H2 "Try our technology and sit down with us to discover what autonomous retail could mean for your business."
4. Form (iframe Dealflow Web Forms) — heading "Let's talk", field "Full Name *", "Business Email *", "Company name *", "What are you looking for? (If possible, describe your project scope) *", tombol "Submit"
5. Kantor "Lisbon" / "Castelo Branco"
6. Footer + cookie banner

### 6.8 Supermarkets (/industries/supermarkets)

1. Header
2. H1 "Retail without scanning" (varian berputar "Retail without lines" — catat KEDUANYA)
3. H2 "A seamless, smart, and serene experience for everyone"
4. Langkah shopper 01–05 (judul tiap langkah tidak tercatat)
5. Benefit retailer (teks tidak tercatat)
6. "Don't spot the technology? Neither will your shoppers."
7. Hardware: "monofocal cameras", "computational servers", "shelf weight sensors", "proprietary AI software", "Game-changing basket tracking"
8. Footer + cookie banner

### 6.9 Pod (/solutions/pod)

1. Header
2. H1 "Pod"
3. H2 "24/7 microstores available anytime, anywhere"
4. Lima slide termasuk "Expand with fewer expenses", "100% autonomous", "Deploy days after delivery" (dua slide lain tidak tercatat)
5. "An all-terrain solution" 1/4: "In the office", "On campus", "At the service station", "In the hotel lobby"
6. Gambar animasi vector ("Shopping should always be this simple")
7. "Every Pod tells a story"
8. "There's a perfect Pod for you"
9. "Don't wait, there's more" (Cabinet / Lane / Store)
10. Footer + cookie banner

### 6.10 Careers (/careers)

1. Header
2. H1 "We're on a journey to reinvent retail. Are you in?"
3. Nilai: "Humility", "Ownership", "Growth Mindset", "High Standards"
4. Carousel benefit 1/6: "Sense of community", "Team gatherings", "Extra days off" — "5 additional days off each year beyond your 22 statutory leave", "Flex benefits package", "Hybrid working model", "Health insurance"
5. "Hiring Process" 8 langkah (01 Application review … 06 The offer; langkah 02–05, 07–08 tidak tercatat)
6. "Job Openings" — "Spontaneous Application" / "Open application"
7. Footer + cookie banner

## 7. PER SECTION

### 7.1 Homepage — Hero

- H1: "Retail intelligence your entire business can run on"
- Subtext (H2): "We believe the physical store can be as intelligent as online. VergeCloud Lab sees, understands and acts on what's happening on the shop floor, so you can run smarter stores, create delightful experiences and grow in a way that was impossible before."
- TIDAK ada tombol CTA di hero; satu-satunya aksi dekat hero adalah "Let's talk" di header.
- Video latar hero: autoplay tanpa suara; tanpa tombol play/pause, tanpa progress bar, tanpa durasi. Frame berubah sendiri antar screenshot: wanita berbaju biru dari atas, pintu masuk toko, tangan memegang melon, karton air kelapa, lorong supermarket, kabinet kulkas, tangan men-tap terminal pembayaran dengan kartu hijau, pesawat, bioskop large-format, cangkir kopi, jembatan Lisbon, tas "VergeCloud Lab", pintu masuk "Smart Store". Frame pertama abu-abu polos.
- Di replika video diganti panel berlabel dengan animasi frame/gradien (bukan elemen video); label jujur tertulis di panel.

### 7.2 Homepage — Logo client

- "CORVA", "Pintassilgo", "NEARCORNER", "NUVO", "GRUPO MERCATTO", "continua", "Malteria", "galvex" (teks logo, tanpa heading yang tercatat).

### 7.3 Homepage — "The best version of retail is intelligent"

- Judul: "The best version of retail is intelligent"
- Visual: gambar toko/ruang yang tumpang tindih dan ruang wireframe. Section sticky/parallax tumpang tindih saat scroll.

### 7.4 Homepage — Statistik

- "100,000+ products" (konteks terpotong), "10,000+ hours saved".

### 7.5 Homepage — Toggle Retailers / Shoppers

- Toggle: "Retailers" / "Shoppers".
- Tiga kartu (tampilan Retailers):
  1. "Master operational efficiency" — "Run a labor-light operation with real-time shelf inventory visibility, enabling proactive replenishment and eliminating theft."
  2. "Know your store like never before" — "Leverage in-store insights to optimise management and monetise performance metrics externally."
  3. "Grow beyond your limits" — "Open for longer, with or without staff, and wherever works best to unlock new revenue opportunities."
- Isi tampilan Shoppers tidak tercatat → placeholder jujur di replika.

### 7.6 Homepage — Industri

- Heading di atas daftar: "What the future has in store"
- Judul: "A VergeCloud Lab experience for every industry"
- Teks terpotong: "Whether you run a single store or an entire network…"
- Daftar: "Supermarkets", "Workplaces", "Mobility", "Education", "Hospitality", "Leisure", "Health and Wellness".

### 7.7 Homepage — Solusi

- Judul: "An ecosystem of solutions"
- Carousel "1 / 4": "STORE", "POD", "CABINET", "LANE", tombol "Previous slide" / "Next slide".

### 7.8 Homepage — Format

- "Commercial spaces come in many formats. Our technology adapts to all of them." + link "View all solutions".

### 7.9 Homepage — Cerita

- Judul: "Stories that justify the hype"
- Kartu: "Parapharmacy Store", "Leisure Pod & Cab", "Supermarket Store", "Mobility Cab & Pod".

### 7.10 Homepage — Tim

- Judul: "The team behind the tech"
- Teks: "Every day, we step into our Dojo. A place where our tech is put to the test by our people, who will never settle for less than a seamless experience."

### 7.11 Homepage — CTA footer

- Judul: "Become Autonomous"
- Teks: "No queues, no scanning. Less friction, more efficiency. We'd tell you to get in line, but we don't have one."
- Tombol: "Book a demo".

### 7.12 Footer (semua halaman)

- Kolom "Industries": Supermarkets, Workplaces, Mobility, Education, Hospitality, Leisure, Health and Wellness.
- Kolom "Company": Experiences, About us, Clients, Careers.
- Kolom "Social Media": Linkedup, Viewtube, Chirp.
- Kolom "Offices": Lisbon, Headquarters: Castelo Branco, São Paulo, Milan.
- Kolom "Technical Partners": Meridian Pay, Halden Compute dan enam logo partner lain (nama enam partner lain tidak tercatat).
- Baris bawah: "VergeCloud Lab ©2026 All rights reserved", "Privacy policy", "Terms & Conditions", "Funding", "Shaped by Vaga".
- Teks link footer yang terlihat di subpage: "Privacy Policy", "Terms & Conditions".

### 7.13 Cookie banner (semua halaman, kanan bawah, kotak putih, tanpa heading)

- Body: "By clicking "Accept", you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. View our Privacy Policy for more information."
- Tombol: "Accept" (kuning), "Reject" (hitam), "Preferences". Tidak ada yang diklik saat observasi.
- Di replika tombol menutup banner (perilaku penutup standar; tidak ada perilaku lain yang teramati).

### 7.14 Form — Book a demo (iframe Dealflow Web Forms)

- Heading: "Let's talk"
- Field: "Full Name *", "Business Email *", "Company name *", "What are you looking for? (If possible, describe your project scope) *"
- Tombol: "Submit"
- Catatan: "Required fields are marked with *", "Never share sensitive information (credit card numbers, social security numbers, passwords) through this form.", "This site is protected by a bot check and its provider's Privacy Policy and Terms of Service apply.", "We're ⚡ by Dealflow".
- Form tidak diisi/di-submit saat observasi; di replika form tidak mengirim ke mana pun.

### 7.15 Harga / mata uang

- TIDAK ADA harga, plan, tier, atau halaman Pricing di mana pun; tidak ada link "Pricing" di header/footer.
- Satu-satunya angka mirip uang: "Raised 25M$" di halaman Company (statistik pendanaan, BUKAN harga).
- Angka hitungan lain (bukan harga): "100,000+ products", "10,000+ hours saved", "+100 Active Points of Sale", "70+ Employees", "4 Offices", "5 Geographies", "10% Percentage of PHDs".
- Mata uang: $ saja, di "25M$".

## 8. KOMPONEN & INTERAKSI

- Header mengecil saat scroll → bar kompak (mark "S", "Let's talk", ikon hamburger).
- Dropdown header: overlay layar penuh (Industries, Formats, Company).
- Toggle Retailers/Shoppers: mengganti isi kartu (isi Shoppers tidak tercatat).
- Carousel: klik "Previous slide" / "Next slide", penomoran "1 / 4" dst. (homepage solusi, kutipan Partners, benefit Careers, Pod).
- Filter: Clients ("All", "Supermarkets", "Workplaces", "Mobility"), Insights ("All", "News", "Events", "Articles"), tim Company (All/Readers/Athletes/Creators/Foodies/Gamers).
- Accordion Partners: "Next-gen Retail AI Advantage", "Recurring revenue", "Enterprise-ready scale", "Open ecosystem integrations".
- Counter/statistik beranimasi di Experiences ("11", "617", "175", "minutes", "we've given back to shoppers" — label persis tidak tercatat).
- Kata berputar di H1 Supermarkets: "Retail without scanning" (teks halaman) vs "Retail without lines" (screenshot) — catat KEDUANYA.
- Gambar animasi vector di halaman Pod ("Shopping should always be this simple").
- Video hero autoplay tanpa suara (tanpa kontrol).
- Lightbox Company ("open lightbox"): TIDAK dibuka; isi video dan durasi tidak tercatat.
- TIDAK ada marquee. Efek hover tidak tercatat.

## §8A. ANIMASI PER GERAKAN INDIVIDU

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Video latar hero autoplay/loop tanpa suara | Load halaman | Frame video berubah sendiri tanpa klik (wanita berbaju biru dari atas, pintu masuk toko, tangan memegang melon, karton air kelapa, lorong supermarket, kabinet kulkas, tangan men-tap terminal pembayaran dengan kartu hijau, pesawat, bioskop large-format, cangkir kopi, jembatan Lisbon, tas "VergeCloud Lab", pintu masuk "Smart Store"); frame pertama abu-abu polos; tanpa tombol play/pause, tanpa progress bar, tanpa durasi | tidak tercatat | V |
| 2 | Header mengecil saat scroll | Scroll | Header berubah menjadi bar kompak: mark "S", "Let's talk", dan ikon hamburger | tidak tercatat | V |
| 3 | Section sticky/parallax tumpang tindih ("The best version of retail is intelligent") | Scroll | Gambar toko/ruang tumpang tindih dengan ruang wireframe saat scroll | tidak tercatat | V |
| 4 | Carousel solusi homepage "1 / 4" (STORE, POD, CABINET, LANE) | Klik "Previous slide" / "Next slide" | Slide berganti; penomoran "1 / 4" diperbarui | tidak tercatat | V |
| 5 | Carousel kutipan Partners "1 / 4"–"4 / 4" | Klik Previous / Next | Kutipan berganti; penomoran diperbarui | tidak tercatat | V |
| 6 | Carousel benefit Careers "1 / 6" | Klik Previous / Next | Slide benefit berganti; penomoran diperbarui | tidak tercatat | V |
| 7 | Carousel Pod "1 / 4" ("An all-terrain solution") | Klik Previous / Next | Slide lokasi berganti ("In the office", "On campus", "At the service station", "In the hotel lobby"); penomoran diperbarui | tidak tercatat | V |
| 8 | Counter/statistik beranimasi di Experiences | Masuk viewport / load | Angka "11", "617", "175", "minutes", "we've given back to shoppers" beranimasi; label persis tidak tercatat | tidak tercatat | V |
| 9 | Kata berputar di H1 Supermarkets | Otomatis (loop) | Kata terakhir H1 berganti antara "Retail without scanning" (teks halaman) dan "Retail without lines" (screenshot); kedua varian dicatat | tidak tercatat | V |
| 10 | Gambar animasi vector di halaman Pod ("Shopping should always be this simple") | Load / masuk viewport | Animasi vector bergerak | tidak tercatat | V |
| 11 | Toggle Retailers / Shoppers (homepage dan Experiences) | Klik toggle | Isi kartu berganti antara tampilan Retailers dan Shoppers; isi Shoppers tidak tercatat | tidak tercatat | V |
| 12 | Filter Clients ("All", "Supermarkets", "Workplaces", "Mobility") | Klik filter | Daftar kartu cerita difilter sesuai kategori | tidak tercatat | V |
| 13 | Filter Insights ("All", "News", "Events", "Articles") | Klik filter | Daftar artikel difilter sesuai kategori | tidak tercatat | V |
| 14 | Filter tim Company (All/Readers/Athletes/Creators/Foodies/Gamers) | Klik filter | Daftar anggota tim difilter sesuai kategori | tidak tercatat | V |
| 15 | Accordion Partners | Klik judul accordion | Panel accordion membuka/menutup ("Next-gen Retail AI Advantage", "Recurring revenue", "Enterprise-ready scale", "Open ecosystem integrations") | tidak tercatat | V |
| 16 | Dropdown header overlay layar penuh (Industries, Formats, Company) | Klik item nav | Overlay layar penuh terbuka menampilkan daftar tautan | tidak tercatat | V |
| 17 | Cookie banner tampil di kanan bawah | Load halaman | Kotak putih tanpa heading tampil di kanan bawah setiap halaman | tidak tercatat | V |
| 18 | Loader / preloader | — | Tidak ada loader yang terlihat di load pertama maupun reload | tidak tercatat | X |
| 19 | Marquee / ticker berjalan | — | Tidak ada marquee yang terlihat | tidak tercatat | X |
| 20 | Efek hover (tautan, tombol, kartu) | Hover | Tidak diukur saat observasi | tidak tercatat | B |
| 21 | Video lightbox halaman Company ("open lightbox") | Klik "open lightbox" | Tidak dibuka saat observasi; isi video dan durasi tidak tercatat | tidak tercatat | B |
| 22 | Tombol "Load more" di Insights memuat artikel tambahan | Klik "Load more" | Tidak diklik saat observasi; artikel tambahan tidak tercatat | tidak tercatat | B |
| 23 | Submit form Book a demo | Klik "Submit" | Form tidak diisi/di-submit saat observasi; hasil submit tidak tercatat | tidak tercatat | B |

Terdokumentasi: 17 gerakan. Belum teramati: 6 gerakan/elemen.

## 9. ALUR

### 9.1 Book a demo

1. Klik "Let's talk" (header) atau "Book a demo" → /book-a-demo.
2. Isi "Full Name *", "Business Email *", "Company name *", "What are you looking for? (If possible, describe your project scope) *".
3. Klik "Submit". (Tidak diuji saat observasi; hasil submit tidak tercatat.)

### 9.2 Partners — Apply

1. Klik "Apply to become a partner" atau "Apply now" → bagian "Apply to become a VergeCloud Lab Partner".
2. Isi iframe "Web Forms" (field di dalamnya tidak tercatat).
3. Submit (tidak diuji; tidak tercatat).

### 9.3 Menjelajah solusi/industri

1. Header → Industries / Formats (dropdown overlay layar penuh) → pilih halaman (mis. Supermarkets, Pod).
2. Carousel solusi homepage → klik "Next slide" / "Previous slide" untuk berpindah STORE → POD → CABINET → LANE.

## 10. RESPONSIF

- Observasi hanya desktop. Layout mobile/tablet: tidak tercatat (belum terverifikasi — jangan ditebak).
- Replika memakai CSS responsif dasar (kolom menumpuk di layar sempit) sebagai pendekatan umum, bukan sebagai klaim kecocokan dengan situs asli.

## 11. YANG TIDAK ADA

- Loader / preloader (tidak ada di situs).
- Tombol CTA di hero (tidak ada; hanya "Let's talk" di header).
- Harga, plan, tier, halaman Pricing, link "Pricing" (tidak ada di mana pun).
- Marquee (tidak ada).
- Tombol play/pause, progress bar, durasi pada video hero (tidak ada).
- Pop-up/modal lain selain dropdown header overlay dan lightbox Company yang tidak dibuka.
- Link sign-in (tidak ada yang terlihat di header/footer).
- Field teks pada filter Insights (hanya filter + "Load more").

## 12. YANG BELUM PASTI

- Semua durasi animasi, video, carousel, dan scroll-reveal: tidak tercatat.
- Layout mobile/tablet: tidak tercatat.
- Isi di balik lightbox video halaman Company: tidak dibuka, tidak tercatat.
- Teks penuh di bawah "What the future has in store" / "A VergeCloud Lab experience for every industry" (terpotong di tampilan halaman).
- H2 Partners "Unlocking AI for Retail: We deliver autonomous or hybrid retail solutions that enable a unified plat…" (terpotong).
- Label persis statistik Experiences ("11", "617", "175", "minutes", "we've given back to shoppers").
- Daftar tim/awards panjang di halaman Company (hanya entri representatif yang dikutip).
- Field form Partners di dalam iframe; jumlah persis konteks "100,000+ products" di homepage; efek hover.
- Isi tampilan Shoppers pada toggle; judul langkah shopper 01–05 Supermarkets; teks benefit retailer Supermarkets; dua slide Pod yang tidak bernama; langkah Hiring Process 02–05 dan 07–08; slide kutipan Partners 2–4; slide Investors Company 2–4; slide benefit Careers 4–6 (hanya 3 dari 6 nama benefit tercatat: "Sense of community", "Team gatherings", "Extra days off" — tiga nama lain tidak tercatat; "Flex benefits package", "Hybrid working model", "Health insurance" tercatat sebagai benefit tanpa nomor slide).
- Halaman yang tidak dibuka: Workplaces, Mobility, Education, Hospitality, Leisure, Health and Wellness, Cabinet, Lane, cerita client individual, artikel Insights individual, Privacy Policy / Terms & Conditions / Funding.
- Warna hex persis dan nama font persis: tidak tercatat (perkiraan visual saja).
- Di satu capture homepage browser melaporkan 47 gambar sementara tidak tersedia, sementara capture lain melaporkan semua 47 ter-decode; tidak ada gambar yang hilang permanen di tampilan akhir.
