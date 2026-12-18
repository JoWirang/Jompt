Bangun ulang website Threadline Systems agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau ““memperbaiki”” apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Threadline Systems

- URL: https://threadlinesystems.example
- Jenis situs: Environmental markets platform
- Tanggal observasi: 27 Nov 2026 (04:58–05:47 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, lalu di-scroll section demi section; /pricing, /about dan /contact dibuka (ketiganya 404 navy); /blog dibuka — redirect ke /resources/blog (termut); /careers dibuka — redirect ke /about-us (termut, halaman About Us tanpa konten careers) — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Threadline Systems
- URL: https://threadlinesystems.example
- Jenis situs: Environmental markets platform
- Tanggal observasi: 27 Nov 2026 (04:58–05:47 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang + blog (via redirect /resources/blog) + about-us (via redirect /about-us) + 404 navy.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 navy (“Oops, it looks like that page has been retired.”) |
| About | /about | 404 navy (identik; foto latar termuat) |
| Blog | /blog | REDIRECT ke /resources/blog — “Our latest thinking”, 2 featured + grid 9 artikel + newsletter form |
| Contact | /contact | 404 navy (identik; foto latar termuat) |
| Careers | /careers | REDIRECT ke /about-us — halaman About Us (mission, credentials, leadership 8 orang), TANPA konten careers |

- Header: bar putih — kiri logo “Threadline Systems” (mark segitiga + “Threadline Systems”), tautan “Platform”, “Solutions ▾”, “Resources ▾”, “About” (TIDAK diklik), kanan tombol “Sign in” (putih, outline gelap) + “Talk to us” (oranye-merah cerah). Header menghilang saat scrolling ke bawah dan muncul kembali saat scrolling kembali ke atas.
- Dialog cookie: kartu putih fixed di kanan bawah — “By clicking ‘Accept’, you agree to the storing of cookies on your device. We use cookies to keep the site working and remember your preferences, to understand which pages are useful, and to see which of our marketing campaigns are working. View our Privacy Policy for more information.” Tombol: “Preferences” (bergaris bawah), “Reject” (abu-abu), “Accept” (navy gelap) — TIDAK disentuh. Di homepage menutupi sebagian peta Optimise (area pin “$9”), tepi kanan paragraf Platform, kanan bawah kartu Howden, teks bawah kartu Insights keempat, dan kolom kanan footer; di blog menutupi kartu artikel kanan bawah; di halaman 404 menutupi kolom kanan footer.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Cream / off-white | #F3EFE8 | Latar hero, Optimise |
| Navy gelap | #1E2A38 | Latar Platform, Client results, 404, footer |
| Hijau olive | #6A7F3D | Garis kontur topo, kartu |
| Lime green | #B8E62E | Highlight statistik klien |
| Biru pucat / biru cerah | #A8C8E8 / #3A86FF | Kartu trust, kartu Howden |
| Oranye-merah cerah | #FF6B35 | Tombol utama (“Talk to us”, “Explore our platform”, “View all”, “Navigate to home”) |
| Sage pucat / abu-abu-hijau | #D8DED2 | Kartu Latest insights |

## §4. TIPOGRAFI

- Heading: sans-serif geometris yang bersih, tebal, sangat besar.
- Body copy: sans-serif kecil.
- Angka: sans-serif tebal untuk angka dashboard/statistik.

## §5. LAYOUT UMUM

- Luas, full-width, section gelap/terang bergantian, white space lapang, kartu membulat.

## §6. URUTAN SECTION PER HALAMAN

Homepage: Header → Hero (peta topo) → Optimise sticky 4-panel → The Threadline Systems Platform (foto gunung) → Meet the Threadline Systems Platform (thumbnail video) → Why climate leaders trust us → Client results → Howden case study → Latest insights → Closing CTA → Footer.
Blog: Header → Hero “Our latest thinking” → Featured (2) → grid 9 artikel + sidebar → Newsletter form → Footer.
Careers→About Us: Header → Hero → Mission → Our credentials → Why we built Threadline Systems → Tabs (How we work) → Howden case study → Our leadership team → CTA → Footer.
404: “404” raksasa → “Oops, it looks like that page has been retired.” → “Navigate to home” → footer standar.

## §7. PER SECTION

### Hero (cream, topo contour map background)
- Latar cream/off-white pucat full-height dipenuhi garis kontur topografi olive gelap yang halus, dengan marker crosshair “+” oranye-merah kecil.
- Headline sans-serif geometris navy gelap/hitam besar di kiri bawah: “The operating system for environmental markets”.
- Tengah-kanan teks yang lebih kecil: “Structured procurement, independent advisory and real-time intelligence for ambitious organisations”.
- Di dekat bawah: “Trusted by leading organisations” — TIDAK ADA logo partner yang terlihat jelas di tampilan yang di-capture.
- Scroll-linked zoom: peta perlahan membesar/zoom dan pola kontur bergeser (parallax/zoom terikat scroll; peta tumbuh dari sekitar 2.224 px lebar menjadi sekitar 2.409 px lebar di tampilan berurutan).
- TIDAK ADA loader — tampilan pertama sudah menunjukkan latar peta.

### Optimise — “Optimise the cost, risk and impact of your entire environmental portfolio” (sticky 4-panel, latar pucat)
- Sequence sticky yang didorong scroll dari empat panel; headline kiri berubah sementara visual navy gelap besar di kanan berubah bersamanya. Panel crossfade/slide saat di-scroll; TIDAK ADA durasi yang dapat ditiming.
- Panel 1: “Source the right assets across markets, at the best price” — peta dunia navy gelap dengan pin harga cerah “$15”, “$18”, “$13”, “$16” dan “$9” yang sebagian terlihat (TIDAK ADA label per-unit yang terbaca — jangan karang labelnya).
- Panel 2: “Mitigate risks with independent, conflict-free advice and expert, always-on support” — “Let’s talk about” dengan kata pill yang berputar, terlihat sebagai “due diligence” lalu “CORSIA”, di atas panel gelap dengan tiga foto kepala-dan-bahu melingkar (wanita pirang, pria di tengah, wanita berambut gelap — panel berlabel) dan glow radial hijau.
- Panel 3: “Efficiently manage your entire portfolio, from first purchase to retirement and beyond” — dashboard 2×2: “Volume — 200,000 Total portfolio volume (tCO2e)”, “Est. available volume: 1,000,000 tCO2e”; “Price — 820,400 Total cost ($)”, “Est. cost: $800,000”; “Carbon profile — 45% Share of removal credits”, “Sector average 30%”; “Risk screening — 8 High/very high risks”, segitiga peringatan, “2 projects, 2/3 categories”.
- Panel 4: “Stay ahead of rapidly evolving markets with the latest data and insights” — chart “CORSIA forecasts” 2027–2035 dengan tooltip 2034: “Forecasted supply 42.96 MtCO2e”, “Forecasted demand 258.94 MtCO2e”, “Surplus -215.97 MtCO2e”, “Compliance cycle 1 / 2 / 3”; dan “Forward price curves” 2029–2035, legenda “ARR”, “Issued credits”, “REDD+”, “Q1 - Q3 (model)”.

### The Threadline Systems Platform (gelap, foto gunung)
- Section gelap di atas foto landscape gunung (awan, puncak bersalju, pohon pinus di foreground — panel berlabel).
- Heading putih: “The Threadline Systems Platform”. Paragraf dimulai “The Threadline Systems Platform brings together environmental asset procurement, market intelligence, and port…” (TERPOTONG — jangan karang lengkapnya).
- Tombol oranye: “Explore our platform” (TIDAK diklik).

### Meet the Threadline Systems Platform (thumbnail video)
- Kartu besar off-white membulat berpusat di atas foto gunung bertuliskan “Meet the Threadline Systems Platform” (“Platform” sangat besar, navy gelap), dengan tombol play bundar abu-abu frosted (segitiga putih). TIDAK diklik.
- Halaman itu sendiri menandai video “Unable to play media.”, jadi playback TIDAK terverifikasi — replika pakai panel berlabel + tombol non-fungsional, BUKAN tag video.

### Why climate leaders trust us (latar topografi pucat)
- Heading tipe hitam besar: “Why climate leaders trust us”. Sub-baris: “An ethos grounded in partnership, built around demand. Better for everyone.”
- Empat kartu mengipas dan miring saat di-scroll (rotasi terikat scroll; TIDAK ADA durasi yang dapat ditiming):
  - Hijau-olive “One partner, all your needs” (“A single contracting relationship across suppliers in the market. No fragmented negotiations, no par…” — TERPOTONG, jangan karang lengkapnya — ikon users)
  - Biru pucat “Expert, conflict-free advisory built on data” (“Deep market knowledge, proprietary data, and a commercial model without competing interests. Our com…” — TERPOTONG — ikon pie-chart)
  - Biru cerah “Full cycle, rigorous risk support” (“Environmental asset procurement is a multi-year endeavour with evolving risks. We provide support ac…” — TERPOTONG — ikon target)
  - Navy gelap “A dedicated partner, accountable for outcomes” (“We work alongside you to develop a partnership built on shared accountability, institutional portfol…” — TERPOTONG — ikon integration-map)

### Client results (navy gelap)
- Heading (level 4): “Our clients consistently achieve better pricing, better supply quality, and more confidence in every…” (TERPOTONG — jangan karang lengkapnya).
- Daftar vertikal lima statistik + tombol “Previous slide” / “Next slide” (TIDAK diklik):
  - “1.3bn — Tonnes of credits sourced for companies”
  - “55mn — Tonnes of credits transacted”
  - “200+ — Companies supported”
  - “18,000+ — Projects tracked and analysed”
  - “20+% — Average cost savings from working with Threadline Systems”
- Statistik yang difokuskan ditampilkan dalam lime-green cerah dan yang lain dalam abu-abu; highlight berubah dengan posisi scroll. TIDAK ADA gerakan otomatis yang teramati.

### Howden case study (kartu membulat biru cerah)
- “Howden X Threadline Systems”, tombol navy gelap “Read case study” (TIDAK diklik).
- Kutipan putih besar dimulai “We wanted to approach carbon procurement in a way that went beyond simply addressing emissions and …” (TERPOTONG — jangan karang lengkapnya), diatribusikan ke “Tim Rainbow, Environmental Sustainability Manager, Howden”, dengan foto kecilnya (panel berlabel) dan wordmark putih “HOWDEN” di kiri bawah.

### Latest insights (putih)
- Heading: “Latest insights”. Tombol oranye “View all” di kanan atas (TIDAK diklik).
- Empat kartu berjajar (sage pucat/abu-abu-hijau, masing-masing dengan foto — panel berlabel — pill kategori dan tanggal; tautan “View report” ada di halaman tetapi TIDAK terlihat di tampilan statis):
  - “CORSIA a decade in – what’s the picture on the ground?” — Blog, 9.11.2026 (pesawat di langit)
  - “COP31: What to expect for carbon markets” — Blog, 27.10.2026 (menara / kota tua)
  - “Introducing My supply: A faster route from your projects to buyer demand” — Blog, 26.10.2026 (close-up daun hijau gelap)
  - “Inside Market Dynamics – how we built visibility into who's buying carbon credits, what's moving, an…” — Blog, 5.10.2026 (hutan konifer musim gugur)

### Closing CTA (foto udara full-bleed)
- Foto udara sungai teal gelap dan hutan (panel berlabel), teks putih berpusat “Start building your operating edge today”, tombol oranye “Talk to the team” (TIDAK diklik).

### Footer (navy gelap)
- Kiri: logo Threadline Systems, heading “The operating system for environmental markets”, tombol oranye “Contact us” (TIDAK diklik).
- Kolom: “BY USE CASE — Run an RFP, Build your strategy, Conduct due diligence, Get market intelligence, Access demand”; “BY MARKET — Voluntary carbon market, CORSIA”; “BY ORGANISATION — Buyers, Investors, Developers”; “Threadline Systems — Platform, About”; “RESOURCES — Reports, Events & webinars, Blog, Case studies, Newsletter”; “CONNECT — LinkedIn, YouTube” (TIDAK diklik).
- Alamat: “Zero Imprint Ltd, Sustainable Ventures, 602 Scott House, 23 Circus Road West, London, England, SW11 8EH”.
- Baris bawah: “Copyright © 2026 Zero Imprint Ltd. All rights reserved.”, dengan “Privacy”, “Terms”, “Our emissions”, “By Suero Studio”.
- Gambar “Environmental finance … Voluntary carbon market rankings 2025 winner. Best market innovation” dan “B Corp Certification Badge” tercantum di halaman tetapi TIDAK terlihat jelas di viewport footer akhir — replika tampilkan teks saja + catatan.

### Blog — /resources/blog (dari redirect /blog)
- Hero topografi navy gelap, eyebrow lime “BLOG”, heading putih “Our latest thinking”, intro “Stay up to date with our latest news, articles and analysis.”
- “Featured” dengan dua kartu besar: “What will happen to carbon prices? Why Threadline Systems’s vintage forward curves offer a data-based alternat…” — Product updates, June 4, 2026; dan “What does the SBTi Corporate Net-Zero Standard Version 2.0 mean for me?” — Explainers, June 16, 2026.
- Sidebar kiri dengan kotak search (“What do you want to explore?”), “Categories” (Insights, Explainers, Company news, Product updates) dan tombol “Back to resources” (TIDAK diklik), di samping grid sembilan artikel (empat item homepage di atas, plus “The new landscape for insetting” — Explainers, 28.9.2026; “How does CORSIA insurance work? Six Q&As” — Insights, 23.9.2026; “Is consent in carbon projects free, prior and informed or a box-ticking exercise? We checked the sta…” — Insights, 9.9.2026; “What the EU Empowering Consumers for the Green Transition Directive means for carbon credit claims” — Explainers, 4.9.2026; “A summer of sourcing CORSIA: What four airline mandates told us about price and readiness” — Insights, 20.8.2026), dengan “Next Page / Loadmore” (TIDAK diklik).
- Di bawah form newsletter, “Sign up to our newsletter”, dengan “First name*”, “Last name*”, “Work email*”, “What interests you in environmental markets?*” dan tombol “Submit” — TIDAK diisi.
- Foto yang terlihat di grid termasuk hutan konifer, lahan pertanian, sayap pesawat, desa hutan hujan dan bendera EU (panel berlabel).
- Footer yang sama.

### Careers → About Us — /about-us (dari redirect /careers)
- Hero: “We work on some of the most critical [foto gunung] challenges on Earth”.
- Misi: “To empower every organisation to build a thriving future for climate, nature, and people.”
- “Our credentials” — “B Corp Certified” (“We hold ourselves to the same standards we set for the market.”), “Supported by experienced investors” (“We’re backed by Y Combinator, Azora, Global Founders Capital, Blue Bear Capital and Alumni Ventures.”), “Award winning” (“Our platform recently won Product Innovation of the Year from Environmental Finance.”)
- “Why we built Threadline Systems” (foto CEO dan Co-founder — panel berlabel — teks dimulai “Environmental markets channel billions of dollars toward forest protection, clean energy, and community developmen…” — TERPOTONG, jangan karang lengkapnya).
- Tab “How we work”: “Real world impact” (dipilih), “Transparency”, “Expert team” (TIDAK diklik), dengan “More capital for real-world impact” dan foto tiga orang memegang bibit pohon muda (panel berlabel).
- Kartu case-study Howden yang sama dan kutipan Tim Rainbow.
- “Our leadership team” (delapan orang): Valerio Magliulo, CEO AND CO-FOUNDER; Maria Eugenia Filmanovic, CO-FOUNDER; Maria Pia Alais, CHIEF OPERATING OFFICER; Juan Carlos Arredondo, DIRECTOR OF KNOWLEDGE, POLICY AND ADVOCACY; Nick Daniel, GLOBAL COMMERCIAL DIRECTOR; Theo Petropoulos, DIRECTOR OF PRODUCT; Kate Taylor, DIRECTOR OF GO-TO-MARKET; Jimena Munoz, DIRECTOR OF PEOPLE.
- CTA yang sama “Start building your operating edge today” / “Talk to us” + footer standar.
- TIDAK ADA konten careers/lowongan — jangan karang lowongan.

### 404 (404.html — template yang sama untuk /pricing /about /contact)
- Latar navy gelap. “404” putih yang sangat besar. Heading: “Oops, it looks like that page has been retired.”
- Tombol oranye “Navigate to home” (TIDAK diklik). Garis grid tipis dengan marker sudut. Footer standar di bawah.
- Di /pricing foto gunung masih loading saat di-capture, jadi latar tampak navy gelap polos; di /about dan /contact foto latar termuat (pohon pinus hijau di foreground, pegunungan dengan puncak bersalju di bawah langit sebagian berawan).
- TIDAK ADA konten pricing, about, atau contact-form di alamat mana pun ini.

## §8. KOMPONEN & INTERAKSI

- Header putih yang hilang saat scroll down dan muncul saat scroll up.
- Hero topo zoom mengikuti scroll; Optimise sticky 4-panel crossfade/slide; rotating pill; kartu trust mengipas/miring; highlight lime statistik berpindah; tombol Previous/Next slide (TIDAK diklik).
- Dialog cookie putih kanan bawah (TIDAK disentuh).
- Tidak ada loader, carousel auto-play, atau video autoplay (thumbnail video ditandai “Unable to play media.”).
- Tidak ada form di homepage; newsletter form hanya di blog (tidak diisi/dikirim).
- Tidak ada foto orang di homepage kecuali 3 foto kepala-dan-bahu melingkar di panel Optimise 2 dan foto kecil Tim Rainbow (panel berlabel di replika).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero topo zoom mengikuti scroll | Scroll | Hero background topo contour map perlahan zoom dari width 2224 ke 2409 px saat halaman di-scroll | tidak tercatat | Terverifikasi |
| 2 | Optimise sticky 4-panel crossfade/slide | Scroll | 4-panel Optimise sequence mengikuti scroll; panel crossfade/slide saat di-scroll (panel 1 peta pin harga, 2 pill berotasi, 3 dashboard, 4 chart CORSIA) | tidak tercatat | Terverifikasi |
| 3 | Rotating pill | Interval tidak tercatat (berubah tiap tampilan) | Pill pada teks Optimise berotasi antar kata — “due diligence” di tampilan pertama, lalu “CORSIA” di tampilan kedua | tidak tercatat | Terverifikasi |
| 4 | Kartu “Why climate leaders trust us” mengipas/miring saat scroll | Scroll | 4 kartu mengipas dan miring (rotasi terikat scroll) saat halaman di-scroll | tidak tercatat | Terverifikasi |
| 5 | Highlight lime pada statistik klien berpindah saat scroll | Scroll | Statistik klien yang difokuskan tampil lime-green cerah, yang lain abu-abu; highlight berubah dengan posisi scroll | tidak tercatat | Terverifikasi |
| 6 | Header sembunyi saat scroll down, muncul saat scroll up | Scroll down/up | Header (nav) hilang saat scroll ke bawah dan muncul kembali saat scroll ke atas | tidak tercatat | Terverifikasi |
| 7 | Tombol Previous/Next slide client results | Klik | Tombol “Previous slide” / “Next slide” TIDAK diklik — apakah daftar statistik bergeser tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 8 | Hover effect | Hover | Tidak ada efek hover yang diuji atau teramati (hovering/clicking tidak diizinkan) | 0.6s cubic-bezier(0.625,0.05,0,1) (transform, .btn-animate-chars:hover span) | BELUM terverifikasi |
| 9 | Loader / spinner | Page load | TIDAK ADA loader, spinner atau intro animasi — tampilan pertama sudah menunjukkan latar peta | tidak tercatat | TIDAK ada |
| 10 | Video autoplay (thumbnail “Meet the Threadline Systems Platform”) | Page load | Thumbnail video ditandai “Unable to play media.” — video TIDAK autoplay; hanya panel berlabel di replika | video terverifikasi di HTML mentah: <video class='bunny-player__video' preload='auto' playsinline, TANPA autoplay/muted/loop di markup; durasi klip tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://threadlinesystems.example — dicek terminal 27 Nov 2026, homepage 223.529 byte, CSS 3 file, total 1.477.811 karakter (webflow-shared 1.465.868; bundle.css 11.562; lenis.css 381) + 10 blok <style> inline 21.546 karakter.
- Font: Ppmori (primary: "Ppmori, Arial, sans-serif"); woff2 PPMori-Medium.woff2.
- Warna token: navy #002642f7, #201d1d, #fff, #000; --swatch--brand-abyss; #3898ec (default Webflow).
- Prompt box / elemen utama: tidak ada form/prompt box; H1 "The operating system for environmental markets" (class u-heading h1; ukuran tidak tercatat — variabel --_typography---font-size--h1 dipakai 10x tapi nilai literalnya tidak ada di CSS yang terunduh; base Webflow h1 38px/44px); nav .mega-nav fixed, .mega-nav__bar background 0.3s ease.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Tombol (.btn-animate-chars:hover span, transform) | 0.6s | cubic-bezier(0.625, 0.05, 0, 1) | bundle.css |
  | Kursor kustom (.cursor-bubble, transform + opacity) | 0.4s | cubic-bezier(0.625, 0.05, 0, 1) | inline <style> |
  | Nav bar (background) | 0.3s | ease | bundle.css (.mega-nav__bar) |
  | Nav (warna) | 0.3s | — | webflow-shared (.mega-nav) |
  | Panah tautan nav (opacity, transform) | 0.2s | — | webflow-shared (.mega-nav__link-arrow) |
  | Tautan panel nav (background-color) | 0.2s | — | webflow-shared (.mega-nav__panel-link) |
  | Spinner generik Webflow (.w-lightbox-spinner) | 0.8s linear infinite | — | webflow-shared (@keyframes spin) |
  | Transisi umum | 0.1s / 0.2s / 0.3s | ease | webflow-shared |
  | Video panel Optimise (4 video) | autoplay + loop + muted + playsInline | — | HTML mentah |
  | Video platform (bunny-player) | preload auto, playsinline, TANPA autoplay/muted/loop | — | HTML mentah |
- Layout & mobile: breakpoint max-width 479/767/991px, min-width 768/992px; prefers-reduced-motion: tidak ada (0 aturan); ukuran H1 tidak tercatat (lihat di atas).
- Yang BELUM TERAMATI: durasi zoom hero saat scroll, crossfade panel Optimise, rotasi pill, rotasi kartu trust, highlight statistik, hide/show header (semua scroll-driven / JS Webflow, tanpa durasi waktu di CSS); ukuran H1 persis (variabel tanpa nilai literal di CSS yang terunduh); durasi klip video (tidak tercatat).
- Temuan: HTML mentah berisi 4 <video> autoplay + loop + muted + playsInline di panel Optimise (Home-Source.mp4, Home-People.mp4, Home-Portfolio.mp4, Home-Insights.mp4) — observasi browser tidak mencatat video di panel-panel itu. Video thumbnail "Meet the Threadline Systems Platform" ADA di HTML mentah (<video class="bunny-player__video" preload="auto" playsinline>, TANPA autoplay/muted/loop di markup) — observasi mencatat thumbnail ditandai "Unable to play media" dan playback tidak terverifikasi. Status §8A TIDAK diubah; perlu verifikasi ulang.

## §9. ALUR

- Tidak ada alur form/keranjang/checkout di homepage. Newsletter form hanya di blog (tidak diisi/dikirim).

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Perilaku tablet/mobile BELUM terverifikasi — jangan ditebak.

## §11. YANG TIDAK ADA

- Tidak ada halaman pricing/about/contact (ketiganya 404 navy).
- Tidak ada konten careers/lowongan (redirect /careers → /about-us).
- Tidak ada loader, carousel auto-play, atau video autoplay.
- Tidak ada label per-unit pada price pin ($15/$18/$13/$16/$9) — jangan ditambah.
- Tidak ada logo partner yang terlihat jelas di “Trusted by leading organisations”.

## §12. YANG BELUM PASTI

- Durasi semua efek scroll-driven (zoom topo, sticky sequence, rotating pill, kartu mengipas, highlight, header hide/show) TIDAK tercatat — tidak terukur dari tampilan diam dan langkah scroll.
- Interval rotating pill tidak tercatat.
- Teks yang TERPOTONG di tampilan (paragraf Platform, kartu trust, heading Client results, kutipan Howden, judul artikel blog) TIDAK dilengkapi — jangan karang lanjutannya.
- “About” masih ada sebagai tautan header dan footer, tetapi alamat /about langsung mengembalikan 404; tautan TIDAK diklik, jadi TIDAK diuji ke mana arahnya.
- Tujuan tautan yang tidak diklik tidak diperiksa.
- Tidak ada rute selain homepage, /pricing, /about, /blog, /contact, /careers yang diperiksa.
