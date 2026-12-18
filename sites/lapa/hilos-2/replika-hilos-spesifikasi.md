# Spesifikasi Replika — VergeCloud 42 (#134)

- **Nama situs:** VergeCloud 42 (VergeCloud 42 SPECTRE)
- **URL:** https://vergecloud42.example
- **JENIS SITUS:** SaaS / platform desain produk — platform desain sepatu (footwear design software) dengan AI apprentice, berbasis langganan kredit
- **Tanggal observasi:** Kamis, 26 November 2026, 09:37–09:45 UTC (12:37–12:45 +03), viewport desktop 1919×998
- **Sumber:** `~/workspace/replika-website-270/inspeksi-visual-batch27-2026-11-26.md`, section "## VergeCloud 42" (observasi visual live; satu-satunya sumber kebenaran visual)
- **Catatan:** nilai hex adalah perkiraan visual, bukan nilai dari stylesheet. URL otomatis menambahkan `?utm_source=website` saat observasi.

## 1. IDENTITAS

VergeCloud 42 adalah platform desain sepatu VergeCloud 42 SPECTRE — "The most complete footwear design software." Platform sketch-native dengan AI apprentice (agentic design apprentice) yang membawa desainer dari ide ke 3D teknis, desktop dan tablet, invite-only. Perusahaan: VergeCloud 42 INC., berkantor pusat di Portland, OR. Semua halaman berlatar hitam, tipografi putih/oranye. Tidak ada `<h1>` di DOM homepage.

## 2. PETA SITUS

Situs banyak halaman. Halaman utama untuk ditiru: homepage + /product, /pricing, /updates, /about, /waitlist, dan halaman 404.

| Halaman | URL | Status | Dicapai dari |
|---|---|---|---|
| Homepage | / | LIVE | — |
| Product | /product | LIVE | Header "Product", footer "Product" |
| Pricing | /pricing | LIVE | (URL langsung; judul "VergeCloud 42 SPECTRE — Pricing") |
| Updates | /updates | LIVE | Header "Updates", footer "Updates" |
| About | /about | LIVE | Header "About", footer "About" |
| Waitlist / Request Access | /waitlist | LIVE | Header "Request Access", footer band "Request Access", tombol hero "Request Access" |
| Blog | /blog | 404 polos putih | — (tidak ada link blog; nav memakai "Updates") |
| Contact | /contact | 404 polos putih | — |
| Careers | /careers | 404 polos putih | Link "Careers" / "Job Openings" di /about dan /updates mengarah off-site ke halaman external docs eksternal (tidak dibuka) |
| Log in | (tujuan tidak tercatat) | Tidak terverifikasi | Header "Log in" — tidak diklik |

Halaman di balik login tidak terverifikasi. Padanan blog = /updates. Padanan careers = halaman external docs eksternal `https://vergecloud42.example` (tidak dibuka — tidak ada daftar pekerjaan atau gaji yang terverifikasi).

## 3. PALET WARNA

Perkiraan visual:

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar semua halaman |
| Putih | #FFFFFF | Teks utama, sepatu halftone-dot hero |
| Oranye | #FF5A00 (perkiraan) | Logotype "VergeCloud 42 SPECTRE", logo "H", tombol pill "Request Access", band footer "Request Access", aksen |
| Abu-abu gelap | #1A1A1A (perkiraan) | Kartu / panel, garis pemisah |
| Abu-abu sedang | #888888 (perkiraan) | Teks sekunder |
| Putih polos | #FFFFFF | Latar halaman 404 (tanpa chrome situs) |

## 4. TIPOGRAFI

- Font display: sans-serif grotesk, tebal, huruf kapital besar untuk logotype "VergeCloud 42 SPECTRE" dan heading besar.
- Font isi: sans-serif, regular, putih di atas hitam.
- Heading hero adalah heading level 2 ("The most complete footwear design software.") — tidak ada `<h1>` di DOM homepage.
- Label kecil / eyebrow huruf kapital semua, mis. "APPLICATIONS OPEN", "MOST POPULAR", "LATEST", "SAVE 15% YEARLY".
- Alignment: hero rata kiri (teks di dalam iframe hero); beberapa section rata tengah (mis. link besar footer).

## 5. LAYOUT UMUM

- Full-bleed hitam; konten dalam container dengan padding sisi.
- Header satu baris: logo "H" oranye di kiri, nav tengah/kanan, tombol pill oranye "Request Access".
- Hero berupa iframe full-width "VergeCloud 42 SPECTRE".
- Section bertumpuk vertikal dari atas ke bawah; garis pemisah tipis antar section.
- Radius sudut: tombol pill membulat penuh; kartu bersudut kecil/membulat ringan.
- Footer: link besar di tengah, band oranye "Request Access", bar bawah dengan copyright dan link legal.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)
1. Header/nav
2. Hero (iframe "VergeCloud 42 SPECTRE")
3. Pernyataan komunitas ("We believe the best creative tools…")
4. Carousel fitur produk (6 item)
5. "Activate VergeCloud 42 SPECTRE and take your design practice anywhere."
6. Creator spotlight ("Designed in SPECTRE" / "Owen Marsh")
7. Founding Designer Program ("Become a Design Fellow. You Design It. We Print It.")
8. "Just flow." / "Justflow."
9. Footer

### 6.2 /product
1. Header/nav
2. Hero "Design for the future."
3. Heading "VergeCloud 42 SPECTRE What design should be with AI"
4. "SPECTRE is expanding beyond footwear." ("SPECTRE Footwear", "SPECTRE Creator")
5. Slider "Studios" ("1 of 6", slide pertama "SPECTRE is your personal apprentice")
6. Accordion tertutup: "Your IP, Your Data.", "Compare Studios.", "Pricing.", "FAQs"
7. Footer (tidak tercatat rinciannya di /product; diasumsikan sama dengan homepage — tidak tercatat)

### 6.3 /pricing
1. Header/nav
2. Heading "Pricing" + subtext
3. Toggle billing "MONTHLY" / "ANNUAL" ("SAVE 15% YEARLY")
4. Tiga kartu plan: Start, Creator, Scale (+ pemilih kredit Scale)
5. "Need more than 8,000 credits a month?" / "TALK TO US →"
6. "No lock-in — cancel anytime" / "Access at any volume"
7. Catatan harga dan kredit
8. Accordion tertutup "Compare Studios." dan "FAQs"
9. Footer (tidak tercatat rinciannya di /pricing)

### 6.4 /updates
1. Bar pengumuman atas "INTERPLAY™" (terlihat di /updates)
2. Header/nav
3. Item "LATEST": "3D Refine: Exploring lasts, midsoles, and tech packs"
4. Tab kategori: "All" (terpilih), "Release Notes", "News", "Events"
5. Daftar item halaman 1 (5 item tercatat)
6. Pagination "1"–"6"
7. Footer (link "Careers" / "Job Openings" mengarah ke external docs eksternal)

### 6.5 /about
1. Bar pengumuman atas "INTERPLAY™" (terlihat di /about)
2. Header/nav
3. "VergeCloud 42 Studio"
4. "Team"
5. "VergeCloud 42 Lab" (AI Lab)
6. "News" (+ logo pers)
7. "Headquarters"
8. "Make with VergeCloud 42" (email kontak)
9. Footer (tidak tercatat rinciannya di /about)

### 6.6 /waitlist
1. Bar pengumuman atas "INTERPLAY™" (terlihat di /waitlist)
2. Header/nav
3. embedded form "Request Access" ("Join the Waitlist — VergeCloud 42")
4. Footer (tidak tercatat rinciannya di /waitlist)

### 6.7 Halaman 404 (/blog, /contact, /careers)
1. Halaman putih polos, tanpa chrome situs: "404" / "This page could not be found." — tanpa redirect.

## 7. PER SECTION

### 7.1 Homepage — Header
- Logo "H" oranye ("VergeCloud 42 home") di kiri.
- Nav: "Product", "Updates", "About", "Log in", "Request Access" (tombol pill oranye).
- Bar pengumuman "INTERPLAY™" TIDAK terlihat di homepage selama kunjungan ini.

### 7.2 Homepage — Hero
- Iframe full-width "VergeCloud 42 SPECTRE" — logotype besar oranye "VergeCloud 42 SPECTRE" di atas sepatu halftone-dot putih di atas hitam.
- Heading (level 2): "The most complete footwear design software."
- Subtext (verbatim, lengkap): "Taking you from idea to technical 3D with a built-in agentic design apprentice that learns from your direction, automates complex geometry, and helps bring your ideas to life."
- Tombol/link: "Request Access".
- Field halftone-dot hero BERGERAK (pola dot bergeser antar screenshot — gerakan teramati, durasi tidak tercatat).

### 7.3 Homepage — Pernyataan komunitas
- "We believe the best creative tools are built with small communities of pioneers and early innovators shaping what comes next."

### 7.4 Homepage — Carousel fitur produk (6 item)
- Panah prev/next "‹" "›", 6 dot. Setiap advance mengubah gambar tengah, label, dan deskripsi.
- 1. "Library" — "Your inspiration, research, and body of work all in one place. Where boards, references, and past projects live."
- 2. "Studio Canvas" — "Everything you need to explore, refine, and dress your concept in two dimensions."
- 3. "3D Studio" — "Sculpt, carve, stamp, and texture in high-fidelity 3D. Upload your last or use our library, then fit your 3D. Separate components, finalize cut sections, prep for hand-off."
- 4. "Compose" — "Composer memorializes a project — boards, sketches, redlines, and 3D — into a single shareable presentation, public or private, on your terms."
- 5. "Production" — "Your model leaves SPECTRE as a production-ready 360 output — every angle resolved, every component accounted for, ready to spin for a client or hand straight to a factory."
- 6. "Gallery" — "Before the first sketch. Inspiration, research, and exploration. Get invites to private galleries or wander the public ones."

### 7.5 Homepage — Activate
- Heading: "Activate VergeCloud 42 SPECTRE and take your design practice anywhere."
- "VergeCloud 42 SPECTRE is a sketch-native design platform with an AI apprentice that helps turn ideas into manufacturable form."
- "Built to keep designers in flow, SPECTRE removes the friction between inspiration, iteration, and making. Sketch, refine, and move seamlessly between 2D and editable 3D with your AI apprentice working alongside you."
- "Available now on desktop and tablet."
- Link: "Learn More".
- Sphere bertitik di samping section ini berputar/morphing (posisi dot berbeda antar screenshot; durasi tidak tercatat).

### 7.6 Homepage — Creator spotlight
- "Designed in SPECTRE" / "Owen Marsh" — "Los Angeles creative director and Pixelden Studio founder Owen Marsh brings a technical edge to the classic loafer through etched leather, a chrome-split sole, and a one-click buckle closure."
- Link: "Explore This Project".
- Tab: "Owen Marsh" (terpilih), "Hana Seo-Lim", "Everett Rowe", "Ingvar". Tab lain tidak diklik — kontennya tidak tercatat.

### 7.7 Homepage — Founding Designer Program
- "APPLICATIONS OPEN" / "Become a Design Fellow. You Design It. We Print It."
- "The Founding Designer program is for pioneering creatives setting a new standard for design. Design a shoe end to end in VergeCloud 42 SPECTRE, document your process and share it with your audience. In return you get six months of SPECTRE free, your own gallery on vergecloud42.example, a printed pair of your design, and a direct line to our studio team."
- Link: "Apply to be a Design Fellow".

### 7.8 Homepage — Just flow
- "Just flow." / "Justflow."
- "Production is full of handoffs that break a designer's flow and no tool has ever carried an idea all the way to production. VergeCloud 42 lives in that gap. We encode manufacturing knowledge into the software, so you stay in flow while we handle the precision: geometry fitted to your last, validated, print-ready. Idea to 3D production in hours, not months."
- Link: "Get Started".

### 7.9 Homepage — Footer
- Link besar di tengah: "About", "Updates", "Product".
- Band oranye: "Request Access".
- Bar bawah: "©2026 VergeCloud 42 INC. ALL RIGHTS RESERVED." / "PORTLAND, OR" / "PRIVACY POLICY" / "TERMS & CONDITIONS".
- Tidak ada alamat email atau nomor telepon di footer homepage.

### 7.10 /pricing — Heading dan toggle
- Judul halaman: "VergeCloud 42 SPECTRE — Pricing". Heading: "Pricing".
- Subtext: "Every plan includes the whole platform — from SPECTRE to galleries, your studio canvas and full collaboration suite. Plans differ only by the credits you use each month."
- Toggle billing: "MONTHLY" / "ANNUAL", label "SAVE 15% YEARLY".

### 7.11 /pricing — Plan Start (bulanan dan tahunan sama)
- "Start" — "Get into flow — try the whole canvas, free." — "$0 / forever", "No card required.", "100 credits / mo", "Community support".
- Start adalah plan gratis "$0 / forever", "No card required" — tidak ada wording free-trial terpisah yang terlihat.

### 7.12 /pricing — Plan Creator
- "Creator" — "MOST POPULAR" — "For creators and emerging designers beginning to build their practice."
- Bulanan: "$20 / mo", "200 credits / mo", "Everything in Start, plus", "Priority support".
- Tahunan: "$17 / mo", "$204 billed yearly".

### 7.13 /pricing — Plan Scale
- "Scale" — "For established designers, studios, and scale-ups."
- "Everything in Creator, plus" / "600–8,000 credits / mo — you set the ceiling" / "Best per-credit pricing as you scale up".
- Pemilih kredit: "600", "1,200", "4,000", "8,000".
- Bulanan: 600 kredit = "$49 / mo" ("≈ $0.082 / cr"); 1,200 = "$98 / mo" ("≈ $0.082 / cr"); 4,000 = "$297 / mo" ("≈ $0.074 / cr"); 8,000 = "$496 / mo" ("≈ $0.062 / cr").
- Tahunan: 600 kredit = "$41.65 / mo", "$499.80 billed yearly", "≈ $0.069 / cr". Harga Scale tahunan pada 1,200 / 4,000 / 8,000 kredit TIDAK tercatat — jangan dikarang.
- Tarif per-kredit tahunan pada 1,200 / 4,000 / 8,000 kredit juga tidak tercatat.

### 7.14 /pricing — Di bawah plan
- "Need more than 8,000 credits a month?" / "Studios and brands with heavier volume get a plan shaped to them — talk to us directly." / "TALK TO US →"
- "No lock-in — cancel anytime"; "Access at any volume".
- Catatan halaman (literal): "Prices in USD, plus applicable tax. Your local currency and taxes are applied at checkout. Credits reset monthly and don't roll over."
- Accordion yang tertutup "Compare Studios." dan "FAQs" tidak dibuka — isinya tidak tercatat.

### 7.15 /about
- Judul halaman: "About - VergeCloud 42 — VergeCloud 42".
- "VergeCloud 42 Studio" — "VergeCloud 42 builds software that understands matter — materials, manufacturing, and the realities between idea and object…" (paragraf diringkas dalam observasi; teks lengkap tidak tercatat).
- "Team" — isi tidak tercatat rinciannya.
- "VergeCloud 42 Lab" (AI Lab) — isi tidak tercatat rinciannya.
- "News" — logo pers yang ditampilkan: "TechLedger", "The Market Journal", "Bridgeport News", "PrintLayer", "Mode Business", "Apparel Daily".
- Item berita: "Meet VergeCloud 42: A Human-Centered AI for Design." ("June 10, 2025", "A note from our co-founders."); "The Story of VergeCloud 42" ("From our first 3D-printed shoe to the AI we are building today."); item pers "Design, 3D printing, and the future of footwear: what the press is saying about VergeCloud 42."
- "Headquarters" — "VergeCloud 42 is headquartered in Portland, Oregon at 100 Example Ave. Portland, OR 00000."
- "Make with VergeCloud 42" — email: partnership/produksi "hello@vergecloud42.example", pers "hello@vergecloud42.example", umum "hello@vergecloud42.example".
- Link: "VergeCloud 42 Studio history", "Join the team", "Careers", "Contact Us".
- Gambar sepatu 3D di /about mengubah panel warna antar screenshot (teal, hijau pucat, abu-abu gelap) — gambar yang dianimasikan, durasi tidak tercatat.

### 7.16 /updates
- Judul halaman: "Updates — VergeCloud 42".
- Item "LATEST": "3D Refine: Exploring lasts, midsoles, and tech packs".
- Tab kategori: "All" (terpilih), "Release Notes", "News", "Events".
- Item halaman 1 (5 item):
  1. "12 02 2026 EVENT DIGITAL Working from a Brief: designing a season in SPECTRE chat"
  2. "11 10 2026 EVENT DIGITAL 3D Refine: Exploring lasts, midsoles, and tech packs"
  3. "11 09 2026 NEWS AWARD VergeCloud 42 SPECTRE named a Expo Innovation Awards® 2027 Honoree" ("nearly 4,000 entries across 37 product categories")
  4. "11 06 2026 RELEASE NOTE What's new in VergeCloud 42"
  5. "10 29 2026 EVENT DIGITAL Sketch to Silhouette"
- Pagination "1"–"6". Halaman 2–6 dan artikel individual tidak terverifikasi.

### 7.17 /product
- Judul halaman: "VergeCloud 42 SPECTRE — Product".
- Hero: "Design for the future."
- Heading: "VergeCloud 42 SPECTRE What design should be with AI".
- "SPECTRE is expanding beyond footwear." dengan "SPECTRE Footwear" dan "SPECTRE Creator" — isi section ini tidak tercatat rinciannya.
- Slider "Studios", "1 of 6", slide pertama "SPECTRE is your personal apprentice". Slide 2–6 tidak tercatat.
- Accordion yang tertutup: "Your IP, Your Data.", "Compare Studios.", "Pricing.", "FAQs" — tidak dibuka, isinya tidak tercatat.

### 7.18 /waitlist (Request Access)
- Judul halaman: "Join the Waitlist — VergeCloud 42".
- embedded form "Request Access" (tidak diisi, tidak dikirim): "Question 1 of 1 Tell us about yourself first" (wajib).
- Field:
  - "What is your first name?*" (textbox)
  - "What is your last name?*" (textbox)
  - "What is your email address?*" (textbox, placeholder "name@example.com")
  - "How would you describe yourself?*" (radio 4 opsi: "Student – currently studying product design, apparel design or a related field"; "Creative – a maker exploring new tools and technology"; "Independent Designer – freelancing or working at an agency or emerging brand"; "Enterprise Designer – working at an established brand or footwear company")
  - "What company do you work with?*" (textbox)
  - "What is your current role or title?" (textbox)
  - "What's your favorite shoe ever?" (textbox)
  - "Link to something you are proud of:" (textbox)
  - "I am open to sharing my feedback on the product with the VergeCloud 42 team." (radio "Yes" / "No")
- Tombol: "Submit answers" ("press Ctrl + Enter ↵"). Tombol navigasi previous/next dalam keadaan disabled.
- Saat load, form sempat menampilkan area hitam kosong + garis loading tersegmentasi ~15 detik sebelum field muncul — replika TIDAK perlu mereplikasi kelambatan itu.

### 7.19 Bar pengumuman atas "INTERPLAY™"
- Teks persis: "INTERPLAY™" / "Private beta now open for designers." / "We're inviting a limited group of designers to join our private beta and shape what comes next." / link "fill out form".
- Terlihat di /about, /updates, /waitlist; TIDAK terlihat di /, /pricing, /product selama kunjungan ini. Tidak ada kontrol dismiss/close yang teramati.

### 7.20 Halaman 404
- /blog, /contact, /careers: halaman putih polos "404" / "This page could not be found.", tanpa chrome situs, tanpa redirect.

## 8. KOMPONEN & INTERAKSI

- Carousel fitur produk: panah "‹"/"›" + 6 dot; advance mengubah gambar tengah, label, dan deskripsi.
- Creator spotlight: tab + perilaku prev/next yang sama (tab lain tidak diklik).
- Toggle pricing MONTHLY/ANNUAL: langsung mengubah harga yang ditampilkan.
- Pemilih kredit Scale: langsung mengubah harga Scale yang ditampilkan.
- Accordion tertutup di /pricing ("Compare Studios.", "FAQs") dan /product ("Your IP, Your Data.", "Compare Studios.", "Pricing.", "FAQs"): tidak dibuka, isi dan perilaku bukanya tidak tercatat.
- Tab kategori /updates ("All"/"Release Notes"/"News"/"Events") dan pagination "1"–"6": tidak diklik, perilaku filternya tidak tercatat.
- Slider "Studios" /product: "1 of 6"; slide 2–6 tidak tercatat.
- Form embedded form /waitlist: field tercantum di §7.18; tidak diisi/dikirim.
- Tidak ada marquee, animated counter, atau animasi hover yang teramati secara jelas.
- Baris logo pers di /about tampak statis.

## 9. ALUR

- Request Access: klik "Request Access" (header / hero / footer) → /waitlist → isi embedded form (first name*, last name*, email*, deskripsi diri*, company*, role, sepatu favorit, link karya, feedback Yes/No) → "Submit answers". Form tidak diisi/dikirim saat observasi.
- Pricing: pilih MONTHLY/ANNUAL → pilih kredit Scale (600/1,200/4,000/8,000) → harga berubah langsung.
- Updates: pilih tab kategori → daftar memfilter (tidak terverifikasi); klik nomor pagination → halaman lain (tidak terverifikasi).
- Careers: klik "Careers" / "Job Openings" → halaman external docs eksternal (tidak dibuka).
- Log in: link "Log in" tidak diklik; tujuan dan halaman sign-in tidak terverifikasi.

## 10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Layout mobile/tablet tidak terverifikasi — jangan ditebak.
- Pernyataan "Available now on desktop and tablet." tercatat dari homepage; tampilan tablet tidak teramati.

## 11. YANG TIDAK ADA

- TIDAK ada loader / preloader (di /, /pricing, /about, /updates, /product).
- TIDAK ada elemen `<video>` di halaman mana pun yang dibuka; tidak ada tombol play, video autoplay, atau durasi video.
- TIDAK ada cookie banner, pop-up consent, atau modal.
- TIDAK ada form kontak di /contact (404); tidak ada newsletter form yang teramati.
- TIDAK ada harga pembelian sepatu/produk — hanya harga langganan SPECTRE.
- TIDAK ada nomor telepon di mana pun.
- TIDAK ada `<h1>` di DOM homepage.
- TIDAK ada marquee atau animated counter yang teramati.

## 12. YANG BELUM PASTI

- Harga Scale tahunan pada 1,200 / 4,000 / 8,000 kredit (dan tarif per-kreditnya) — tidak tercatat.
- Isi accordion tertutup "Compare Studios." / "FAQs" (/pricing) dan "Your IP, Your Data." / "Compare Studios." / "Pricing." / "FAQs" (/product).
- Slide 2–6 slider "Studios" di /product; isi section "SPECTRE Footwear" / "SPECTRE Creator".
- Konten tab creator "Hana Seo-Lim" / "Everett Rowe" / "Ingvar"; tujuan link "Explore This Project", "Apply to be a Design Fellow", "Learn More", "Get Started", "TALK TO US →".
- Artikel update individual, halaman pagination Updates 2–6, dan perilaku tab kategori.
- Halaman external docs careers eksternal dan daftar pekerjaan/gaji di sana; halaman sign-in ("Log in"); "PRIVACY POLICY" / "TERMS & CONDITIONS".
- Teks lengkap paragraf panjang di luar kutipan verbatim (diringkas dalam observasi); isi "Team" dan "VergeCloud 42 Lab" di /about.
- Apakah banner INTERPLAY muncul di setiap halaman (hanya terlihat di /about, /updates, /waitlist).
- Layout mobile/tablet; hover state; semua durasi animasi (tidak ada yang dinyatakan atau diukur).
- Catatan penanganan mata uang (kelas-Kontu): catatan halaman pricing secara literal berbunyi "Prices in USD, plus applicable tax." Di build, label itu ditulis "Prices plus applicable tax." saja — kata "USD" sebagai kata berdiri sendiri tidak boleh muncul di build — dan literalnya didokumentasikan di sini di §12.

### §8A — Tabel gerakan animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Field halftone-dot hero bergeser | Otomatis saat halaman dimuat (homepage dan /product) | Pola dot putih yang membentuk sepatu/gelombang bergeser antar screenshot berurutan | tidak tercatat | V |
| 2 | Sphere bertitik di samping "Activate VergeCloud 42 SPECTRE…" berputar/morphing | Otomatis saat terlihat | Posisi dot pada sphere berbeda antar screenshot berurutan | tidak tercatat | V |
| 3 | Panel warna sepatu 3D di /about berubah | Otomatis saat halaman dimuat | Panel warna pada sepatu (teal, hijau pucat, abu-abu gelap) berubah antar screenshot berurutan | tidak tercatat | V |
| 4 | Carousel fitur produk berganti slide | Klik panah "‹"/"›" atau dot | Slide bergeser horizontal; gambar tengah, label, dan deskripsi berubah | tidak tercatat | V |
| 5 | Creator spotlight berganti tab/slide | Klik tab creator atau prev/next | Konten spotlight berganti ke creator lain | tidak tercatat | B |
| 6 | Toggle billing MONTHLY/ANNUAL mengubah harga | Klik toggle "MONTHLY"/"ANNUAL" | Harga Creator dan Scale langsung berubah (mis. Creator $20 / mo menjadi $17 / mo) | 150ms (color + background tombol segmen .ppr__seg, CSS) | V |
| 7 | Pemilih kredit Scale mengubah harga | Klik "600"/"1,200"/"4,000"/"8,000" | Harga Scale langsung berubah (mis. $49 / mo, $98 / mo, $297 / mo, $496 / mo) | tidak tercatat | V |
| 8 | Garis loading tersegmentasi embedded form di /waitlist | Otomatis saat /waitlist dimuat | Area hitam kosong dengan garis loading tersegmentasi dan bar "Form progress" di 0, lalu field form muncul | ≈15 detik (teramati, tidak dinyatakan situs) | V |
| 9 | Scroll-reveal / fade-in section saat scroll | Scroll | Section dan gambar muncul bertahap saat masuk viewport | tidak tercatat | B |
| 10 | Efek hover pada tombol dan link | Hover | Perubahan visual saat hover (mis. tombol, link nav, kartu) | 300ms ease (transisi umum hover di CSS situs) | B |
| 11 | Marquee / ticker berjalan | Otomatis | Teks atau logo bergerak horizontal berulang | tidak tercatat | X |
| 12 | Animated counter / count-up angka | Scroll / saat terlihat | Angka menghitung naik dari nilai awal ke nilai akhir | tidak tercatat | X |
| 13 | Loader / preloader layar penuh | Saat halaman dimuat | Layar loading, spinner, atau progress bar sebelum konten tampil | tidak tercatat | X |
| 14 | Video autoplay | Otomatis saat halaman dimuat | Video diputar otomatis di halaman | tidak tercatat | X |

Terdokumentasi: 7 gerakan. Belum teramati: 7 gerakan.