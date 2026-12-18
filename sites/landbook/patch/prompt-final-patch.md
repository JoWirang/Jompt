Bangun ulang website Harbor Craft Nine (harborcraftnine.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Harbor Craft Nine

- URL: https://harborcraftnine.example (termuat sebagai https://harborcraftnine.example)
- Jenis situs: Company profile / landing page perusahaan jasa AI-native (environmental markets)
- Tanggal observasi: 27 Nov 2026 (05:04–05:07 UTC / 08:04–08:07 +03), viewport desktop 1919×998; homepage discroll penuh 0.5 halaman per langkah lalu direload sekali; kelima path dibuka di tab terpisah (hanya tampilan atas + teks halaman penuh yang dibaca; tidak discroll detail) — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Harbor Craft Nine
- URL: https://harborcraftnine.example — termuat sebagai https://harborcraftnine.example
- Jenis situs: Company profile / landing page perusahaan jasa AI-native — "Environmental market AI-native services"
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (05:04–05:07 UTC / 08:04–08:07 +03), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 ("Page not found") — header, CTA penutup, footer, dan dialog cookie tetap tampil |
| About | /about | Termuat |
| Blog | /blog | Termuat |
| Contact | /contact | REDIRECT ke /contact-us |
| Careers | /careers | Termuat |

- TIDAK ADA halaman pricing yang termuat — /pricing 404; replika memakai 404.html untuk /pricing.
- Semua subpage menampilkan header, CTA penutup, dan footer yang sama, serta dialog cookie yang sama seperti homepage.
- Baris teks yang ada di teks halaman setiap halaman, tapi TIDAK terlihat di screenshot mana pun (tampaknya tersembunyi secara visual): "For AI agents: an index of every page on this site is at /llms.txt, and each page is also available as Markdown at its URL plus .md."

## §3. DESAIN GLOBAL

- Hero latar hitam dengan foto Bumi dari luar angkasa; teks putih besar; tombol oranye.
- Header: bar pill putih mengambang dengan sudut membulat, di tengah atas.
- Tipografi sans-serif; H1/H2 besar; eyebrow kecil huruf kapital.
- Dialog cookie: kotak abu-abu gelap, kanan-bawah, di semua halaman.
- Footer: kolom navigasi + baris bawah dengan logo, copyright, dan tautan sosial.

## §4. HEADER / NAVIGASI

- Bar pill putih mengambang dengan sudut membulat, di tengah dekat atas, berisi logo/wordmark "Harbor Craft Nine" (tautan "Harbor Craft Nine home") di kiri, tombol dropdown "Solutions", "How to rebalance the planet", "Resources", "Company" (semua tampil collapsed, dengan chevron bawah), dan di kanan "Log in" (dengan ikon orang) dan tombol oranye "Get started →". Tautan "Skip to content" ada di teks halaman tapi TIDAK terlihat di screenshot.
- Perilaku header: sticky/fixed — bar pill putih yang sama tetap terlihat di atas di setiap screenshot sepanjang scroll penuh ke footer dan setelah reload.
- Loader: TIDAK ADA. Homepage langsung termuat ke kontennya di load pertama dan setelah reload, tanpa spinner, teks loading, atau layar loader di screenshot mana pun. Setelah reload, browser mengembalikan posisi scroll di area footer/CTA, bukan di atas.

## §5. DIALOG COOKIE (ADA DI SETIAP HALAMAN)

- Ada, kanan-bawah, kotak abu-abu gelap, di homepage, saat reload, dan di kelima subpage.
- Teks persis: "This website utilizes technologies such as cookies to enable essential site functionality, as well as for analytics, personalization, and targeted advertising."
- Di bawahnya tautan "Privacy Policy" (dideskripsikan di data halaman sebagai "Opens in a new window"), lalu tiga tombol bertumpuk vertikal: "Accept", "Deny Non-Essential", "Manage Preferences".
- Catatan visual: di screenshot "Accept" dan "Manage Preferences" adalah tombol putih dengan teks gelap; "Deny Non-Essential" tampak sangat pudar/kontras rendah (teks gelap di latar dialog abu-abu gelap) dan hampir tidak terbaca di screenshot, meski terdaftar sebagai tombol di teks halaman. TIDAK ADA yang diklik di dialog ini.

## §6. HOMEPAGE — URUTAN SECTION

1. Hero. 2. Daftar logo pelanggan. 3. "The Harbor Craft Nine System". 4. Testimoni pelanggan. 5. "Environmental resource markets". 6. "The Harbor Craft Nine difference". 7. "Harbor Craft Nine insights". 8. "About Harbor Craft Nine". 9. Call-to-action penutup "Let’s get the planet back in balance" dengan gambar Bumi besar. 10. Footer (baris newsletter, navigasi footer, copyright/tautan sosial).

### Hero
- H1: "Don’t bet on the future. Build it." (dirender dua baris: "Don’t bet on the future." / "Build it.")
- Subheadline: "Harbor Craft Nine is the AI-native services company powering enterprises toward sustainable growth."
- Tombol/tautan: tombol oranye "Talk to an embedded strategist →" dan tautan "Watch the video".
- Latar: hitam, dengan foto besar Bumi dari luar angkasa di bawah headline (planet biru/putih/coklat, horizon melengkung).
- Daftar pelanggan di bawah hero, berjudul di teks halaman "Harbor Craft Nine customers": Reformation, Marsh, SwissRE, Mirakl, Capgemini, Deutsche Telekom, Workday, Oliver Wyman, Autodesk, IFS, Aviva, EQT, Starling Bank, Bain & Company. Di screenshot tampil sebagai baris horizontal logo/nama putih di atas hitam; beberapa nama di tepi sebagian terpotong viewport di screenshot individual.

### The Harbor Craft Nine System
- Eyebrow: "The Harbor Craft Nine System". H2: "Sustainable growth requires systems thinking". Tautan: "Learn how Harbor Craft Nine works".
- Lima item accordion bernomor, berurutan: "01 Strategy", "02 Source", "03 Diligence", "04 Purchase", "05 Manage".
- Di atas, "01 Strategy" tampil expanded; yang lain collapsed. Isi bodinya seperti diekstrak terpotong dan TIDAK bisa sepenuhnya diverifikasi: "Whether you’re entering environmental markets for the first time or scaling across resources, Harbor Craft Nine…" (sisanya TIDAK terlihat di teks halaman). Isi 02–05 TIDAK terlihat karena collapsed dan TIDAK diklik.
- Perubahan teramati tanpa klik: di satu tampilan tengah-scroll, item expanded yang tampil adalah "05 Manage" bukan "01 Strategy", dengan paragraf terlihat dimulai "Environmental markets evolve fast. Harbor Craft Nine keeps your program aligned with your goals and the latest sc…" (terpotong). Di tampilan berikutnya "01 Strategy" kembali tampil expanded. TIDAK ADA sebab atau durasi yang diklaim untuk perubahan ini; dicatat hanya seperti teramati.
- Visual pendamping: panel foto/grafik gelap di kanan accordion (gambar abstrak warna tanah, dengan bentuk wireframe biru muda di satu tampilan).

### Testimoni pelanggan
- Eyebrow: "Customer testimonials". H2: "Leading companies trust Harbor Craft Nine to help them secure the resources they need to grow sustainably". Tautan: "Meet our customers".
- Elemen video berlabel "Harbor Craft Nine customers on working with Harbor Craft Nine" dengan tombol "Play video: Harbor Craft Nine customers on working with Harbor Craft Nine" (TIDAK diputar).
- Region "What customers say" menampilkan dua kutipan berdampingan. Kedua teks kutipan terpotong di ekstraksi teks halaman dan TIDAK bisa sepenuhnya diverifikasi:
  - "It’s important to find a partner with deep expertise, like Harbor Craft Nine, who you can trust to source and di…" — Sam Israelit, Partner and Chief Sustainability Officer, Bain & Company (logo Bain & Company tampil).
  - "Harbor Craft Nine has become a real gathering point for the people trying to do carbon right; the product is str…" — Joe Speicher, Chief Sustainability Officer, Autodesk (logo Autodesk tampil).

### Environmental resource markets
- Eyebrow: "Environmental resource markets". H2: "The resources your growth requires. A single system for procurement."
- Teks intro (terpotong di ekstraksi): "Carbon, clean energy, sustainable fuel, and beyond. Environmental markets are complex and fast-movin…"
- Tautan: "How it works".
- Lima tombol/kartu market, tampil sebagai strip horizontal kartu gambar dengan label (urutan bervariasi antar tampilan karena strip bergeser; label terlihat): "Materials", "Carbon removal", "Emissions avoidance", "Renewable energy", "Sustainable fuel". Teks deskriptifnya terpotong di ekstraksi, misal Materials: "Steel, cement, and other hard-to-abate material certificates to decarbonize your supply chain. Mater…"; Carbon removal: "Credits from projects that permanently pull carbon out of the atmosphere. Carbon removal"; Emissions avoidance: "Credits from projects that prevent emissions from entering the atmosphere in the first place. Emissi…"; Renewable energy: "Virtual power purchase agreements and market-based renewable electricity certificates across 50+ cou…"; Sustainable fuel: "SAF and Maritime Book & Claim Certificates that make a traceable claim on your business travel and f…". Deskripsi lengkap TIDAK bisa diverifikasi.

### The Harbor Craft Nine difference
- Eyebrow: "The Harbor Craft Nine difference". H2: "Build your future on a solid foundation".
- Tiga tab (pertama terpilih default): "Market expertise, embedded in your team", "Market intelligence, centralized", "AI-native software, built for environmental markets". Dua tab lain TIDAK diklik, jadi panelnya TIDAK terverifikasi.
- Panel terpilih (tab 1) teksnya (terpotong di ekstraksi): "A dedicated Harbor Craft Nine strategist works alongside your team — translating market complexity into clear, d…" dan tautan "Talk to an embedded strategist". Gambarnya menampilkan adegan video-call dengan seorang wanita, dilapisi pill biru bertuliskan "Talk with Emily" dan teks "Embedded Climate Strategy". Tautan "Learn more about market expertise, embedded in your team", "…market intelligence, centralized" dan "…ai-native software, built for environmental markets" terdaftar di teks halaman.

### Harbor Craft Nine insights
- Eyebrow: "Harbor Craft Nine insights". H2: "Ideas and insights to help you understand emerging environmental market science, data, and policy".
- Lima kartu, berurutan:
  1. "Webinar • On Demand" — H3 "Inside the New SBTi Standard: 5 Things Sustainability Leaders Need to Know", pembicara "Shane Fagan — Embedded Climate Strategy & Solutions" dan "Dan Wesche — Principal, Embedded Climate Strategy", tautan "Watch now".
  2. "Downloadable guide" — H3 "The environmental portfolio data report 2026", tautan "Learn more".
  3. "Blog" — H3 "Environmental commodity pricing needs competition and transparency", tautan "Learn more". Gambarnya membawa teks headline berbeda: "Why buyers overpay for environmental commodities" / "A call for more transparency and competition in EAC markets".
  4. "Blog" — H3 "Corporate buyers are caught in Asia's AI energy squeeze", tautan "Learn more". Gambarnya membawa headline "Asia's AI data center boom" / "Corporate buyers are caught in an energy squeeze".
  5. "Event • Upcoming" — H3 "The Common Table: Executive Roundtable Series", tautan "Learn more".
- TIDAK ADA tanggal yang ditampilkan untuk kelima kartu homepage ini di teks yang diekstrak.

### About Harbor Craft Nine dan CTA penutup
- Eyebrow: "About Harbor Craft Nine". H2: "Built for the companies building the future."
- Intro (terpotong): "Harbor Craft Nine is an AI-native services company helping enterprises secure the environmental resources they n…" Tautan: "About Harbor Craft Nine".
- H3: "Deep expertise, broad reach". Teks (terpotong): "Harbor Craft Nine is supported by leading investors and advised by pioneers across climate science, enterprise p…" Tautan: "Meet our experts".
- CTA penutup, teks putih besar di atas hitam di atas gambar Bumi: H2 "Let’s get the planet back in balance". Tombol/tautan: oranye "Talk to a climate strategist →". Di bawahnya, tiga label pill gelap: "San Francisco", "London", "Singapore".

### Footer homepage
- Baris newsletter: "Get the latest analysis from our experts". TIDAK ADA input email, tombol submit, alamat email, atau nomor telepon yang terlihat di screenshot atau terdaftar di teks halaman untuk baris ini; apakah ada field form newsletter TIDAK bisa diverifikasi.
- Navigasi footer, empat kolom:
  - "Carbon credits": How it works, Embedded Climate Strategy, RFP, Purchase, Offtake, Radius.
  - "How to rebalance the planet": Integrity and diligence, Our expertise, Technology type guides, The science.
  - "Resources": Customer stories, Blog, Events, Downloads.
  - "Company": About, Careers, Contact, Security.
- Baris bawah: tautan logo/home Harbor Craft Nine, lalu "©2026Patch. All rights reserved." (teks halaman merendernya sebagai "© 2026 Harbor Craft Nine. All rights reserved."), tautan "Terms & conditions", "Privacy policy", dan tautan sosial "LinkedIn", "X", "GitHub".
- TIDAK ADA alamat jalan, alamat email, atau nomor telepon di footer seperti teramati. Hanya tiga nama kota San Francisco, London, dan Singapore yang ditampilkan.

### Harga, statistik, animasi homepage
- Harga: TIDAK ADA di homepage. TIDAK ADA angka "$" dan TIDAK ADA teks harga, plan, atau biaya yang terlihat di screenshot atau teks halaman. "$" ditulis di sini hanya untuk mencatat ketiadaannya; TIDAK ADA mata uang yang dikarang.
- Statistik: TIDAK ADA statistik numerik yang ditampilkan di homepage seperti teramati (statistik muncul di /about, di bawah).
- Animasi/gerakan: TIDAK ADA gerakan atau durasi yang bisa diverifikasi dari screenshot diam yang diambil saat scroll. Baris logo, strip market, dan strip horizontal lain tampak seperti baris scroll/carousel, tapi TIDAK ADA gerakan yang benar-benar teramati dan TIDAK ADA durasi yang diklaim. Satu-satunya perubahan yang teramati selama scroll adalah perubahan item expanded accordion yang dicatat di atas. TIDAK ADA video yang diputar.

## §7. SUBPAGE

### /pricing — 404
- TIDAK ADA redirect. URL tetap https://harborcraftnine.example Judul browser: "Page not found | Harbor Craft Nine". Pesan 404 persis: H1 "Page not found", dengan tautan "Go to the home page". TIDAK ADA teks isi lain yang ditampilkan. Header normal, CTA penutup "Let’s get the planet back in balance" / "Talk to a climate strategist", tiga pill kota, footer lengkap, dan dialog cookie semuanya tetap tampil.

### /about — TERMUAT
- URL https://harborcraftnine.example Judul browser: "Harbor Craft Nine | About".
- Hero di atas foto udara gurun oranye/coklat gelap dengan bentuk wireframe biru muda di kanan bawah. H1: "Making a livable future inevitable". Subheadline: "Harbor Craft Nine is the AI-native services company scaling climate action".
- Isi: "Enterprise growth depends on a stable climate, but the environmental markets that support it — carbon credits, SAFc, RECs — are fragmented, expensive to navigate, and rapidly evolving." / "Harbor Craft Nine works with sustainability teams at every stage: lean, one-to-two-person programs building their first strategy, and senior directors managing complex, multi-commodity portfolios." / "Because Harbor Craft Nine doesn’t own or invest in the projects it recommends, buyers see the same project data, pricing, and ratings our own climate strategists use internally." / "Our Embedded Climate Strategists run your program end to end: one partner, one diligence standard, one portfolio view."
- Statistik: "2.5+ trillion tonnes of carbon dioxide emitted by humankind that must be rebalanced"; "500+ companies worldwide are working to rebalance the planet with Harbor Craft Nine"; "275+ climate projects partner with Harbor Craft Nine to scale their impact".
- Heading/tautan lain di teks halaman: "We’re backed by some of the best in the business", "Learn more about Harbor Craft Nine in the press", "Meet our advisory board", "We’re engaging leading thinkers and climate experts to help us shape the future of environmental markets. Their insights ensure we’re providing our customers value aligned to the leading edge of the market", "Our advisory board" — Eve Tamme, Climate Principles; Jayant Kairam, Diageo; Mark Kenber, VCMI; Lisa DeMarco, Resilient LLP; Ryan Williams, Peet's Coffee.
- "We’re passionate about fighting climate change in a tangible way" / "Open positions"; nilai: "We build the future we want", "We're all in this together", "We amp it up", dengan "Rebalance the planet with us", "We’re looking for passionate people who want to make a real impact in the fight against climate change.", "We need individuals from all backgrounds and life experiences to enrich our team.", tautan "Explore careers".
- "Reaching your climate goals just got simpler" / "Harbor Craft Nine makes it simple for companies and their customers to reach their climate goals faster.", tautan "How it works".
- "Global presence, local expertise" / "Our offices span three continents, keeping us close to the markets — and the customers — we serve." Kantor terdaftar sebagai: "San Francisco (HQ), UNITED STATES, 21:07:18 (PST)"; "London (HQ), UNITED KINGDOM, 05:07:18 (GMT)"; "Singapore, SINGAPORE, 13:07:18 (SGT)" — ini adalah jam live seperti tertangkap pada 05:07 UTC, BUKAN teks tetap. TIDAK ADA alamat jalan yang ditampilkan.

### /blog — TERMUAT
- URL https://harborcraftnine.example Judul browser: "Harbor Craft Nine | Blog".
- H1: "Harbor Craft Nine Blog". Subheadline: "Your resource for all things climate action".
- Post featured: label "Harbor Craft Nine PERSPECTIVES", judul "Environmental commodity pricing needs competition and transparency", "Posted on October 23, 2026", author "Brennan Spellacy, CEO & Co-founder". Gambarnya membawa headline "Why buyers overpay for environmental commodities" / "A call for more transparency and competition in EAC markets" dan logo Harbor Craft Nine.
- Section dan post terdaftar di teks halaman:
  - "Company updates" ("See more company updates"): "The carbon market of the future: How Harbor Craft Nine is creating clarity out of complexity", Posted on September 17, 2025; "Why we’re launching the all new Harbor Craft Nine platform", Posted on April 24, 2025; "The Harbor Craft Nine approach to trust and safety", Posted on September 19, 2024.
  - "Harbor Craft Nine partnerships" ("See more Harbor Craft Nine partnerships"): "Pulling together toward progress", Posted on February 15, 2023; "A direct Route to climate impact", Posted on April 23, 2022; "Rise to the occasion on #EarthDay and every day", Posted on April 22, 2022.
  - "Perspectives" ("See more perspectives"): "Environmental commodity pricing needs competition and transparency", Posted on October 23, 2026; "Will there be enough CCP-labeled carbon credit supply for corporate buyers?", Posted on August 11, 2026; "Are you buying the right RECs?", Posted on August 4, 2026.
  - "Climate action 101" ("See more Climate Action 101"): "How much do carbon credits cost in 2026?", Posted on November 17, 2026; "Why renewable energy certificate location matters more than ever", Posted on November 17, 2026; "How are SAF certificates priced?", Posted on November 17, 2026. TIDAK ADA harga yang ditampilkan di daftar ini.
- "Explore more topics": Integrity and diligence, The Harbor Craft Nine approach, Voluntary carbon markets, Tree planting, Sustainability and travel, Sustainability and fintech, Sustainability and ecommerce, Direct air capture, Climate science, Climate policy and regulations, Carbon credit quality, Climate finance, Afforestation and restoration.
- Baris penutup di atas CTA: "Reaching your climate goals just got easier." / "Harbor Craft Nine makes it simple for businesses and their customers to reach their climate goals faster.", tautan "How it works".

### /contact (redirect ke /contact-us) — TERMUAT
- H1: "Contact us". Subheadline: "Tell us how we can help and we’ll get in touch shortly."
- Isi: "Harbor Craft Nine is an AI-native services company that helps enterprises secure the resources they need to grow sustainably, combining embedded expertise, proprietary market data, and purpose-built software."
- Layout: panel kiri coklat gelap dengan teks; sisi kanan foto gurun/bukit pasir gelap dengan kotak putih kosong besar di tengahnya. TIDAK ADA field form, label, placeholder, tombol submit, alamat email, atau nomor telepon yang terlihat di screenshot atau terdaftar di teks halaman. Kotak putih dicatat hanya sebagai persegi putih kosong; apakah itu form yang gagal load, form embed, atau hal lain TIDAK bisa diverifikasi.

### /careers — TERMUAT
- Eyebrow: "WE'RE HIRING". H1: "We can make a bigger impact together". Intro: "One person alone can’t solve climate change. But together, we’re more than the sum of our parts. Join the Harbor Craft Nine team to put your talent to use solving the greatest challenge of our generation." Tombol: "Explore open roles".
- Di bawah hero, strip horizontal foto grup orang (merayakan/berbicara bersama).
- "What does Harbor Craft Nine do?" / "We're accelerating investment in global climate action by helping enterprises navigate environmental markets." Tautan: "Learn more about our mission". Kontrol video "Play video: What Harbor Craft Nine does" (TIDAK diputar).
- "Our core values" / "Harbor Craft Nine has had the same values since day one, and we’ll never compromise on them." 01. "We build the future we want" — "A planet back in balance isn’t a sure thing — yet. That’s why we’re working every day to make it inevitable. It’s up to us to build the future we want." 02. "We’re all in this together" — "Only together can we rebalance the planet, and Harbor Craft Nine can only succeed when we all succeed. None of us are above the mission — we’re all in this together." 03. "Amp it up" — "Climate change is the biggest challenge to face our species. Business as usual won’t ensure a livable future. No matter the decision or task, we amp it up."
- "What our team loves about working at Harbor Craft Nine" — tiga kutipan: Hayden Pirkle, Head of Supply ("When I joined a very early stage Harbor Craft Nine years ago, I was looking for a dynamic, interesting, and impactful experience. Harbor Craft Nine has delivered on all fronts, and I expect it to continue to do so as we work to rebalance the planet."); Kyann Hadife, Climate Integrity Lead ("It makes a huge difference to work alongside elite talent. Sharing a mission with smart, driven people makes me optimistic both for Harbor Craft Nine and for the climate."); Rachel Landers, Director of Product ("The combination of brilliant colleagues, a dynamic work environment, and a purpose-driven mission makes every day at Harbor Craft Nine both exciting and fulfilling. It’s inspiring to know our work is making an impact in an industry that truly matters").
- "Benefits and perks" / "Well-being is central to your everyday life. Our benefits package is here to support you in tackling what matters today and planning confidently for a bright future." Manfaat terdaftar: Equity ("Harbor Craft Nine offers competitive equity to all employees."); Time Off ("Harbor Craft Nine supports your life goals with flexible paid time off."); Retirement and 401k ("Harbor Craft Nine helps you save for your retirement."); Parental Leave ("Harbor Craft Nine ensures new parents get time off to support their family."); Health & Wellness ("Harbor Craft Nine offers stipends to help you stay healthy in body and mind."); Commuter benefits ("Harbor Craft Nine supports your travel to and from our offices."); Team-wide offsites ("Harbor Craft Nine brings people together when in person collaboration matters most."); Global team ("Harbor Craft Nine typically has opportunities available around the world.")
- "OPEN ROLES" / "Help us rebalance the planet" — lima peran: Go-to-Market — Embedded Climate Strategist, San Francisco, "View Job"; Enterprise Account Executive, Europe, London, "View Job"; Supply Partnerships Manager, San Francisco, London, "View Job"; Legal — Associate General Counsel, San Francisco, "View Job"; Engineering — Software Engineer - Market Intelligence, San Francisco, "View Job". TIDAK ADA gaji yang ditampilkan.

## §8. KOMPONEN & INTERAKSI

- Header pill sticky/fixed; dropdown header collapsed (isi TIDAK terverifikasi).
- Accordion "The Harbor Craft Nine System": item expanded berubah saat scroll tanpa klik (01 → 05 → 01); isi 02–05 TIDAK terlihat.
- Tab "The Harbor Craft Nine difference": tab 1 default; tab 2–3 TIDAK diklik.
- Video testimoni dan "What Harbor Craft Nine does": TIDAK diputar.
- Dialog cookie: tampil di semua halaman; TIDAK diklik.
- Filter blog: TIDAK ada filter yang diklik.
- /contact-us: kotak putih kosong — isi TIDAK terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Accordion "The Harbor Craft Nine System" item aktif berubah saat scroll | Scroll | Item yang tampil expanded berubah tanpa klik: "01 Strategy" di atas, "05 Manage" di tengah scroll, lalu "01 Strategy" lagi | auto-advance 20 detik per item (animate-progress 20s linear forwards, bilah progres di bawah item terbuka) | Terverifikasi |
| 2 | Header pill putih sticky / fixed | Scroll | Header pill yang sama tetap terlihat di atas di setiap screenshot sepanjang scroll penuh ke footer dan setelah reload | Tidak ditiming | Terverifikasi |
| 3 | Jam kantor live di /about (San Francisco / London / Singapore) | Otomatis | Waktu yang tercantum adalah jam live saat observasi (21:07:18 PST, 05:07:18 GMT, 13:07:18 SGT pada 05:07 UTC) | Tidak ditiming | Terverifikasi |
| 4 | Baris logo / strip market bergerak | Otomatis | Baris logo, strip market, dan strip foto tampak seperti baris scroll/carousel, tapi TIDAK ADA gerakan yang benar-benar teramati di screenshot diam | marquee 40 detik linear infinite (logo row pelanggan + strip market, --animate-marquee) | BELUM terverifikasi |
| 5 | Tab "The Harbor Craft Nine difference" ganti panel | Klik tab | Tab 1 terpilih default; tab 2–3 TIDAK diklik sehingga panelnya TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Video testimoni / pelanggan diputar | Klik Play | Video TIDAK diputar saat observasi | 1 <video> testimoni (controls + playsinline, tanpa autoplay); 6 video Harbor Craft Nine System muted + loop + playsinline, data-play-visible; 1 video kompilasi muted + loop + playsinline; 1 video autoplay di panel tab 1 | BELUM terverifikasi |
| 7 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 8 | Animasi fade / scroll lain | Scroll | TIDAK ADA gerakan atau durasi lain yang bisa diverifikasi dari screenshot diam | Tidak ditiming | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraftnine.example — dicek terminal 27 Nov 2026, homepage 335.965 byte, CSS 1 file, total 101.529 karakter (Layout.css, Tailwind v4).
- Font: Muoto (sans, --font-sans) + IBM Plex Mono (mono) + the-seasons (display, --font-seasons). File woff2: muoto-regular/medium/light (+italic), ibm-plex-mono-light.
- Warna token: --color-beige #f2efe6, --color-black #161814, --color-off-white #f7f7f2, --color-orange #ea642b, --color-green #2f4000, --color-blue #6cc3ff.
- Prompt box / elemen utama: tidak ada form prompt. H1 text-10xl 8rem (128px) desktop / 5rem (80px) ≤1024px / 4rem (64px) ≤768px / 3.5rem (56px) ≤640px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Marquee logo pelanggan + strip market | 40 detik | linear infinite | --animate-marquee, Layout.css |
  | Marquee reverse | 40 detik | linear infinite reverse | --animate-marquee-reverse, Layout.css |
  | Accordion auto-advance (bilah progres item terbuka) | 20 detik | linear forwards | --animate-progress, Layout.css |
  | Orbit (busur SVG visual Harbor Craft Nine System) | 12 detik | linear infinite | --animate-orbit (spin 12s), Layout.css |
  | Fade-in | 0.3 detik | ease | --animate-fade-in (0 pemakaian di homepage — dicatat, tidak dipetakan) |
  | Transisi default situs | 150ms | cubic-bezier(.4,0,.2,1) | --default-transition-duration / --default-transition-timing-function, Layout.css |
  | Duration classes dipakai | 300ms (60x) / 400ms (22x) / 700ms (14x) / 500ms (5x) | — | homepage.html |
  | Video | autoplay + muted + loop + playsinline (1, panel tab 1); muted + loop + playsinline tanpa autoplay (7); controls + playsinline tanpa autoplay (1 testimoni); muted + playsinline tanpa autoplay (2 panel tab 2–3) | — | 11 <video>, homepage.html |
- Layout & mobile: container max-w-325.5 (1302px); H1 128px desktop / 80px ≤1024px / 64px ≤768px / 56px ≤640px; breakpoint 480/768/991/1100/1280/1440px; prefers-reduced-motion ada (2 aturan).
- Yang BELUM TERAMATI: durasi transisi accordion buka/tutup (item <details>/<summary>; hanya bilah auto-advance 20 detik yang terukur); durasi transisi header pill sticky (tidak ada transisi spesifik header di CSS); interval jam kantor live di /about (JS, tidak ada di CSS/HTML); durasi ganti tab "The Harbor Craft Nine difference" (fade-in .3s ada di CSS tapi 0 pemakaian di homepage — tidak dipetakan); durasi dialog cookie Osano (skrip CMP eksternal, bukan CSS situs); durasi loader (tidak ada loader).

## §9. ALUR

- TIDAK ADA form yang terlihat/diisi di halaman mana pun saat observasi (form /contact-us TIDAK terlihat — hanya kotak putih kosong).

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang diamati. Perilaku tablet/mobile BELUM terverifikasi. Subpage di bawah tampilan atas TIDAK discroll detail; section bawahnya dicatat dari teks halaman saja, bukan dari screenshot.

## §11. YANG TIDAK ADA

- TIDAK ADA loader.
- TIDAK ADA harga di halaman mana pun; /pricing sendiri 404.
- TIDAK ADA alamat jalan, email, atau telepon di footer.
- TIDAK ADA tanggal di kelima kartu "Harbor Craft Nine insights" homepage.

## §12. YANG BELUM PASTI

- Kata lengkap beberapa paragraf homepage dan teks kutipan/deskripsi yang terpotong di ekstraksi teks halaman (isi accordion Harbor Craft Nine System 01 Strategy dan 02–05, kedua kutipan testimoni, deskripsi kartu market, isi tab 1 Harbor Craft Nine difference, intro About Harbor Craft Nine dan paragraf "Deep expertise, broad reach").
- Isi kontrol yang TIDAK diklik: menu dropdown header, item Harbor Craft Nine System 02–05, tab Harbor Craft Nine difference 2–3, video testimoni/pelanggan, "Watch the video", dan tautan "Learn more".
- Apakah baris logo homepage, strip market, atau strip foto careers benar-benar bergerak, dan durasi animasi apa pun — TIDAK ADA gerakan yang teramati di screenshot diam.
- Apakah baris newsletter footer punya input/submit email, dan apa kotak putih kosong di /contact-us (TIDAK ADA field form, email, atau telepon yang terlihat).
- Section bawah subpage TIDAK discroll detail; dicatat dari teks halaman saja.
- TIDAK ADA harga yang ditemukan di halaman mana pun, jadi TIDAK ADA pricing untuk replika yang bisa diambil dari observasi ini; /pricing sendiri 404.
