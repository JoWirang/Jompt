# SPESIFIKASI REPLIKA — Column (#771, Lapa, batch 155)

## 1. IDENTITAS
- Situs: Column — https://cinderworks60.example
- Nomor: #771 (fase 2 Lapa)
- Folder: `lapa/column/`
- Judul tab homepage: "Column | The platform bank built for scale"

## 2. RINGKASAN
Column adalah bank berlisensi nasional untuk developer: homepage hero "Move, hold, and lend the dollar at scale"; kartu akun contoh; logo "TRUSTED AT SCALE"; statistik $4.5T+ volume, uptime 99.999%, No. 1 real-time payments, $100B+ pembayaran internasional; tab pelanggan (Brex, Mercury, Ramp, Best Egg); demo produk interaktif; "DEVELOPER FIRST"; diagram infrastruktur; tab "COLUMN FOR"; daftar produk; CTA "Start building today". /pricing redirect ke homepage (tidak ada halaman pricing); /about 404 "Page not found"; /blog live (12 post); /contact live (form); /careers live (25 peran). Cookie dialog muncul setelah scroll. TIDAK ADA video.

## 3. STRUKTUR NAVIGASI
- Announcement bar: "Announcing four new products. Watch the keynote."
- Header (position:relative — BUKAN sticky, terverifikasi di CSS; varian hide-on-scroll translate3d(0,-100%,0)): logo "column" kiri; Products, Developers, Blog, Company, "Sign in", "Get started".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline): #0b1b34 (navy, theme-color), #167e6c (teal, tersering 43×), #3a5057, #465962, #232730, #ffffff, #ec652b, #5366eb.
- Font (terminal): Inter, Suisse Neue / SuisseIntl, SuisseIntlMono, ryry.
- Ukuran teks tersering (terminal): 12px, 14px, 16px, 20px, 24px. Radius tersering: 8px, 4px, 50%, 12px. Breakpoint: 640 / 768 / 870 / 1024 / 1112px. prefers-reduced-motion: 0 aturan.
- H1 (CSS): font-size 2.5rem, line-height 2.75rem, letter-spacing -0.015em.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Move, hold, and lend the dollar at scale"; sub-copy "The only nationally chartered bank designed to help you build and fund new financial products"; tombol "Sign up" / "Documentation"; kartu akun contoh ("Operating Account", "New York, NY", "$10,293.29 (US dollar)"; "John Doe", "London, UK", "£9,102.07 GBP"; "International Wire", "Completed") di atas panel kode JSON/API.
2. "TRUSTED AT SCALE" — logo: carta, Mercury, Wise, Brex, ramp, BILT, bill, finvari, Best Egg.
3. Statistik: "$4.5T+ / Annual transaction volume", "99.999% / Uptime, highest of any bank", "No. 1 / Issuer of real-time payments in the US", "$100B+ / International payments processed annually".
4. Tab pelanggan Brex / Mercury / Ramp / Best Egg; H3 "Moving hundreds of billions a month for the world's most sophisticated tech companies and financial institutions"; testimoni Brex — nama saja (Pedro Franceschi, Founder and CEO, Brex), teks quote TIDAK dibangun.
5. Demo produk: tab "Bank Accounts" / "Domestic Payments" / "International Payments"; "Operating Account •••9921" saldo "$12,340,111.89 (US dollar)"; transaksi "-$48,920.21 (US dollar) / Payroll Clearing", "$48,920.21 (US dollar)", "-$4,250.00 (US dollar)", "€4,240.00 EUR"; panel "REQUEST" / "RESPONSE" curl + JSON untuk transfer ACH $3,923.70.
6. "DEVELOPER FIRST" — "Close to the metal", "Scale for every size", link "Read our docs".
7. "INFRASTRUCTURE" — H3 "Flexible building blocks built on US dollar"; diagram stack: "Company", "Column", "Middleware providers", "Core systems", "Sponsor banks", "Federal Reserve"; "Payments products", "Bank Accounts", "Card programs", "Lending", masing-masing dengan contoh curl.
8. "COLUMN FOR" — tab "Technology companies", "US Banks", "International Banks", "Real Estate"; kartu ACH "Visa Settlement" routing number "121145307", akun "••••• 9957".
9. "PRODUCTS" — H3 "Building blocks for the future of financial products"; "Lightweight payments & deposit products", "Flexible card products for your program", "Scale lending programs faster and cheaper"; link ACH, Wire, Realtime, Book Transfers, Checks, Bank Accounts, Stablecoins, Global Banking, Multicurrency, Card Issuing, Credit, Debit, Prepaid, Loan Origination, Loan Purchase, Debt Financing.
10. Closing: H2 "Start building today" — "Build your own products, on your terms, without layers in between."; 3 kartu: "Documentation / Explore our APIs", "Get started / Quickly get up to speed", "Contact sales / Come and say hello".
11. Footer: kolom Products / Developers / Company (About, Blog, Careers, Press, Security, Privacy Notice, Documentation, Changelog, dan link produk di atas). TIDAK ADA baris copyright/legal yang terlihat di viewport footer homepage.

## 6. HARGA & STATISTIK
- TIDAK ADA harga layanan Column sendiri di mana pun (homepage maupun sub-page). /pricing redirect ke homepage.
- Statistik: $4.5T+ volume transaksi tahunan; 99.999% uptime; No. 1 issuer real-time payments di AS; $100B+ pembayaran internasional per tahun.
- Angka contoh (bukan harga): saldo akun dan transaksi di atas; transfer ACH $3,923.70.
- Mata uang: literal "USD" muncul di kartu akun contoh dan demo ("$10,293.29 USD", "$12,340,111.89 USD", "-$48,920.21 USD", "$48,920.21 USD", "-$4,250.00 USD") dan di H3 "Flexible building blocks built on USD" — ditulis deskriptif "US dollar" di build (lihat §12).

## 7. DETAIL HOMEPAGE
- H1: "Move, hold, and lend the dollar at scale" (level 1; 1× di HTML mentah).
- H2: hanya "Start building today" (CTA penutup) + footer H2 "Products", "Developers", "Company". H3: "Moving hundreds of billions a month for the world's most sophisticated tech companies and financial institutions", "The only bank built from the ground up for developers", "Flexible building blocks built on USD", "Building blocks for the future of financial products".
- Cookie dialog: TIDAK terlihat saat load pertama; muncul setelah scroll, fixed kiri bawah: "We use cookies to analyze our traffic and create a smooth user experience." dengan tombol "Reject" dan "Accept". Tetap ada di footer. Dibangun oleh CookieYes (3 "cookie" di HTML mentah).
- Animasi (observasi): beberapa section tampil pudar/panel putih kosong saat pertama di-scroll (terutama panel pelanggan/demo dan kartu Lending), lalu tampil penuh di tampilan berikutnya — konsisten dengan scroll-triggered fade-in. TIDAK ADA autoplay video, gerakan carousel, atau spinner.
- Loader: TIDAK ADA elemen loader/spinner. Satu-satunya "loader" di HTML mentah adalah id "gatsby-script-loader" (script Gatsby, bukan loader visual).
- Video: TIDAK ADA video / iframe di halaman mana pun. 0 &lt;video&gt; di HTML mentah.
- Reload: reload 1x dari footer mempertahankan URL, judul, posisi scroll di footer; halaman, header, dan cookie dialog tampil lagi seperti sebelumnya.
- Footer: TIDAK ADA baris copyright/legal yang terlihat di viewport footer homepage.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | animation fadeInUp/slideUp/blurOut 1500ms ada di CSS | cubic-bezier(0.1,0,0.1,1) | terverifikasi |
| 2 | Header | header position:relative (terverifikasi di CSS); hide-on-scroll translate3d(0,-100%,0) | tidak tercatat | terverifikasi |
| 3 | Scroll fade-in | transition opacity 0.6s / 0.8s ease-out ada di CSS | cubic-bezier(0.76,0,0.24,1) / ease-out | terverifikasi |
| 4 | Demo sticky panels | position:sticky demo-sticky-frame / advantage-sticky-frame ada di CSS | tidak tercatat | terverifikasi |
| 5 | Logo marquee | animation 19.6s / 20s linear infinite ada di CSS | linear | terverifikasi |
| 6 | Blink | animation blink 1.5s ease infinite ada di CSS | ease | terverifikasi |
| 7 | Tombol/hover | transition 150/200/300ms; box-shadow 0.2s ada di CSS | tidak tercatat | terverifikasi |
| 8 | Hero globe scale | animation hero-globe-scale 0.35s ease forwards 0.35s ada di CSS | ease | terverifikasi |
| 9 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 10 | Loader | tidak ada elemen loader di HTML mentah (hanya id gatsby-script-loader) | tidak tercatat | terverifikasi |
| 11 | Cookie dialog | cookie dialog teramati di browser (muncul setelah scroll; Reject / Accept); 3 "cookie" di HTML mentah (CookieYes) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tab pelanggan (Brex/Mercury/Ramp/Best Egg) dan tab demo (Bank Accounts/Domestic Payments/International Payments) dan tab "COLUMN FOR" — dibangun sebagai tab statis.
- Testimoni Brex: panel catatan nama saja + "Quote text not verified".
- Cookie dialog: fixed kiri bawah, tombol Reject/Accept (menutup dialog di build).
- Panel kode JSON/API: panel berlabel, bukan respons API live.

## 9. SUBPAGE
- /pricing — REDIRECT ke https://cinderworks60.example (diuji 2x: tab homepage dan tab baru — keduanya kembali ke homepage). BUKAN halaman terpisah. pricing.html mereplikasi homepage. H1: "Move, hold, and lend the dollar at scale".
- /about — 404. H1: "Page not found". Teks: "We weren't able to find what you are looking for." Link: "Go home." Gambar batu terpahat "column" (panel berlabel). Header dan footer normal ("Column N.A. Member FDIC", "Privacy Notice", "Privacy Policy"). TIDAK ADA cookie dialog di tampilan 404 awal.
- /blog — live (trailing slash ditambah). H1: "Blog". TIDAK ADA H2; judul post H3; "Latest from our changelog" dan "Sign up for updates" adalah H4. Grid 12 post (judul, tanggal, penulis — lihat §7 detail di laporan): "Multicurrency", "Global banking", "Full-stack card issuing", "Stablecoins", "Completing the stack: A bank built for developers", "Rebuilding Column's Documentation", "Credit at Column", "Debugging equity: Rebuilding Column's cap table", "Realtime payments at Column", "Announcing Column", "Hiring at Column", "Funding Column". Changelog: "Multicurrency — Sep 16, 2026", "Global banking — Sep 16, 2026", "Stablecoins — Sep 16, 2026", "Full-stack card issuing — Sep 16, 2026", "New documentation experience — Jun 18, 2026". Form email placeholder "hello@cinderworks60.example", tombol "Sign up". Cookie dialog muncul (kiri bawah).
- /contact — live (trailing slash ditambah). H1: "Contact us". TIDAK ADA H2 konten. Teks: "If you're interested in learning more about Column, or are looking to get in touch, fill out the form below and we'll be in touch." Kanan: "Chat with sales" + tombol "Talk to sales". Form: "Full name", "Work email", "Company name", "Company website", "Company size" (1-50, 51-200, 201-500, 501-1,000, 1,001-5,000, 5,000+), "How can we help?" (General, Support, Sales, Press, Compliance, Partnerships, Recruiting, Other), field "Message" panjang, tombol "Submit", link "Looking to sign up? Sign up here." Cookie dialog muncul setelah scroll.
- /careers — live (trailing slash ditambah). Label H4 "Careers" di atas H1 "Come help build the backbone of modern financial services." H2: "Open roles". Judul peran adalah H4. Hero: "But be ready for it to be a bit weird... _" dan "All Column employees subject to duplication. Join at your own risk." Foto kantor (panel berlabel). Intro: Column bukan perusahaan teknologi atau bank biasa; baca company page dan filosofi funding/hiring sebelum melamar; tim kecil yang berencana tetap kecil, hiring sedikit orang lewat proses partly asynchronous dengan take-home work. 25 peran (lihat careers.html). Catatan: "We're mostly hiring locally in the San Francisco Bay Area, however will be open to remote for exceptional candidates." Link "Notice to Recruiters & Staffing Agencies". Footer termasuk "Column N.A. Member FDIC". Tampilan pertama setelah navigasi seluruhnya blank/putih, lalu tampil penuh di observasi berikutnya (brief fade-in/loading delay). Cookie dialog muncul setelah scroll.

## 10. FOOTER
- Lihat §5 butir 11 dan §9.

## 11. ALUR PENGGUNA
- Hero → logo → statistik → tab pelanggan → demo → developer first → infrastruktur → column for → produk → CTA → footer.
- /pricing → homepage; /about → 404; /blog, /contact, /careers → halaman live.

## 12. YANG BELUM PASTI
- Literal "USD" di situs ("$10,293.29 USD", "$12,340,111.89 USD", "-$48,920.21 USD", "$48,920.21 USD", "-$4,250.00 USD", H3 "Flexible building blocks built on USD") ditulis deskriptif "US dollar" di build, sesuai keputusan Jo 26 Nov 2026.
- /pricing redirect ke homepage (2x diuji); /about 404.
- Testimoni Brex: nama + peran saja; teks quote TIDAK dibangun.
- Header BUKAN sticky (position:relative di CSS) — berbeda dari banyak situs lain; build mengikuti CSS.
- 0 &lt;video&gt; di HTML mentah; 1 "loader" (hanya id gatsby-script-loader); 3 "cookie" (CookieYes) — konsisten dengan observasi browser.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers — pricing = homepage).
- §8A counts: 11 baris (10V/0B/1X); sel Durasi/Easing terisi: 16.
