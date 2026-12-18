# SPESIFIKASI REPLIKA — Metrik West

- URL: https://metrikwest.example
- JENIS SITUS: Landing page SaaS — Metrik West, API/infrastruktur enterprise (SSO, SCIM, user management)
- Tanggal observasi: 27 Nov 2026 (14:40–14:41 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Metrik West
- URL: https://metrikwest.example (tidak ada redirect)
- Judul tab homepage: "Metrik West — Your app, Enterprise Ready."
- Bahasa: Inggris.
- Jenis: landing page produk SaaS developer — building blocks enterprise (SSO, SCIM provisioning, user management, audit logs).

## §2. PETA SITUS

- /pricing → termuat; judul tab "Pricing — Metrik West"; TIDAK ADA H1 — heading atas adalah H2 "Transparent pricing that scales with your growth."
- /about → termuat; judul tab "About — Metrik West"; H1 "Build for enterprise on day one".
- /blog → termuat (URL bertambah query "?category=All+posts"); judul tab "Blog — Metrik West"; H1 "Blog".
- /contact → termuat; judul tab "Contact — Metrik West"; H1 "Contact us".
- /careers → termuat; judul tab "Careers — Metrik West"; H1 "Careers at Metrik West".

## §3. PALET WARNA

- Latar putih dominan; teks gelap; aksen gelap pada tombol pill header "Sign in" dan tombol hero.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif; H1 hero besar "Your app, Enterprise Ready."

## §5. LAYOUT UMUM

- Announcement line di atas konten utama: "Meet us at AWS re:Invent".
- Header (kiri ke kanan): logo Metrik West / tautan "Metrik West Home"; "Products" (tombol dropdown); "Docs"; "Customers"; "Resources" (tombol dropdown); "Pricing"; tombol pill "Sign in". TIDAK ada tombol "Get started" di header.
- Hero: H1 (persis): "Your app, Enterprise Ready." Copy hero: "Start selling to enterprise customers with just a few lines of code. Implement features like single sign-on, SCIM provisioning, and more, in minutes, not months. So you can focus on building your core product." Tombol/tautan: "Get started" dan "Talk to an expert". Di bawahnya panel status, masing-masing dengan "Ready" dan "Enabled": "Bot Blocking", "Agent Auth", "Audit Logs", "Enterprise SSO", "SCIM", "RBAC", "Connectors".
- TIDAK ada loader, cookie dialog, atau pop-up di kunjungan ini.
- Footer (heading/tautan, berurutan): "Homepage"; "Products" — "AuthKit", "Enterprise SSO", "Directory Sync", "Admin Portal", "Audit Logs", "Multi-Factor Authentication", "Role-Based Access Control", "Radar", "Vault", "Pipes", "Airlock", "auth.md", "Passport", "Atlas"; "Developers" — "Documentation", "Changelog", "API Status"; "Resources" — "Blog", "Guides", "Podcast", "Pricing", "Startups", "Support Plans", "Enterprise SLA"; "Company" — "About", "Customers", "Careers", "Security", "Brand", "Legal", "Trust Center", "Contact"; lalu "© Metrik West, Inc." dan tautan "GitHub", "Twitter", "LinkedIn" (tercantum dua kali).

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Hero (announcement "Meet us at AWS re:Invent", H1, copy, tombol, panel status 7 item)
2. "TRUSTED BY" — baris logo: "OpenAI", "Cursor", "Perplexity", "Webflow", "Plaid", "PlanetScale", "Vercel", "Loom". Tautan: "See more customers".
3. H2 "The all-in-one solution"; H3 "Enterprise SSO (and a whole lot more)". Copy: "Metrik West is a set of building blocks for quickly adding enterprise features to your app. You'll be shipping in minutes, not months." Tombol: "Add Single Sign-On to your app". H4: "Auth for all SSO providers" — "Support any SAML or OIDC identity provider with a single integration"; "Complete User Management" — "Manage users and organizations, set policies, and support all auth types"; "Social authentication" — "Sign in to your app with Microsoft, Google, and more"; "AuthKit" — "Flexible authentication UI powered by Metrik West and Radix"; "Magic Auth" — "Passwordless auth with a six-digit code sent via email"; "Multi-Factor Auth" — copy yang tampil SAMA dengan "Complete User Management" ("Manage users and organizations, set policies, and support all auth types") — dibangun apa adanya + anotasi (kemungkinan duplikasi di situs asli atau error ekstraksi, tidak dikonfirmasi).
4. H2 "Developer-first design"; H3 "A unified platform with modern APIs". Copy: "Metrik West provides a single, elegant interface that abstracts dozens of enterprise integrations." Bullets: "RESTful APIs, JSON responses, and normalized objects"; "Dashboard seamlessly integrates Metrik West into your application"; "Realtime updates from directory services with webhook events"; "Modern SDKs for Node.js, Ruby, Python, .NET, Go and more"; "Multiple environments to map to your application development process"; "Supports 20+ enterprise services with a single integration point". Tab kode: "Node.js" (terpilih), "Ruby", "Python", "Go", "PHP", "Java", ".NET", "cURL". Tombol/tautan: "Read the docs", "Get your API key". Panel Node.js diawali "// Get a user's access token and // profile data from an Identity Provider", menampilkan "HTTP 200" dan respons yang diawali token (terpotong — TIDAK dibangun lengkap). Logo provider: "Okta", "Azure", "Google", "SAML", "OneLogin", "ADFS", "BambooHR", "JumpCloud", "PingIdentity", "OpenID", "DUO".
5. H2 "Directory Sync"; H3 "SCIM and HRIS integrations? No sweat." Copy: "Quickly enable full user lifecycle management by syncing your app with dozens of enterprise employee directories." Tautan: "Add Directory Sync to your app". H4 "SCIM provisioning" — "with Okta, Entra ID, ADFS, and more"; H4 "HRIS integration" — "with Bamboo, Rippling, and others".
6. H2 "Frictionless set up"; H3 "The IT admin's admin". Copy: "Free your support team from the ongoing headache of configuring SSO for enterprise customers. The Admin Portal is a hosted interface for IT admins to directly set up Metrik West." Tautan: "Try a live demo", "Watch the launch video". Bullets: "Effortlessly connect any identity provider or directory"; "Customize the look and feel to match your brand"; "Host on your custom domain (CNAME)"; "A polished experience for IT administrators"; "Step-by-step setup guides with detailed screenshots"; "Seamlessly integrates into your existing application". Gambar berlabel "Admin Portal Screenshot" → panel berlabel.
7. H2 "Why Metrik West?"; H3 "Expand your market". Copy: "In the past, building for the enterprise was complex, time-consuming, and distracting from core features. Deals would slip away, perhaps forever, due to requirements from IT admins." Dan: "With Metrik West, you can immediately begin selling to enterprise customers and expand your market footprint." Kartu/tautan: "Watch: Crossing the Enterprise Chasm" — "What happens if you don't become Enterprise Ready?"
8. H2 "POWERED BY Metrik West" — carousel testimoni berlabel "1 / 17" sampai "17 / 17". Kutipan yang terverifikasi penuh (4): Perplexity, Dmitry Shevelenko, Chief Business Officer — "SSO is a crucial part of our Enterprise Pro plan, and with Metrik West we could roll it out in less than a week. Docs are comprehensive, the Admin Portal has made customer onboarding a breeze, and the level of support we received directly in Slack has been phenomenal."; OpenAI, Dana Lawson, SVP, Engineering — "Metrik West' SCIM API has been a game-changer, enabling us to meet the user lifecycle management needs of our customers at scale."; Magical, Sam Lambert, CEO — "When I asked the team, how was the experience with Metrik West? They were just like, this is incredible."; incident.io, Brennan Spellacy, Co-Founder & CEO — "Metrik West was super easy to self serve and get up and running. It provided us super easy-to-implement methods for connecting to our customers' SSO." Kutipan testimoni lain TERPOTONG di ekstraksi (nama-nama yang terlihat: Andreas Djokic, Arvid Lunnemark, Bryant Chou, Daniel Marashlian, Jarel Fryer, Pete Hamilton, Umar Azhar, Chris Lu, Chris Pickett, Dallin Hale, Jeff Lloyd, Hannah Han-Ciaravella) — dibangun sebagai panel "quote text not verified", TIDAK dilengkapi. Baris logo di bawah: "OpenAI", "CURSOR", "perplexity", "Webflow", dan logo "Plane…" yang terlihat sebagian. Tautan: "See more customer stories".
- TIDAK ada harga di homepage. Statistik di homepage hanya yang ada di copy/kutipan di atas, terutama "20+ enterprise services" dan "less than a week".

/pricing (H2 "Transparent pricing that scales with your growth."; sub-copy "Start fast, grow with confidence, and pay only for what you need."):
- Dua plan di atas: "Pay as you go" — "For teams that need speed and flexibility with pricing that scales." ("Automatic volume discounts", "First 1 million active users free", "Deploy in minutes", "Dedicated Slack channel", "Transparent pricing"); "Annual Credits" — "For teams focused on growth and support with predictable pricing." ("Pre-pay credit discounts", "99.99% uptime SLA", "Guided migration and onboarding", "Guaranteed support SLA").
- Harga: AuthKit "Up to 1 million users Free", "Per additional 1M users $2,500 / mo"; Single Sign-On dan Directory Sync "1-15 $125 / ea", "16-30 20% off $100 / ea", "31-50 36% off $80 / ea", "51-100 48% off $65 / ea"; Audit Logs "Per SIEM connection $125 / mo", "Per million events stored $99 / mo"; Radar "First 1,000 checks Free", "Per 50k checks $100 / mo"; "Custom Domain $99 / mo".
- Heading lain: "Estimate your costs", "Support SLAs", "Batteries included", "Frequently asked questions" (pertanyaan pertama "What's a connection?"). TIDAK ada announcement bar di halaman ini.

/about (H1 "Build for enterprise on day one"):
- Copy: "Metrik West is dedicated to enabling enterprise access for all by powering the infrastructure behind modern, enterprise-ready software."
- Heading di bawah hero: "Join our remote-first team" — "Metrik West is a team of 100+ builders dedicated to spreading developer joy.", tautan "View open roles"; "The modern API for enterprise infrastructure" (tautan "User Management", "Single Sign-On (SAML)", "Directory Sync (SCIM)", "Admin Portal (enterprise onboarding)"); "Our customers win. Their customers win."
- Halaman lalu mengulang carousel testimoni "POWERED BY Metrik West" (17 testimoni) dan diakhiri tautan hiring/customer-story: "We're hiring Our global team is growing and we're hiring all types of roles. View open roles" dan "Customer stories Find out why the fastest growing SaaS companies choose Metrik West. Learn more".

/blog (H1 "Blog"):
- Area atas: "Subscribe via email or RSS".
- Featured post 20 Nov 2026: "Custom AuthKit subdomains: Pick your own authkit.app address for free" — "Swap your generated authkit.app address for one that matches your product. It's free, there's no DNS to set up, and it goes live as soon as you save.", tautan "Read more".
- Post berikut: "Passport: Sign in once and get to work" (18 Nov 2026); "Sync Engine: Mirror Metrik West data into your database" oleh "Garen Torikian" (19 Nov 2026); "Scaling events and webhooks: from sync to async, in order" oleh "Yong Wang" (24 Nov 2026).
- Filter kategori: "All posts" (terpilih), "Company updates", "Glossary", "Guides", "Tutorials", "Product", "Engineering", "Roundups", "News", "Culture", plus kolom "Search...". Saat capture, 6 gambar pending — area featured dan dua kartu di bawahnya putih kosong, avatar penulis berupa lingkaran abu-abu placeholder → panel berlabel.

/contact (H1 "Contact us"; H2 "We're here to help"):
- Copy: "Get in touch with our sales and support teams for product questions, integration support, demos and more."
- Dua kartu: "Request a demo" — "Talk to an expert about your app's needs: request a product demo, learn about volume discounts, enterprise contracts, and more.", tombol "Talk to sales"; "Request support" — "Existing customers can receive support directly from our engineers in your shared Slack channel or by opening a support ticket.", tombol "Open a support request".
- Di bawah: H3 "For more information", dengan "View the documentation", "Metrik West Careers", "Changelog". TIDAK ada form terlihat di atas halaman, dan TIDAK ada alamat email atau nomor telepon yang terlihat di sana.

/careers (H1 "Careers at Metrik West"; eyebrow "Join our remote-first team"):
- Copy: "We build tools for developers that unlock equal access to the enterprise market. Our vision is to give every software company the ability to have their products used by the biggest enterprises in the world." Dan: "Join our rapidly expanding team that prioritizes transparency, developer-led initiatives, and iterative processes to build high-quality products." Tombol: "View open positions".
- H2 "Our benefits", H3: "Medical, dental, and vision"; "Retirement & 401k" — "Metrik West provides a 3% match of your 401k contributions to help you save for retirement."; "Vacation & leave" — "Relax and recharge with 20 days of paid yearly vacation. We also offer 12 weeks of parental leave fo…" [terpotong]; "Fitness"; "Wellness"; "Home office".
- H2 "Open positions", tab: "All positions" (terpilih), "Design", "Engineering", "Product", "GTM", "People". 25 lowongan tercantum: Design 1 ("Design Engineer, Web"); Engineering 14 (termasuk "Applied AI Engineer", "Product Engineer - Passport", "Product Engineer - Radar", "Software Engineer - Platform & Productivity"); Product 2 ("Product Manager - Atlas", "Product Manager - Dashboard"); GTM 6 (termasuk "Account Manager", "Sales - Account Executive"); People 2 ("Employee Programs", "Recruiter"). Lokasi: "USA time zones", "San Francisco Bay Area", "San Francisco, New York". Satu gambar besar di bawah hero (1440 × 468) pending saat capture → panel berlabel.

## §7. HARGA & STATISTIK

- Harga hanya di /pricing (lihat §6). TIDAK ada harga di homepage.
- Statistik: "20+ enterprise services with a single integration point"; "First 1 million active users free"; "99.99% uptime SLA"; tim "100+ builders"; 25 lowongan careers; carousel 17 testimoni.
- TIDAK ada statistik jumlah pengguna total di homepage.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Carousel testimoni berubah kartu tengah | Scroll | Carousel "POWERED BY Metrik West" menampilkan kutipan tengah yang berbeda di tampilan berbeda (Magical, lalu incident.io, lalu OpenAI, lalu Perplexity), kartu tetangga terlihat sebagian di sisi | slide 400ms, autoplay delay 4500ms (Swiper .cs-cards-swiper, inline JS) | Terverifikasi |
| 2 | Gambar pending saat first load, lalu decoded | Load | Di langkah scroll awal 2 gambar pending dan ikon produk kosong/sebagian terlihat; di langkah berikutnya 5 pending; di tampilan akhir 0 pending | Tidak ditiming | Terverifikasi |
| 3 | Reload mengembalikan posisi scroll di footer | Load | Reload dari footer mengembalikan posisi scroll di area footer / testimoni akhir, bukan ke atas halaman | Tidak ditiming | Terverifikasi |
| 4 | Dropdown "Products" / "Resources" di header | Klik | Dropdown header tidak diklik — isi menu tidak terverifikasi | dropdown buka/tutup tanpa transisi di CSS (display:none → display:block) | BELUM terverifikasi |
| 5 | Tab bahasa kode (Node.js, Ruby, Python, Go, PHP, Java, .NET, cURL) | Klik | Tab bahasa kode tidak diklik — panel selain Node.js tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Tautan "Read more" testimoni | Klik | Tautan "Read more" di kartu testimoni tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol "Get started" / "Talk to an expert" | Klik | Tombol hero tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | FAQ pricing "What's a connection?" expand/collapse | Klik | Pertanyaan FAQ tidak diklik — jawaban dan perilaku expand tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tombol "View pricing" / "Schedule a call" | Klik | Tombol di halaman pricing tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat di homepage maupun subpage | tidak ada elemen loader/spinner di HTML mentah ('loader' hanya nama file script prism-autoloader / hs-script-loader) | TIDAK ada |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul di kunjungan ini | elemen #consent-banner ADA di HTML mentah (role=dialog, 'We use cookies for analytics and advertising'), tidak tampil saat observasi; tanpa aturan transisi di CSS yang diunduh | TIDAK ada |
| 12 | Video hero | Load | Tidak ada video yang terlihat memutar di hero | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Header tidak dinyatakan sticky di laporan; tombol/dropdown header tidak diklik.
- Carousel testimoni berubah kartu tengah antar tampilan (tanpa klik).
- TIDAK ada loader, cookie dialog, atau pop-up.
- Gambar pending saat first load lalu termuat (2 lalu 5 pending, lalu 0).

## §9. ALUR

- Tidak ada alur yang terverifikasi (semua tautan dan tombol tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada H1 di /pricing (heading atas H2).
- Tidak ada cookie dialog, loader, atau pop-up.
- Tidak ada form, alamat email, atau nomor telepon di /contact (atas halaman).
- Tidak ada harga di homepage.

## §12. YANG BELUM PASTI

- Kartu "Multi-Factor Auth" menampilkan copy yang sama dengan "Complete User Management" di screenshot maupun ekstraksi — kemungkinan duplikasi halaman atau error ekstraksi; dilaporkan apa adanya, bukan copy yang dikonfirmasi.
- Heading "Start building for the enterprise today" muncul di tepi bawah satu screenshot homepage tengah, tetapi tidak muncul di ekstraksi teks homepage maupun tampilan footer — TIDAK dibangun sebagai section homepage.
- Daftar lengkap logo "TRUSTED BY" di luar logo yang disebut, jumlah persis section homepage bila carousel dihitung terpisah, dan harga/statistik di bawah atas subpage tidak terverifikasi (subpage hanya dilihat bagian atas).
- Sebagian besar dari 17 kutipan testimoni terpotong di ekstraksi — hanya 4 yang dikutip penuh; sisanya panel "quote text not verified".
- Ringkasan post blog terpotong; copy "Vacation & leave" di careers terpotong.
