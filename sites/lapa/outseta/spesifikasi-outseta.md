# SPESIFIKASI REPLIKA — Bramble Labs 13 (#773, Lapa, batch 155)

## 1. IDENTITAS
- Situs: Bramble Labs 13 — https://bramblelabs13.example
- Nomor: #773 (fase 2 Lapa)
- Folder: `lapa/Bramble Labs 13/`
- Judul tab homepage: "Bramble Labs 13 | Membership Management Software"

## 2. RINGKASAN
Bramble Labs 13 adalah software membership all-in-one untuk founder SaaS dan situs membership. Homepage: hero "Launch and Grow Your Membership"; logo strip; statistik 350+ founders, $2.5M+ generated, 0% transaction fees; 9 kartu testimoni; 8 seksi fitur; tabel perbandingan $49/mo vs Memberstack/Stripe Billing; "Styled to fit right in"; "Quit context switching" / "The all-in-one stack for $49/mo"; "From the blog"; CTA "Get started today". /pricing live (Monthly $49/mo, Yearly $39/mo, Enterprise $549/mo); /blog live (featured image belum termuat); /about, /contact, /careers semuanya 404 "Shish kebab!". Iframe "Bramble Labs 13 Assistant" ada di semua halaman. TIDAK ADA cookie dialog, TIDAK ADA video.

## 3. STRUKTUR NAVIGASI
- Header sticky: logo "Bramble Labs 13"; Products, Pricing, Templates, Blog, About, Contact; "Log in", "Get started".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Webflow): #3898ec, #fafafa, #9b9b9b, #0073e6, #c8c8c8, #e2e2e2, #5d6c7b, #0082f3, #f9f906. Aksen pink #FD6E6E dan gelap #1E1E1E dari swatch di homepage.
- Font (terminal): Inter Var, Fraunces, Chakra Petch, JetBrains Mono, Kaio, Permanent Marker.
- Ukuran teks tersering (terminal): 14px, 18px, 12px, 24px. Radius tersering: 3px, 2px, 4px, 50%, 30px. Breakpoint Webflow: 991 / 767 / 479px. prefers-reduced-motion: 0 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Launch and Grow Your Membership"; H2 "The all-in-one platform that helps you launch and grow your membership site"; copy "All-in-one membership software for SaaS & membership site founders"; "No credit card required. 7-day free trial."; tombol "Get started free" dan "Start my free trial"; panel screenshot produk.
2. "Trusted by founders everywhere" (H2) — logo strip: Hopper HQ, Dime, Niche Pursuits, Proppy, The Future, Zirtual, Infraspeak (8 logo).
3. Statistik: "350+ founders", "$2.5M+ generated", "0% transaction fees", "$0 marketing spend", "$0 advertising spend".
4. "Don't just take our word for it" (H2) — 9 kartu testimoni dari founder (Hopper HQ, Dime, Niche Pursuits, Proppy tercatat; 5 nama lain tidak tercatat) — nama/perusahaan saja, teks quote TIDAK dibangun.
5. "All the tools you need to build and grow your membership business" (H2) — Sales Funnel ("Automate your sales funnel"), Billing ("Get paid, on time, every time"), Email Marketing ("Email marketing that just works"), CRM ("A CRM that actually helps you sell"), Helpdesk ("Support your customers, effortlessly"), Analytics ("Know what's working (and what's not)"), Integrations ("Connects with the tools you already use"), Pricing ("Pricing that pays for itself").
6. "Pricing that pays for itself" — tabel perbandingan: Bramble Labs 13 "$49/mo" vs Memberstack dan Stripe Billing, baris "$0" untuk CRM, Billing, Email Marketing, Helpdesk, Analytics, Marketing, dan "$0" transaction fees. Harga kompetitor TIDAK tercatat.
7. "Styled to fit right in" (H2) — swatch warna "#FD6E6E", "#1E1E1E".
8. "Quit context switching" (H2) / "The all-in-one stack for $49/mo" (H2).
9. "From the blog" — kartu artikel: "The ultimate guide to membership site software", "How to Create a Subscription-Based Business", "Bramble Labs 13 vs Memberstack", "Bramble Labs 13 vs MemberPress", "Bramble Labs 13 vs Stripe Billing", "Bramble Labs 13 vs Shopify", "Bramble Labs 13 vs Wild Apricot", "Bramble Labs 13 vs WordPress Membership Plugins", "How to choose the best membership software for your business", "How to Start a Membership Site (and why you should)".
10. "Get started today" (H2) — "7-day free trial" / "No credit card required", tombol "Get started free".
11. Footer: Product (Pricing, Templates, Features, Integrations, Changelog, Roadmap), Resources (Blog, Help Center, API Documentation, Community, Status, Support), Company (About, Contact, Careers, Press, Legal, Privacy Policy, Terms of Service), sosial X, LinkedIn, YouTube, "© 2025 Bramble Labs 13, Inc." / "All rights reserved".

## 6. HARGA & STATISTIK
- Homepage: "The all-in-one stack for $49/mo"; tabel perbandingan Bramble Labs 13 "$49/mo".
- /pricing: Monthly $49/mo, Yearly $39/mo ("Save 20%"), Enterprise $549/mo. Perbandingan: "Your old stack $202/mo $2,424/yr" vs "Bramble Labs 13 $49/mo $588/yr", "Save $1,836/yr".
- Statistik: 350+ founders; $2.5M+ generated; 0% transaction fees; $0 marketing spend; $0 advertising spend.
- Mata uang hanya simbol "$"; TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: "Launch and Grow Your Membership" (level 1; 1× di HTML mentah).
- H2 (persis): "The all-in-one platform that helps you launch and grow your membership site", "Trusted by founders everywhere", "Don't just take our word for it", "All the tools you need to build and grow your membership business", "The ultimate guide to membership site software", "How to Create a Subscription-Based Business", "Bramble Labs 13 vs Memberstack", "Bramble Labs 13 vs MemberPress", "Bramble Labs 13 vs Stripe Billing", "Bramble Labs 13 vs Shopify", "Bramble Labs 13 vs Wild Apricot", "Bramble Labs 13 vs WordPress Membership Plugins", "How to choose the best membership software for your business", "How to Start a Membership Site (and why you should)", "Quit context switching", "Styled to fit right in", "The all-in-one stack for $49/mo", "Get started today".
- Iframe: 1 iframe di HTML mentah — "Bramble Labs 13 Assistant" (src bramblelabs13.example), tombol pink bundar kanan bawah + kartu teaser "Ask about integrations, APIs, getting started, or anything in our docs. If your question isn't answered, you can always submit a support ticket." TIDAK diklik. Di build diganti panel berlabel (iframe tidak di-embed).
- Animasi: TIDAK ADA gerakan yang terlihat dari screenshot; section muncul saat di-scroll. Reload mengembalikan posisi scroll di footer, halaman tampil identik.
- Cookie dialog: TIDAK ADA di halaman mana pun. Loading spinner: TIDAK ADA. Sign-in wall / bot check: TIDAK ADA.
- Video: TIDAK ADA video yang terlihat diputar di halaman mana pun. 0 &lt;video&gt; di HTML mentah.
- Gambar homepage termuat di tiap viewport (0–13 ter-decode, 0 pending/unavailable di tampilan yang dicek).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Spin | animation spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 4 | Tombol/hover | transition .2s/.3s/.4s ada di CSS | cubic-bezier(.86,0,.07,1) / ease-in-out | terverifikasi |
| 5 | Scroll fade-in | tidak ada animasi teramati di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 7 | Loader | 0 "loader" di HTML mentah | tidak tercatat | terverifikasi |
| 8 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |
| 9 | Iframe Assistant | 1 iframe di HTML mentah (Bramble Labs 13 Assistant, bramblelabs13.example) | tidak tercatat | terverifikasi |
| 10 | Gambar pending (blog) | gambar featured blog belum termuat saat sampling (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Testimoni: 9 panel catatan (4 dengan nama perusahaan, 5 tanpa nama tercatat) — teks quote TIDAK dibangun.
- Tabel perbandingan: harga kompetitor TIDAK tercatat — dibangun sebagai "Not recorded".
- Assistant: tombol pink + kartu teaser sebagai panel berlabel (bukan iframe live).
- FAQ pricing: 8 pertanyaan, jawaban TIDAK tercatat (collapsed) — dibangun sebagai catatan.

## 9. SUBPAGE
- /pricing — live. H1: "Pricing that pays for itself". H2: "WHAT DOES Bramble Labs 13 DO?", "TESTIMONIALS", "FAQ", "Get started today". Toggle Monthly/Yearly di atas; Monthly $49/mo, Yearly $39/mo "Save 20%", Enterprise $549/mo. Perbandingan "Your old stack $202/mo $2,424/yr" vs "Bramble Labs 13 $49/mo $588/yr", "Save $1,836/yr". Copy plan: "Everything you need to launch and grow your membership business", "No credit card required. 7-day free trial." Fitur: unlimited contacts, team members, products, email sends, helpdesk tickets, pages, forms, automations, integrations, API calls, webhooks, custom domains, SSL certificates, storage, bandwidth. FAQ 8 pertanyaan: "What is Bramble Labs 13?", "How does the free trial work?", "Do you charge transaction fees?", "Can I cancel anytime?", "Do you offer refunds?", "What payment methods do you accept?", "Can I migrate from another platform?", "Do you offer discounts for non-profits?" — jawaban TIDAK tercatat.
- /about — 404. H1: "Shish kebab!". TIDAK ADA H2. Template 404 situs: TIDAK ADA navigasi header dan footer. Copy: "The page you're looking for doesn't exist." / "Email us (support(at)bramblelabs13.example) the URL of the page you were looking for and we'll get this fixed." / "Thanks for being a wonderful human!" Tombol "Back to home" di kiri atas; foto shish kebab di atas barbekyu (panel berlabel). Iframe Assistant tetap ada di kanan bawah.
- /blog — live. H1: "Additional Guides" (satu-satunya level-1 di struktur halaman; tidak ada H1 besar yang terlihat di atas screenshot — bagian atas halaman adalah artikel featured). H2: 10 judul panduan + "Get started today". Layout: header/nav seperti homepage; field "Search"; tombol kategori "All", "Membership", "SaaS", "Billing", "Marketing", "Integrations", "Company", "News"; artikel featured besar ("The ultimate guide to membership site software", "Nov 26, 2025", "20 min read"); grid "Additional Guides" dengan kartu artikel bertanggal Nov 2025 (mis. "Nov 25, 2025", "Nov 24, 2025", "Nov 21, 2025", "Nov 20, 2025"); CTA "Get started today" dan footer standar. Loading: area gambar featured besar blank/putih di screenshot; browser melaporkan 2 gambar pending saat sampling — gambar featured (656 × 369 px) dan avatar 32 × 32 px — loading belum selesai. TIDAK ADA cookie dialog dan video; iframe Assistant ada.
- /contact — 404, template identik dengan /about. H1: "Shish kebab!". TIDAK ADA H2. TIDAK ADA form kontak atau halaman detail kontak yang termuat.
- /careers — 404, template identik dengan /about dan /contact. H1: "Shish kebab!". TIDAK ADA H2. TIDAK ADA daftar lowongan yang termuat.

## 10. FOOTER
- Lihat §5 butir 11. Catatan: footer menautkan About, Contact, dan Careers, tetapi URL tersebut mengembalikan halaman 404 (lihat §9).

## 11. ALUR PENGGUNA
- Hero → logo → statistik → testimoni → fitur → perbandingan harga → swatch → quit context switching → blog → CTA → footer.
- /pricing, /blog → halaman live; /about, /contact, /careers → 404 "Shish kebab!".

## 12. YANG BELUM PASTI
- 0 &lt;video&gt; di HTML mentah; 1 iframe (Bramble Labs 13 Assistant); 0 "loader"; 0 "cookie" — konsisten dengan observasi browser.
- Harga kompetitor di tabel perbandingan TIDAK tercatat di laporan — dibangun sebagai "Not recorded".
- 9 kartu testimoni: hanya 4 perusahaan tercatat (Hopper HQ, Dime, Niche Pursuits, Proppy); 5 lainnya tanpa nama.
- Jawaban FAQ pricing TIDAK tercatat (collapsed).
- CSS Font Awesome + Phosphor (icon font) tidak di-download saat inspeksi terminal (hanya CSS utama Webflow + assistant yang dibedah).
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (8V/1B/1X); sel Durasi/Easing terisi: 11.
