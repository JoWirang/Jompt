# SPESIFIKASI REPLIKA — Beacon Labs 20

- URL: https://beaconlabs20.example
- JENIS SITUS: Situs perusahaan fintech — infrastruktur pembayaran lintas negara & payouts API
- Tanggal observasi: 27 Nov 2026 (11:58–12:02 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Beacon Labs 20 (beaconlabs20.example)
- URL: https://beaconlabs20.example → redirect ke https://beaconlabs20.example (www ditambah)
- Judul tab homepage: "beaconlabs20.example — Cross-border payments infrastructure & payouts API"
- Bahasa: Inggris.
- Jenis: situs perusahaan fintech B2B — "The OS for cross-border payments", API modular, stablecoin, virtual accounts.

## §2. PETA SITUS

- / (homepage).
- /pricing — 404 (H1 "Page not found", TANPA header/footer; TIDAK ADA halaman pricing).
- /about — redirect ke /company (H1 "We're built on a simple idea: speed, clarity, and excellence win.").
- /blog — redirect ke /stories (H1 "Stories"; 14 artikel, semua 3 Mar 2026).
- /contact — 404 (H1 "Page not found", TANPA header/footer).
- /careers — 404 (H1 "Page not found", TANPA header/footer).

## §3. PALET WARNA

- Latar hero hitam (perkiraan #0A0A0A) dengan kode hex samar sebagai tekstur latar.
- Aksen emas/beige: announcement bar dan globe gold (perkiraan #C9A227).
- Latar terang: krem (perkiraan #F5F0E6) dan putih.
- Aksen teal pada kartu industri (perkiraan #0F4C4C).
- Teks: krem/putih di latar gelap; hitam/abu gelap di latar terang.
- Semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## §4. TIPOGRAFI

- H1 besar krem di hero hitam.
- Judul section besar, rata kiri.
- Teks isi regular; label kecil kapital untuk eyebrow.
- Font mono untuk panel kode dan kode hex latar (perkiraan visual).

## §5. LAYOUT UMUM

- Hero hitam full-width dengan globe besar (scroll-driven, pinned).
- Section bergantian gelap/terang; kartu grid; footer gelap.
- Header sticky dengan logo "Beacon Labs 20" di tengah; announcement bar beige di atas header (scrolls away).

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Announcement bar (beige/emas, hanya di load pertama): "Beacon Labs 20 has raised 20M seed round Read the announcement" ("Read the announcement" bergaris bawah; tanpa simbol mata uang pada "20M").
2. Header sticky: logo "Beacon Labs 20" krem di tengah (huruf F bergaya); kiri "Products ⌄", "Industries ⌄", "Coverage", "Docs"; kanan "Company", "Stories", "Merch", "Get in touch", tombol outline titik-titik "Book a demo".
3. Hero: H1 "Global money movement" + sub-copy "The OS for cross-border payments. One network. Direct connections. No middlemen." + tombol "Book a demo" dan "Explore the docs". CATATAN: di screenshot load pertama dan scroll pertama, area hero hampir seluruhnya hitam dengan hanya kode hex samar — H1, sub-copy, dan tombol TIDAK legible di screenshot tersebut (ada di page text).
4. Globe/perbandingan old vs new system (scroll-driven, pinned): heading "The old system" (kiri, rute "US -> UK -> Germany -> UAE -> India" di bawah globe grey benua Amerika); statistik old: "Time to settle / 3-5 days", "Cost of each transfer / 3-5%", "Intermediaries involved / 5-10", "Availability / Business hours only". Saat scroll lanjut globe menjadi gold (tampilan Eropa/Afrika) dan angka berubah ke new system: "Time to settle / <60 min", "Cost of each transfer / 0.01-0.3%", "Availability / 24/7/365", "Intermediaries involved / Direct". Heading new-system TIDAK tertangkap legible di screenshot — tidak dikutip.
5. "The building blocks" (eyebrow) — heading "Modular APIs designed to compose." — 6 kartu.
6. Industries — heading "Built for platforms moving billions." (TIDAK ADA body copy) — 6 kartu gambar gaya patung klasik.
7. Developer/API — eyebrow "Ship payouts in a weekend", heading "Quote it, send it, watch it settle." — panel kode gelap step "1 API" (default).
8. Licensing — heading "Banked. Regulated. Ready." + copy + 6 kartu negara.
9. Coverage — heading "30+ countries. 40+ currencies. New corridors in days." + link "Explore coverage" + grid/ticker 22 mata uang (terverifikasi, bukan klaim lengkap).
10. Testimonial — quote Rami Okafor (Weave) + tombol logo pelanggan (Weave terpilih, Kitesave, Infinity Loop, Lumora Pay).
11. FAQ — heading "Frequently asked questions" — 14 pertanyaan collapsed (jawaban tidak terlihat).
12. CTA penutup — heading "Let the money flow." di atas foto kuil klasik + "Get in touch" (ikon chat app) dan "Explore the docs".
13. Footer (heading "Let the money flow." diulang).
- Harga: TIDAK ADA di mana pun di homepage. Pertanyaan FAQ "How much does it cost?" tidak dibuka.

/pricing, /contact, /careers — 404: H1 "Page not found", teks "404", "The page you’re looking for doesn’t exist or has been moved.", link "Go home" dan "Go back". TANPA header/footer; latar hitam dengan kode hex samar.

/company (tujuan /about): H1 "We're built on a simple idea: speed, clarity, and excellence win."; gambar patung banteng perunggu; H2 "Our founders have built companies that moved billions. Now they’re building the rails money moves on" (2 founder); H2 "We’re backed by industry leaders helping us rewrite global money movement." (8 backer); H2 "Our core values keep us ruthless about what matters and uncompromising about craft." (8 nilai); H2 "Our offices" (5 kantor + alamat); CTA "Let the money flow." + footer sama seperti homepage. Halaman ini hanya diamati di bagian atas, tidak di-scroll penuh.

/stories (tujuan /blog): H1 "Stories"; 14 artikel, semua bertanggal "3 Mar 2026", masing-masing dengan kategori dan excerpt terpotong (2 excerpt pertama terbaca penuh di screenshot). CTA + footer sama seperti homepage. Gambar artikel masih loading ("pending") saat sampling. Halaman ini hanya diamati di bagian atas.

## §7. PER SECTION

### Homepage — hero & globe
- H1: "Global money movement".
- Sub-copy: "The OS for cross-border payments. One network. Direct connections. No middlemen."
- Tombol: "Book a demo" dan "Explore the docs".
- Visual: area hitam dengan kode hex samar; setelah sekitar satu layar scroll muncul globe besar. Globe berubah saat scroll (grey Amerika → gold Eropa/Afrika).

### Homepage — old vs new system
- Heading old: "The old system" (kiri, rute "US -> UK -> Germany -> UAE -> India").
- Statistik old: "Time to settle / 3-5 days", "Cost of each transfer / 3-5%", "Intermediaries involved / 5-10", "Availability / Business hours only".
- Statistik new: "Time to settle / <60 min", "Cost of each transfer / 0.01-0.3%", "Availability / 24/7/365", "Intermediaries involved / Direct".
- Heading new-system TIDAK tertangkap legible — tidak dikutip/dikarang.

### Homepage — building blocks (6 kartu)
- Eyebrow: "The building blocks". Heading: "Modular APIs designed to compose."
- "Pay In" — "Collect funds globally via bank transfers, wires, and stablecoins. Pay-ins settle directly into virtual accounts or wallets with real-time visibility."
- "Pay Out" — "Send payouts to bank accounts and local rails in 30+ countries. Bulk payouts, automated workflows, and stablecoin-to-fiat off-ramps."
- "Crypto Payments" — "Accept crypto payments directly from major exchanges. No wallets to manage, no manual transfers."
- "Virtual Accounts" — "Issue multi-currency virtual accounts for collections and treasury. Available in USD, AED, EUR, and INR with flexible structures."
- "Named USD SWIFT" — "Receive and send international USD wires through SWIFT accounts in your entity's name, for cleaner reconciliation and counterparty trust."
- "Wallets" — "Launch fiat and stablecoin wallets via API or white-labeled app, with built-in compliance and transaction controls."
- Tiap kartu berupa link dengan tile warna batu + ikon panah.

### Homepage — industries (6 kartu)
- Heading: "Built for platforms moving billions." TIDAK ADA body copy.
- Kartu (hanya nama industri + deskripsi gambar): "Fintech" (gambar patung klasik di tablet), "Payments & PSP" (tiga patung di sekitar meja peta dunia emas), "Luxury" (patung memegang ponsel, patung dada emas di belakang), "Gaming" (patung di sekitar meja, cakram matahari emas), "Payroll" (patung memegang timbangan, uang kertas), "Import/Export" (patung berjanggut memegang bendera di batu di air keemasan). Semua gambar gaya patung klasik di latar teal/emas, layout dua kolom staggered.

### Homepage — developer / API
- Eyebrow: "Ship payouts in a weekend". Heading: "Quote it, send it, watch it settle."
- Panel kode gelap, step default "1 API": "curl --request POST --url https://beaconlabs20.example --header 'Content-Type: …'" dengan "$BL20_CLIENT_ID" / "$BL20_CLIENT_SECRET" (terpotong di page text) dan respons JSON berawal ""access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."", ""access_token_ttl": "2026-09-23 15:30:00+00"", ""refresh_token_ttl": "2026-09-29 15:30:00+00"", ""current_time": "2026-09-22 15:30:00+00"".
- Tombol step "1 API", "2 Quotes", "3 Payouts", "4 Webhooks" TIDAK diklik — hanya step 1 yang terlihat.

### Homepage — licensing (6 kartu negara)
- Heading: "Banked. Regulated. Ready."
- Copy: "Beacon Labs 20 holds licenses and banking partnerships in 30+ countries, so money moves through regulated rails, not workarounds." (page text terpotong setelah "regulated rails"; sisanya terbaca di screenshot).
- "USA" — "Bank sponsorship" (harbour statue); "UAE" — "Payment services provider"; "India" — "Payment services provider" (stone arch); "Pakistan" — "PSO / PSP"; "Canada" — "Money services business"; "Philippines" — "Operator of payment systems".

### Homepage — coverage
- Heading: "30+ countries. 40+ currencies. New corridors in days." Link: "Explore coverage".
- Kartu mata uang (kode + nama lengkap, seperti terlihat di dua tampilan; BUKAN klaim lengkap): "AED — United Arab Emirates Dirham", "THB — Thai Baht", "IDR — Indonesian Rupiah", "PHP — Philippine Peso", "KHR — Cambodian Riel", "VND — Vietnamese Dong", "INR — Indian Rupee", "BDT — Bangladeshi Taka", "MYR — Malaysian Ringgit", "SGD — Singapore Dollar", "BRL — Brazilian Real", "NGN — Nigerian Naira", "KES — Kenyan Shilling", "GBP — British Pound", "EUR — Euro", "USD — US Dollar", "CAD — Canadian Dollar", "AUD — Australian Dollar", "JPY — Japanese Yen", "CHF — Swiss Franc", "SEK — Swedish Krona", "NOK — Norwegian Krone".

### Homepage — testimonial
- Quote (terbaca di screenshot): "Beacon Labs 20 is the missing piece. We connect to every major exchange, but what our institutional clients actually need is fiat. Beacon Labs 20 gives us exactly that — a single API, direct connections, and the fastest settlement we've seen."
- Atribusi: "Rami Okafor, CEO" (dari Weave; page text memberi "Rami Okafor, CEO" dan tombol logo Weave yang terpilih). Potret berupa patung dada pria berkacamata emas.
- Tombol logo pelanggan di bawah: "Weave" (terpilih, gelap), "Kitesave", "Infinity Loop", "Lumora Pay" (abu-abu). TIDAK diklik — testimoni lain tidak terlihat.

### Homepage — FAQ (14 pertanyaan, semua collapsed)
- Heading: "Frequently asked questions".
- Pertanyaan: "What is Beacon Labs 20?", "How is Beacon Labs 20 different from traditional banking or payment providers?", "What can I build with Beacon Labs 20?", "How fast are payouts?", "What countries and currencies do you support?", "Do I need licenses to use Beacon Labs 20?", "How does compliance work?", "How does integration work?", "Can I create accounts or wallets for my users?", "Is this only for crypto companies?", "How much does it cost?", "Is Beacon Labs 20 safe to use?", "Why use stablecoins for payments?", "What kind of support do you provide?"
- Semua collapsed (masing-masing "+"), TIDAK diklik — jawaban tidak terlihat.

### Homepage — CTA penutup & footer
- Heading CTA: "Let the money flow." di atas foto kuil klasik. Link: "Get in touch" (ikon chat app) dan "Explore the docs".
- Footer heading: "Let the money flow." (diulang dari CTA).
- Kolom "Products": "Pay In", "Pay Out", "Virtual Accounts", "Named USD SWIFT", "Wallets", "Crypto Payments".
- Kolom "Industries": "Fintech", "Payments & PSP", "Luxury", "Gaming", "Payroll", "Import/Export".
- Kolom "About": "Stories", "Merch", "Company", "Get in touch", "Book a demo", "Chat on chat app".
- Kontak: tombol "Copy hello@beaconlabs20.example to clipboard" dan "Copy hello@beaconlabs20.example to clipboard" (email "hello@beaconlabs20.example" dan "hello@beaconlabs20.example"); sosial "Social 1", "Social 2", "Social 3".
- "Ask AI about beaconlabs20.example": "Ask Assistant A about beaconlabs20.example", "Ask Assistant B about beaconlabs20.example", "Ask Assistant C about beaconlabs20.example".
- Baris bawah: "© 2026 beaconlabs20.example", "Terms & Conditions", "Privacy Policy", "Licenses". TIDAK ADA alamat pos dan nomor telepon di footer homepage.

### /company (tujuan /about)
- H1: "We're built on a simple idea: speed, clarity, and excellence win."
- Gambar patung banteng perunggu.
- H2: "Our founders have built companies that moved billions. Now they’re building the rails money moves on" — founder "Idris Kamal, Co-founder & CEO" ("Founder and former CEO of Tiffin Co, with $2B+ in GMV and $100M+ raised. Angel investor. Ledger 30 Un…" — terpotong di page text) dan "Yusuf Haroon, Co-founder" ("Founder of Allday Air, with $500M+ in sales. Venture partner at Forge Studio.").
- H2: "We’re backed by industry leaders helping us rewrite global money movement." — backer "Grant Callow, Founder of Ridely & Forge Studio", "Marcus Tennant, CEO at Shapeline, Former COO of Cardwise", "Clara Cho, Founder of Tenpoint, ex-Coinyard Labs", "Miles Vance, Former COO at Splitly", "Bruno Walsh, Turnbank", "Rami Okafor, Weave", "Mattias Hale, Quicksilver", "Wole Tanimola, CEO at Oakridge Energy PLC".
- H2: "Our core values keep us ruthless about what matters and uncompromising about craft." — nilai "1 Move fast — Momentum is our edge.", "2 Less is more — Simplicity beats complexity every time.", "3 Do profitable things — We build value, not vanity.", "4 Championship mindset — High standards, no excuses.", "5 Recruit the best — Talent compounds.", "6 Ship wonderful products — If it isn’t delightful, it isn’t done.", "7 Customer obsessed — The bar is set by the people we serve.", "8 Mission over money — We’re here to rewrite global money movement, not chase short-term wins."
- H2: "Our offices" — "New York City: 100 Example Avenue, New York, NY 10001, United States", "Las Vegas: 200 Sample Plaza, Suite 3, Las Vegas, NV 89100, United States", "Bengaluru: 4th Floor, Example Centre, 1 Sample Road, Bengaluru 560000, India", "Karachi: 1st Floor, Plot 1, Example Bypass, Karachi", "Dhaka: Level 7, House 1, Example Road, Dhaka 1200, Bangladesh".
- CTA "Let the money flow." + footer sama seperti homepage.

### /stories (tujuan /blog)
- H1: "Stories".
- 14 artikel, semua bertanggal "3 Mar 2026", masing-masing kategori + excerpt terpotong di page text. Dua pertama terbaca penuh di screenshot:
  1. "Why Big Social (and a Payments Giant) Entering Stablecoin Payments Changes the Calculus for Enterprise Treasury" (Enterprise Treasury) — "This isn't about one founder. It's about what happens to your internal approval process when 3.6 billion daily users are on the same rails you've been evaluating."
  2. "Weave: Fiat-Crypto Orchestration Behind a Platform That Connects to Every Major Exchange" (Customer Stories) — "Weave powers embedded crypto experiences connecting users to major exchanges. Beacon Labs 20 provides the fiat-crypto orchestration and stablecoin settlement rails that make it seamless."
- Judul sisanya (urutan halaman): "Lumora: USDC to Local Fiat, Mass Payouts Across 40+ Countries", "The Hidden Working Capital Cost of Weekend Wires (And the Fix)", "Tokenized Deposits vs. Stablecoins: What's the Difference and Why Should You Care?", "Kitesave: Local Currency Accounts and Stablecoin Settlement for the South Asian Diaspora", "What the Regulator's 2% Stablecoin Capital Haircut Actually Means for Banks", "Global Payroll on Stablecoin Rails: A Guide for Finance Leaders", "Stablecoin Settlement in Emerging Markets: Where the Opportunity Is Actually Biggest", "The Stablecoin Compliance Checklist: What Leadership Teams Need Before Going Live", "How Banks Are Building Their Own Stablecoins And What It Means for Everyone Else", "Juicy Way: USD Liquidity, USDC Settlement, and NGN/KES Off-Ramps for African Markets", "Nostro Accounts Are Costing You More Than You Think", "The GENIUS Act, Explained for CFOs".
- CTA + footer sama seperti homepage. Gambar artikel masih loading ("pending") saat sampling.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky di semua posisi scroll | Scroll | Header tetap terlihat di atas viewport di setiap langkah scroll homepage; announcement bar ikut scroll menjauh, header tidak | header position:fixed; backdrop height 0.3 detik, nav-link 0.3 detik | Terverifikasi |
| 2 | Globe berputar saat scroll (grey → gold, old → new) | Scroll | Globe di area hero/perbandingan berubah saat scroll: tampilan grey benua Amerika dengan rute "US -> UK -> Germany -> UAE -> India", lalu tampilan gold Eropa/Afrika dengan angka new-system | rotasi globe scroll-linked (animation-timeline: scroll(), tanpa durasi waktu) | Terverifikasi |
| 3 | Heading fade-in / scramble (H1 About sebagian redup) | Load | Di screenshot halaman About, H1 tampak sebagian abu redup dan sebagian krem terang — konsisten dengan animasi fade/scramble yang masih berjalan; hero homepage juga tidak legible di load awal | home-intro: draw 1.1–1.2 detik, rise 0.8 detik, fade 0.4–1 detik (total ~6.5 detik); text-reveal scroll-linked | Terverifikasi |
| 4 | Announcement bar versi hex sekali lihat | Load | Di satu screenshot tab About, announcement bar menampilkan string hex "5B6 D6B 126046 747 5AC2 92AE1 Read the announcement" sebagai pengganti teks seed-round — terlihat sekali, tidak dijelaskan | announcement-glint 7 detik + announcement-sheen 9 detik ease-in-out infinite (kilau bar; teks hex digerakkan JS) | Terverifikasi |
| 5 | Ticker mata uang coverage berulang (scrolling) | Scroll | Grid/ticker kartu mata uang terlihat di dua tampilan dengan pengulangan — konsisten dengan ticker yang bergulir | Tidak ditiming | Terverifikasi |
| 6 | Panel kode API step 1 tampil default | Load | Panel kode gelap menampilkan step "1 API" secara default (curl + JSON response); step 2–4 tidak diklik | Tidak ditiming | Terverifikasi |
| 7 | FAQ 14 pertanyaan (accordion collapsed) | Klik | Ke-14 pertanyaan FAQ tampil collapsed (masing-masing "+") dan TIDAK diklik — jawaban tidak terlihat | Tidak ditiming | BELUM terverifikasi |
| 8 | Step API 2–4 ("Quotes", "Payouts", "Webhooks") | Klik | Tombol step TIDAK diklik — hanya step 1 yang terlihat | Tidak ditiming | BELUM terverifikasi |
| 9 | Tombol testimoni Kitesave / Infinity Loop / Lumora Pay | Klik | Tombol logo pelanggan testimoni TIDAK diklik — hanya testimoni Weave (terpilih) yang terlihat | Tidak ditiming | BELUM terverifikasi |
| 10 | Dropdown header Products / Industries | Klik | Menu dropdown header TIDAK dibuka — isinya tidak terverifikasi | dropdown masuk 0.3 detik cubic-bezier(.16,1,.3,1); item panel 0.4 detik | BELUM terverifikasi |
| 11 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat di homepage maupun kelima sub-path | tidak ada elemen loader di HTML mentah | TIDAK ada |
| 12 | Cookie dialog / consent banner | Load / Scroll | Tidak ada cookie banner atau dialog consent yang muncul di halaman mana pun | tidak ada elemen cookie/consent di HTML mentah | TIDAK ada |
| 13 | Pop-up / modal | Load / Scroll | Tidak ada pop-up, modal, atau interstitial yang muncul selama observasi | tidak ada elemen pop-up/modal di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Header sticky; announcement bar ikut scroll menjauh (terverifikasi).
- Globe berputar saat scroll, grey → gold, angka old → new (terverifikasi; durasi tidak diukur).
- Heading fade-in/scramble: H1 About sebagian redup di screenshot (terverifikasi sebagai keadaan transien).
- Announcement bar versi hex terlihat sekali di tab About (terverifikasi sekali lihat, tidak dijelaskan).
- Ticker mata uang berulang (terverifikasi; konsisten dengan ticker bergulir).
- Panel kode API step 1 tampil default (terverifikasi).
- FAQ 14 pertanyaan collapsed, step API 2–4, tombol testimoni lain, dropdown header (BELUM terverifikasi — tidak diklik).
- TIDAK ADA loader/splash, TIDAK ADA cookie dialog, TIDAK ADA pop-up/modal.

## §9. ALUR

- Tidak ada alur form/checkout yang terverifikasi: dropdown, "Book a demo", "Explore the docs", "Get in touch", "Chat on chat app", "Explore coverage", "Read the announcement", link footer, "Ask Assistant A/B/C about beaconlabs20.example", step API 2–4, jawaban FAQ, dan link "Go home" / "Go back" di 404 TIDAK diklik.
- Navigasi: /pricing, /contact, /careers = 404; /about redirect ke /company; /blog redirect ke /stories.

## §10. RESPONSIF

- Hanya desktop (~1920×1000) yang diobservasi. Perilaku tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA halaman pricing (404) dan TIDAK ADA harga di mana pun; pertanyaan FAQ "How much does it cost?" tidak dibuka.
- TIDAK ADA halaman contact mandiri (404; kontak lewat footer "Get in touch", "Chat on chat app", hello@beaconlabs20.example).
- TIDAK ADA halaman careers mandiri (404).
- TIDAK ADA body copy di bawah heading "Built for platforms moving billions." dan di bawah "Ship payouts in a weekend" selain heading yang dikutip.
- TIDAK ADA loader/splash, cookie banner, atau pop-up/modal.
- TIDAK ADA alamat pos/telepon di footer homepage.

## §12. YANG BELUM PASTI

- Legibilitas hero saat load: H1 "Global money movement", sub-copy, dan dua tombol ada di page text tetapi TIDAK legible di screenshot load pertama dan scroll pertama (area hitam, hanya kode hex samar); apakah ini fade-in yang belum selesai atau reveal saat scroll — tidak dipastikan. Replika membangun H1 + anotasi ini.
- Heading/copy exact dari state "new system" di section perbandingan, dan body copy di bawah "Built for platforms moving billions." dan "Ship payouts in a weekend" selain heading — tidak ada yang terbaca legible.
- Semua kontrol yang tidak diklik dan tujuannya (lihat §9).
- Harga: tidak ada halaman pricing dan jawaban FAQ "How much does it cost?" tidak dibuka — tidak ada harga yang terverifikasi.
- Teks terpotong yang tidak dilengkapi: beberapa bagian kartu produk dan panel kode, bio founder Idris Kamal ("Ledger 30 Un…"), paragraf "Banked. Regulated. Ready." setelah "regulated rails", dan sebagian besar excerpt Stories.
- Gambar tidak sepenuhnya ter-render: visual globe/hero bergaya canvas (0 HTML images decoded di sebagian besar screenshot homepage); gambar artikel Stories "pending"/belum load saat sampling; gambar banteng di halaman About juga pending di screenshotnya.
- Halaman /company dan /stories hanya diamati di bagian atas dan tidak di-scroll penuh; section bawahnya tidak terverifikasi.
- Teks announcement bar hex sekali lihat di halaman About ("5B6 D6B 126046 747 5AC2 92AE1…") tidak dijelaskan atau diverifikasi ulang.
- Tidak ada tab yang freeze/error; satu-satunya error adalah tiga halaman 404 situs (/pricing, /contact, /careers) dan dua redirect (/about → /company, /blog → /stories).
