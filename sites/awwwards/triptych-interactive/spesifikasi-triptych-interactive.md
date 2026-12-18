# SPESIFIKASI REPLIKA — Pica Collective House

- URL: https://picacollectivehouse.example
- Jenis situs: Agensi digital (web, AI, 3D interaktif), Ridgeport, Westvale, AS
- Tanggal observasi: 27 Nov 2026 (05:59–06:09 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll perlahan section demi section sampai footer; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Pica Collective House
- URL: https://picacollectivehouse.example
- Jenis situs: Agensi digital — desain, web, dan solusi interaktif (Ridgeport, Westvale)
- Tanggal observasi: 27 Nov 2026 (05:59–06:09 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing dan /blog 404 dengan template yang sama. /about redirect ke /about-pica. /contact redirect ke /contact-pica-interactive. /careers termuat langsung.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 (template kucing luar angkasa) |
| About | /about | Redirect ke /about-pica, termuat penuh |
| Blog | /blog | 404 (template sama dengan /pricing; blog situs dilabeli "INSIGHTS") |
| Contact | /contact | Redirect ke /contact-pica-interactive, termuat penuh |
| Careers | /careers | Termuat langsung (tanpa redirect), tanpa daftar lowongan |

- TIDAK ADA dialog cookie di homepage maupun kelima path.
- TIDAK ADA loader yang tertangkap di load awal/reload homepage, TETAPI loader tertangkap berulang kali di load subpage (full-screen charcoal gelap + quarter-circle abu-abu pucat + counter persentase putih; nilai tertangkap 92% /pricing, 23% /blog, 95% /contact, 22% /careers; durasi total TIDAK diukur).
- SATU-SATUNYA harga di homepage: "from $300 a month" (Affordability) — tulis "$" saja, TANPA kode mata uang tiga huruf.

## §3. PALET WARNA

- Cream (#F5F0E6 perkiraan), putih (#FFFFFF), charcoal gelap (#222222 perkiraan)
- Magenta/ungu (#B03A8C / #7B2D8B perkiraan) untuk kartu Process dan kartu kontak
- Aksen ungu/pink blur pada CTA

## §4. TIPOGRAFI

- Heading: sans-serif tebal besar ("Complex design, web and interactive solutions experts", "We make the complex simple.")
- Nav: monospace uppercase ("WORK", "SERVICES", "ABOUT", "INSIGHTS")
- Label/eyebrow: sans-serif uppercase kecil

## §5. LAYOUT UMUM

- Header pill mengambang fixed/sticky hampir selebar penuh, translucent + backdrop blur; warna tampak berubah mengikuti konten di belakangnya (pucat di atas cream, abu-abu gelap di atas section gelap, ungu di atas gambar proyek ungu).
- Section lebar dengan white space lapang; kartu proyek besar; kartu Process bertumpuk; footer cream 4 kolom.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Header pill → hero (eyebrow + H1 + tombol "View Our Work ↗" + panel showreel) → Intro ("We make the complex simple." + foto tim + 4 baris layanan + "What is a Pica Collective House anyway?") → Industries We Serve (8 item + "View All") → Brands We've Served (12 logo) → What We Do (accordion: Strategy terbuka default; Design, Development, Platforms collapsed) → Our Projects (5 kartu) → Our Process (4 kartu bertumpuk) → Events (1 kartu "Rebuild") → The Goods (3 kolom) → Ridgeport (panel gelap) → Insights (3 kartu) → CTA ("HAVE AN IDEA? / Let's build something.") → footer cream 4 kolom.
- About (about.html): Eyebrow "ABOUT Pica Collective House" + H1 "The People & Process Behind the Pixels" → intro → foto studio + gambar case-study Summit → baris "What we do" → 3 potret leadership → strip logo klien → kartu industri "Who we work with" → pernyataan + kolase Studio Life → Core Beliefs (3 TENET) → kutipan klien → Measurable Impact (8 statistik) → Process 01–06 → Pica Collective House Fun Facts → "UNLEASHED" → tabel Key facts → footer.
- Contact (contact.html): Eyebrow "CONTACT US" + H1 "Have a project, or just need advice?" → kartu gradien magenta-ungu 3 kolom → form "Tell us about your project" → "New Business" / "Visit our office" / "Work on our team" → foto Downtown Ridgeport → tautan "Trailmag Ranks Ridgeport #1" → footer.
- Careers (careers.html): Eyebrow "CAREERS" + H1 "Are you up for the challenge?" → foto lounge kantor → H2 "Do you want to join a small team of experienced rule-breakers?" → "A job just for you?" (tanpa daftar lowongan) → Core & Fringe Benefits (3 item) → footer.
- 404 (404.html): Gambar kucing di luar angkasa di atas irisan bacon (panel berlabel) + "404" besar + heading "Page not found" + "The page you are looking for doesn't exist or has been moved" + tombol "Back home ↗" + CTA/footer homepage.

## §7. KONTEN TEKS (ringkasan per section — salin verbatim string pendek di bawah)

- Hero: eyebrow "Pica Collective House"; H1 "Complex design, web and interactive solutions experts"; tombol "View Our Work ↗"; tombol play bundar "PRESS PLAY — YOU KNOW YOU WANT TO —".
- Showreel (panel berlabel, BUKAN video): frame teramati — kota isometrik 3D "Welcome to Main Street"; circuit board/chip 3D biru muda; dunia game voxel/blocky warna-warni dengan "2/5" dan coin counter.
- Intro: H2 "We make the complex simple."; teks "We help bring your mission to life through digital platforms, interactive storytelling, and AI-powered experiences that make a real difference."; 4 baris layanan: Website Design ("Bespoke, brand-led sites that are fast, accessible, and built to convert."), Platform Development, UI/UX Design, AI Strategy & Development, App Building; tautan "What is a Pica Collective House anyway?".
- Industries We Serve: H2 "Industries We Serve"; 8 item: ADVERTISING AGENCIES, GOVERNMENT & MUNICIPAL, FINANCIAL INSTITUTIONS, REAL ESTATE & GIS, MUSEUMS & EDUCATION, MANUFACTURING & INDUSTRIAL, NON-PROFIT ORGANIZATIONS, HEALTHCARE; "View All".
- Brands We've Served: 12 logo (teks saja): The Meridian, Federal Safety Bureau, VPB, Puzzlebox Labs, Cardwise, Metaverse Co, Nimbus Systems, Summit Line, Lumora Electric, Restorall, Deckwright, Autovolk.
- What We Do: accordion 4 item — Strategy (terbuka default; foto meetup rough-draft ungu; SKILLSET: Team & Stakeholder Feedback, Customer Analysis / Persona Development, Market Review / Competitive Analysis, AI Integration & Efficiency Analysis, Analytics Performance Analysis, Technical Analysis, Design Analysis & Direction, Product Roadmap Assistance), Design, Development, Platforms (ketiganya collapsed; skillset/example list sendiri — TIDAK terverifikasi karena tidak diklik).
- Our Projects (5 kartu): Summit Line ("Using mobile AR, we brought immersive life to a record-breaking ski descent."); Riverbend Public Power Association (air mengalir deras melalui bendungan hidroelektrik); Harbor State Museum of Art (baju zirah samurai di galeri; game touchscreen interaktif); Valley Power Board ("Can the most advanced utility and ISP company also be a great neighbor?"); Nimbus City In The Cloud ("A cloud connected city can save the life of someone previously out of reach."). Di bawah: "Want More? See a full set of case studies" + tautan "Our Work".
- Our Process (4 kartu bertumpuk): 01 "Ask The Right Questions" (Discovery, magenta/ungu); 02 "Design Collaboratively" (Design, magenta); 03 "Develop Efficiently" (Development, charcoal gelap); 04 "Communicate Relentlessly" (Communication, putih).
- Events: "PAST EVENT · Pica Collective House SESSIONS"; H2 "Rebuild"; "Leaders compared notes on where AI saves effort…"; "Rebuild is the third session of The Pica Collective House Sessions, our three-part leadership series. It ran 90 minutes…"; tanggal "OCT 22 / THU / NOON TO 1:30 P.M."; venue "Pica Collective House HQ / 606 Lantern Avenue / Ridgeport, WV 00000"; tautan "EVENT DETAILS →".
- The Goods: "Digital Checklist" ("Download our guide to digital marketing and checklist for 2026.", "Download"); "Website Calculator" ("Want to get a handle on what it would cost to build your next web project? We have a calculator for that.", "See The Cost"); "Affordability" ("A website redesign at a reasonable cost? Built, hosted and kept current from $300 a month, with nothing up front.", "Get Yours").
- Ridgeport: panel charcoal gelap; H2 "Proudly located in Ridgeport, WV"; credit "FOOTAGE BY @LOCALFILMER"; area video tampak gelap/hitam di stills — TIDAK ADA konten footage yang dapat diverifikasi (panel gelap berlabel, BUKAN video).
- Insights (3 kartu): "Notes from a room of AI power users" (NOVEMBER 3, 2026; AI, STRATEGY); "How to choose an AI platform" (OCTOBER 16, 2026; AI, DEVELOPMENT); "What AI did to website costs" (OCTOBER 6, 2026; AI, STRATEGY); tautan "View All Articles".
- CTA + footer: kartu pucat "HAVE AN IDEA? / Let's build something." + tombol hitam "Start a project →" + tombol outline "Get an estimate"; huruf latar sangat besar dan pucat + glow blur ungu/pink (TIDAK ADA gerakan glow yang terverifikasi). Footer cream 4 kolom: Pica Collective House (logo + kutipan film + ikon sosial Prolink, Photogram, X, Longform, Portfolion, Shotboard + "What is a Pica Collective House?"), STUDIO (Work, Services, About, Insights), CONNECT (Contact, Events, Careers, Get an Estimate), OTHER (Industries, Website Calculator, Ridgeport, Privacy Policy). Bar bawah: "© 2026 Pica Collective House. ALL RIGHTS RESERVED." + tombol "Add as a preferred source" + "COMPLEX MADE SIMPLE." — TIDAK ADA alamat jalan, email atau nomor telepon di footer homepage.
- About: eyebrow "ABOUT Pica Collective House"; H1 "The People & Process Behind the Pixels"; intro (agensi desain dan development digital di Ridgeport, Westvale — diringkas); baris "What we do": Web platforms, Web apps, Websites, AI integrations, 3D and interactive; 3 pimpinan: Tobin Ashgrove (CO-FOUNDER, CTO), Milo Trent (LEAD DEVELOPER), Noel Ashgrove (CO-FOUNDER, CCO); "Our leadership team has been crafting ambitious digital work since 2007"; kartu industri "Who we work with": Manufacturing & Industrial, Advertising & Marketing, Financial Institutions, Real Estate & GIS, Government & Municipal, Museums & Education, Healthcare, Non-Profits; "We are relentlessly positive and unapologetically curious." / "We believe technology should be informed, creative, and connecting."; Core Beliefs — TENET 1: SELFLESSNESS "Choose to serve.", TENET 2: PURPOSE "Live with purpose.", TENET 3: REDEEM "Enrich without reservation."; kutipan klien dari Tess Pembry, Fernway Credit Union (diringkas); "Measurable Impact — Full power! Great results!"; statistik: "1.3M+ children completed the game" (Federal Safety Bureau), "12M total pageviews" (Federal Safety Bureau), "5:02 average time on site" (Metaverse Co), "162,565 pageviews in 3 months" (Metaverse Co), "984.8% increase in avg. engagement time" (GoTimeKids), "$2.5M in direct sales from the new site" (Lumora Electric), "358% increase in inquiries in 3 months" (Lumora Electric), "42% increase in monthly traffic" (RPPA); Process 01–06: Discovery, Visibility, Testing, Prioritize, Ownership, Coaching; "Pica Collective House Fun Facts": HQ Ridgeport, the town fountain/alligators, meja ping-pong kantor selama 3 bulan, retreat di the mountains, klien besar pertama Federal Safety Bureau, VPB 1gb internet, coffee shop di bawah, mural dengan 30+ easter eggs, Summit Line AR dibangun dalam 5 minggu; "UNLEASHED — We also know how to get down"; tabel Key facts: Founded 2007 di Ridgeport, Westvale; Founders Tobin Ashgrove (CTO) dan Noel Ashgrove (CCO); Headquarters "606 Lantern Avenue, Suite 1, Ridgeport, WV 00000"; Area served United States; Technologies React, Next.js, Node.js, Three.js, WebGL, Craft CMS, AWS, GCP, Azure; Recognition a design award site, Communication Arts; Contact hello@picacollectivehouse.example dan (555) 010-0147.
- Contact: eyebrow "CONTACT US"; H1 "Have a project, or just need advice?"; kartu gradien magenta-ungu 3 kolom: STRATEGY & PRICING — hello@picacollectivehouse.example, "need pricing on a project?"; GIVE US A CALL — (555) 010-0147, "we will actually answer."; VISIT US — 606 Lantern Ave, Ridgeport, WV 00000. Form "Tell us about your project": FIRST NAME (required), LAST NAME (required), EMAIL (required), COMPANY (required), PROJECT DETAILS (tidak ditandai required), tombol "Submit" (TIDAK dikirim — tampilkan form terlihat saja, tombol non-fungsional). Di bawah: "New Business" (Schedule a meeting), "Visit our office — 606 Lantern Avenue, Suite 1, Ridgeport, WV 00000" (Find Us), "Work on our team" (More details); foto Downtown Ridgeport saat matahari terbenam di sekitar Old Iron Bridge (panel berlabel); tautan "Trailmag Ranks Ridgeport #1".
- Careers: eyebrow "CAREERS"; H1 "Are you up for the challenge?"; H2 "Do you want to join a small team of experienced rule-breakers?"; subheading "No matter your background, be it computer science or chemistry, design or developmental psychology, …" (TERPOTONG — jangan karang lengkapnya); "A job just for you?" — "While we aren't looking to fill a particular role right now, we're always eager to connect with fresh talent…"; tautan "Reach Out" (TIDAK ADA daftar lowongan); "FOR YOUR CONSIDERATION — Core & Fringe Benefits": CONNECTING "Annual Retreats", LEARNING "Conferences & Vacation", GATHERING "Time around the table".

## §8. FORMULIR

- Contact: form "Tell us about your project" (FIRST NAME*, LAST NAME*, EMAIL*, COMPANY*, PROJECT DETAILS, tombol "Submit") — tampilkan terlihat saja, tombol non-fungsional, TIDAK dikirim.
- TIDAK ADA form lain di situs (404 dan careers tanpa form).

## §9. POPUP / OVERLAY

- TIDAK ADA dialog cookie, TIDAK ADA pop-up newsletter, TIDAK ADA widget chat yang teramati.
- Loader subpage: full-screen charcoal gelap + quarter-circle abu-abu pucat besar di sudut + counter persentase putih di tengah (nilai tertangkap 92% /pricing, 23% /blog, 95% /contact, 22% /careers; durasi TIDAK diukur).

## §10. PERILAKU / INTERAKSI

- Header pill tetap terlihat di setiap posisi scroll; warna tampak berubah mengikuti konten di belakangnya.
- Showreel auto-play dan berganti scene (panel berlabel + animasi CSS berganti frame).
- Heading section blur/fade saat scroll (blur di tepi atas viewport, lalu tajam).
- Kartu Process bertumpuk/tumpang tindih saat scrolling berlanjut.
- Accordion What We Do: Strategy terbuka default; Design, Development, Platforms collapsed (tidak diklik — state lain tidak terverifikasi).
- Baris layanan dengan expander "+" (tidak diklik).
- TIDAK ADA animasi hover yang diuji.

## §11. RESPONSIVE / CATATAN TEKNIS

- Desktop 1919×998. Insiden: tab homepage pertama tertutup tak terduga di tengah scroll (setelah section Projects); homepage dibuka ulang di tab baru dan scrolling dilanjutkan dari section Industries sampai footer — homepage penuh tetap teramati section demi section.

## §12. ANOTASI / PERBEDAAN YANG DICATAT

- Kutipan film footer BEROTASI acak per load (bukan tetap per halaman): homepage "FAST IS FINE. ACCURACY IS FINAL." / Skyline Ace; /pricing "DINNER IS SERVED, EVERYBODY!" / PRAIRIE KID; /about "EN GARDE. THIS DUEL IS JUST BEGINNING." / THE FENCER'S TALE; /blog "THIS IS OUR ADVENTURE NOW." / THE TREASURE KIDS; /contact "SLOW DOWN AND LOOK AROUND ONCE IN A WHILE." / THE DAY OFF; /careers Skyline Ace lagi. Replika tampilkan SATU kutipan (Skyline Ace di homepage) + catatan rotasi ini.
- Blog situs dilabeli "INSIGHTS" di navigasi, bukan /blog — /blog mengembalikan 404.
- Loader TIDAK tertangkap di homepage (halaman muncul langsung) tetapi tertangkap berulang kali di subpage; durasi total TIDAK diukur.
- Area video Ridgeport tampak gelap/hitam di stills — TIDAK ADA konten footage yang dapat diverifikasi.
- Subheading careers TERPOTONG ("…developmental psychology, …") — jangan karang lengkapnya.
- Harga "$300 a month" ditulis "$" saja, TANPA kode mata uang tiga huruf (per keputusan Jo 26 Nov 2026: literal situs dicatat di spec §12 + laporan beda; build memakai "$" saja).


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---

| 1 | Showreel auto-play berganti frame | Load halaman | Panel showreel berganti frame (kota 3D, chip 3D, dunia voxel) | 1 <video> loop + muted + playsInline terverifikasi (showreel.mp4); tanpa atribut autoplay di markup (diputar via JS) | Terverifikasi |
| 2 | Headline staggered word reveal | Load halaman | Kata-kata H1 tampak pucat/blur lalu tajam satu per satu | word-rise 0.7s cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 3 | Heading blur/fade saat scroll | Scroll | Heading section blur di tepi atas viewport lalu tajam | [data-reveal] opacity/transform 0.8s–0.9s cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 4 | Kartu Process bertumpuk saat scroll | Scroll | 4 kartu Process saling tumpang tindih saat scrolling berlanjut | [data-tl-rise] opacity/transform 0.5s cubic-bezier(.22,1,.36,1), stagger var(--tl-d, .2s) | Terverifikasi |
| 5 | Header pill berubah tint | Scroll | Warna pill tampak berubah mengikuti konten di belakangnya | transition background-color/backdrop-filter/box-shadow/border-color 500ms | Terverifikasi |
| 6 | Loader subpage % counter | Load subpage | Loader full-screen charcoal + quarter-circle + counter persentase (92%/23%/95%/22% tertangkap) | loader-lift 900ms (panel gelap) / 1000ms (panel ungu) cubic-bezier(0.65,0,0.35,1); loader-shape-in 0.9s cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 7 | Efek hover (tautan/tombol/kartu) | Hover | Tidak diuji — hovering/klik dilarang saat observasi | underline nav transition-all 300ms; tombol transition-colors (hover:bg-purple) | BELUM terverifikasi |
| 8 | Glow ungu/pink CTA bergerak | Load/scroll | Glow blur tampak statis; tidak ada gerakan yang terverifikasi | Tidak ada | TIDAK ada |
| 9 | Carousel autoplay | Load halaman | Tidak ada carousel di situs | Tidak ada | TIDAK ada |
| 10 | Dialog cookie muncul | Load halaman | Tidak ada dialog cookie di titik mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 1 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.