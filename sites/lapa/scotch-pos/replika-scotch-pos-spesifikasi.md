# Spesifikasi Replika — Pebble Craft Systems

- URL: https://pebblecraftsystems.example
- Jenis situs: SaaS / web app — Point of Sale & Back Office untuk toko minuman keras (multi-halaman)
- Tanggal observasi: Kamis, 26 November 2026, sekitar 11:57–12:01 +03 (08:57–09:01 UTC), desktop, observasi visual live di browser
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch24-2026-11-26.md`, section "## Pebble Craft Systems" (satu-satunya sumber kebenaran visual)
- Panduan: `~/workspace/replika-website/prompt-umum-replika-1-1.md` (panduan replika v2)
- Catatan: nilai hex adalah perkiraan visual, bukan nilai dari stylesheet. Yang tidak terverifikasi live ditulis "tidak tercatat". Angka uang hanya muncul di dalam screenshot contoh produk, bukan sebagai teks halaman — di spesifikasi ini angka-angka itu selalu dilabeli sebagai angka di dalam screenshot contoh.

## 1. IDENTITAS

- Nama situs: Pebble Craft Systems (Pebble Craft Systems)
- URL: https://pebblecraftsystems.example
- Judul homepage: "Pebble Craft Systems | Point of Sale & Back Office for Liquor Stores"
- Jenis situs: SaaS POS + Back Office untuk toko minuman keras.
- Tanggal observasi: 26 November 2026.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru: homepage, /pricing/, /about/ (termasuk section careers #careers), /blog/, /pos-payments/, /back-office/, /integrations/, dan halaman 404.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://pebblecraftsystems.example | Logo / halaman utama |
| Pricing | https://pebblecraftsystems.example | Link "Pricing" di header dan footer |
| About | https://pebblecraftsystems.example | Link "About" di header dan footer |
| Careers | https://pebblecraftsystems.example | Link "Careers" di footer/header (bukan halaman mandiri) |
| Blog | https://pebblecraftsystems.example | Link "Blog" di header dan footer |
| POS & Payments | https://pebblecraftsystems.example | Dropdown "Products" → "POS & Payments"; footer "Products" |
| Back Office | https://pebblecraftsystems.example | Dropdown "Products" → "Back Office"; footer "Products" |
| Integrations | https://pebblecraftsystems.example | Link "Integrations" di header (lihat anomali §12) |
| Book a demo | https://pebblecraftsystems.example | Tombol "Book a demo" di header dan berbagai section — tidak dibuka saat observasi |
| Login | https://pebblecraftsystems.example | Link "Login" di header — tidak dibuka saat observasi |
| Contact | https://pebblecraftsystems.example | URL langsung = 404 situs (bukan halaman kontak) |
| Careers (URL pendek) | https://pebblecraftsystems.example | URL langsung = 404 situs (bukan halaman careers) |
| Halaman 404 | (URL yang tidak ada, mis. /contact/, /careers/) | — |

## 3. PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

- Latar utama: putih / terang — dipakai di sebagian besar halaman.
- Teks utama: hitam / abu-abu gelap — dipakai di judul dan teks isi.
- Aksen: hijau gelap (perkiraan visual) — dipakai pada tombol dan elemen penekanan; nilai hex persis tidak tercatat.
- Latar gelap: dipakai pada sebagian section (mis. section gelap di homepage) — warna persis tidak tercatat.
- Garis pemisah: tipis, tidak tercatat persis.

## 4. TIPOGRAFI

- Font display / judul besar: sans-serif grotesque, berat medium (teramati) — H1 hero "The system that knows liquor like you do." dan H1 tiap halaman. Tidak ditebak sebagai extra-bold.
- Font isi: sans-serif, regular, ukuran relatif lebih kecil dari judul, rata kiri (teramati).
- Font mono/label: tidak tercatat secara pasti.
- Alignment: hero dan judul section rata kiri (teramati).
- Line-height / ukuran persis: tidak tercatat (tidak diukur dari stylesheet).

## 5. LAYOUT UMUM

- Container dengan lebar maksimum, padding sisi; section berurutan dari atas ke bawah (lihat §6).
- Header satu baris di atas: logo kiri, menu tengah, "Login" dan "Book a demo" kanan.
- Screenshot produk besar di bawah hero homepage.
- Radius sudut: tombol membulat; radius persis tidak tercatat.
- Bayangan: tidak tercatat secara pasti.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://pebblecraftsystems.example)
Header → Hero (pill "Introducing Pebble Craft Systems" + H1 + subtext + tombol "Book a demo" / "See it in action" + screenshot produk dengan tab "Checkout / Ordering / Receiving / Analytics") → logo pelanggan ("Greens", "Cork Dorks", "Busters", "TLS", "Big Bear", "Sinkers Beverages") → Customer stories ("Liquor store owners, in their own words") → Back Office ("Simplify inventory, ordering, and analytics") → Integrations ("Made to fit your workflow") → POS & Payments ("Process transactions faster with the lowest fees guaranteed") → Old way / New way → tiga blok benefit → CTA penutup ("Spend 20% less time on the stuff you hate.") → Footer.

### Pricing (https://pebblecraftsystems.example)
Header → H1 "Custom plans created for every store type." + subtext → catatan plan ("All plans require the use of Pebble Craft Systems Card Processing", "We will beat or match your current rates", "Transparent fee reporting your accountant will love") → section "Always included at no extra cost" → CTA penutup yang sama ("Spend 20% less time on the stuff you hate.") + "Book a demo" → Footer.

### About (https://pebblecraftsystems.example)
Header → H1 "Giving liquor stores the systems they deserve." + link "Join us 9" → "Our story" (H2 "We started Pebble Craft Systems because technology was failing liquor stores.") → backer (First Round Capital, Lerer Hippeau, Watchfire, Toba Capital) → "Brought to you by founders & executives from" (Drizly, Toast, SpotOn, Dutchie, Skupos) → Careers section (#careers: "We're building tools that help liquor stores thrive — we're hiring people who want to challenge the status quo.", "Open roles", filter "All Departments" / "All Locations", 9 role) → Footer.

### Blog (https://pebblecraftsystems.example)
Header → H1 "Latest News." + subtext "Pour a glass and get the news." + field email "Your email address" + tombol "Subscribe" + field "Search" → artikel featured ("Pebble Craft Systems Raises $20M Series A to Modernize Independent Liquor Retail") → tiga kartu lain ("Liquor Store Profit Margins", "Liquor Store Loyalty Program", "Liquor Store Inventory Management Software", masing-masing "Read all") → Footer.

### POS & Payments (https://pebblecraftsystems.example)
Header → H1 "The fast, reliable POS you didn't think existed." → benefit ("Modern or specialized? Both.", "Good for your bottom line", "Speedy checkouts", "Simple for staff") → "Transactions" ("Smarter payments. Stronger margins.") → "Checkout" ("Fast. Flexible. Frictionless.") → "System" ("Designed for real-life retail.") → carousel testimonial (Sara Gesie-Peace, Cheers Fine Wine & Spirits, Carrollton, GA) dengan tombol "Play video" → tab hardware "Specifications" (Terminal, Card reader, Card reader stand, Scanner, Cash drawer, Receipt printer, Label printer) → Footer.

### Back Office (https://pebblecraftsystems.example)
Header → H1 "The back office built for more business and less busywork." → tiga pilar ("Smarter inventory", "Game-changing insights", "Total control, from anywhere") → "Made to fit your workflow" + link "Learn more" ke /integrations/ + logo integrasi yang diulang → tab section "Ordering / Receiving / Analytics / Management" → customer stories → cross-link ke POS & Payments → Footer.

### Integrations (https://pebblecraftsystems.example)
Header → H1 "Your POS, connected to the platforms your store runs on" + subtext → label "Syncronize your tools" [sic — ejaan dipertahankan] → "Featured integrations" (DoorDash, ditandai "New"; Uber Eats) → "All integrations" (MarginMate, Bottlecapps, CityHive) → "Build custom integrations with our APIs" / "Pebble Craft Systems API" → Footer.

### Halaman 404 (/contact/, /careers/, URL lain yang tidak ada)
Header → "404" besar → "Sorry, this aisle is empty." → tombol "Return to home" → Footer. Judul halaman: "404 | Pebble Craft Systems".

## 7. PER SECTION

### 7.1 Header / navigasi (sama di semua halaman)

- Logo kiri: "Pebble Craft Systems".
- Dropdown "Products": "Back Office" — "Control your store"; "POS & Payments" — "Hardware for every store".
- Link: "Integrations", "Pricing", "About", "Blog".
- Kanan: "Login" (href https://pebblecraftsystems.example — tidak dibuka); "Book a demo" (href /book-a-demo/ — tidak dibuka).
- Dropdown "Products" tidak dibuka saat observasi.

### 7.2 Hero homepage

- Pill: "Introducing Pebble Craft Systems".
- H1: "The system that knows liquor like you do."
- Subtext: "Far from just another POS, Pebble Craft Systems is the all-in-one operating system designed exclusively for liquor retailers."
- Tombol: "Book a demo" dan "See it in action" (yang terakhir href "#", tidak diklik).
- Di bawah hero ada screenshot produk (Product List / "New Riff Sour Mash Single Malt", tab Forecast, "Stage for order", "15 units (after 60 days)", "0 units") dengan tab "Checkout / Ordering / Receiving / Analytics".

### 7.3 Logo pelanggan (homepage)

- "Greens", "Cork Dorks", "Busters", "TLS", "Big Bear", "Sinkers Beverages".

### 7.4 Customer stories (homepage)

- Judul: "Liquor store owners, in their own words".
- Sara Gesie-Peace, General Manager of Cheers; Keegan Jenks, Owner of Bacchus; Jay Patel, Owner of Simmons Liquor — masing-masing dengan tombol "Watch video".
- Tombol: "Previous testimonial" / "Next testimonial".

### 7.5 Back Office (homepage)

- Judul: "Simplify inventory, ordering, and analytics".
- Tab: "Ordering / Receiving / Analytics".
- Bullet: "Optimize stock and margins", "Automatically read invoices", "Access real-time dashboards", "Spend 20% less time on inventory management."

### 7.6 Integrations (homepage)

- Judul: "Made to fit your workflow".
- Logo DoorDash, Uber Eats, Bottlecapps, CityHive diulang dalam baris panjang (masing-masing 8×, gaya loop marquee — gerakan tidak terverifikasi).

### 7.7 POS & Payments (homepage)

- Judul: "Process transactions faster with the lowest fees guaranteed".
- Bullet: "Process faster, with the lowest fees", "Sign up customers instantly", "Keep selling — even offline".
- Elemen "Video Player" + tombol "Play/Pause Video" (tidak diputar).

### 7.8 Old way / New way (homepage)

- "For decades, liquor retailers have been forced to choose between 90s technology or tools built for restaurant[s]…"
- "We finally built the system liquor stores deserve." / "Pebble Craft Systems is the smart, liquor-specific operating system you've been waiting for."

### 7.9 Tiga blok benefit (homepage)

- "Net changes, not manual chores", "Total control. Zero busywork.", "AI-powered…" (diringkas di laporan observasi, tidak ditranskrip penuh).

### 7.10 CTA penutup (homepage, Pricing, dan halaman lain)

- "Spend 20% less time on the stuff you hate."
- "POS is typically generic, outdated and clunky. But it doesn't have to be."
- Tombol: "Book a demo".

### 7.11 Footer (semua halaman)

- "Products" — "POS & Payments", "Back Office".
- "Company" — "Pricing", "About", "Blog", "Careers".
- "© Pebble Craft Systems 2026. All rights reserved".
- Tidak ada alamat email, nomor telepon, alamat pos, atau link media sosial yang terlihat di header atau footer.

### 7.12 Pricing

- Judul halaman: "Pebble Craft Systems Pricing | Custom Plans for Liquor Retailers".
- H1: "Custom plans created for every store type."
- Subtext: "When it comes to saving your business money, that's always part of the plan."
- TIDAK ada matriks harga: tidak ada nama plan, harga bulanan atau tahunan, toggle bulanan/tahunan, free plan, dan trial.
- "All plans require the use of Pebble Craft Systems Card Processing"; "We will beat or match your current rates"; "Transparent fee reporting your accountant will love".
- Section "Always included at no extra cost": "On-site Installation", "Training", "Inventory transfer", "Ongoing support", "Security monitoring", "Software upgrades".

### 7.13 About

- Judul halaman: "About Pebble Craft Systems | Built for Liquor, Not for Everyone".
- H1: "Giving liquor stores the systems they deserve.", dengan link "Join us 9".
- "Our story" — H2: "We started Pebble Craft Systems because technology was failing liquor stores.", termasuk "Most retailers were stuck using systems built in the 90s — modern alternatives were generic and useless for BevAlc operators."
- Backer: First Round Capital, Lerer Hippeau, Watchfire, Toba Capital.
- "Brought to you by founders & executives from": Drizly, Toast, SpotOn, Dutchie, Skupos.

### 7.14 Careers (section di /about/#careers)

- "We're building tools that help liquor stores thrive — we're hiring people who want to challenge the status quo."
- "Open roles", filter "All Departments" dan "All Locations".
- Sembilan role (tidak ada gaji yang ditampilkan di baris mana pun):
  1. "Point of Sale (POS) Installation Technician — Customer Onboarding — Georgia"
  2. "Product Manager — Engineering — Remote"
  3. "Territory Manager — Sales — KS,MO"
  4. "Territory Manager — Sales — NY - Upstate"
  5. "Territory Manager — Sales — NYC"
  6. "Territory Manager — Sales — Michigan"
  7. "Territory Manager — Sales — Kentucky"
  8. "Territory Manager — Sales — Indiana"
  9. "Territory Manager (FL - Miami, Fort Lauderdale or West Palm) — Sales — Florida"
- Catatan: pada load pertama, area daftar sempat menampilkan "No job listings." sebelum sembilan role muncul.

### 7.15 Blog

- Judul halaman: "Blog | Pebble Craft Systems".
- H1: "Latest News.", subtext: "Pour a glass and get the news."
- Field email "Your email address" dengan tombol "Subscribe" (tidak diisi), dan field "Search".
- Featured: "Pebble Craft Systems Raises $20M Series A to Modernize Independent Liquor Retail" — "Independent liquor retail is a $250 billion category running on decades-old software. We raised $20M…".
- Tiga kartu lain: "Liquor Store Profit Margins", "Liquor Store Loyalty Program", "Liquor Store Inventory Management Software", masing-masing dengan "Read all".
- Tidak ada tanggal publikasi yang terlihat di daftar. Artikel individual tidak dibuka.

### 7.16 POS & Payments (/pos-payments/)

- Judul halaman: "Pebble Craft Systems & Payments | Fast, Reliable Checkout for Liquor".
- H1: "The fast, reliable POS you didn't think existed."
- Benefit: "Modern or specialized? Both.", "Good for your bottom line" ("Low rates, clear fees, and rock-solid security protect your bottom line and your data."), "Speedy checkouts", "Simple for staff".
- "Transactions" — "Smarter payments. Stronger margins.", termasuk "Match or beat rates with our best rate guarantee." dan "Protect every transaction with EMV, PCI compliance, and end-to-end encryption."
- "Checkout" — "Fast. Flexible. Frictionless.", termasuk "Stay compliant by quickly scanning any driver's license."
- "System" — "Designed for real-life retail.", termasuk "Switch to dark mode to reduce glare and improve visibility."
- Carousel testimonial (Sara Gesie-Peace, Cheers Fine Wine & Spirits, Carrollton, GA) dengan tombol "Play video".
- Tab hardware "Specifications", tanpa harga yang ditampilkan: "Terminal", "Card reader", "Card reader stand", "Scanner", "Cash drawer", "Receipt printer", "Label printer".

### 7.17 Back Office (/back-office/)

- Judul halaman: "Pebble Craft Systems Back Office | Smarter Inventory for Liquor Stores".
- H1: "The back office built for more business and less busywork."
- "Stop drowning in spreadsheets and guesswork. Pebble Craft Systems helps you move faster, sell smarter, and stay in [control]".
- Tiga pilar: "Smarter inventory", "Game-changing insights", "Total control, from anywhere".
- "Made to fit your workflow" dengan link "Learn more" ke /integrations/ dan logo integrasi yang diulang.
- Tab section "Ordering / Receiving / Analytics / Management": "Smarter orders. Stocked shelves." ("Generate purchase orders in seconds with simple workflows."; "Optimize cash flow with margin-driven bridge buying…"), "Faster receiving. Fewer surprises." ("Upload invoices quickly via photo or PDF to auto-update inventory."), "Insights that actually drive profit.", "Run it all, wherever you are.", lalu customer stories dan cross-link ke POS & Payments.

### 7.18 Integrations (/integrations/)

- Judul halaman: "Integrations | Pebble Craft Systems".
- H1: "Your POS, connected to the platforms your store runs on".
- Subtext: "Delivery apps, ecommerce, and pricing tools, all synced with your POS. Plus a custom API for anything else you want to build."
- Label di halaman dieja "Syncronize your tools" [sic — PERTAHANKAN ejaan ini].
- "Featured integrations": DoorDash (ditandai "New") dan Uber Eats.
- "All integrations": MarginMate, Bottlecapps, CityHive.
- "Build custom integrations with our APIs" / "Pebble Craft Systems API".

### 7.19 Halaman 404

- Judul halaman: "404 | Pebble Craft Systems".
- "404" besar, teks "Sorry, this aisle is empty.", tombol "Return to home".
- Tidak ada form kontak, email, atau nomor telepon di halaman ini.

### 7.20 Angka uang — HANYA di dalam screenshot contoh produk (bukan teks halaman)

Semua angka di bawah ini adalah angka di dalam screenshot contoh produk, bukan teks halaman, dan tidak ada harga langganan, harga hardware, atau gaji di halaman mana pun yang dibuka:

- Dashboard Back Office (screenshot contoh): "Sales $150,340", "Profit $36,081", "Total transactions 1,802", "Average cart size $83.43", "Tito's Vodka 750ml $4525.12", "Product Grades — Spirits $495,000, Wine $330,000, Beer $220,000", contoh "Summary.csv" menampilkan "$6,585.00" dan "$4,275.00".
- Rekonsiliasi payout POS (screenshot contoh): "Total Payouts/Deposits $277,731", "Less Payouts Attributed to Prior Period -$9,169", "Plus Payouts from Next Period $0", "Plus Won Disputes $110", "Plus Pending Activity -$332.21", "Net Payout Position: $268,340".
- Ordering Back Office (screenshot contoh): "Avg Unit Cost $12.34 (weighted)", "Current Unit Price $13.98", "Last Case Cost $138.00", "Last Unit Cost $13.06", "Bridge Buying Calculator — Total Cost $2,500", "$125", "$10.00", contoh purchase order "Subtotal: $322.00" (item "$29.00 / $174.00" dan "$74.00 / $148.00").
- Blog: "$20M" Series A; "$250 billion category".
- Klaim berulang: "Spend 20% less time…" (homepage, Pricing, POS, Back Office, Integrations, CTA Blog).

## 8. KOMPONEN & INTERAKSI

- Dropdown "Products" di header (Back Office / POS & Payments) — tidak dibuka saat observasi.
- Tab hero produk: "Checkout / Ordering / Receiving / Analytics" — tidak diklik.
- Tab Back Office homepage: "Ordering / Receiving / Analytics"; tab section halaman Back Office: "Ordering / Receiving / Analytics / Management" — tidak diklik.
- Tab hardware "Specifications" di /pos-payments/ — tidak diklik.
- Carousel testimonial dengan tombol "Previous testimonial" / "Next testimonial" di homepage, halaman POS, dan Back Office — tidak dioperasikan, auto-advance tidak tercatat.
- Elemen "Video Player" + tombol "Play/Pause Video" di homepage dan /pos-payments/; tombol "Watch video" / "Play video" di kartu testimonial — tidak ada video yang diputar, autoplay dan durasi tidak tercatat.
- Logo integrasi diulang 8× masing-masing dalam baris panjang (gaya loop marquee) — gerakan aktual tidak terverifikasi di screenshot diam, durasi tidak tercatat.
- Heading About berubah dari abu-abu menjadi putih saat di-scroll ke tampilan (scroll-reveal) — timing tidak tercatat.
- Daftar careers sempat menampilkan "No job listings." sebelum sembilan role muncul.
- Form yang terlihat tapi tidak diisi/dikirim: subscribe Blog ("Your email address" + "Subscribe"), "Search" Blog, filter careers "All Departments" / "All Locations".
- Tidak ada loader/preloader yang teramati. Tidak ada cookie banner, pop-up, atau modal yang muncul di sembilan halaman yang dibuka. Tidak ada kata berputar, counter animasi, atau efek kursor yang teramati; efek hover tidak diuji.

### §8A — Tabel per gerakan animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Heading About berubah abu-abu menjadi putih saat scroll (scroll-reveal) | Scroll ke tampilan | Heading besar berubah dari abu-abu menjadi putih saat masuk tampilan | tidak tercatat | V |
| 2 | Daftar careers menampilkan "No job listings." lalu sembilan role muncul | Saat halaman About dimuat | Area daftar sempat menampilkan "No job listings." sebelum sembilan role muncul | tidak tercatat | V |
| 3 | Baris logo integrasi (DoorDash, Uber Eats, Bottlecapps, CityHive) diulang 8× masing-masing, gaya loop marquee | Tampil di halaman (gerakan terus-menerus, bila ada) | Logo berulang dalam baris panjang; gerakan aktual tidak terverifikasi di screenshot diam | tidak tercatat | B |
| 4 | Carousel testimonial — tombol "Previous testimonial" / "Next testimonial" | Klik tombol (tidak dioperasikan saat observasi) | Testimonial berganti; auto-advance tidak tercatat | tidak tercatat | B |
| 5 | Tab hero produk "Checkout / Ordering / Receiving / Analytics" | Klik tab (tidak diklik saat observasi) | Konten screenshot produk berganti per tab; perilaku persis tidak terverifikasi | tidak tercatat | B |
| 6 | Tab Back Office "Ordering / Receiving / Analytics" (homepage) dan "Ordering / Receiving / Analytics / Management" (halaman Back Office) | Klik tab (tidak diklik saat observasi) | Konten section berganti per tab; perilaku persis tidak terverifikasi | tidak tercatat | B |
| 7 | Tab hardware "Specifications" di /pos-payments/ | Klik tab (tidak diklik saat observasi) | Daftar hardware tampil; perilaku pergantian tab tidak terverifikasi | tidak tercatat | B |
| 8 | Elemen "Video Player" + tombol "Play/Pause Video" (homepage dan /pos-payments/) | Klik "Play/Pause Video" (tidak diputar saat observasi) | Video diputar/dijeda; autoplay dan durasi tidak tercatat | tidak tercatat | B |
| 9 | Tombol "Watch video" / "Play video" di kartu testimonial | Klik tombol (tidak diputar saat observasi) | Video testimonial diputar; durasi tidak tercatat | tidak tercatat | B |
| 10 | Dropdown "Products" di header (Back Office / POS & Payments) | Klik/hover (tidak dibuka saat observasi) | Menu dropdown tampil; perilaku persis tidak terverifikasi | tidak tercatat | B |
| 11 | Form subscribe Blog ("Your email address" + "Subscribe") dan field "Search" Blog | Submit / ketik (tidak diisi/dikirim saat observasi) | Pesan sukses / hasil pencarian tidak terverifikasi | tidak tercatat | B |
| 12 | Loader / preloader | Saat halaman dimuat | Tidak ada loader yang teramati; halaman langsung tampil ke konten | tidak tercatat | X |
| 13 | Cookie banner / pop-up / modal | Saat halaman dimuat | Tidak ada banner cookie, pop-up, atau modal yang muncul | tidak tercatat | X |
| 14 | Counter animasi / kata berputar | Scroll / tampil | Tidak ada counter animasi atau kata berputar yang teramati | tidak tercatat | X |
| 15 | Efek hover | Hover | Efek hover tidak diuji saat observasi | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 13 gerakan/elemen.

## 9. ALUR

- Tidak ada alur form/keranjang/checkout yang teramati. Form Blog subscribe dan Search tidak diisi/dikirim. Filter careers tidak dioperasikan. "Book a demo" (/book-a-demo/) dan "Login" (https://pebblecraftsystems.example) tidak dibuka. "See it in action" di hero href "#" dan tidak diklik.

## 10. RESPONSIF

- Hanya desktop yang terverifikasi (observasi visual live desktop). Layout mobile/tablet belum terverifikasi — tidak tercatat, jangan ditebak.

## 11. YANG TIDAK ADA

- Tidak ada matriks harga di /pricing/ (tidak ada nama plan, harga bulanan/tahunan, toggle, free plan, trial).
- Tidak ada halaman Contact yang berisi konten (/contact/ = 404 "Sorry, this aisle is empty.").
- Tidak ada halaman Careers mandiri (/careers/ = 404; careers hanya section di /about/#careers).
- Tidak ada harga langganan, harga hardware, atau gaji di halaman mana pun.
- Tidak ada loader / preloader.
- Tidak ada cookie banner, pop-up, atau modal.
- Tidak ada alamat email, nomor telepon, alamat pos, atau link media sosial di header atau footer.
- Tidak ada tanggal publikasi di daftar Blog.

## 12. YANG BELUM PASTI

- Isi di balik "Login" (https://pebblecraftsystems.example) — tidak dibuka.
- Halaman /book-a-demo/ dan form-nya — tidak dibuka.
- Artikel blog individual — tidak dibuka.
- Halaman daftar pekerjaan individual — tidak dibuka.
- Dropdown "Products" — tidak dibuka.
- Tab hero/produk ("Checkout", "Ordering", "Receiving", "Analytics") dan tab section Back Office — tidak diklik.
- Video testimonial dan elemen "Video Player" — tidak diputar; autoplay dan durasi tidak tercatat.
- Gerakan aktual baris logo integrasi (marquee) dan auto-advance carousel testimonial — tidak terverifikasi; durasi semua animasi tidak tercatat.
- ANOMALI: link header "Integrations" di setiap halaman mengarah ke https://pebblecraftsystems.example (domain staging WP Engine) — link itu tidak diikuti; halaman /integrations/ live dan link "Learn more" di dalamnya memakai domain utama.
- Paragraf panjang di About, POS, dan Back Office diringkas di laporan observasi daripada ditranskrip penuh, karena teks halaman terpotong di tampilan teks browser.
- Layout mobile/tablet belum terverifikasi.
- Warna hex persis dan nama font asli tidak tercatat dari stylesheet (hex di §3 adalah perkiraan visual).
