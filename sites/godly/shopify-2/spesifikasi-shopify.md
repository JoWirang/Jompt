# SPESIFIKASI — Cedar & Linen Group (#675)

## §1. Ringkasan
- URL: https://cedarlinengroup.example
- Sumber: Godly (fase 2, #675)
- Tanggal observasi: 2026-11-28
- Jenis: Platform commerce all-in-one — homepage dengan H1 "Be the next AI all-star", hero gradien hijau gelap, tab kategori merchant, section Sprout, App Store, checkout, globe, dan langkah "Build fast on Cedar & Linen Group".
- Bahasa: Inggris (AS). Mata uang: hanya US dollar yang dinyatakan di homepage.

## §2. Navigasi
- Header utama (homepage, Pricing, About, Blog, Contact): logo Cedar & Linen Group kiri; "Why Cedar & Linen Group", "Products", "Pricing", "Enterprise"; pill "Fall ’26 Edition"; kanan "Log in" + tombol putih "Start for free". "Why Cedar & Linen Group" dan "Products" ber-chevron dropdown (isi dropdown tidak dibuka — tidak terverifikasi; page content menyebut "Get started fast", "Switch to Cedar & Linen Group", "Website Builder", "Themes", "Sprout", "Point of Sale", "Linen App", "Checkout", "Payments", "Cedar & Linen Group App Store"). Header sticky di homepage (terverifikasi); sticky di sub-halaman tidak diuji.
- Blog: baris navigasi kedua di bawah header utama: "Blog", "Find an Idea", "Starting Up", "Marketing", "Latest", "More", "Search" di kanan.
- Careers: header minimal berbeda — "Cedar & Linen Group Careers" (logo + "Careers"), "Take the /alt path", tombol putih "View open roles". Tanpa nav utama, "Log in", atau "Start for free".
- Tidak ada announcement bar di halaman mana pun.

## §3. Warna
- Hero: gradien hijau gelap/hitam #061a1c → #02090a (terukur di CSS).
- Hijau: #008060 (6×), #36f4a4 (6×); ungu: #751be9 (7×).
- Abu-abu (terukur di CSS): #d4d4d8 (22×), #a1a1aa (22×), #71717a (22×), #f4f4f5 (15×), #3f3f46 (9×), #fafafa (6×), #52525b (5×).
- Warna lain terukur: #061a1c (16×), #02090a (8×).

## §4. Tipografi
- Font: sans neo-grotesk kustom (fallback sans generik) (terukur di CSS + woff2: 4 file).
- H1 .text-dsp: font-size var(--text-dsp) = 3.5rem (terukur).
- Ukuran literal lain di CSS: 1.125rem, .875rem, .75rem, .8125rem, 11px, 13px (sebagian besar ukuran via CSS var).
- H2 section: 36px; H3: 24px; H4: 18px (perkiraan visual).

## §5. Layout
- Breakpoint terukur: width>=900px (20×), width>=1200px (20×), not >=1200px (16×), hover:hover (16×), width>=640px (11×), prefers-reduced-motion:no-preference (10×), width>=1600px (7×), prefers-reduced-motion:reduce (6×), width>=320px, 1420px, <=499px.
- Radius terukur: .75rem, .25rem, 2rem, 5px, 8px, 12px, 100%, 340px, 9999px, 3rem, 30px.
- position:fixed 2×, position:sticky 2× (class .sticky{position:sticky}).
- max-w di HTML mentah: 212px, 216px, 275px, 283px, 33rem, 354px, 356px, 38rem.
- Grid: 3 kolom kartu/langkah, 4 kolom footer.

## §6. Komponen
- Tombol: pill hitam/putih/hijau radius 999px; pill "Fall ’26 Edition" ber-border.
- Tab merchant: pill dengan tab terpilih putih.
- Kartu: border #e4e4e7, radius 12px.
- Panel gambar/video: placeholder berlabel menggantikan kolase hero, panel chat, gambar animasi, strip logo, dan video.
- Footer: 4 kolom + baris bawah region/bahasa + sosial.

## §7. Konten
- H1 homepage: "Be the next AI all-star". Copy: "Dream big and build fast on Cedar & Linen Group. The world’s best commerce platform." Tombol "Start for free" (pill hitam) + tautan "Why we built Cedar & Linen Group" (dengan tanda play). Hero: gradien hijau gelap/hitam + kolase storefront merchant di kanan.
- Tab "Browse merchant categories": "Sell everywhere people shop." (terpilih), "Online and in person.", "Across AI and on social.", "Locally and globally." Panel terpilih: marlowshoes.example, ridgelinecycles.example, dewdropbeauty.example. Tampilan berikutnya: Meadowlark Balm, Wanderhaus Goods, Hearthware, Toyfolk.
- H2 "Your brand has entered the chat" — copy (ringkasan): pembeli dapat menemukan produk dan checkout di dalam chat AI tanpa merchant mengangkat jari. Tautan "Agentic Storefronts". Panel chat: prompt "Hey Sprout, add a ‘buy 2 get 1 free’ deal..." + balasan yang disarankan.
- H3 "Show up everywhere. Without going anywhere."; H4 "Get a store that’s built to sell" (tautan "Build your online store"); H4 "Control everything in one place" (tautan "Payments", "Fulfillment", "Retail"); H4 "Sell on every channel" (teks tautan "scroll, search, and shop").
- H3 "Grow around the world" — H4 "Sell across borders" (tautan "Cedar & Linen Group Markets", "built-in shipping tools").
- H3 "For anyone from entrepreneurs to enterprise" — H4 "Get started fast" ("Dana Holloway launched Wanderhaus Goods out of her home. Now it's a $4M+ business."); H4 "Grow as big as you want" ("Hearthware grew from a one-product shop into a cookware empire."); H4 "Raise the bar" ("Iconic toymaker Toyfolk sells direct to shoppers all around the world. All powered by Cedar & Linen Group."). Tautan "Pick a plan that fits".
- H2 "Meet your secret weapon, Sprout" — H3 "Your very own commerce AI". Copy (ringkasan): Sprout menemukan peluang pertumbuhan dan mengotomasi tugas membosankan di dalam admin Cedar & Linen Group.
- H3 "What winning looks like" — "Hear how brands use Sprout to build faster and smarter." Tombol "Play testimonial video".
- H3 "Customize everything with apps" — "The Cedar & Linen Group App Store has 21,000+ commerce apps for whatever specialized features your business might need." Strip logo aplikasi (scrolling).
- H3 "Hyperdriven by AI. Commerce to the core." — tautan "Open Commerce Protocol", "APIs, tools, and primitives"; "Kindling: Cedar & Linen Group’s headless commerce toolkit", "Build custom storefronts", "Build for AI", "Build apps", "cedarlinengroup.example".
- H2 "There’s no better place for you to build" — H3 "The world’s best-converting checkout" — "HIGHER CONVERSIONS 15%", "HIGH-INTENT SHOPPERS 250M+"; "Cedar & Linen Group Checkout with Linen Pay converts up to 50% higher than guest checkout", footnote: studi eksternal dengan firma konsultan global Big Three, April 2023.
- H3 "Rock steady. Blazing fast." — "Your Cedar & Linen Group store runs strong, even during your most epic product drops." (section globe berputar).
- H3 "Cedar & Linen Group has your back" — kutipan: "Cedar & Linen Group Capital has given us the funding we need to stock up on inventory and grow rapidly." — "Priya Lennox", "CEO, Wild Things Co.". Angka: "$5B US loaned out so far", "Funding up to $2M US", "0% equity".
- H2 "Build fast on Cedar & Linen Group" — langkah: "01 Add your first product", "02 Customize your store", "03 Set up payments". Tombol "Take your shot".
- Footer: tautan "Back to the top", 4 kolom (Cedar & Linen Group: What is Cedar & Linen Group?, Cedar & Linen Group Editions, Careers, Investors, Newsroom, Sustainability; Ecosystem: Developer Docs, Theme Store, App Store, Partners, Affiliates; Resources: Blog, Compare Cedar & Linen Group, Guides, Free Tools, Changelog; Support: Cedar & Linen Group Help Center, Community Forum, Hire a Partner, Service Status). Baris bawah: "Region Navigation. Current: USA | English", "Terms of Service", "Legal", "Privacy Policy", "Sitemap", "Your Privacy Choices California Consumer Privacy Act (CCPA) Opt-Out Icon"; sosial Facepage, Chirp, Vidtube, Instaframe, Clipstream, Linkedup, Pinboard. Tanpa baris copyright/tahun.
- /pricing: H1 "You’ve got plans. Us too." Copy: "Try 3 days free, then $1/month for 3 months." Switch "Pay yearly" on/checked + tautan "Compare all features". Harga pay-yearly: Basic "$19/mo" ("For solo entrepreneurs"), Grow "$54/mo" ("For small teams"), Advanced "$299/mo" ("For global reach"), Plus "from $2,300/mo" ("For complex businesses"). Pay-monthly (tabel perbandingan): "$27 US dollar/mo", "$72 US dollar/mo", "$399 US dollar/mo", "Starts at $2,300 US dollar/mo". Tombol "Start for free" (Basic, Grow, Advanced), "Try Plus". Kredit: "Earn up to $4,500 in credits" (Basic), "Earn up to $6,500 in credits" (Grow), "Earn up to $8,000 in credits" (Advanced); add-on "POS Pro" "+$89/mo". Semua harga US dollar.
- /about: TANPA H1; heading atas H2 "What is Cedar & Linen Group?". Copy: "Cedar & Linen Group is a complete commerce platform to sell online or in person—whether you’re running a side hustle, retail shop, or global brand." Tombol "Start free trial", "No credit card required.", "Get 3 days free, then 3 months for $1/month." H2 "Start selling in no time", H3 "Create your store", "Add a product", "Start selling". Harga (page content): Basic "Yearly subscription price $19 US dollar per month", Grow "$54 US dollar per month", Advanced "$299 US dollar per month", Plus "Three year subscription price $2,300 US dollar per month"; "$1/month for first 3 months" di mana dinyatakan.
- /blog: TANPA H1; artikel unggulan "Agentic Commerce on Cedar & Linen Group: How It Works (2027)" oleh "Tomas Reyna", "Apr 30, 2026" (ringkasan: agentic commerce, AI agents, asisten chat, mode AI mesin pencari, asisten desktop). Promo kanan: "Start your online business today. For free.", tombol "Start for free", "Start free then enjoy 3 months for $1/month". Artikel lain: "50 Best Cedar & Linen Group Stores to Inspire Your Own (2026)" oleh "Lena Okafor", "Dec 2, 2025"; "International Import Shipping: 2026 Tariff Guide" oleh "Gideon Marsh", "Feb 18, 2025". Logo kiri atas tidak terlihat di screenshot pertama (gambar masih loading).
- /contact: H1 "CONTACT", headline "You’ve got questions." / "We’ve got answers." Copy: "From support to careers, you're in the right place to find exactly what you're looking for." H2 "Find answers quickly", kartu H3 "Help center" (tombol "Visit Help Center") dan H3 "Cedar & Linen Group community" (tombol "Ask the Cedar & Linen Group Community"). H2 "Speak with an expert" di bawah screenshot pertama. Tanpa harga/email/telepon/form di atas.
- /careers: H1 (di page content) "We make commerce better for everyone.", copy "The world needs more entrepreneurs. Cedar & Linen Group makes it possible." H1 TIDAK terlihat di screenshot (capture pertama hampir hitam; kedua menampilkan frame video full-screen dengan hanya copy + tombol "See for yourself"). Header: "Take the /alt path", "View open roles"; hero "See for yourself"; kontrol "Pause video" di page content. Footer minimal: "Back to the top", "Region Navigation. Current: USA | English", "Terms of Service", "Privacy Policy", "Sitemap", "Your Privacy Choices" — tanpa 4 kolom.

## §8. Animasi (ringkasan)
- Carousel merchant hero berubah; panel chat AI Sprout; animasi gambar international-sales (tombol "Buy now" berganti bahasa); strip logo aplikasi scrolling; globe berputar; animasi checkout/POS (video tidak dapat diputar); video hero Careers memutar; header sticky tanpa animasi; tidak ada loader/spinner; tidak ada dialog cookie; video testimonial homepage "Unable to play media.".

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN
| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
| V1 | Carousel merchant hero | Otomatis | Gambar/merchant hero berubah antar screenshot (storefront collage → Meadowlark Balm / Wanderhaus Goods / Hearthware / Toyfolk) | merchant berubah antar screenshot (teramati); durasi transisi tidak tercatat | Terverifikasi |
| B1 | Panel chat AI (Sprout) | Otomatis | Panel chat dengan prompt "Hey Sprout, add a ‘buy 2 get 1 free’ deal..." + balasan yang disarankan | sparkle-star 8.0417s infinite di CSS; gerakan mengetik tidak terverifikasi frame by frame | BELUM terverifikasi |
| B2 | Animasi gambar international-sales | Load | Alt text menggambarkan animasi tombol "Buy now" berganti bahasa; hanya still frame yang tertangkap | animasi per alt text (teramati sebagai deskripsi); durasi tidak tercatat | BELUM terverifikasi |
| V2 | Strip logo aplikasi scrolling | Otomatis | "Scrolling animation with hundreds of logos of our top commerce apps"; hanya still frame yang tertangkap | logo-group-marquee 60s linear infinite (+reverse); scroll-x 240s linear infinite di CSS | Terverifikasi |
| B3 | Globe berputar | Otomatis | "Animation of rotating globe with lines showing sales from Cedar & Linen Group merchants to customers near and far"; hanya still frame | cc-orbit keyframe ada di CSS; durasi tidak tercatat | BELUM terverifikasi |
| B4 | Animasi checkout / point-of-sale (Pricing) | Load | "Checkout animation" dan "Point of sale animation"; elemen video listed "Unable to play media.", tidak ada gerakan terlihat | 9 <video> di HTML mentah (8 muted, 1 loop, 0 autoplay); video tidak dapat diputar di browser | BELUM terverifikasi |
| V3 | Video hero Careers memutar | Load | Frame berubah dari hampir hitam ke scene acara (pria berbaju biru memegang megafon) | 9 <video> di HTML mentah (8 muted, 1 loop, 0 autoplay); durasi video tidak tercatat | Terverifikasi |
| V4 | Header sticky (homepage) | Scroll | Header tetap di atas saat scroll; tidak ada animasi header | position:sticky 2×, position:fixed 2× di CSS | Terverifikasi |
| X1 | Loader / spinner | Load | Tidak ada loader/spinner di momen capture | 10 sebutan "loader|spinner" di HTML mentah (skrip async CSS loader); tidak ada loader terlihat | TIDAK ada |
| X2 | Dialog cookie / pop-up | Load | Tidak ada dialog cookie atau pop-up di homepage maupun sub-halaman | 14 sebutan "cookie" di HTML mentah; dialog tidak pernah tampil | TIDAK ada |
| B5 | Video testimonial homepage | Load | Elemen video listed "Unable to play media." dan disabled, di samping tombol "Play testimonial video"; tidak ada video yang memutar | 9 <video> di HTML mentah; autoplay/muted/loop tidak tercatat | BELUM terverifikasi |

Ringkasan §8A: 11 baris — 4V / 5B / 2X. Sel Durasi/Easing terisi: 11.
Keterangan Status: V = Terverifikasi (teramati + terukur terminal); B = BELUM terverifikasi (teramati tapi durasi/easing tidak terukur); X = TIDAK ada (tidak teramati dan tidak ada di HTML/CSS mentah).

## §9. Responsif
- Breakpoint terukur: 640px, 900px, 1200px, 1420px, 1600px, 320px, <=499px. Mobile: H1 mengecil, kartu/langkah jadi 1 kolom, kolom footer jadi 2 kolom, nav header disembunyikan.

## §10. Aksesibilitas
- prefers-reduced-motion:reduce didukung di CSS (6×); motion-reduce class di video (duration-300).

## §11. Teknis
- Homepage: 700.186 byte HTML mentah; 1 <h1> (sama dengan observasi browser), 9 <video>, 10 "loader|spinner", 14 "cookie".
- CSS: TIDAK ADA file CSS eksternal — 2 blok <style> inline, total 273.121 karakter.
- Video mentah: 8 muted, 1 loop, 0 autoplay; preload=none.
- Font woff2: 4 file.
- 0 <video>, 0 <img>, 0 inline <script> di build replika (script eksternal src= saja).

## §12. Catatan
- Literal "USD" di situs ditulis deskriptif "US dollar" di build, sesuai keputusan pemilik repo 26 Nov 2026: harga pay-monthly "$27 USD/mo" → "$27 US dollar/mo" (dst.), harga About "$19 USD per month" → "$19 US dollar per month" (dst.). Harga pay-yearly "$19/mo" dst. tanpa literal USD ditulis apa adanya. "$5B US" dan "$2M US" bukan literal "USD" — ditulis apa adanya.
- H1 careers ada di page content tetapi TIDAK terlihat di screenshot — dibangun dengan anotasi; apakah tersembunyi/tertimpa video/di luar viewport TIDAK terverifikasi.
- Video homepage/pricing tampil "Unable to play media." di browser — dibangun sebagai panel berlabel.
- Logo blog kiri atas tidak terlihat di screenshot pertama (masih loading) — dicatat di anotasi.
- Baris copyright footer TIDAK terlihat di observasi — tidak dibangun.
- H1 counts: 1/1/0/0/1/1. §8A: 4V / 5B / 2X.
