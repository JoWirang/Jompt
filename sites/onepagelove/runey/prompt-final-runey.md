# Prompt Final — Beacon Labs 72 (batch 220, #1096)

Replika website https://beaconlabs72.example (Beacon Labs 72 — invoices, projects & clients untuk freelancer). Semua copy ditulis dari laporan inspeksi visual batch 220 bagian #1096; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: header + hero (H1 "Run your business in one place") + panel video YouTube + trio fitur + carousel use-case + testimoni (nama saja) + workflow 11 langkah + fitur 8 tab + pricing Yearly + FAQ + "Featured on" + CTA + footer + cookie banner.
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman sign-in /auth (H1 "Welcome back"), masing-masing mencatat redirect-nya; BUKAN halaman pricing/about/blog/careers.
- `contact.html` — halaman kontak REAL (H1 "Contact" + form Name*/Email Address*/Message* + "Send Message").

## Struktur homepage
- Header: logo "Beacon Labs 72"; nav "Features", "FAQ", "Pricing", "Updates", "Log in", "Start for free".
- Hero: eyebrow "Beacon Labs 72 - the all-in-one tool for freelancers and small businesses"; H1 "Run your business in one place"; "Create beautiful invoices, quotes and proposals for your clients, manage your projects and tasks, and keep your entire business organized in one place."; tombol "Start for free" / "Product tour"; "Free 14-day trial. No credit card required. Set up in minutes."; panel video YouTube "Run Your Business in One Place — Invoices, Projects, CRM & More (beaconlabs72.example Demo)" by Solt Wagner (frame pertama hitam).
- Trio: H3 "Beautiful invoices" + copy; H3 "One clear dashboard" + copy; H3 "Full business control" + copy.
- Carousel: H3 SEEN "Quotes for small teams", "Proposals for creative agencies", "Projects for your growing business", "Tasks for productive teams", "Customers for client relationships", "Expenses for smart accounting"; listing-only (teks biasa + catatan) "Invoices for freelance businesses", "Cashflow for financial clarity", "Dashboard for business insights".
- Testimoni: label "Testimonials"; H2 "Loved by founders, freelancers and studios"; "Real words from real people running real businesses with Beacon Labs 72."; nama saja Andrew Daniels, Kami G., Simo Med + panel "quote text not verified".
- Workflow: label "Workflow"; H2 "All your workflows in one place"; "Your business, one flow at a time."; ringkasan 11 langkah; H3 SEEN "Add the client", "Capture the brief", "Send a proposal", "Sign the contract", "Kick off the project"; listing-only (teks biasa + catatan) "Plan the work", "Document everything", "Track every hour", "Invoice in one click", "Get paid with Stripe", "Send a receipt".
- Fitur: label "Features"; H2 "Everything you need to run your business"; intro fitur; tab Invoicing, Time Tracking, Projects, Customers, Expenses, Dashboard, Taxes, Contract; H3 "Create beautiful invoices in seconds" + ringkasan detail Invoicing.
- Pricing: label "Pricing"; H2 "Simple, transparent pricing"; "Everything you need to run your freelance business. No hidden fees."; toggle Monthly / Yearly (terpilih) / Lifetime 🔥; Solo $7.5/month ($90/year, was $90), Team $15.83/month ($190/year, was $190), Agency $32.5/month ($390/year, was $390); tiap paket "Start 14-day free trial"; "No credit card required. Cancel anytime. Secure payments via Polar."; "Have a question? Get in touch and we'll get back to you."
- FAQ: label "FAQ"; H2 "Frequently asked questions"; "More questions →"; 5 pertanyaan tidak dibangun (teks tidak terbaca di laporan), jawaban "Answer not recorded".
- Featured on: panel logo Product Hunt, BetaList.
- CTA: H2 "Start your business with a beautiful invoice"; copy CTA; "Free trial. No credit card required."
- Footer: "Built for freelancers, founders and small teams."; "Everything to run your client work."; "Create invoices, manage projects, track expenses, and keep your entire business organized in one place."; H4 "Product" (Features, Pricing, Changelog, Blog); H4 "Legal" (Terms of Service, Privacy Policy, Cookie Policy, Refund Policy); wordmark "Beacon Labs 72"; "© 2026 Beacon Labs 72. All rights reserved."; TANPA email/alamat/telepon.
- Cookie banner kanan bawah (semua halaman, TIDAK ditutup): "We value your privacy"; "We use essential cookies to run the app and, with your consent, analytics cookies to improve it. See cookie policy and privacy policy."; tombol "Accept all", "Reject all", "Customize".

## Struktur sign-in (/pricing, /about, /blog, /careers)
- H1 "Welcome back"; "Sign in to your account"; "or sign in with email"; "Don't have an account?"; tombol "Continue with Google", "Sign In", "Forgot password?", "Sign up"; header nav yang sama; "cookie policy", "privacy policy"; cookie banner yang sama.

## Struktur kontak
- H1 "Contact"; "Have a question or need help? We'd love to hear from you."; panel form (iframe) dengan field "Name*", "Email Address*", "Message*" dan tombol "Send Message"; TANPA email/alamat/telepon di atas.

## Gaya
- Latar terang; aksen hijau; hero swirl hijau.
- Font: Poppins (sans).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b220-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs72.example — dicek terminal 29 Nov 2026, homepage 4.242 byte (JS app shell, `<div id="root">`), CSS eksternal 1 file (index.css, 173.879 karakter).
- Font: Poppins (sans); font invoice-theme: Allura, Inter, Playfair Display, Space Mono, Satoshi, Clash Display, General Sans, Switzer, Stardom, Sentient, Nippo, Cabinet Grotesk, Gambetta; CSS import Instrument Serif.
- Durasi & easing: 17 keyframes (accordion-down, accordion-up, bubbleIn, bubbleOut, chatBubblesIn, chatBubblesOut, collapsible-down, collapsible-up, enter, exit, fade-in, fadeSlideUp, featured-ticker, ping, pulse, spin, task-glow-flash); pulse-logo 1.5s ease-in-out infinite (preloader, inline style di HTML mentah); preloader fade opacity/visibility 0.5s ease-out; featured-ticker 20s linear infinite; fade-in .4s ease-out; accordion-down/up .2s ease-out; collapsible-down/up .3s ease-out; bubbleIn .3s ease-out; chatBubblesIn .25s ease-out; scale-in .2s ease-out; task-glow-flash .8s ease-out; ping 1s cubic-bezier(0,0,.2,1) infinite; pulse 2s cubic-bezier(.4,0,.6,1) infinite; spin 1s linear infinite; transisi default .15s (17×) cubic-bezier(.4,0,.2,1) (tersering, 18×); position:fixed 1× dan sticky 1× (kelas utilitas Tailwind); `prefers-reduced-motion: reduce` ADA (1 aturan).
- Layout & mobile: breakpoint min-width 640 / 768 / 1024 / 1280 / 1400 / 1536; radius tersering 9999px.
- Yang BELUM TERAMATI: durasi gerakan carousel use-case dan workflow steps (teramati bergerak di browser, durasi tidak terukur di CSS/HTML).
- Raw: H1 ×0 (JS-rendered — build mengikuti browser); H2 ×0; 0 tag `<video>`; 0 `<iframe>` (listing browser 1 — YouTube, JS-rendered, dibangun sebagai panel); 1 `<img>` (favicon preloader).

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
