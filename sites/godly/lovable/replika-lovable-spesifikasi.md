# Spesifikasi Replika — Traceline West

- URL: https://tracelinewest.example
- Jenis situs: SaaS / AI builder (landing page + halaman produk, pricing, blog, careers, vision)
- Tanggal observasi: 26 November 2026 (observasi live desktop oleh Agot, 09:04–09:09 Asia/Riyadh)
- Catatan: nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Traceline West
- URL: https://tracelinewest.example
- Jenis situs: SaaS / AI builder — pengguna mendeskripsikan aplikasi lewat prompt dan Traceline West membangunnya.
- Tanggal observasi: 26 November 2026.
- Judul homepage: "App & Website Builder | Build Software in Minutes | Traceline West".

## 2. PETA SITUS

- Banyak halaman (bukan satu halaman panjang).
- Halaman utama yang direplika:
  - Homepage — https://tracelinewest.example → `index.html`
  - Pricing — https://tracelinewest.example → `pricing.html`
  - Vision — https://tracelinewest.example → `vision.html`
  - Blog — https://tracelinewest.example → `blog.html`
  - Careers — https://tracelinewest.example → `careers.html`
  - App builder (produk) — https://tracelinewest.example → `app-builder.html`
  - Page not found — https://tracelinewest.example dan https://tracelinewest.example (keduanya 404) → `not-found.html`
- Hierarki: homepage sebagai induk; Pricing, Vision, Blog, Careers, App builder dicapai lewat header/footer; /about dan /contact bukan halaman tertaut — keduanya langsung menghasilkan "Page not found".
- Halaman di balik sign-in ("Log in" / "Get started"): tidak dibuka, tidak direplika isinya.
- Catatan URL: /app-builder saja adalah 404; halaman produk yang benar adalah /build/app-builder (lewat footer "App builder").

## 3. PALET WARNA

- Latar utama: putih (perkiraan visual #FFFFFF).
- Teks utama: hitam / abu sangat gelap (perkiraan visual #111111).
- Teks sekunder: abu-abu (perkiraan visual #666666).
- Latar hero: gradien besar biru–pink–merah (perkiraan visual: biru #4A7CFF, pink #FF7AB8, merah #FF5A5A — perkiraan visual, gradasi lembut).
- Footer: hitam (perkiraan visual #000000) dengan teks putih/abu terang.
- Aksen tombol: gelap (hitam) untuk tombol utama; tombol sekunder berbingkai terang.
- Semua hex di atas adalah perkiraan visual.

## 4. TIPOGRAFI

- Font display / judul: sans-serif geometris modern, berat bold untuk H1 (teramati).
- Font isi: sans-serif, berat regular untuk paragraf, medium untuk label/tombol (teramati).
- H1 homepage "Build something Traceline West" — besar, rata tengah.
- H1 app-builder "AI APP BUILDER" — huruf kapital semua.
- Alignment: hero rata tengah; section isi rata kiri/kanan mengikuti layout kartu.
- Ukuran relatif: H1 paling besar, H2 section lebih kecil, teks isi terkecil.
- Line-height: tidak tercatat (tidak diukur).

## 5. LAYOUT UMUM

- Container tengah dengan lebar maksimum (perkiraan visual ±1200 px), padding sisi.
- Hero full-width dengan latar gradien.
- Section berurutan vertikal dari atas ke bawah, jarak antar-section lega.
- Kartu-kartu fitur dalam grid.
- Footer hitam full-width, 5 kolom.
- Radius sudut: kecil–sedang pada kartu dan kotak prompt (perkiraan visual 8–16 px); tombol membulat (pill).
- Bayangan: lembut pada kotak prompt dan kartu (perkiraan visual).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (index.html)
1. Header (logo "Traceline West", nav, "Log in", "Get started")
2. Hero — "Build something Traceline West" + kotak prompt
3. "One platform Endless possibilities" — "View templates", "Get started"
4. "The world's leading companies already build with Traceline West" — logo perusahaan
5. "For building and beyond" — 5 kartu
6. "The proof is in production" — cerita ElevenLabs + tombol cerita
7. "Millions count on Traceline West" — statistik
8. "Ready to bring your idea to life?" — input chat kedua
9. Footer hitam 5 kolom + bar bawah
10. Cookie banner (kanan bawah, semua halaman)

### Pricing (pricing.html)
1. Header (sama)
2. H1 "Pricing" + subtext
3. Toggle "Monthly" / "Yearly 2 months free" (Monthly terpilih)
4. Kartu paket: Free, Pro, Business, Enterprise
5. Pemilih kredit "Pro credits" / "Business credits" — "100 monthly credits"
6. "Traceline West for students" — "Verify student status and get access to up to 50% off Traceline West Pro."
7. "Traceline West for campus" dan "Traceline West for kids" (tanpa harga)
8. "Frequently asked questions"
9. Badge "Security and compliance": "SOC 2 Type II", "GDPR", "ISO 27001", "AIUC-1"
10. Footer + cookie banner

### Vision (vision.html)
1. Header
2. H1 "A world shaped by everyone in it"
3. Teks: "For most of human history, the power to shape the products, businesses, and systems around us belonged to a very small group.", "We're building the other future.", "A future where anyone with a problem can solve it themselves."
4. Link "Read more from our co-founder.", "Join us"
5. Footer + cookie banner

### Blog (blog.html)
1. Header
2. H1 "Blog" + subtext "Compiled notes from the Traceline West team"
3. Kategori: "Latest", "Announcements", "Changelog", "Technical blog", "Inside Traceline West", "Development 101", "Reports", "Tutorials", "Stories"
4. Artikel terbaru (3 artikel, lihat §7)
5. Footer + cookie banner

### Careers (careers.html)
1. Header
2. H1 "Shape the world" + subtext (terpotong, lihat §7) + tombol "See open positions"
3. Kolase foto hero (panel placeholder berlabel di replika)
4. Video "Life at Traceline West" — panel berlabel durasi "2:25", BUKAN tag video
5. "Five offices, one team." + daftar peran per kota + total "77 roles"
6. Benefit + statistik "400+ Traceline West People", "60 Nationalities"
7. Kotak pencarian "Search roles" + radio lokasi
8. Footer + cookie banner

### App builder (app-builder.html)
1. Header
2. H1 "AI APP BUILDER", H2 "Build an app from a single prompt" + subtext + form prompt
3. "Build real apps, not just prototypes", "Design the interface", "Add data and logic", "Launch and share instantly", "Security built in"
4. "How to create an app with AI" (STEP 01–05)
5. "Explore more app builders" (carousel Previous/Next)
6. "Get started with a template" — "Traceline West slides", "Brand Kit Extractor", "QR Code Generator", "Traceline West Insights"
7. "Connect the tools your app needs" — "Shopify", "Stripe", "Google Maps", "Gmail", dst.
8. "Keep learning about app building" (carousel Previous/Next)
9. "Frequently asked questions"
10. "Ready to bring your idea to life?"
11. Footer + cookie banner

### Page not found (not-found.html)
1. Logo bunga/bintang warna-warni statis
2. H1 "Page not found"
3. Teks "The page you're looking for doesn't exist or has been moved."
4. Tombol "Go home"

## 7. PER SECTION

### 7.1 Header (semua halaman)
- Logo teks: "Traceline West" (kiri).
- Nav: "Solutions", "Resources", "Community", "Enterprise", "Pricing", "Security" (urutan persis seperti teramati).
- Tombol: "Log in" dan "Get started" (tidak diklik; isi di baliknya tidak terverifikasi).
- Dropdown Solutions/Resources tidak dibuka — isinya tidak terverifikasi.

### 7.2 Hero homepage
- H1: "Build something Traceline West".
- Subtext: "Bring a new product, internal tool, or entire company to life."
- Kotak prompt: field "Chat input" dengan kontrol "+", "Build", mikrofon/"Transcribe".
- Placeholder kotak prompt BERPUTAR/MENGETIK, teramati 4 varian (tulis persis, termasuk yang terpotong — jangan lengkapi):
  - "Ask Traceline West to create a web ap…"
  - "Ask Traceline West to create a blog about…"
  - "Ask Traceline West to create an internal tool that…"
  - "Ask Traceline West to create a landing page for my…"
- Latar hero: gradien besar biru–pink–merah.

### 7.3 "One platform Endless possibilities"
- Judul persis: "One platform Endless possibilities".
- Tombol: "View templates", "Get started".

### 7.4 "The world's leading companies already build with Traceline West"
- Judul persis: "The world's leading companies already build with Traceline West".
- Logo perusahaan: "Deutsche Telekom", "Workday", "Hearst", "Adidas", "NVIDIA".

### 7.5 "For building and beyond"
- Judul persis: "For building and beyond".
- Kartu 1: "Your app stack, connected" — "Connect your tech stack and build on the tools you already use. No integration code to write or main…" (terpotong di tampilan).
- Kartu 2: "Payments, processed" — "Local payments, currency conversion, and tax compliance handled in 200+ countries and territories."
- Kartu 3: "Hosting, handled" — "Traceline West runs your hosting, SSL, and backend infrastructure. Your code and data stay yours."
- Kartu 4: "Safe and secure, as standard" (teks isi tidak tercatat).
- Kartu 5: "Works wherever, whenever" (teks isi tidak tercatat).

### 7.6 "The proof is in production"
- Judul persis: "The proof is in production".
- Cerita utama: "How ElevenLabs builds mind-blowing demos with Traceline West".
- Statistik: "50%+ less time on demos", "3–4 demos in the time of one", "6 min to build a demo in a taxi".
- Tombol cerita: "Show the eXp Realty story", "Show the Nursa story", "Show the The Scion Group story", "Show the Pendo story" (tidak diklik).
- Teks: "More than 40,000 businesses build with Traceline West today."
- Link: "See all customer stories".

### 7.7 "Millions count on Traceline West"
- Judul persis: "Millions count on Traceline West".
- Statistik: "1 Million+" ("New projects every week"), "70 Million" ("Projects built with Traceline West"), "1 Billion+" ("Visits a month to Lovable-built projects").

### 7.8 "Ready to bring your idea to life?" (homepage + app-builder)
- Judul persis: "Ready to bring your idea to life?"
- Input chat kedua dengan tombol "Build".

### 7.9 Footer (hitam, 5 kolom)
- Product: "Pricing", "Student discount", "Download apps", "App builder", "Website builder", "AI-powered apps", "Prototyping", "Internal Tools", "Connections", "Changelog", "Status".
- Solutions: "For work", "Small businesses", "Founders", "Product Managers", "Designers", "Marketers", "Sales", "Ops", "People".
- Resources: "Learn", "Templates", "Guides", "Connectors", "MCP server", "Videos", "Blog", "Support", "Reviews", "Sitemap".
- Community: "Become a partner", "Hire a Traceline West partner", "Affiliates", "Code of conduct".
- Company: "Vision", "Careers", "Press & media", "Enterprise", "Security", "Trust center", "Partnerships".
- Bar bawah: "EN — open language selector", "Privacy policy", "General terms", "Cookie settings", "Your privacy choices", "Legal", "Reddit", "X / Twitter", "Discord", "YouTube", "LinkedIn".
- Tidak ada alamat pos, alamat email, atau nomor telepon di footer.
- Baris copyright: tidak tercatat — tidak ada baris © yang terlihat (jangan tambahkan baris copyright).

### 7.10 Pricing
- Judul halaman: "Traceline West Pricing".
- H1: "Pricing".
- Subtext: "Start for free. Upgrade to get the capacity that exactly matches your team's needs."
- Toggle: "Monthly" / "Yearly 2 months free" — Monthly terpilih; jumlah tahunan tidak diklik/diukur: tidak tercatat.
- Paket (semua harga hanya simbol "$", tanpa kode ISO):
  - "Free" — "$0", "Discover what Traceline West can do for you", "No credit card needed".
  - "Pro" — "$25" "/ month", "100 monthly credits".
  - "Business" — "$50" "/ month", "100 monthly credits".
  - "Enterprise" — "Platform fee", "Volume based pricing".
- Pemilih kredit: "Pro credits" / "Business credits" — "100 monthly credits".
- "Traceline West for students" — "Verify student status and get access to up to 50% off Traceline West Pro."
- "Traceline West for campus" dan "Traceline West for kids" — tidak ada harga.
- Heading FAQ: "Frequently asked questions" (isi jawaban tidak dibuka).
- Badge "Security and compliance": "SOC 2 Type II", "GDPR", "ISO 27001", "AIUC-1".

### 7.11 Vision
- Judul halaman: "Vision | Traceline West".
- H1: "A world shaped by everyone in it".
- Teks: "For most of human history, the power to shape the products, businesses, and systems around us belonged to a very small group.", "We're building the other future.", "A future where anyone with a problem can solve it themselves."
- Link: "Read more from our co-founder.", "Join us".
- Tidak ada harga, tidak ada form.

### 7.12 Blog
- Judul halaman: "Blog - Traceline West".
- H1: "Blog".
- Subtext: "Compiled notes from the Traceline West team".
- Kategori: "Latest", "Announcements", "Changelog", "Technical blog", "Inside Traceline West", "Development 101", "Reports", "Tutorials", "Stories".
- Artikel terbaru:
  - "Your ideas are in store at Traceline West's App Studio, opening soon in Atlanta" — "November 20, 2026".
  - "Two years of Traceline West: more people with ideas, more power to act on them" — "November 18, 2026".
  - "Now you can explore any idea in parallel without touching what's live" — "November 16, 2026".
- Tidak ada harga, tidak ada form.

### 7.13 Careers
- Judul halaman: "Careers at Traceline West - The last piece of software".
- H1: "Shape the world".
- Subtext: "We're a team of founders, builders, and curious minds. If you're obsessed with impact and motivated…" (terpotong di tampilan).
- Tombol: "See open positions".
- "Five offices, one team." — "Our home is Stockholm, and we're growing in London, New York, Boston, and San Francisco."
- Peran: "Stockholm 48 open roles", "London 30 open roles", "New York 13 open roles", "Boston 8 open roles", "San Francisco 10 open roles"; total "77 roles".
- Benefit: "Equity upside", "Wellness & health", "Paid parental leave", "Unlimited AI access", "Relocation support".
- Statistik: "400+ Traceline West People", "60 Nationalities".
- Video "Life at Traceline West": panel berlabel dengan durasi "2:25" di replika (BUKAN tag video); tombol "Play video" / "play", slider volume "100", "mute", "enter full screen", "show more media controls", scrubber "total time: 2:25", waktu 0, status "buffering". Video tidak diputar; autoplay tidak tercatat.
- Form pencarian peran: kotak "Search roles", radio lokasi "All 77", "Stockholm 48", "London 30", "New York 13", "Boston 8", "San Francisco 10", "Other 3", dan link tim.

### 7.14 App builder
- Judul halaman: "AI App Builder | Create an App from a Prompt | Traceline West".
- H1: "AI APP BUILDER".
- H2: "Build an app from a single prompt".
- Subtext: "Describe what you want and Traceline West turns it into a working app, with the interface, database, and logic included."
- Form prompt sama seperti homepage: field "Chat input", tombol "Additional actions", "Build", "Transcribe".
- Section: "Build real apps, not just prototypes", "Design the interface", "Add data and logic", "Launch and share instantly", "Security built in".
- "How to create an app with AI" — STEP 01–05: "Describe the app you want to build", "Watch it build", "Refine with full control", "Connect your tools", "Publish your app".
- "Explore more app builders" (carousel "Previous slide" / "Next slide", tidak diklik).
- "Get started with a template": "Traceline West slides", "Brand Kit Extractor", "QR Code Generator", "Traceline West Insights".
- "Connect the tools your app needs": "Shopify", "Stripe", "Google Maps", "Gmail", dst.
- "Keep learning about app building" (carousel "Previous slide" / "Next slide", tidak diklik).
- "Frequently asked questions".
- "Ready to bring your idea to life?".
- Tidak ada harga di halaman ini.

### 7.15 Page not found (/about dan /contact)
- Judul halaman: "Page not found - Traceline West".
- Logo bunga/bintang warna-warni statis di atas teks.
- H1: "Page not found".
- Teks: "The page you're looking for doesn't exist or has been moved."
- Tombol: "Go home".
- /contact: tidak tertaut di footer; tidak ada form kontak, alamat, email, atau telepon.

### 7.16 Cookie banner (semua halaman)
- Posisi: kanan bawah, tidak diklik.
- Teks persis: "We use cookies to enhance your development experience and keep your data secure."
- Link: "Privacy Policy", "Cookie Policy".
- Tombol: "OK", "Manage preferences".

## 8. KOMPONEN & INTERAKSI

- Kotak prompt hero/app-builder: field "Chat input" + tombol "+", "Build", mikrofon/"Transcribe"; tombol "Build" tidak diklik (perilaku submit tidak terverifikasi).
- Placeholder prompt hero mengetik/berputar di antara 4 varian (§7.2).
- Tombol cerita proof "Show the … story": kontrol accordion/carousel, tidak diklik.
- Carousel app-builder "Previous slide" / "Next slide": tidak diklik.
- Toggle pricing "Monthly" / "Yearly 2 months free": tidak diklik; jumlah tahunan tidak tercatat.
- Pemilih kredit "Pro credits" / "Business credits": tidak diklik.
- Accordion FAQ (pricing, app-builder): tidak diklik; jawaban tidak terverifikasi.
- Radio lokasi careers: "All 77", "Stockholm 48", "London 30", "New York 13", "Boston 8", "San Francisco 10", "Other 3" — tidak diklik.
- Tombol play video careers: tidak diklik; video dijeda di 0:00 saat load.
- Cookie banner: tombol "OK" / "Manage preferences" tidak diklik.
- Dropdown Solutions/Resources, Enterprise, Security: tidak dibuka.
- Tidak ada marquee, headline kata berputar, counter beranimasi, atau loader yang diukur.
- Scroll-reveal/hover: tidak tercatat — tidak diukur.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Placeholder prompt hero mengetik/berputar | Otomatis / load halaman | Placeholder berganti di antara 4 varian teramati: "Ask Traceline West to create a web ap…", "Ask Traceline West to create a blog about…", "Ask Traceline West to create an internal tool that…", "Ask Traceline West to create a landing page for my…" | tidak tercatat | V |
| 2 | Latar gradien biru–pink–merah besar di hero | Load halaman | Gradien biru–pink–merah tampil sebagai latar hero yang besar | tidak tercatat | V |
| 3 | Kolase foto hero careers | Load halaman | Kolase foto tampil sebagai hero halaman careers (di replika: panel placeholder berlabel) | tidak tercatat | V |
| 4 | Tombol cerita proof "Show the … story" | Klik tombol cerita | Kontrol accordion/carousel teramati ("Show the eXp Realty story", "Show the Nursa story", "Show the The Scion Group story", "Show the Pendo story"); tidak diklik, perilaku pergantian cerita belum terverifikasi | tidak tercatat | V |
| 5 | Carousel app-builder "Previous slide" / "Next slide" | Klik "Previous slide" / "Next slide" | Kontrol carousel teramati untuk "Explore more app builders" dan "Keep learning about app building"; tidak diklik, isi slide berikutnya belum terverifikasi | tidak tercatat | V |
| 6 | Perilaku toggle pricing "Monthly" / "Yearly 2 months free" | Klik toggle "Yearly" | Toggle tidak diklik; jumlah tahunan tidak tercatat | tidak tercatat | B |
| 7 | Perilaku pemilih kredit pricing "Pro credits" / "Business credits" | Klik pemilih kredit | Pemilih tidak diklik; efek pergantian tidak terverifikasi | tidak tercatat | B |
| 8 | Perilaku buka/tutup accordion FAQ | Klik pertanyaan FAQ | Accordion tidak diklik; jawaban dan perilaku buka/tutup belum terverifikasi | tidak tercatat | B |
| 9 | Perilaku tombol play video careers "Life at Traceline West" | Klik "Play video" / "play" | Tombol tidak diklik; video dijeda di 0:00 saat load, autoplay tidak tercatat | tidak tercatat | B |
| 10 | Perilaku tombol cookie "OK" / "Manage preferences" | Klik tombol cookie | Tombol tidak diklik; perilaku banner setelah klik belum terverifikasi | tidak tercatat | B |
| 11 | Perilaku tombol "Build" / "Transcribe" / "Additional actions" pada form prompt | Klik tombol | Tombol tidak diklik; perilaku submit/transkripsi belum terverifikasi | tidak tercatat | B |
| 12 | Animasi scroll-reveal / hover | Scroll / hover | Efek scroll-reveal/hover tidak tercatat — tidak diukur | tidak tercatat | B |
| 13 | Interval pergantian placeholder prompt hero | Otomatis / waktu berjalan | Seberapa cepat placeholder berganti dan apakah mengetik huruf demi huruf: tidak diukur | tidak tercatat | B |
| 14 | Loader / preloader | — | Tidak ada loader di halaman mana pun yang dibuka | tidak tercatat | X |
| 15 | Marquee logo / teks berjalan | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 16 | Kata berputar di headline | — | Tidak ada kata berputar di headline yang teramati (yang berputar hanya placeholder prompt) | tidak tercatat | X |
| 17 | Counter beranimasi (angka menghitung naik) | — | Tidak ada counter beranimasi yang teramati; angka statistik tampil statis | tidak tercatat | X |
| 18 | Elemen video di homepage, blog, pricing, vision, dan app-builder | — | Tidak ada elemen video atau tombol play di halaman-halaman tersebut (video hanya ada di careers) | tidak tercatat | X |

Terdokumentasi: 5 gerakan. Belum teramati: 13 gerakan/elemen.

## 9. ALUR

- Form prompt (homepage dan app-builder): ketik di "Chat input" → klik "Build" (tidak diklik saat observasi; alur setelah klik tidak terverifikasi).
- Pricing: pilih "Monthly" / "Yearly 2 months free" → pilih paket → pilih kredit (tidak diklik; alur setelah klik tidak terverifikasi).
- Careers: ketik di "Search roles" → pilih radio lokasi → pilih peran (tidak diklik; hasil filter tidak terverifikasi).
- Tidak ada alur keranjang/checkout. Tidak ada form kontak (/contact adalah 404).

## 10. RESPONSIF

- Observasi hanya desktop (screenshot 1919×998).
- Layout mobile/tablet: tidak tercatat — belum terverifikasi, jangan ditebak.

## 11. YANG TIDAK ADA

- Tidak ada loader/preloader di halaman mana pun.
- Tidak ada elemen video di homepage, blog, pricing, vision, dan app-builder.
- Tidak ada form kontak; /contact adalah 404.
- Tidak ada halaman /about (404); link perusahaan di footer adalah "Vision", bukan "About".
- Tidak ada alamat pos, alamat email, atau nomor telepon di footer.
- Tidak ada baris copyright yang terlihat di footer.
- Tidak ada marquee, headline kata berputar, atau counter beranimasi.
- Tidak ada harga di homepage, blog, careers, vision, atau app-builder.
- Tidak ada pop-up/modal lain selain cookie banner.

## 12. YANG BELUM PASTI

- Semua durasi animasi (placeholder mengetik, gradien, kolase, carousel, video): tidak tercatat.
- Layout mobile/tablet: tidak tercatat.
- Apa pun di balik sign-in ("Log in" / "Get started"): tidak tercatat — tidak dibuka.
- Dropdown Solutions/Resources, Enterprise, Security, Templates, Guides, Videos, Support, Reviews, Press & media: tidak dibuka.
- Link blog/career/template individual: tidak dibuka.
- Kontrol yang tidak diklik: cookie "OK"/"Manage preferences", toggle "Yearly" pricing, pemilih kredit, accordion FAQ, tombol cerita proof, carousel "Next slide", tombol play video, tombol "Build".
- Teks terpotong di tampilan: placeholder prompt hero ("Ask Traceline West to create a web ap…"), subtext careers ("If you're obsessed with impact and motivated…"), teks kartu "Your app stack, connected" ("No integration code to write or main…") — kata-kata penuh persis tidak terlihat.
- Jumlah tahunan pricing (toggle "Yearly 2 months free"): tidak tercatat.
