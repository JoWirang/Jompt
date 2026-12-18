# SPESIFIKASI REPLIKA — Metrik Craft

- URL: https://site.example
- Jenis situs: Company profile / landing page venture capital (banyak halaman)
- Nomor: #56, batch 12, proyek 2145 template
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch12-2026-11-26.md`, bagian "## Metrik Craft"
- Tanggal observasi: Kamis 26 Nov 2026, ~08:18–08:28 +03 (Asia/Riyadh), browser desktop, observasi live oleh Agot
- Tidak ada pembelian, sign-in, atau pengisian form. Tidak ada tombol consent/cookie yang diklik.
- Preview tidak dibuat — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate.
- Catatan: hex adalah perkiraan visual. Tidak ada warna, font, atau ukuran persis yang tercatat dalam laporan — replika memakai tampilan bersih minimal (putih dominan, teks gelap) sebagai pilihan replika yang diungkap, bukan klaim observasi.

## 1. IDENTITAS

- Nama situs: Metrik Craft
- URL: https://site.example
- Jenis situs: Company profile venture capital — banyak halaman (homepage + Approach, Portfolio, Team, Insights, Careers, Privacy Policy, Terms).
- Judul tab homepage: "We're brighter together | Metrik Craft"
- Tanggal observasi: Kamis 26 Nov 2026, ~08:18–08:28 +03, browser desktop, observasi live oleh Agot.
- Metrik Craft adalah venture capital yang berinvestasi awal pada founder visioner dan mendampingi mereka di setiap tahap pertumbuhan.

## 2. PETA SITUS

Banyak halaman. Halaman yang teramati dan dibangun:

| Halaman | URL asli | File replika |
|---|---|---|
| Homepage | https://site.example | index.html |
| Approach | https://site.example | approach.html |
| Portfolio | https://site.example | portfolio.html |
| Team | https://site.example | team.html |
| Insights | https://site.example | insights.html |
| Careers | https://site.example | careers.html |
| Privacy Policy | https://site.example | privacy-policy.html |
| Terms | https://site.example | terms.html |

- TIDAK ada halaman Pricing, Product/Platform, atau Contact di nav atau footer.
- "Investor login" (footer) tidak dibuka — di balik sign-in; tujuan link tidak terverifikasi.
- Halaman yang tidak teramati dibuat sebagai not-observed.html yang jujur: halaman perusahaan portofolio individual, halaman anggota tim individual, artikel insight individual, tujuan "Apply" / "View all" di Careers, "SITE CREDIT", "REQUEST AI SUMMARY", link sosial (LinkedLine, X/Chirp, Snapgram), dan modal "Open Popup" di Portfolio.

## 3. PALET WARNA

Tidak ada warna persis yang tercatat dalam laporan. Replika memakai pilihan yang diungkap (bukan klaim observasi):

- Latar utama: putih dominan.
- Teks utama: gelap (hampir hitam).
- Teks sekunder: abu-abu gelap.
- Aksen: biru gelap untuk tombol dan tautan (pilihan replika).
- Panel video hero: latar gelap dengan pola titik (starfield) — hero gradient/starfield teramati statis di screenshot; pola titik adalah pilihan replika, bukan nilai dari stylesheet.
- Semua hex di build adalah pilihan replika, bukan nilai terukur dari situs asli.

## 4. TIPOGRAFI

- Tidak ada nama font, berat font, atau ukuran persis yang tercatat dalam laporan.
- Replika memakai sans-serif sistem yang bersih, heading tebal sedang, isi regular — pilihan replika yang diungkap.
- Teks disalin verbatim termasuk huruf besar/kecil dan tanda baca persis seperti teramati.
- Jangan mengubah berat font menjadi extra-bold; jangan memecah kata.

## 5. LAYOUT UMUM

- Layout desktop; layout mobile tidak tercatat (hanya desktop yang diamati).
- Container tengah dengan padding sisi; section ditumpuk vertikal dari atas ke bawah sesuai urutan di §6.
- Kartu (portfolio, insights, tim) dalam grid/kolom; carousel dengan kontrol "Go to previous slide" / "Go to next slide".
- Tidak ada loader, tidak ada cookie banner, tidak ada pop-up saat load.
- Footer sama di semua halaman: link nav, press inquiries, sosial, alamat tiga kota, newsletter, dua baris copyright, tautan legal, badge "2024 Best Places to Work".

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (index.html)

1. Header (logo "Metrik Craft" / "Back to homepage"; nav "Approach", "Portfolio", "Team", "Insights")
2. Hero — H1 "We're brighter together.", subtext, tombol "Meet our portfolio" dan "Meet our team", kartu video "By founders, for founders" / "2:14"
3. Strip logo press — "HRV", "TLJ", "Fortress", "Venture Quarterly", "Bellwether", "hooray! money", "FORTUNA" (diduplikasi)
4. Intro Approach — H2 "We invest where the world is bending." + 3 sub-heading + link "Meet our portfolio"
5. Portfolio — H2 "Brighter together. Our portfolio companies are leading the way.", 5 kartu + kontrol slide
6. Team — H2 "The team. Our operators are our edge.", nama-nama + link "Meet the Metrik Craft team"
7. Support — H2 "More than capital. Propulsion is the unfair advantage.", 6 tab/panel
8. Testimonials — H2 "Founders who've been there, because we have.", 5 kutipan + kontrol slide
9. Latest insights — H2 "Latest insights. Turning experience into insights.", 4 kartu
10. Press — H2 "In the press.", strip logo diduplikasi
11. Footer

### 6.2 Approach (approach.html)

1. Header
2. Hero — H1 "We invest where the world is bending.", subtext
3. "What we look for." — tag sektor
4. "Built by operators. Proven with founders." — 6 panel Product/Revenue/Talent/Brand/Data/Legal & Ops
5. FAQ — H2 "Frequently asked questions.", 8 pertanyaan
6. Footer

### 6.3 Portfolio (portfolio.html)

1. Header
2. Hero — H1 "Our portfolio. Investing in the future.", subtext
3. "Recent investments." — 6 kartu + tombol "Open Popup" per kartu
4. Form filter — "Filter", "SORT BY" / "Sort by date", "NAME (A-Z)", "NAME (Z-A)", "ALL", "SECTOR", checkbox tahap/sektor, radio "Status" "CURRENT" (tercentang) / "EXITED"
5. Daftar perusahaan (entri dimulai "Ledgerwell", "Adra", "Allotly", "AllEars", "Amberly Studio", "Anything", "Arena Hall", "Avanti AI", "AvatarKit", "AxleWorks", "Ablewell Health", "Groundline", "Bentobox") + catatan "List excludes investments for which the issuer has not provided permission for Metrik Craft to disclose publi…" (terpotong di tampilan)
6. Footer

### 6.4 Team (team.html)

1. Header
2. Hero — H1 "Our team. Who you'll work with at Metrik Craft.", subtext, label "SCROLL TO EXPLORE"
3. Form filter — radio "All 32" (tercentang), "Partner 11", "Investor 10", "Operator 18", "Mission Control 03"
4. Daftar anggota tim (32 orang tercantum)
5. Footer

### 6.5 Insights (insights.html)

1. Header
2. Hero — H1 "Latest news. Turning experience into insights."
3. Artikel unggulan (Lilt, Groundline, Vectorial) + item daftar lain (ClearFX, Juniper)
4. Form filter — "SORT BY", "MOST RECENT", "OLDEST FIRST", kategori
5. Footer

### 6.6 Careers (careers.html)

1. Header
2. Hero — H1 "Build your career by helping build the future.", subtext
3. "Grow with people who help others grow."
4. "Metrik Craft positions" ("Oh the places you can go! Career opportunities at Metrik Craft."), "Join our talent community", "Los Angeles, CA | New York, NY | San Francisco, CA"
5. "Metrik Craft portfolio positions" — 6 role terlihat + link "Apply", "View all"
6. FAQ — "Why build a career at Metrik Craft?", "What is it like to partner with Metrik Craft?", "Why do founders choose Metrik Craft?", "What happens after Metrik Craft invests?"
7. Teks peringatan: "Note: please be aware of possible fraudulent job listings and communications on external job boards."
8. Footer

### 6.7 Privacy Policy (privacy-policy.html)

1. Header
2. H1 "Privacy Policy", "Last updated: April 2024."
3. Heading: "What information we collect", "How we use collected information", "Children", "Security", "How we use cookies", "International Visitors"
4. Kontak: "hello@metrikcraft.example"
5. Footer

### 6.8 Terms (terms.html)

1. Header
2. H1 "Terms of use", "Last updated: April 2024."
3. Pembuka: "Thank you for visiting the Metrik Craft website! Please read the following terms and conditions ("Terms") carefully, as they govern your use of this website…" (terpotong di tampilan)
4. Footer
5. Catatan: URL tebakan https://site.example menghasilkan "Not Found"; link sebenarnya adalah /terms.

## 7. PER SECTION

### 7.1 Header (semua halaman)

- Logo "Metrik Craft" / "Back to homepage" (link ke homepage).
- Nav: "Approach", "Portfolio", "Team", "Insights" (urutan persis ini).
- Tidak ada tombol CTA, pencarian, atau elemen lain di header yang teramati.

### 7.2 Homepage — Hero

- H1: "We're brighter together."
- Subtext: "We invest early in visionary founders who are building the future — and we stay with them through every stage of growth."
- Tombol: "Meet our portfolio", "Meet our team".
- Kartu video: "By founders, for founders", label "2:14", tombol "Play Video", gambar "Watch video thumbnail". Elemen video di halaman tercantum "disabled" dengan teks "Unable to play media." — video tidak diputar. Replika: panel/thumbnail berlabel, BUKAN elemen video; klik "Play Video" menampilkan teks "Unable to play media.".

### 7.3 Homepage — Strip logo press

- Logo: "HRV", "TLJ", "Fortress", "Venture Quarterly", "Bellwether", "hooray! money", "FORTUNA" — logo diulang/diduplikasi di strip.

### 7.4 Homepage — Intro Approach

- H2: "We invest where the world is bending."
- Teks dimulai: "We invest early in visionary founders who are building the future — and we stay with them through every stage of growth."
- Tiga sub-heading: "Founders who see the market, not a product.", "Complexity as a moat.", "Foundational systems in transition."
- Link: "Meet our portfolio".

### 7.5 Homepage — Portfolio

- H2: "Brighter together. Our portfolio companies are leading the way."
- 5 kartu terlihat:
  1. "Vectorial" / "A data platform for hardware engineering."
  2. "Ledgerwell" / "A consumer tax and financial wellness platform."
  3. "KESTREL" / "An AI robot for warehouse packing and sorting."
  4. "PRISMA" / "A proactive AI desktop that acts first"
  5. "Groundline" / "Business identity verification and risk platform."
- Kontrol: "Go to previous slide", "Go to next slide".

### 7.6 Homepage — Team

- H2: "The team. Our operators are our edge."
- Teks dimulai: "We've been here. We know what it takes to build a generational company — and we've helped founders navigate their hardest moments."
- Nama yang ditampilkan termasuk: "Calder Rook" / "CO-FOUNDER, MANAGING PARTNER", "Corin Rook", "Kael Amaro", "Lio Parrish", "Bram Mercer", "Cleo Vance", "Milo Hartwell", "Morgan Bellamy", "Rowan Smythe", "Sera Tomlin", "Wren Chavell".
- Link: "Meet the Metrik Craft team".

### 7.7 Homepage — Support

- H2: "More than capital. Propulsion is the unfair advantage."
- Tab/tombol: "Product", "Revenue", "Talent", "Brand", "Data", "Legal & Ops".
- Enam heading panel:
  1. "Know if your product is winning against competitors."
  2. "Get to repeatable revenue faster with hands-on go-to-market support."
  3. "Build the team your next stage needs — not just the one you have today."
  4. "Turn your narrative into market momentum. Get known before you need to be."
  5. "Build the data foundation that enables you to make quick decisions and scale."
  6. "Get the structure right for the stage ahead. Avoid the mistakes that slow companies down later."

### 7.8 Homepage — Testimonials

- H2: "Founders who've been there, because we have."
- 5 kutipan, baris pertama terlihat (terpotong di tampilan, disalin apa adanya):
  1. "Metrik Craft has been a tremendous partner to Readied since day one. They've worked with us across..." — "Cory, Readied"
  2. "Metrik Craft has been a true partner from the start — they know the challenges of building a compa..." — "David, Stillhouse Mixers"
  3. "Metrik Craft's commitment to its portfolio companies extends far beyond the initial investment. They..." — "Jesse, Stowly"
  4. "Metrik Craft is much more than an investor to us; they've been an integral part of our journey sin..." — "Anu, Labworks"
  5. "We've been through every stage of company building with Metrik Craft and they've been there for us..." — "Max, Tidal Health"
- Kontrol: "Go to previous slide", "Go to next slide".

### 7.9 Homepage — Latest insights

- H2: "Latest insights. Turning experience into insights."
- 4 kartu:
  1. "How Vectorial Is Changing Hardware Engineering and America's Ability to Build"
  2. "The Hardware Intelligence Platform Bringing AI to the Factory Floor | Cam Mercer..."
  3. "Who Verifies the Agents? Jonah Avery, co-founder and CEO, Groundline"
  4. "The Future of Security is Data Security | Liza Norrell, founder & CEO, Spyglass"
- Kategori terlihat: "INVESTMENT UPDATES", "PERSPECTIVES".

### 7.10 Homepage — Press

- H2: "In the press."
- Logo: "TLJ", "Fortress", "Venture Quarterly", "Bellwether", "hooray! money", "FORTUNA", "TLJ" (lagi, strip yang diduplikasi).

### 7.11 Footer (semua halaman)

- Link: "Approach", "Portfolio", "Team", "Insights", "Careers", "Investor login".
- "Press inquiries: hello@metrikcraft.example"
- "Find us on LinkedLine", "Find us on X/Chirp", "Find us on Snapgram".
- Deskripsi: "Metrik Craft is a venture capital firm that invests early in visionary founders building through structural shifts that create new markets and opportunities."
- Alamat: "NY" / "41 Example Street, 6th floor" / "New York, NY 10003"; "SF" / "11 Sample Street, Suite 130" / "San Francisco, CA 94104"; "LA" / "18 Placeholder Avenue, Suite 20" / "Los Angeles, CA 90067".
- Newsletter: "Metrik Craft NEWSLETTER" / "Our roundup of startup news, insights and advice delivered to your inbox."; field "Email Address", placeholder "Your email address" (wajib), tombol "Submit" (disabled).
- DUA baris copyright persis: "©2026MK. ALL RIGHTS RESERVED." dan "© 2026 Metrik Craft. ALL RIGHTS RESERVED."
- "PRIVACY POLICY", "TERMS OF USE", "SITE CREDIT", "REQUEST AI SUMMARY".
- Teks badge: "2024 Best Places to Work".

### 7.12 Approach

- Judul: "Approach | Metrik Craft".
- H1: "We invest where the world is bending."
- Subtext: "We study the forces reshaping technology, culture and opportunity, and we support founders bold enough to move before the future becomes obvious."
- H2: "What we look for."
- Tag: "AI APPS", "AI INFRA", "BLOCKCHAIN", "CLIMATE / ENERGY", "COMMERCE", "CONSUMER", "ENTERPRISE", "FINTECH", "GOVTECH", "HEALTHCARE".
- H2: "Built by operators. Proven with founders."
- Enam panel Product/Revenue/Talent/Brand/Data/Legal & Ops yang sama seperti homepage (§7.7).
- FAQ H2: "Frequently asked questions." Pertanyaan:
  1. "Is Metrik Craft the right investor for me?"
  2. "What stage do you typically invest at?" ("We lead seed and Series A rounds." — baris pertama terlihat)
  3. "What does working with Metrik Craft really look like?"
  4. "What makes a good venture capital partner for first-time founders?"
  5. "What do you look for in a first-time founder?"
  6. "Is Metrik Craft a good fit for first-time founders?"
  7. "What is a structural inflection point?"
  8. "What kinds of companies does Metrik Craft invest in?"
- Jawaban FAQ di luar baris pertama yang terpotong tidak tercatat penuh — replika menampilkan pertanyaan + catatan jujur, bukan jawaban karangan.

### 7.13 Portfolio

- Judul: "Portfolio | Metrik Craft".
- H1: "Our portfolio. Investing in the future."
- Subtext: "Meet the founders and companies shaping what's next."
- H2: "Recent investments."
- Enam kartu: Vectorial (Series C+, "AI Apps"), Ledgerwell (Seed, "Fintech"), KESTREL (Series A, "Robotics"), PRISMA (Seed, "Consumer"), Groundline (Series A, "Enterprise"), plus perusahaan AI-systems (Pre-seed, "AI Apps") — nama perusahaan keenam tidak tercatat, jangan dikarang.
- Tahap investasi: "PRE-SEED", "SEED", "SERIES A", "SERIES B", "SERIES C+", "TOKEN" — tahap, bukan harga.
- Setiap kartu recent punya tombol "Open Popup" — tidak diklik, isi popup tidak terverifikasi; replika mengarah ke not-observed.html.
- Form filter seperti §6.3. Entri daftar dimulai: "Ledgerwell", "Adra", "Allotly", "AllEars", "Amberly Studio", "Anything", "Arena Hall", "Avanti AI", "AvatarKit", "AxleWorks", "Ablewell Health", "Groundline", "Bentobox".
- Catatan daftar: "List excludes investments for which the issuer has not provided permission for Metrik Craft to disclose publi…" (terpotong di tampilan).

### 7.14 Team

- Judul: "People | Metrik Craft".
- H1: "Our team. Who you'll work with at Metrik Craft."
- Subtext: "Meet the founders, operators and investors who help entrepreneurs navigate uncertainty, make better decisions and scale through every stage of growth."
- Label: "SCROLL TO EXPLORE".
- Filter: "All 32" (tercentang), "Partner 11", "Investor 10", "Operator 18", "Mission Control 03".
- 32 orang tercantum, termasuk 11 nama homepage (§7.6) plus antara lain "Abby Weller" / "EVENTS COORDINATOR" dan "Zane Nolan" / "DATA & TECHNOLOGY DIRECTOR". Nama dan peran 19 orang lainnya tidak tercatat — jangan dikarang; replika menampilkan nama-nama yang terverifikasi plus catatan jujur.

### 7.15 Insights

- Judul: "Insights | Metrik Craft".
- H1: "Latest news. Turning experience into insights."
- Unggulan: "Meet Lilt: the linguistics-first voice AI designing the new interface for computing" ("Lilt, led by university-trained linguist Lila Crane, builds the speech models behind nearly 100 mil…" — terpotong), "What Is Agentic Identity? Meet Groundline, the Identity Infrastructure for AI Agents" ("Groundline verifies businesses for more than 2,300 financial institutions and has helped them stop ov…" — terpotong), "How Vectorial Is Changing Hardware Engineering and America's Ability to Build".
- Item daftar lain termasuk "ClearFX: real-time FX settlement for cross-border payments" dan "Meet Juniper: clinician-supervised AI infrastructure for mental health".
- Form filter: "SORT BY", "MOST RECENT", "OLDEST FIRST", kategori termasuk "INVESTMENT UPDATES", "BRAND & MARKETING", "UPDATES FROM Metrik Craft", "TALENT & LEADERSHIP", "DATA", "PERSPECTIVES", "OPERATIONS", "PRODUCT", "FUNDRAISING", "GROWTH".

### 7.16 Careers

- Judul: "Careers | Metrik Craft" (judul tab tidak tercatat terpisah; H1 di bawah ini yang terverifikasi).
- H1: "Build your career by helping build the future."
- Subtext: "Metrik Craft and our portfolio companies are building through the biggest technological and market shifts of our time. Work alongside founders, operators and investors shaping what comes next."
- H2: "Grow with people who help others grow."
- H2: "Metrik Craft positions" ("Oh the places you can go! Career opportunities at Metrik Craft."), "Join our talent community", "Los Angeles, CA | New York, NY | San Francisco, CA".
- H2: "Metrik Craft portfolio positions".
- Role terlihat:
  1. "Director of Product" / "New York, NY, USA"
  2. "Product Manager" / "New York, NY, USA"
  3. "Senior Talent Partner (Product)" / "Miami, FL, USA"
  4. "Enterprise Account Executive -Mid-Atlantic" / "Remote"
  5. "Sr. Product Designer" / "San Francisco, CA, USA"
  6. "Head of Product Marketing" / "Remote"
- Link "Apply", "View all" — tujuan tidak dibuka, tidak terverifikasi; replika mengarah ke not-observed.html.
- FAQ: "Why build a career at Metrik Craft?", "What is it like to partner with Metrik Craft?", "Why do founders choose Metrik Craft?", "What happens after Metrik Craft invests?" — jawaban tidak tercatat.
- Teks peringatan: "Note: please be aware of possible fraudulent job listings and communications on external job boards."
- Harga: tidak ada harga atau angka gaji yang terlihat; tidak ada field form selain newsletter footer.

### 7.17 Privacy Policy

- Judul: "Privacy Policy | Metrik Craft".
- H1: "Privacy Policy".
- "Last updated: April 2024."
- Heading: "What information we collect", "How we use collected information", "Children", "Security", "How we use cookies", "International Visitors".
- Kontak: "hello@metrikcraft.example".
- Isi paragraf tiap heading tidak tercatat penuh — replika menampilkan heading + catatan jujur, bukan paragraf karangan.

### 7.18 Terms

- Judul: "Terms | Metrik Craft".
- H1: "Terms of use".
- "Last updated: April 2024."
- Pembuka: "Thank you for visiting the Metrik Craft website! Please read the following terms and conditions ("Terms") carefully, as they govern your use of this website…" (terpotong di tampilan).
- Isi pasal selanjutnya tidak tercatat — replika menampilkan pembuka + catatan jujur.

## 8. KOMPONEN & INTERAKSI

- Carousel Portfolio dan Testimonials: kontrol "Go to previous slide" / "Go to next slide"; kartu/kutipan berganti saat diklik.
- Tab Support (Product, Revenue, Talent, Brand, Data, Legal & Ops): enam panel; perilaku klik tidak diuji — lihat §8A B1.
- FAQ Approach: 8 pertanyaan; jawaban di luar baris pertama tidak tercatat — lihat §8A B2.
- Form filter Portfolio / Team / Insights: opsi tercatat; perilaku penyaringan tidak diuji — lihat §8A B3, B5, B6.
- Tombol "Open Popup" per kartu Recent investments: tidak diklik; isi popup tidak terverifikasi — lihat §8A B4.
- Video hero: elemen tercantum "disabled", teks "Unable to play media."; tidak diputar — lihat §8A B7. Replika memakai panel/thumbnail, 0 tag video.
- Newsletter footer: field "Email Address" (placeholder "Your email address", wajib), tombol "Submit" (disabled); form tidak diisi — lihat §8A B9.
- Scroll-reveal: section muncul saat halaman di-scroll; timing tidak diukur — lihat §8A V5/B12.
- Marquee strip logo press dan strip foto Team diduplikasi — lihat §8A V1/V2.
- Tidak ada loader, tidak ada cookie banner, tidak ada pop-up saat load — lihat §8A X1/X2/X8.

### §8A — Gerakan individual

Ringkasan §8A: Total: 26 gerakan. Terverifikasi (V): 6 gerakan. Belum teramati (B): 12 gerakan/elemen. Tidak ada di situs (X): 8 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Strip logo press (homepage dan section Press) — logo diduplikasi | Load halaman / waktu berlalu | Logo HRV, TLJ, Fortress, Venture Quarterly, Bellwether, hooray! money, FORTUNA tampil berulang di strip, konsisten dengan marquee/carousel looping | tidak tercatat | V |
| V2 | Strip foto Team diduplikasi (tiga kali) | Load halaman / waktu berlalu | Gambar tim tercantum tiga kali, konsisten dengan marquee/carousel looping | tidak tercatat | V |
| V3 | Carousel Portfolio homepage | Klik "Go to previous slide" / "Go to next slide" | Kartu portfolio berganti; 5 kartu terlihat (Vectorial, Ledgerwell, KESTREL, PRISMA, Groundline) | tidak tercatat | V |
| V4 | Carousel Testimonials homepage | Klik "Go to previous slide" / "Go to next slide" | Kutipan berganti; 5 kutipan terlihat (Cory/Readied, David/Stillhouse Mixers, Jesse/Stowly, Anu/Science, Max/Tidal Health) | tidak tercatat | V |
| V5 | Section muncul saat scroll | Scroll | Section muncul saat halaman di-scroll | tidak tercatat | V |
| V6 | Teks "Brighter together." berulang | Load halaman / scroll | "Brighter together." diulang 12 kali di Approach dan 10 kali di Careers | tidak tercatat | V |
| B1 | Tab Support (Product, Revenue, Talent, Brand, Data, Legal & Ops) | Klik tab | Panel berganti; perilaku klik tab tidak diuji | tidak tercatat | B |
| B2 | FAQ Approach mengembang/menutup | Klik pertanyaan | Jawaban tampil; hanya baris pertama jawaban "What stage do you typically invest at?" yang terlihat ("We lead seed and Series A rounds.") | tidak tercatat | B |
| B3 | Form filter Portfolio (SORT BY, NAME (A-Z)/(Z-A), ALL/SECTOR, Status CURRENT/EXITED) | Klik / pilih filter | Daftar tersaring; perilaku filter tidak diuji | tidak tercatat | B |
| B4 | Modal "Open Popup" per kartu Recent investments | Klik "Open Popup" | Modal terbuka; tombol tidak diklik, isi popup tidak terverifikasi | tidak tercatat | B |
| B5 | Filter Team (All 32 / Partner 11 / Investor 10 / Operator 18 / Mission Control 03) | Klik radio | Daftar tim tersaring; perilaku filter tidak diuji | tidak tercatat | B |
| B6 | Filter Insights (SORT BY, MOST RECENT, OLDEST FIRST, kategori) | Klik / pilih filter | Daftar insight tersaring; perilaku filter tidak diuji | tidak tercatat | B |
| B7 | Video hero "Play Video" ("By founders, for founders", "2:14") | Klik "Play Video" | Elemen video tercantum "disabled" dengan teks "Unable to play media."; video tidak diputar | tidak tercatat | B |
| B8 | Hover state (nav, tombol, kartu) | Hover | Efek hover; tidak diukur | 300ms (transition color/background/border/opacity .3s di CSS; easing tidak tertulis) | B |
| B9 | Submit newsletter footer ("Email Address" / "Submit") | Submit form | Tombol "Submit" (disabled); form tidak diisi atau disubmit saat observasi | tidak tercatat | B |
| B10 | Tujuan "Apply" / "View all" di Careers | Klik link | Tujuan link; tidak dibuka saat observasi | tidak tercatat | B |
| B11 | Kecepatan marquee/carousel dan interval autoplay | Waktu berlalu | Strip/carousel bergerak; kecepatan dan interval tidak diukur | tidak tercatat | B |
| B12 | Timing scroll-reveal | Scroll | Section muncul saat scroll; timing tidak diukur | tidak tercatat | B |
| X1 | Loader / preloader | — | Tidak ada loader yang terlihat di load pertama maupun reload | tidak tercatat | X |
| X2 | Cookie banner / consent | — | Tidak ada cookie banner yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |
| X3 | Banner CDN "Verifying..." / "Verification failed" | — | Elemen ada di DOM tapi tidak terlihat sebagai banner di screenshot; tidak dibuat di build | tidak tercatat | X |
| X4 | Halaman Pricing mandiri | — | Tidak ada halaman Pricing di nav atau footer | tidak tercatat | X |
| X5 | Halaman Product / Platform mandiri | — | Tidak ada halaman Product/Platform di nav atau footer | tidak tercatat | X |
| X6 | Halaman Contact mandiri | — | Tidak ada halaman Contact di nav atau footer | tidak tercatat | X |
| X7 | Autoplay video | — | Tidak ada autoplay yang teramati; satu-satunya video hero tercantum "disabled" | tidak tercatat | X |
| X8 | Pop-up / modal saat load halaman | — | Tidak ada pop-up atau modal yang muncul saat load di halaman mana pun yang dibuka | tidak tercatat | X |

Catatan: V = terverifikasi, B = belum teramati, X = tidak ada di situs. Semua durasi "tidak tercatat" kecuali B8 (300ms, dari transition .3s di CSS situs — lihat section INSPEKSI TERMINAL di prompt-final).

## 9. ALUR (jika ada)

- Tidak ada alur form/keranjang/checkout/pencarian yang teramati sampai selesai. Satu-satunya form adalah newsletter footer (field "Email Address", tombol "Submit" disabled — tidak diisi, tidak disubmit) dan form filter Portfolio/Team/Insights (opsi tercatat, perilaku tidak diuji).
- Tidak ada halaman Contact; kontak dilakukan lewat "Press inquiries: hello@metrikcraft.example" dan "hello@metrikcraft.example" (privacy policy).
- "Investor login" tidak dibuka; tidak ada alur sign-in yang dicoba.

## 10. RESPONSIF

- Hanya desktop yang diobservasi. Layout mobile/tablet tidak tercatat — jangan ditebak.
- Replika memakai layout responsif dasar (satu kolom di layar sempit) sebagai pilihan replika yang diungkap; perilaku mobile/tablet asli tidak terverifikasi.

## 11. YANG TIDAK ADA

- Loader / preloader — tidak ada yang terlihat di load pertama maupun reload.
- Cookie banner / consent — tidak ada yang terlihat di halaman mana pun.
- Banner CDN "Verifying..." / "Verification failed" — ada di DOM tapi tidak terlihat sebagai banner di screenshot; JANGAN dibuat banner di build.
- Elemen video yang bisa diputar — satu-satunya video hero tercantum "disabled" ("Unable to play media."); replika memakai panel/thumbnail, 0 tag video.
- Harga / plan / tier / mata uang — TIDAK ADA di mana pun. Tahap investasi PRE-SEED/SEED/SERIES A/SERIES B/SERIES C+/TOKEN adalah tahap, bukan harga. Tidak ada halaman Pricing.
- Halaman Product/Platform mandiri, halaman Contact mandiri — tidak ada di nav atau footer.
- Pop-up / modal saat load — tidak ada yang muncul.
- Form kontak — tidak ada yang ditemukan.

## 12. YANG BELUM PASTI

1. Durasi apa pun (loader, playback video, kecepatan carousel/marquee, timing scroll-reveal): tidak tercatat.
2. Layout mobile: tidak tercatat (hanya desktop).
3. Apa pun di balik sign-in: "Investor login" tidak dibuka dan tidak ada sign-in yang dicoba.
4. Link/halaman yang tidak dibuka: halaman perusahaan portofolio individual, halaman anggota tim individual, artikel insight individual, tujuan "Apply" / "View all" di Careers, "SITE CREDIT", "REQUEST AI SUMMARY", link sosial (LinkedLine, X/Chirp, Snapgram), dan modal "Open Popup" di Portfolio.
5. Jawaban FAQ di luar baris pertama yang terpotong, dan beberapa paragraf body yang tampilan browser potong (ditandai "…" di laporan), tidak tercatat penuh.
6. Autoplay/playback video, hover state, dan cookie banner di rute yang tidak dikunjungi tidak terverifikasi.
7. Nama perusahaan AI-systems keenam di Recent investments (Pre-seed, "AI Apps") tidak tercatat.
8. Nama dan peran 19 dari 32 anggota tim tidak tercatat; hanya 13 nama yang terverifikasi (11 nama homepage + Abby Weller + Zane Nolan).
9. Isi paragraf Privacy Policy dan Terms di luar heading/pembuka yang tercatat tidak tercatat penuh.
10. Pembacaan ulang terakhir tab homepage gagal berulang dengan browser read error setelah tampilan sebelumnya sudah tertangkap; temuan homepage berasal dari tampilan lengkap dan screenshot sebelumnya.
11. Preview tidak dibuat — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate.
