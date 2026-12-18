# Spesifikasi Replika — Northstack West (#91)

- **URL:** https://northstackwest.example
- **JENIS SITUS:** Company profile / landing page + multi-halaman (design tool SaaS, aplikasi Mac native)
- **Tanggal observasi:** 26 Nov 2026 (observasi live Agot; desktop, viewport 1919×998; 07:20–07:25 UTC)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 19 (`inspeksi-visual-batch19-2026-11-26.md`), bagian Northstack West. Tidak ada pembukaan situs asli, tidak ada fetch web, tidak ada karangan. Yang tidak terverifikasi ditulis "tidak tercatat".

## 1. IDENTITAS

- **Nama situs:** Northstack West
- **URL:** https://northstackwest.example
- **Judul homepage:** "Northstack West · Design, prototype, collaborate and handoff"
- **JENIS SITUS:** Company profile / landing page + multi-halaman — design tool SaaS (aplikasi Mac native untuk desain, prototipe, kolaborasi, dan handoff)
- **Tanggal observasi:** 26 Nov 2026
- **Sifat konten:** statis sebagian besar; tidak ada harga live, stok, atau feed dinamis yang teramati. Bahasa: Inggris. Mode gelap/terang: tidak tercatat.
- **Harga:** tulis "$" saja, tanpa kode ISO — tidak ada kode mata uang yang dinyatakan di situs. JANGAN tulis "USD" di build mana pun. "$80,399" di ilustrasi "Flexible foundations" adalah nilai mock-up, bukan harga — beri label mock-up.

## 2. PETA SITUS

Situs BANYAK HALAMAN.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://northstackwest.example | logo / home |
| Pricing | https://northstackwest.example | header "Pricing", footer "Pricing" |
| About Us | https://northstackwest.example | footer "About Us" |
| Blog | https://northstackwest.example | footer "Blog" |
| Contact Customer Support | https://northstackwest.example | footer "Contact Us" |
| Careers | https://northstackwest.example | footer "Careers" |
| Design | https://northstackwest.example | footer "Design" |
| Collaboration | https://northstackwest.example | footer "Collaboration" |
| Prototyping | https://northstackwest.example | footer "Prototyping" |
| Developer Handoff | https://northstackwest.example | footer "Developer Handoff" |
| AI | https://northstackwest.example | footer "AI" |
| All Features | https://northstackwest.example | footer "All Features" |
| 404 (Page not found) | dipakai untuk /about dan /contact | URL langsung (bukan redirect) |

- **ANOMALI URL:** https://northstackwest.example mengembalikan halaman 404 situs ("Page not found · Northstack West") — TIDAK redirect ke /about-us/. https://northstackwest.example mengembalikan template 404 yang sama — TIDAK redirect ke /support/contact/. /blog dan /careers dimuat langsung tanpa redirect yang teramati.
- **Halaman yang direplika:** index (homepage), pricing, about-us, blog, contact (di /support/contact/), careers, design, collaborate, prototype, handoff, ai, features, not-found.
- **Halaman yang tidak dibuka / tidak terverifikasi:** Changelog, Roadmap, Design Resources, Plugins & Integrations, Framewise to Northstack West, Free for Education, Help Center, Documentation, Request a Feature, Community Chatcord, Developer Platform, Service Status, Manage License, Partners, Security, Privacy Policy, Terms & Policies, View & Mirror on iOS, Beta, halaman changelog, roadmap, help-centre, dokumentasi, dan komunitas individual, artikel blog di luar halaman 1, halaman blog 2–32. Halaman-halaman itu hanya dicatat namanya/URL-nya dari footer; isinya tidak tercatat. Di replika, tautan ke halaman yang tidak dibuka menjadi link berlabel "#" atau halaman placeholder jujur (lihat §8).
- **Halaman di balik login / paywall:** "Sign In", "Get started", download, "Start your 30-day free trial", "Let's talk" — apa pun di baliknya tidak tercatat; di replika sebagai tautan "#" / tombol berlabel.

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | latar utama semua halaman |
| Hitam / teks utama | #111111 | teks utama, judul |
| Abu-abu teks sekunder | #6B7280 | teks sekunder, label, meta |
| Abu-abu muda (panel) | #F5F5F7 | panel, kartu, latar section selang-seling |
| Abu-abu garis | #E5E5E5 | garis pemisah, border kartu/panel |
| Kuning / oranye Northstack West (aksen) | #F7B500 | aksen merek Northstack West (perkiraan visual) |
| Hitam (tombol gelap) | #1A1A1A | tombol gelap |

- Tema keseluruhan: putih/terang, teks hitam, aksen kuning khas Northstack West.
- Warna aksen persis tidak tercatat — perkiraan visual dari tampilan.

## 4. TIPOGRAFI

- Font display: sans-serif grotesque, berat medium–bold (teramati), judul besar rata kiri.
- Font isi: sans-serif, berat regular, ukuran relatif sedang.
- Font mono/label: tidak tercatat.
- Alignment: judul dan teks isi umumnya rata kiri; CTA penutup rata tengah (tidak tercatat persis — tulis apa adanya sesuai build).
- Jangan menebak berat font — catat yang teramati; berat persis tidak tercatat.

## 5. LAYOUT UMUM

- Container dengan lebar maksimum (tidak tercatat persis); padding sisi; jarak antar-section longgar.
- Radius sudut: kecil–sedang pada kartu dan tombol (tidak tercatat persis).
- Garis pemisah tipis antar-section tertentu.
- Header satu baris; footer multi-kolom dengan grup link.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (index.html)
1. Announcement bar: "New in Northstack West: Component variants, sections, and more." + "Learn more"
2. Header/nav: "Product", "Explore", "Pricing", "Support", "Sign In", "Get started"
3. Hero: H1 "An old-school design tool with new-school ideas"; tombol "Get started" dan "How can I check the app?"; visual hero screenshot aplikasi Mac dengan kartu "New in Northstack West" yang berputar
4. Northstack West MCP Server / AI — "Meet the Northstack West MCP Server", "AI is included. No fees. No tokens. No tiers.", "Try it now"
5. "Design in macOS, not your browser" — "See how it works"
6. "Flexible foundations" — "Try it now" (ilustrasi menampilkan "$80,399" sebagai nilai mock-up, bukan harga)
7. "Make it your own" — "Explore features"
8. "A place for everyone" (kolaborasi) — "See how it works"
9. "Handoff, for free" — "See how it works"
10. "Why people pick Northstack West" — carousel testimoni (kontrol "Scroll left" / "Scroll right")
11. "Designed to be safe and secure"
12. "Get feedback on every version"
13. "Learn from experts and fellow designers" — kartu blog, "See all posts"
14. "Northstack West on iPhone and iPad" — "View & Mirror on iOS", "Learn more"
15. "What people say about us" — strip logo + kutipan
16. CTA penutup: "Join millions of people who use Northstack West" — "Get started", "Download Northstack West for Mac", "Mac only"
17. Footer (lihat §7.1)

### 6.2 Pricing (pricing.html)
1. Header/nav (sama seperti homepage)
2. H1 "Pricing for individuals, teams & agencies"; subtext "Start your 30-day free trial and design like a human."
3. Toggle "Yearly" / "Monthly" (Yearly terpilih saat load)
4. Kartu plan: Standard, Professional, Enterprise, Private Cloud
5. Tabel "Compare all features"
6. "Northstack West is free for education — Apply now", "Need to buy Northstack West via third party? — View our partners directory"
7. FAQ (termasuk "Why is there no free plan?" — dibuka live)
8. Disclaimer harga
9. Footer

### 6.3 About Us (about-us.html)
1. Header/nav
2. H1 "What makes us different"
3. Tujuh pernyataan bernomor (1)–(7)
4. Section pers: "Need images or press info? — Get in touch with hello@northstackwest.example", pemilih media-kit (Complete / Logo and guidelines / Icons / Screenshots) dan "Download"
5. Footer

### 6.4 Blog (blog.html)
1. Header/nav
2. H1 "Blog"; "Thoughts, features and news from the Northstack West team."
3. Kategori: All, Learn Design, Inside Northstack West, Latest Features, #MadeWithNorthstack; tombol "Search blog"; link "RSS feed"
4. Daftar 10 artikel halaman 1
5. Pagination "1, 2, 3, 4, 5 … 32, Next"
6. Section "Changelog"
7. Footer

### 6.5 Contact (support/contact/index.html)
1. Header/nav
2. H1 "Contact Customer Support"; heading support "We're here to help"
3. Form kontak (lihat §7.5)
4. "Sign in to get priority support — Sign In"; "or you can email us at hello@northstackwest.example"
5. Footer

### 6.6 Careers (careers.html)
1. Header/nav
2. H1 "Careers"
3. "The best ideas can come from anywhere."
4. Benefit (8 item)
5. Proses hiring (4 langkah)
6. Posisi terbuka: satu listing "Open application — Any team — Full time — European Union / United States"
7. Footer

### 6.7 Design (design.html)
1. Header/nav
2. H1 "An old-school design tool with new-school ideas"
3. "Made for Mac", "Variable Font Options" (Weight 400, Slant 9), "Flexible foundations", "Make it your own", "Designed to be safe and secure"
4. Footer

### 6.8 Collaboration (collaborate.html)
1. Header/nav
2. H1 "One place to design, share, and collaborate"
3. "A place for everyone", "Get feedback on every version", "A home for everything"
4. Footer

### 6.9 Prototyping (prototype.html)
1. Header/nav
2. H1 "Build great prototypes. Share them anywhere"
3. Iframe prototipe tertanam ("Try an embedded Northstack West prototype") — panel berlabel di replika, tidak diputar
4. Footer

### 6.10 Developer Handoff (handoff.html)
1. Header/nav
2. H1 "Work with developers for free in any browser"
3. "Inspect anything", "Developer Handoff", "Share your work for free"
4. Footer

### 6.11 AI (ai.html)
1. Header/nav
2. H1 "Your designs with your AI"
3. "Work with your favorite AI apps and agents", "Free and unlimited", "No tokens. No tiers. No extra cost.", "Your designs stay yours", "Try it now", "Docs" / "Learn more"
4. Footer

### 6.12 All Features (features.html)
1. Header/nav
2. H1 "All. The. Features."
3. Daftar berkelompok: Apps; "Design with ease" (Shapes, Text, Color, Style, Images); "Boost your workflow" (Layout, Advanced editing, Design systems & components); "Stop, collaborate and listen" (Prototype, Collaborate, Export); "Make it yours" (Customize, Extend); "Take designs further" (Web app, iPhone & iPad, Plugins, Northstack West MCP Server)
4. Footer

### 6.13 404 (not-found.html)
1. Header/nav
2. H1 "This page doesn't exist."; "You can check out your options below… or just play with this font's options."
3. Tombol "Home" / "Get Support"
4. "Variable Font Options" (nilai Weight/Slant berbeda per load — lihat §12)
5. Footer

## 7. PER SECTION

### 7.1 Footer (semua halaman)
- Newsletter: "Never miss an update" ("Get all the latest news, blog posts and product updates from Northstack West, delivered directly to your inbox"), field Email, "Sign up" (disabled), checkbox "I agree to receive marketing emails from Northstack West" (tidak diisi).
- Grup link Product: Changelog, Design, Collaboration, Prototyping, Developer Handoff, AI, All Features, View & Mirror on iOS, Beta.
- Grup link Explore: Pricing, Roadmap, Blog, Design Resources, Plugins & Integrations, Framewise to Northstack West, Free for Education.
- Grup link Support: Help Center, Documentation, Request a Feature, Community Chatcord, Developer Platform, Service Status, Manage License, Contact Us.
- Grup link Company: About Us, Careers, Partners, Security, Privacy Policy, Terms & Policies.
- Link sosial: X, Skyfeed, Photogram, VidTube, Tootnet, Chatcord.
- Copyright (verbatim): "© 2026 Northstack West B.V."
- Tidak ada alamat pos atau nomor telepon yang ditampilkan di footer.

### 7.2 Homepage — detail teks
- Announcement bar (verbatim): "New in Northstack West: Component variants, sections, and more." + "Learn more".
- Hero H1 (verbatim): "An old-school design tool with new-school ideas".
- Subtext hero (ringkasan): Northstack West digambarkan sebagai aplikasi Mac native yang cepat untuk mendesain, membuat prototipe, berkolaborasi, dan handoff, bebas dari tab browser dan "vibe coding".
- Tombol hero: "Get started" dan "How can I check the app?".
- Visual hero: screenshot aplikasi Mac dengan kartu "New in Northstack West" yang berputar (kartu yang teramati antara lain "Dr. Jenna Wuest", lalu grid component-variants).
- Section AI: "Meet the Northstack West MCP Server", "AI is included. No fees. No tokens. No tiers.", "Try it now".
- "Flexible foundations" — ilustrasi menampilkan "$80,399" sebagai nilai mock-up, BUKAN harga (beri label mock-up di replika).
- Testimoni "Why people pick Northstack West": kutipan mis. "Lachlan Kerr", "Ben Crofton", "Cynthia Savard"; kontrol "Scroll left" / "Scroll right" (tidak diklik).
- "What people say about us": strip logo (Bullseye Mart, Tick Heure, Meridian Motors, Facemark, Lenmark, Hatch & Hatch Wellness, Portner, lalu Motomax, H&K Apparel, Harbor City Nines, Logicraft, Ambrose & Finch, Royce-Rolland, Cathay Sky) plus kutipan dari "Jon Maeder", "Kris Doe", "Chris Coyle", "Pieter Ommen", "Chris Messner", "Tara Huntley", "Khai Vinter".
- CTA penutup (verbatim): "Join millions of people who use Northstack West" — "Get started", "Download Northstack West for Mac", "Mac only".
- Foto asli diganti panel placeholder berlabel di replika.

### 7.3 Pricing — detail harga (tulis "$" saja, tanpa kode ISO)
- Judul halaman: "Pricing for individuals, teams & agencies · Northstack West".
- H1: "Pricing for individuals, teams & agencies"; subtext: "Start your 30-day free trial and design like a human."
- Toggle (verbatim): "Yearly" / "Monthly" (Yearly terpilih saat load).
- Yearly (billed yearly):
  - Standard — "$12 Monthly / per Editor", "billed yearly", "Start your 30-day free trial"
  - Professional — "$24 Monthly / per Editor", "billed yearly", "Start your 30-day free trial"
  - Enterprise — "$44 Monthly / per Editor", "billed yearly", "Let's talk"
  - Private Cloud — "Contact for pricing", "Let's talk" (tidak ada jumlah)
- Tampilan Monthly (setelah toggle diganti):
  - Standard — "$14 Monthly / per Editor"
  - Professional — "$24 Monthly / per Editor", masih berlabel "billed yearly"
  - Enterprise — "$44 Monthly / per Editor", masih berlabel "billed yearly"
  - Tabel "Compare all features" tetap menampilkan "$12", "$24", "$44", "billed yearly" di tampilan ini.
  - ANOMALI: di tampilan Monthly, Professional dan Enterprise tetap berlabel "billed yearly" dan tabel perbandingan tetap menampilkan harga yearly — tulis apa adanya.
- Ringkasan plan:
  - Standard: aplikasi macOS, design & prototype, Components, Libraries, AI assistant, Projects, Guest Accounts, Viewers, Comments.
  - Professional menambah: Shared Libraries, Workspace Templates, Multi-project collections, Version history (2 years), SSO/SAML, SCIM, Custom roles & permissions, Multiple Editors, View-only Editors, Viewers, Guest Editors.
  - Enterprise menambah: Multi-workspaces, Version history (Unlimited), Custom data retention, Onboarding & training, Service level agreement (SLA), Dedicated Account Manager.
  - Private Cloud menambah: "On-premises cloud hosting", "Dedicated servers", "Custom security review", "Custom contract".
- Tabel perbandingan juga menampilkan "$99 per Editor" di baris "Additional Editors" dan "Legacy Licenses" (alokasi kolom plan yang persis tidak terbaca jelas di tampilan, jadi tidak dikaitkan ke plan di sini).
- Free plan/trial: tidak ada plan yang sepenuhnya gratis. Trial gratis 30 hari.
- FAQ "Why is there no free plan?" (dibuka live) menyatakan dalam ringkasan: Viewers tanpa batas gratis, pelajar/guru mendapat Workspace gratis dengan 1 Editor seat dan institusi Workspace gratis dengan beberapa seat, "we have no plans to offer an entirely free plan", dan "we've been profitable since day one … for more than 10 years".
- Juga: "Northstack West is free for education — Apply now", "Need to buy Northstack West via third party? — View our partners directory".
- Disclaimer (verbatim, ringkasan): harga yang ditampilkan untuk pembelian langsung di northstackwest.example, harga di platform lain bisa berbeda; "A one-time setup fee applies for Private Cloud plans" (jumlah tidak disebutkan); "Additional charges may apply for custom requirements."

### 7.4 About Us — detail
- Judul: "About Northstack West · What makes us different"; H1: "What makes us different".
- Tujuh pernyataan bernomor:
  1. "We're independent."
  2. "We're not an ad company."
  3. "We respect the privacy of your designs."
  4. "We don't set cookies to track you."
  5. "We don't train on your designs."
  6. "We care about native."
  7. "We stay close to our community."
- Section pers: "Need images or press info? — Get in touch with hello@northstackwest.example", pemilih media-kit (Complete / Logo and guidelines / Icons / Screenshots) dan "Download" (tidak diklik/diunduh).
- Tidak ada angka uang yang ditampilkan di halaman ini.

### 7.5 Blog — detail
- Judul: "Northstack West Blog · Latest Posts & Updates"; H1: "Blog"; "Thoughts, features and news from the Northstack West team."
- Kategori: All, Learn Design, Inside Northstack West, Latest Features, #MadeWithNorthstack; tombol "Search blog"; link "RSS feed" (tidak dipakai).
- Halaman 1 mencantumkan 10 artikel:
  1. "Northstack West on Mac at Work — 26 Aug"
  2. "What's New in Northstack West — 20 Feb"
  3. "Introducing Component Variants — 05 Feb"
  4. "Building the World's Best Mobile Design Tool — 15 Jan"
  5. "Say hello to the new Northstack West Web app — 16 Dec 2025"
  6. "How to design a book in Northstack West — 12 Dec 2025"
  7. "Meet the new Northstack West Web app — 05 Nov 2025"
  8. "Everything new in Northstack West's Ghent release — 30 Oct 2025"
  9. "How to prototype multi-step forms — 09 Oct 2025"
  10. "Northstack West's AI-first roadmap — 26 Sep 2025"
- Pagination: "1, 2, 3, 4, 5 … 32, Next".
- Section "Changelog" mencantumkan: "Ghent (2026.4)", "Web app — Grid size", "Florence (2026.3)".
- Tidak ada angka uang yang ditampilkan.

### 7.6 Contact — detail
- Judul: "Contact Customer Support · Northstack West"; H1: "Contact Customer Support".
- Heading support: "We're here to help".
- Form ADA dan TIDAK diisi atau dikirim: field "Email address", "Topic" (dropdown berisi: Billing question, Account / Workspace Access, Feature Request, Bug Report, Purchase or Renewal Question, Pricing Question, Northstack West for Education, Northstack West Private Cloud, General Question, Refund Request, Data Request, Other), "Workspace URL or license key" (opsional), "Your request" (textbox), "Attachments" (tombol "Add a file or drop files here", "Maximum 50 MB per file"), checkbox "I agree to the Terms of Service and Privacy Policy", tombol "Send".
- "Sign in to get priority support — Sign In"; "or you can email us at hello@northstackwest.example".

### 7.7 Careers — detail
- Judul: "Careers · Northstack West"; H1: "Careers".
- Ringkasan: tim yang sepenuhnya remote dan tersebar global; "The best ideas can come from anywhere."
- Benefit yang tercantum (8): "Generous annual leave" (30 days), "Remote-first working", "Generous learning budget", "Share options", "Healthcare", "Home office setup", "Yearly retreats", "Flexible working hours" — tidak ada gaji atau jumlah uang yang ditampilkan.
- Proses hiring (4 langkah): "Apply", "Interview", "Challenge", "Meet the team" ("You'll meet your team and a couple of other Northstackers"; "You'll never have more than 4 interviews with us").
- Posisi terbuka: persis satu listing — "Open application — Any team — Full time — European Union / United States". Tidak ada judul peran atau angka gaji yang ditampilkan.

### 7.8 Halaman produk / fitur — detail
- Design (https://northstackwest.example): judul "Design Tools for macOS – Made for Designers · Northstack West", H1 "An old-school design tool with new-school ideas"; termasuk "Made for Mac", "Variable Font Options" (Weight 400, Slant 9 — kontrol tidak diubah), "Flexible foundations", "Make it your own", "Designed to be safe and secure".
- Collaboration (https://northstackwest.example): judul "One place to design, share, and collaborate · Northstack West", H1 "One place to design, share, and collaborate"; "A place for everyone", "Get feedback on every version", "A home for everything".
- Prototyping (https://northstackwest.example): judul "Northstack West · Prototyping Tools for Everyone", H1 "Build great prototypes. Share them anywhere"; termasuk iframe prototipe tertanam ("Try an embedded Northstack West prototype") — tidak diputar/digunakan.
- Developer Handoff (https://northstackwest.example): judul "Northstack West · Developer Handoff Tools for Everyone", H1 "Work with developers for free in any browser"; "Inspect anything", "Developer Handoff", "Share your work for free". Gambar hero Handoff menampilkan "140" dan "574" sebagai panduan pengukuran di kanvas, bukan uang.
- AI (https://northstackwest.example): judul "AI for Designers — Northstack West MCP Server · Northstack West", H1 "Your designs with your AI"; "Work with your favorite AI apps and agents", "Free and unlimited", "No tokens. No tiers. No extra cost.", "Your designs stay yours", "Try it now", "Docs" / "Learn more".
- All Features (https://northstackwest.example): H1 "All. The. Features."; daftar berkelompok di bawah Apps, "Design with ease" (Shapes, Text, Color, Style, Images), "Boost your workflow" (Layout, Advanced editing, Design systems & components), "Stop, collaborate and listen" (Prototype, Collaborate, Export), "Make it yours" (Customize, Extend), "Take designs further" (Web app, iPhone & iPad, Plugins, Northstack West MCP Server).

### 7.9 Halaman 404 — detail
- Judul: "Page not found · Northstack West"; H1: "This page doesn't exist."; "You can check out your options below… or just play with this font's options."
- Tombol: "Home" / "Get Support".
- "Variable Font Options" menampilkan nilai Weight/Slant yang berbeda di setiap load (198/3 di /about, 794/9 di /contact) — nilai berbeda per load; ini tidak diukur sebagai animasi.
- URL yang mengembalikan 404: /about dan /contact (bukan redirect).

## 8. KOMPONEN & INTERAKSI

- Visual hero homepage berputar otomatis (kartu berubah antar tampilan tanpa reload); durasi tidak tercatat (lihat §8A baris 1).
- Strip logo homepage adalah marquee yang menggulir horizontal; durasi/kecepatan tidak tercatat (lihat §8A baris 2).
- Carousel testimoni homepage adalah baris kartu yang bisa di-scroll horizontal dengan kontrol "Scroll left" / "Scroll right"; gerakan otomatis tidak tercatat (lihat §8A baris 3 dan 8).
- Toggle Yearly/Monthly di Pricing mengganti harga yang ditampilkan; di tampilan Monthly, Professional dan Enterprise tetap berlabel "billed yearly" dan tabel perbandingan tetap menampilkan harga yearly — tulis apa adanya (lihat §8A baris 4).
- FAQ Pricing "Why is there no free plan?" dibuka live (accordion); jawaban FAQ lain tidak dibuka (lihat §8A baris 5).
- Pop-up "Thinking of switching tools?" (Framewise) muncul di Pricing dan beberapa halaman produk (Design, Collaborate, Prototype, Handoff, Features): heading "Thinking of switching tools?", teks "Let's talk about what you get moving from Framewise to Northstack West.", tombol "Find out more" dan "Dismiss" — keduanya tidak diklik. Pop-up tidak terlihat di tampilan homepage, About, Blog, Contact, Careers, atau halaman AI yang dibaca (lihat §8A baris 6).
- "Variable Font Options" di halaman 404 menampilkan nilai berbeda per load (198/3 vs 794/9); bukan animasi (lihat §8A baris 7).
- Iframe prototipe tertanam di halaman Prototyping tidak diputar/digunakan (lihat §8A baris 9).
- Filter kategori blog dan "Search blog" tidak diklik (lihat §8A baris 10).
- Form Contact dan form newsletter footer tidak diisi/dikirim; tombol "Sign up" newsletter disabled (lihat §8A baris 11).
- Link "Sign In", "Get started", download, "Start your 30-day free trial", "Let's talk": apa pun di baliknya tidak tercatat; replika sebagai tautan "#" / tombol berlabel.
- Link Changelog, Roadmap, Design Resources, Plugins & Integrations, Framewise to Northstack West, Free for Education, Help Center, Documentation, Request a Feature, Community Chatcord, Developer Platform, Service Status, Manage License, Partners, Security, Privacy Policy, Terms & Policies, View & Mirror on iOS, Beta: tidak dibuka; replika sebagai link berlabel "#".
- "Download" media-kit di About: tidak diklik/diunduh; replika sebagai tombol berlabel.
- Harga: tulis "$" saja. TIDAK ADA kode ISO di halaman mana pun.
- Loader: TIDAK terlihat — jangan buat preloader.
- Cookie banner: TIDAK ada — jangan buat.
- Video: TIDAK ada elemen `<video>` yang teramati — jangan buat tag video; video/audio sebagai panel berlabel.
- Tidak ada counter animasi atau efek kata berputar yang teramati.
- Efek hover, efek scroll, dan gerakan apa pun pada kontrol yang tidak diklik tidak tercatat — tidak diuji.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Visual hero homepage berputar otomatis (kartu "New in Northstack West" berubah, mis. "Dr. Jenna Wuest" lalu grid component-variants) | Otomatis, tanpa reload | Kartu visual hero berganti antar tampilan berurutan di tab yang sama | tidak tercatat | V |
| 2 | Marquee strip logo homepage menggulir horizontal | Otomatis saat load halaman | Set logo yang ditampilkan berubah seiring waktu; logo terpotong sebagian di tepi | 100s linear infinite (marquee — .customer-logos__marquee di CSS) | V |
| 3 | Carousel testimoni "Why people pick Northstack West" — baris kartu scroll horizontal dengan kontrol "Scroll left" / "Scroll right" | Scroll / klik kontrol | Baris kartu testimoni bisa di-scroll horizontal; kontrol tidak diklik saat observasi | tidak tercatat | V |
| 4 | Toggle Yearly / Monthly di Pricing mengganti harga yang ditampilkan | Klik toggle | Harga Standard berubah $12 ↔ $14; Professional dan Enterprise tetap $24 / $44; di tampilan Monthly keduanya tetap berlabel "billed yearly" dan tabel perbandingan tetap menampilkan harga yearly | tidak tercatat | V |
| 5 | FAQ Pricing "Why is there no free plan?" dibuka (accordion) | Klik pertanyaan FAQ | Jawaban FAQ terbuka dan menampilkan ringkasan isi (lihat §7.3) | tidak tercatat | V |
| 6 | Pop-up "Thinking of switching tools?" (Framewise) muncul di Pricing dan halaman produk (Design, Collaborate, Prototype, Handoff, Features) | Load halaman | Pop-up muncul kanan bawah dengan tombol "Find out more" dan "Dismiss"; keduanya tidak diklik; tujuan "Find out more" tidak tercatat | tidak tercatat | V |
| 7 | Nilai Variable Font di halaman 404 berbeda per load (Weight/Slant 198/3 di /about, 794/9 di /contact) | Load halaman | Nilai Weight/Slant yang ditampilkan berbeda di setiap load; ini bukan animasi | tidak tercatat | V |
| 8 | Carousel testimoni — gerakan otomatis | Otomatis | Gerakan otomatis tidak tercatat | tidak tercatat | B |
| 9 | Iframe prototipe tertanam di halaman Prototyping ("Try an embedded Northstack West prototype") | Load halaman / interaksi | Iframe prototipe tertanam; tidak diputar/digunakan saat observasi | tidak tercatat | B |
| 10 | Filter kategori blog (All / Learn Design / Inside Northstack West / Latest Features / #MadeWithNorthstack) dan "Search blog" | Klik filter / tombol search | Hasil filter dan perilaku pencarian tidak tercatat; tidak diklik | tidak tercatat | B |
| 11 | Form Contact dan form newsletter footer — pengiriman | Isi form lalu klik "Send" / "Sign up" | Tidak diisi/dikirim saat observasi; tombol "Sign up" newsletter disabled | tidak tercatat | B |
| 12 | Efek hover / efek scroll pada kontrol yang tidak diklik | Hover / scroll | Tidak diuji saat observasi | tidak tercatat | B |
| 13 | Loader / preloader | Load halaman | Tidak ada layar loading yang teramati di halaman mana pun yang dibuka | tidak tercatat | X |
| 14 | Video autoplay / elemen `<video>` | Load halaman / klik play | Tidak ada elemen `<video>`, tombol play, autoplay, atau durasi yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |
| 15 | Cookie banner / modal consent | Load halaman | Tidak ada cookie banner dan tidak ada modal consent yang muncul di halaman mana pun yang dibuka; konsisten dengan pernyataan About "We don't set cookies to track you." | tidak tercatat | X |
| 16 | Counter animasi / kata berputar | Scroll / load halaman | Tidak ada animasi counter atau efek kata berputar yang teramati | tidak tercatat | X |

Terdokumentasi: 7 gerakan. Belum teramati: 9 gerakan/elemen.

## 9. ALUR

- **Jelajah situs:** header/footer → Homepage / Pricing / About Us / Blog / Contact / Careers / Design / Collaborate / Prototype / Handoff / AI / All Features / 404 untuk /about dan /contact.
- **Pricing toggle:** klik "Monthly" → harga Standard berubah $12 → $14; Professional dan Enterprise tetap $24 / $44 dengan label "billed yearly"; tabel perbandingan tetap menampilkan harga yearly. Klik "Yearly" kembali → harga yearly.
- **FAQ Pricing:** klik "Why is there no free plan?" → jawaban terbuka.
- **Pop-up Framewise:** muncul di Pricing dan halaman produk → klik "Dismiss" menutup (tidak diklik saat observasi; di replika tombol menutup pop-up), klik "Find out more" tujuan tidak tercatat.
- **Form Contact:** isi field → klik "Send" — tidak diisi/dikirim saat observasi; di replika tidak dikirim.
- **Form newsletter footer:** isi Email → klik "Sign up" (disabled) — tidak diisi saat observasi; di replika tidak dikirim.
- **Blog:** klik kategori → daftar berubah (tidak diklik saat observasi); klik "Search blog" → perilaku tidak tercatat.
- Tidak ada alur keranjang/checkout/pembelian.

## 10. RESPONSIF

- Observasi hanya desktop (viewport 1919×998). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build, bukan sebagai fakta teramati.

## 11. YANG TIDAK ADA

- Tidak ada loader/preloader.
- Tidak ada banner cookie/consent atau modal consent.
- Tidak ada elemen `<video>`, autoplay, atau tombol play.
- Tidak ada counter animasi atau efek kata berputar.
- Tidak ada free plan (hanya trial gratis 30 hari).
- Tidak ada alamat pos atau nomor telepon di footer.
- Tidak ada halaman About di /about atau Contact di /contact — keduanya 404, bukan redirect.
- Tidak ada gaji atau angka gaji di halaman Careers.
- Tidak ada harga di halaman About, Blog, Contact, Careers, Design, Collaborate, Prototype, Handoff, AI, Features — hanya kata "free" tanpa jumlah.

## 12. YANG BELUM PASTI

- **ANOMALI — /about dan /contact = 404:** https://northstackwest.example dan https://northstackwest.example mengembalikan halaman 404 situs, bukan redirect. About yang benar /about-us/, Contact yang benar /support/contact/.
- **ANOMALI — TIDAK ada cookie banner:** tidak ada cookie banner di halaman mana pun yang dibuka; konsisten dengan pernyataan About "We don't set cookies to track you."
- **ANOMALI — Pop-up "Thinking of switching tools?" (Framewise):** muncul di Pricing dan halaman produk (Design, Collaborate, Prototype, Handoff, Features); tidak terlihat di homepage, About, Blog, Contact, Careers, atau halaman AI yang dibaca. Tujuan tombol "Find out more" tidak tercatat (tidak diklik).
- **ANOMALI — Pricing Monthly:** di tampilan Monthly, Professional dan Enterprise tetap berlabel "billed yearly" dan tabel perbandingan tetap menampilkan harga yearly ($12, $24, $44, "billed yearly") — tulis apa adanya.
- **ANOMALI — "$99 per Editor":** baris "Additional Editors" dan "Legacy Licenses" di tabel perbandingan menampilkan "$99 per Editor"; alokasi kolom plan yang persis tidak terbaca jelas, jadi tidak dikaitkan ke plan.
- **ANOMALI — Trial gratis 30 hari, TIDAK ada free plan:** FAQ "Why is there no free plan?" menyatakan tidak ada rencana free plan.
- **ANOMALI — "$80,399":** nilai mock-up di ilustrasi "Flexible foundations", bukan harga — beri label mock-up.
- **ANOMALI — Nilai Variable Font di halaman 404 berbeda per load:** Weight/Slant 198/3 di /about, 794/9 di /contact.
- **ANOMALI — Hero visual berputar otomatis; marquee logo; carousel testimoni:** durasi/kecepatan tidak tercatat untuk ketiganya.
- Layout mobile/tablet.
- Apa pun di balik sign-in ("Sign In", "Get started", download, "Start your 30-day free trial", "Let's talk").
- Hasil alur "Get started" / download / trial apa pun.
- Jawaban FAQ selain "Why is there no free plan?".
- Artikel blog di luar daftar halaman 1 dan halaman blog 2–32.
- Halaman changelog, roadmap, help-centre, dokumentasi, dan komunitas individual.
- "Download" media-kit di About.
- Kontrol "Search blog".
- Durasi dan kecepatan carousel/marquee/rotasi hero; efek hover dan scroll.
- Perilaku video (tidak ada yang terlihat); perilaku cookie di rute yang tidak dibuka.
- Teks terpotong: paragraf panjang di laporan diringkas, bukan dikutip penuh; teks lengkap di luar ringkasan tidak tercatat.
- Semua temuan di atas dari tampilan live pada 26 November 2026; apa pun yang ditandai "tidak tercatat" tidak diukur dalam sesi ini.
