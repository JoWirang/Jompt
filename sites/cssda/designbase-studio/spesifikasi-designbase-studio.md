# Spesifikasi — Axis Collective West (batch 229, #1145)

Situs: https://axiscollectivewest.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: latar gelap; banner ungu atas "FREE AI-Readiness Check"; logo "Axis Collective West" + tanda lingkaran; nav "AI Enablement"/"Cases"/"Services"/"Resources"/"About" + EN/DE + "Book a Call"; lencana "WEBFLOW PREMIUM PARTNER"; H1 "Webflow Development Agency for B2B Websites: development and SEO from one team"; sub-copy "We treat the websites of established B2B companies as if they were our own. Developed, maintained, and kept visible, without you having to chase anyone."; tombol "Book a Call"/"Watch video"; "Google 5.0 · 17 REVIEWS".
- Listing homepage: H1 ×1, H2 ×8, H3 ×26 (sebagian SEEN, sebagian listing-only). H2: "Your website isn't broken. It's just nobody's job." (listing-only), "How we've solved it for teams like yours" (SEEN), "Choose your path. Or let us recommend one." (SEEN), "Built on the right stack. Connected to yours." (SEEN), "Hear what our customers are saying" (SEEN), "Ready to turn your website into a growth engine?" (SEEN), "FAQs" (SEEN), "Footer" (listing-only — kata "Footer" tidak terlihat sebagai teks heading).
- Scroll: PageDown bergerak mulus sampai footer; Home kembali ke atas; reload tanpa varian.
- Panel media gelap besar di bawah hero (di bawah "Google 5.0 · 17 REVIEWS") tampak kosong di semua tampilan atas, sebelum dan sesudah reload — dibangun sebagai panel kosong + catatan.
- Kasus: 7 H3 SEEN (Filics, Bloomwell, Weflow, heyData, Instaffo, Paybyrd, Talque) + statistik kasus (14 days, +123, +4 Years, +4x, €10 Mio., 196, 176). Klien: 10 nama. Layanan: "Design to Webflow" mulai €8,000 (biasanya €10K–€18K, 4–6 minggu) + "Website Rebuild" mulai €10,000 (biasanya €12K–€22K, 4–6 minggu); tab "ABM Landing Pages" dan "Ongoing Growth" tidak dibuka (tanpa harga). Testimoni: 5 nama + peran; 3 kutipan portrait tanpa nama di "START YOUR PROJECT". FAQ: 15 pertanyaan H3 listing-only (jawaban tidak teramati).
- /about REAL (eyebrow "ABOUT Axis Collective West", H1 "We build websites that keep working — for teams that don't have time to babysit them.", statistik 8+ tahun / 20+ anggota tim / 2 Webflow Premium Partner). /blog REAL (eyebrow "LEARN WEBFLOW", H1 "Blog", 3 artikel pertama dengan tanggal). /pricing, /contact, /careers 404 (H1 "Oops, something went wrong.").
- Video 0, iframe 0 (listing dan mentah); 1 video mentah (raw HTML). Karusel case/testimoni "Slide 1"–"Slide 7" (tidak dimainkan).
- Footer: "We love making websites."; "Inninger Str. 11a, 82237 Wörthsee, Germany"; hello@axiscollectivewest.example; +49 (0)89 954 571 610; "Local Time" 08:16 AM; "© Copyright2026Designbase GmbH"; Terms/Privacy/Legal/"Cookie settings".

## §2 Struktur halaman
- `index.html` — homepage gelap (banner ungu + H1 + panel media kosong + klien + masalah + kasus + layanan + stack + testimoni + FAQ + footer).
- `about.html` — REAL top (eyebrow "ABOUT Axis Collective West" + H1 + sub ringkasan + tombol + statistik).
- `blog.html` — REAL top (eyebrow "LEARN WEBFLOW" + H1 "Blog" + sub ringkasan + pencarian + filter + 3 artikel).
- `pricing.html` — 404 (H1 "Oops, something went wrong." + copy + tautan).
- `contact.html` — 404 yang sama dengan /pricing.
- `careers.html` — 404 yang sama dengan /pricing.
- `style.css` — gaya (gelap, aksen ungu).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Banner ungu atas: "FREE AI-Readiness Check".
- Header: logo "Axis Collective West" + tanda lingkaran kiri; nav "AI Enablement", "Cases", "Services", "Resources", "About"; pemilih bahasa (English/German); "Book a Call".
- Hero: lencana "WEBFLOW PREMIUM PARTNER"; H1 "Webflow Development Agency for B2B Websites: development and SEO from one team"; sub-copy; tombol "Book a Call" + "Watch video"; "Google 5.0 · 17 REVIEWS"; panel media gelap di bawah hero tampak kosong (panel + catatan).
- "Trusted by fast-growing teams" + 10 nama klien (heyData, Paybyrd, Nelly, Instaffo, Gaia, Deepimmo, Weflow, node.energy, Talque, Bloomwell).
- "SOUNDS FAMILIAR?" + H2 "Your website isn't broken. It's just nobody's job." (listing-only) + 4 H3 listing-only (Nobody dares to touch it. / Your ideas never make it onto the site. / SEO reports you can't act on. / You've been burned by an unreliable partner before.) + ringkasan (situs yang tidak ada yang berani sentuh di internal, ide yang tidak pernah sampai ke situs, laporan SEO yang tidak bisa ditindaklanjuti, pengalaman buruk dengan mitra yang tidak bisa diandalkan).
- "OUR WORK" + H2 "How we've solved it for teams like yours" (SEEN) + 7 H3 kasus SEEN + statistik kasus + "Discover all cases" + "Full case study" + "Show the old design" + ringkasan (peluncuran ulang, pembangunan ulang, kemitraan panjang dengan hasil terukur).
- "SERVICES" + H2 "Choose your path. Or let us recommend one." (SEEN) + H3 "Design to Webflow" (SEEN) + H3 "Website Rebuild" (SEEN) + harga + tab Website Projects/ABM Landing Pages/Ongoing Growth + ringkasan (setiap kerja sama dimulai dengan discovery call).
- "STACK & INTEGRATIONS" + H2 "Built on the right stack. Connected to yours." (SEEN) + "Don’t see your tool? If it has an API, we can integrate it into your build." + ringkasan (membangun dengan Figma, Webflow, dan alat animasi; mengintegrasikan alat klien).
- "CUSTOMER VOICES" + H2 "Hear what our customers are saying" (SEEN) + 5 nama + peran + karusel Slide 1–7 + "Previous"/"Next" (tidak dimainkan).
- "START YOUR PROJECT" + H2 "Ready to turn your website into a growth engine?" (SEEN) + 3 kutipan portrait tanpa nama (catatan) + ringkasan (discovery call 30 menit).
- H2 "FAQs" (SEEN) + 15 pertanyaan H3 listing-only (jawaban tidak teramati).
- Footer (kata "Footer" listing-only, bukan heading terlihat): "We love making websites." + alamat + email + telepon + "Local Time" 08:16 AM + tautan + "© Copyright2026Designbase GmbH" + Terms/Privacy/Legal/"Cookie settings".
- Gambar: 2 decoded, 0 pending, 0 unavailable di tangkapan atas.

## §4 Sub-halaman
- /pricing: 404 — H1 "Oops, something went wrong."; "We couldn't find the page you were looking for."; "Need a website? Book a call and we'll figure it out together."; "Go to homepage" + "Book a Call". Header dan footer sama dengan homepage. Tab title "Not Found".
- /about: REAL — eyebrow "ABOUT Axis Collective West"; H1 "We build websites that keep working — for teams that don't have time to babysit them."; sub-copy (ringkasan: agensi pengembangan Webflow untuk perusahaan B2B — tanpa hype, tanpa situs setengah jadi, tanpa menghilang begitu saja); tombol "Book a Call" + "Our Work"; statistik "8+ Years in Business" / "20+ Team Members" / "2 Webflow Premium Partner". Tab title "About Axis Collective West | Webflow Agency for B2B Marketing Teams".
- /blog: REAL — eyebrow "LEARN WEBFLOW"; H1 "Blog"; sub-copy (ringkasan: panduan praktis, studi kasus, dan wawasan tim tentang pengembangan Webflow, SEO, dan AI enablement); pencarian "Search the blog"; filter All/Webflow/SEO/AI Enablement/Business/Development; 3 artikel pertama ("Webflow Pricing in 2026: What Businesses Actually Pay" 13.11.2026; "Webflow vs Framer in 2026: Which Is Better for Your Business Website?" 07.11.2026; "What Does Webflow Cost in 2026? Plans, Pricing & Business Value Explained" 24.10.2026). Tab title "Webflow Blog: Tutorials, Updates & Expert Techniques".
- /contact: 404 — template sama dengan /pricing (H1 + copy + tautan; tanpa baris "Need a website?"). Tab title "Not Found".
- /careers: 404 — template sama dengan /pricing. Tab title "Not Found".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 mentah. Iframe: 0 di listing; 0 mentah. Tombol "Watch video" ada; panel media gelap di bawah hero tampak kosong.
- Gambar mentah: 99 `<img>`.
- Animasi terukur (terminal): 11 @axiscollectivewest (marquee 60s linear infinite; marquee-reverse 60s linear infinite; builder-canvas-cycle 13s linear infinite; db-bw-in .28s cubic-bezier(.2,.7,.2,1) both; team-shuffle .6s ease-in-out; swiper-preloader-spin 1s linear infinite; nav-icon-spin .7s cubic-bezier(.65,0,.35,1); nodes-marquee linear infinite (durasi via variabel, tidak terurai); tab-in via --animate-tab-in; accordion-down/up); kelas durasi Tailwind duration-200/300/500/700/1000; --duration-fast .25s; --ease-out cubic-bezier(.22,1,.36,1).
- Tidak ada elemen loader di HTML mentah (kemunculan kata "loader" hanya string JSON "next-loader.live").
- Gerakan teramati (browser): TIDAK ADA gerakan yang jelas di tampilan diam; karusel case/testimoni "Slide 1"–"Slide 7" tidak dimainkan; durasi tidak ditebak.
- Nav sticky top-0 (terverifikasi di HTML mentah, kelas Tailwind).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: figtree, plexMono, redaction.
- Warna: latar gelap #161514 / #1b1a18; teks #efedea; aksen ungu #4631e8 / #9e89e8; panel #1f1e1d / #2c2b29.
- `prefers-reduced-motion` ADA di CSS (6 aturan).

## §7 Animasi — ringkasan
- Keyframes: 11 — accordion-down, accordion-up, builder-canvas-cycle (13s linear infinite), db-bw-in (.28s cubic-bezier(.2,.7,.2,1) both), marquee (60s linear infinite), marquee-reverse (60s linear infinite), nav-icon-spin (.7s cubic-bezier(.65,0,.35,1)), nodes-marquee (linear infinite, durasi via variabel), swiper-preloader-spin (1s linear infinite), tab-in (via --animate-tab-in), team-shuffle (.6s ease-in-out).
- Transisi: background-color .2s, color .2s; opacity var(--duration-fast) var(--ease-out); --duration-fast .25s; --ease-out cubic-bezier(.22,1,.36,1); kelas durasi Tailwind duration-200/300/500/700/1000.
- Loader: TIDAK ADA elemen loader di HTML mentah.
- Nav: sticky top-0 (kelas Tailwind di HTML mentah); .stack-card position:sticky top:7rem; menu backdrop fixed inset-0 (menu mobile).
- `prefers-reduced-motion`: ADA (6 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi marquee | 60 detik | linear | Terverifikasi |
| 2 | Animasi builder-canvas-cycle | 13 detik | linear | Terverifikasi |
| 3 | Animasi team-shuffle | 0,6 detik | ease-in-out | Terverifikasi |
| 4 | Animasi db-bw-in | 0,28 detik | cubic-bezier(.2, .7, .2, 1) | Terverifikasi |
| 5 | Animasi swiper-preloader-spin | 1 detik | linear | Terverifikasi |
| 6 | Animasi nav-icon-spin | 0,7 detik | cubic-bezier(.65, 0, .35, 1) | Terverifikasi |
| 7 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 10 | Nav sticky top-0 (terverifikasi di HTML mentah) | nav sticky | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 1 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 99 `<img>`.

## §10 Testimoni
- 5 nama pemberi testimoni: Mika Leicht (VP GTM @ Instaffo), Mareike Zeidler (Marketing Managerin @ Everii Group), Dylan Benotto (Head of Growth @ iMapper), Dr. Simon Reiser (Head of Marketing @ node.energy), Janis Zech (Founder @ Weflow). Teks testimoni TIDAK dikutip — quote text not verified. Tiga kutipan portrait singkat di "START YOUR PROJECT" tidak memiliki nama di listing — tidak dibangun sebagai testimoni bernama.

## §11 Harga
- Harga layanan: "Design to Webflow" — "Starting at €8,000", "Typically €10K – €18K done in 4–6 weeks."; "Website Rebuild" — "Starting at €10,000", "Revamping your existing website. Typically €12K – €22K, done in 4–6 weeks." Tidak ada harga untuk tab "ABM Landing Pages" dan "Ongoing Growth" (tidak dibuka).

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 657.361 byte; H1 ×1 ("Webflow Development Agency for B2B Websites: development and SEO from one team" — cocok dengan listing browser); H2 ×8; H3 ×28; 1 `<video>` (vs 0 di listing — tombol "Watch video" ada, panel media kosong); 0 `<iframe>`; 99 `<img>`; title mentah "Webflow Development Agency for B2B Websites | High End Premium Partner" (cocok). CSS: 5 chunk Next.js, total 201.071 karakter.
- **Tab title:** homepage "Webflow Development Agency for B2B Websites | High End Premium Partner"; /pricing, /contact, /careers "Not Found"; /about "About Axis Collective West | Webflow Agency for B2B Marketing Teams"; /blog "Webflow Blog: Tutorials, Updates & Expert Techniques".
- **Redirect:** homepage axiscollectivewest.example → axiscollectivewest.example.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
