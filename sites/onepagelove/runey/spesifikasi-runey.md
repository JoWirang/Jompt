# Spesifikasi — Beacon Labs 72 (batch 220, #1096)

Situs: https://beaconlabs72.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: header (logo "Beacon Labs 72", nav "Features" / "FAQ" / "Pricing" / "Updates" / "Log in" / "Start for free"); eyebrow "Beacon Labs 72 - the all-in-one tool for freelancers and small businesses"; H1 "Run your business in one place" (SEEN) + hero copy + tombol "Start for free" / "Product tour" + "Free 14-day trial. No credit card required. Set up in minutes."; panel video YouTube "Run Your Business in One Place — Invoices, Projects, CRM & More (beaconlabs72.example Demo)" by Solt Wagner (1 iframe di listing, 0 `<video>`); trio H3 "Beautiful invoices" / "One clear dashboard" / "Full business control"; carousel use-case (3 H3 listing-only); testimoni H2 "Loved by founders, freelancers and studios" (nama saja); workflow H2 "All your workflows in one place" (11 langkah, 6 listing-only); fitur H2 "Everything you need to run your business" (8 tab, detail Invoicing saja); pricing H2 "Simple, transparent pricing" (Solo $7.5/month, Team $15.83/month, Agency $32.5/month — Yearly terpilih); FAQ H2 "Frequently asked questions" + "More questions →" (5 pertanyaan tidak dikutip — tidak terbaca di laporan); "Featured on" (Product Hunt, BetaList); CTA H2 "Start your business with a beautiful invoice"; footer (tanpa email/alamat/telepon).
- Cookie banner kanan bawah di homepage, /contact, dan halaman /auth (TIDAK ditutup): "We value your privacy" + tombol "Accept all" / "Reject all" / "Customize".
- /pricing, /about, /blog, /careers REDIRECT ke /auth?redirect=… — dibangun sebagai halaman sign-in (H1 "Welcome back"). /contact REAL (H1 "Contact", form Name* / Email Address* / Message* + "Send Message", 1 iframe → panel).
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing (YouTube product tour); 0 di HTML mentah (JS-rendered).

## §2 Struktur halaman
- `index.html` — homepage.
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman sign-in /auth (H1 "Welcome back"), masing-masing mencatat redirect-nya.
- `contact.html` — halaman kontak REAL (H1 "Contact" + form).
- `style.css`, `script.js` — gaya + cookie banner lokal (Accept/Reject menyembunyikan banner di halaman ini saja).

## §3 Homepage
- Header: logo "Beacon Labs 72"; nav "Features" (tombol), "FAQ", "Pricing", "Updates", "Log in", "Start for free".
- Hero: eyebrow "Beacon Labs 72 - the all-in-one tool for freelancers and small businesses"; H1 "Run your business in one place" (SEEN); "Create beautiful invoices, quotes and proposals for your clients, manage your projects and tasks, and keep your entire business organized in one place."; tombol "Start for free" / "Product tour"; "Free 14-day trial. No credit card required. Set up in minutes."; latar hero swirl hijau.
- Panel video YouTube (labelled panel, bukan video): "Run Your Business in One Place — Invoices, Projects, CRM & More (beaconlabs72.example Demo)" by Solt Wagner; frame pertama hitam, frame berikutnya menampilkan layar produk.
- Trio: H3 "Beautiful invoices" (SEEN) + "Create beautiful invoices, quotes, and proposals with custom themes — and share them with your clients in one click."; H3 "One clear dashboard" (SEEN) + "Manage projects, tasks, and customers in a single place with a clean, visual overview of everything that matters."; H3 "Full business control" (SEEN) + "Track revenue, expenses, and invoices — all linked to your projects and clients for complete financial clarity."
- Carousel use-case (bergerak horizontal, posisi berubah antar screenshot): H3 "Quotes for small teams", "Proposals for creative agencies", "Projects for your growing business", "Tasks for productive teams", "Customers for client relationships", "Expenses for smart accounting" (SEEN); "Invoices for freelance businesses", "Cashflow for financial clarity", "Dashboard for business insights" listing-only (teks biasa + catatan).
- Testimoni: label "Testimonials"; H2 "Loved by founders, freelancers and studios" (SEEN); "Real words from real people running real businesses with Beacon Labs 72."; nama saja: Andrew Daniels (Founding Designer), Kami G. (kamistudio, owner), Simo Med (Business owner) + panel "quote text not verified". Kartu testimoni baris kedua sebagian terlihat, nama tidak terbaca — tidak dibangun.
- Workflow: label "Workflow"; H2 "All your workflows in one place" (SEEN); "Your business, one flow at a time."; ringkasan 11 langkah (tambah klien → brief → proposal → kontrak → kick-off → perencanaan → dokumentasi → tracking jam → invoice → pembayaran Stripe → receipt). Langkah SEEN (H3): "Add the client", "Capture the brief", "Send a proposal", "Sign the contract", "Kick off the project". Langkah listing-only (teks biasa + catatan, copy tidak dikutip): "Plan the work", "Document everything", "Track every hour", "Invoice in one click", "Get paid with Stripe", "Send a receipt".
- Fitur: label "Features"; H2 "Everything you need to run your business" (SEEN); "Explore our wide range of features designed to simplify invoicing, project management, and more, helping you run your business with ease."; tab: Invoicing, Time Tracking, Projects, Customers, Expenses, Dashboard, Taxes, Contract; detail Invoicing H3 "Create beautiful invoices in seconds" (SEEN) + ringkasan (invoice/quote/receipt/tax invoice satu editor, payment link + QR atau Stripe, link publik berpassword, pengiriman terjadwal, pengingat otomatis, pembayaran sebagian).
- Pricing: label "Pricing"; H2 "Simple, transparent pricing" (SEEN); "Everything you need to run your freelance business. No hidden fees."; toggle "Monthly" / "Yearly" (terpilih) / "Lifetime 🔥"; Solo "$7.5/month", "Billed yearly — $90/year (was $90)"; Team "$15.83/month", "Billed yearly — $190/year (was $190)"; Agency "$32.5/month", "Billed yearly — $390/year (was $390)"; tiap paket tombol "Start 14-day free trial"; "No credit card required. Cancel anytime. Secure payments via Polar."; "Have a question? Get in touch and we'll get back to you."
- FAQ: label "FAQ"; H2 "Frequently asked questions" (SEEN); "More questions →". Lima pertanyaan ada di page listing tetapi teksnya tidak terbaca di laporan observasi dan jawabannya tidak dibuka (tanpa klik) — pertanyaan tidak dibangun, jawaban "Answer not recorded" (lihat catatan di build).
- Featured on: label "Featured on"; logo Product Hunt dan BetaList (panel berlabel, tanpa harga).
- CTA: H2 "Start your business with a beautiful invoice" (SEEN); "Create beautiful invoices, quotes and proposals for your clients, manage your projects and customers in one place. No credit card required to start."; "Free trial. No credit card required."
- Footer: "Built for freelancers, founders and small teams."; "Everything to run your client work."; "Create invoices, manage projects, track expenses, and keep your entire business organized in one place."; H4 "Product" (Features, Pricing, Changelog, Blog); H4 "Legal" (Terms of Service, Privacy Policy, Cookie Policy, Refund Policy); wordmark besar "Beacon Labs 72"; "© 2026 Beacon Labs 72. All rights reserved."; TANPA email/alamat/telepon.
- Cookie banner kanan bawah (semua halaman): "We value your privacy"; "We use essential cookies to run the app and, with your consent, analytics cookies to improve it. See cookie policy and privacy policy."; tombol "Accept all", "Reject all", "Customize".

## §4 Sub-halaman
- /pricing, /about, /blog, /careers: REDIRECT ke https://beaconlabs72.example (dst.) — dibangun sebagai halaman sign-in: H1 "Welcome back" (SEEN); "Sign in to your account"; "or sign in with email"; "Don't have an account?"; tombol "Continue with Google", "Sign In", "Forgot password?", "Sign up"; header nav yang sama; "cookie policy", "privacy policy"; cookie banner yang sama. BUKAN halaman pricing/about/blog/careers — tidak ada kontennya yang teramati.
- /contact: REAL, tanpa redirect, tab title "Contact Beacon Labs 72 — Get in Touch": H1 "Contact" (SEEN); "Have a question or need help? We'd love to hear from you."; form tertanam (1 iframe → panel berlabel) dengan field "Name*", "Email Address*", "Message*" dan tombol "Send Message"; header + footer seperti homepage; TANPA email/alamat/telepon di atas.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing (YouTube product tour); 0 di HTML mentah (JS-rendered — dibangun sebagai panel berlabel). Gambar mentah: 1 `<img>` (favicon preloader).
- Animasi terukur (terminal): preloader pulse-logo 1.5s ease-in-out infinite; preloader fade opacity/visibility 0.5s ease-out; featured-ticker 20s linear infinite; fade-in .4s ease-out; accordion-down/up .2s ease-out; spin 1s linear infinite; transisi default .15s cubic-bezier(.4,0,.2,1). Keyframes (17): accordion-down, accordion-up, bubbleIn, bubbleOut, chatBubblesIn, chatBubblesOut, collapsible-down, collapsible-up, enter, exit, fade-in, fadeSlideUp, featured-ticker, ping, pulse, spin, task-glow-flash.
- Gerakan teramati di browser tanpa durasi terukur: carousel use-case dan workflow steps bergerak horizontal (posisi berubah antar screenshot); frame video YouTube berubah antar load.
- Diskrepansi image-check browser (logo 73×20, 8 gambar carousel, 4 gambar footer sempat dilaporkan unavailable padahal terlihat) — dicatat di §12 saja, BUKAN kegagalan terkonfirmasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Poppins (sans); font invoice-theme di Google Fonts: Allura, Inter, Playfair Display, Space Mono; Fontshare: Satoshi, Clash Display, General Sans, Switzer, Stardom, Sentient, Nippo, Cabinet Grotesk, Gambetta; CSS import Instrument Serif.
- Warna: latar terang; aksen hijau (hero swirl hijau).
- `prefers-reduced-motion: reduce` ADA (1 aturan).

## §7 Animasi — ringkasan
- Keyframes (17): lihat §5. Terukur: pulse-logo 1.5s ease-in-out infinite (preloader, inline style di HTML mentah); preloader fade 0.5s ease-out; featured-ticker 20s linear infinite; fade-in .4s ease-out; accordion-down/up .2s ease-out; collapsible-down/up .3s ease-out; bubbleIn .3s ease-out; chatBubblesIn .25s ease-out; scale-in .2s ease-out; task-glow-flash .8s ease-out; ping 1s cubic-bezier(0,0,.2,1) infinite; pulse 2s cubic-bezier(.4,0,.6,1) infinite; spin 1s linear infinite.
- Transisi: default .15s (17×) cubic-bezier(.4,0,.2,1) (tersering, 18×); .3s, .5s, 1s, .2s, .7s.
- Preloader: `<div id="preloader">` position:fixed inset:0 z-index:9999, background #f8f8f8, logo 32px opacity .5 dengan pulse-logo 1.5s.
- Tanpa elemen loader lain di CSS ("loader"/"spinner" 0× di CSS).
- Pilihan replika (dicatat, bukan nilai situs): animasi fade-in .4s pada cookie banner dan featured-ticker 20s pada baris "Featured on" mengikuti nilai CSS terukur; tidak ada durasi karangan lain.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Preloader pulse-logo | 1,5 detik | ease-in-out | Terverifikasi |
| 2 | Preloader fade (opacity/visibility) | 0,5 detik | ease-out | Terverifikasi |
| 3 | featured-ticker | 20 detik | linear | Terverifikasi |
| 4 | fade-in | 0,4 detik | ease-out | Terverifikasi |
| 5 | accordion-down/up | 0,2 detik | ease-out | Terverifikasi |
| 6 | Transisi default | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 7 | Carousel use-case tiles (gerakan horizontal teramati, durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Workflow steps (gerakan horizontal teramati, durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | spin | 1 detik | linear | Terverifikasi |
| 10 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0 di HTML mentah; 1 di listing (YouTube product tour — dibangun sebagai panel berlabel). Gambar mentah: 1 `<img>` (favicon preloader).

## §10 Testimoni
- Nama saja: Andrew Daniels (Founding Designer), Kami G. (kamistudio, owner), Simo Med (Business owner). Teks testimoni TIDAK dikutip — panel "quote text not verified".

## §11 Harga
- Solo $7.5/month (billed yearly $90/year, was $90); Team $15.83/month (billed yearly $190/year, was $190); Agency $32.5/month (billed yearly $390/year, was $390). Toggle Yearly terpilih. Bukan produk e-commerce.

## §12 Catatan dan perbedaan
- **Raw H1 berbeda dari browser:** 0 H1 di HTML mentah (JS-rendered) vs H1 "Run your business in one place" SEEN di browser — build mengikuti browser. Menunggu verifikasi Moy.
- **Raw iframe berbeda dari browser:** 0 iframe di HTML mentah vs 1 iframe (YouTube) di listing browser — build mengikuti browser (panel berlabel). Menunggu verifikasi Moy.
- **Diskrepansi image-check:** logo 73×20 (353,27), 8 gambar carousel, 4 gambar footer sempat dilaporkan unavailable padahal terlihat di screenshot — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×0; H2 ×0; 0 tag `<video>`; 0 `<iframe>`; 1 `<img>`; CSS eksternal 1 file (173.879 karakter); homepage 4.242 byte (JS app shell, `<div id="root">`).
- **Redirect:** /pricing, /about, /blog, /careers → /auth?redirect=… (sign-in); /contact tanpa redirect.
- **Tab title:** homepage + 4 halaman auth "Beacon Labs 72 — Invoices, Projects & Clients in One Place"; /contact "Contact Beacon Labs 72 — Get in Touch".
- **§8A counts:** V=8, B=2, X=0. Filled: 16/20.
