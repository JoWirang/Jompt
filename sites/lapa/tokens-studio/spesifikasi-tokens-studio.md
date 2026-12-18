# SPESIFIKASI REPLIKA — Forma Lab West (#707, Lapa, batch 142)

## 1. IDENTITAS
- Situs: Forma Lab West — https://formalabwest.example
- Nomor: #707 (fase 2 Lapa)
- Folder: `lapa/tokens-studio/`
- Judul tab homepage: "Design systems, fully automated | Forma Lab West"
- Meta description (terminal): "Forma Lab West is the design system platform for modern teams. Automate token workflows, bridge design and code, and bring order to even the most complex systems—without switching tools or rewriting workflows."

## 2. RINGKASAN
Forma Lab West adalah platform design system: dari plug-in Figma menjadi platform yang mengotomasi token workflow. Homepage gelap: hero H1 "DESIGN SYSTEMS, FULLY AUTOMATED", banyak H1 section, statistik (100.000+ desainer, 4.5 ★, 10.000+ jam hemat, 30+ integrasi), marquee "TINY Forma Lab West. BIG IMPACT.", teaser harga homepage ($0 / $12 / $39 / $499 per editor, ADA tier PRO), video frame "Studio Overview", cookie dialog, chat widget. /pricing memakai harga € (FREE €0 / TEAM €39 / ORGANIZATION €499, TANPA tier PRO) — BERBEDA dari teaser homepage. /about, /blog, /contact live; /careers 404 Framer.

## 3. STRUKTUR NAVIGASI
- Header (sticky/fixed di homepage, terverifikasi visual): logo "Forma Lab West"; link "Product", "Docs", "Pricing", "About", "Contact", "Blog"; tombol "Get started for free" dan "Sign in"; kontrol "Search".
- Di /pricing, /about, /blog, /contact: link header ada di page tetapi tidak terbaca di screenshot atas (area atas kosong pucat), sehingga sticky header TIDAK terverifikasi di keempat halaman itu.
- /careers: 404 tanpa header/navigasi.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline Framer): #0c0f0f (latar gelap, 20×), #f7f8f8, #f2f2f2, #38e8f5 (cyan), #032d30, #ff709c (pink), #2f0210, #ffca38 (kuning), #a499ff (ungu), #91eb4c (hijau), #ff764c (oranye).
- Font (terminal): "Almarena Neue" (Display Bold / ExtraBold / Medium / Bold + italic).
- Ukuran teks tersering (terminal): 48px, 32px, 64px, 16px, 14px, 80px, 24px, 40px, 12px. Radius: 10px, 13px, 16px. Breakpoint: 810px / 1024px / 1280px / 1440px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "DESIGN SYSTEMS, FULLY AUTOMATED"; tombol "Use Forma Lab West now", "See Pricing", "Use Forma Lab West", "Learn more", "Watch how it works", "Explore Forma Lab West", "Explore Documentation", "Explore GitHub".
2. Video frame "Studio Overview" di bawah hero (tidak dimainkan; tanpa kontrol player yang terlihat).
3. H2 "FROM PLUG-IN TO PLATFORM."; H2 "AUTOMATE THE BORING. KEEP THE CREATIVE."; H1 "DESIGN SYSTEMS AT SCALE".
4. H2 "POWERFUL. FLEXIBLE. YOURS."; H2 "OUR PLUGIN CAPABILITIES"; H1 "AUTOMATED Forma Lab West, ZERO HEADACHES".
5. H2 "AUTOMATE YOUR WORKFLOW"; H1 "TRANSFORM Forma Lab West INTO CODE"; H1 "FROM FIGMA TO PRODUCTION IN MINUTES".
6. H2 "GET THE MOST OUT OF YOUR Forma Lab West WITH OUR POWERFUL FEATURES"; H1 "ONE HUB. TOTAL DESIGN SYSTEM CONTROL".
7. H2 "WHY Forma Lab West?"; H1 "FROM SINGLE COLORS TO FULL DESIGN SYSTEMS"; H2 "BUILT FOR TEAMS OF ALL SIZES".
8. Statistik: "100,000+ DESIGNERS AND DEVELOPERS WORLDWIDE"; "4.5 ★ 1,000+ REVIEWS"; "10,000+ HOURS SAVED BY AUTOMATING DESIGN Forma Lab West"; "30+ INTEGRATIONS"; "100% FREE AND OPEN SOURCE"; "1,300+ reviews".
9. Integrasi: "Figma Variables", "GitHub", "Style Dictionary", "Forma Lab West", "W3C Design Forma Lab West"; tombol "Explore our integrations".
10. Marquee/ticker: "TINY Forma Lab West. BIG IMPACT." (berulang; gerakan tidak terverifikasi).
11. H1 "SHIP FASTER. STAY CONSISTENT"; H2 "LEARN FROM THE TEAM WHO BUILT IT"; H1 "LEARN IT ALL. MASTER THE CRAFT".
12. H2 "WHAT MAKES Forma Lab West UNIQUE?"; H2 "MEET THE TEAM"; H1 "OUR TEAM, YOUR SUPERPOWER" (nama tim/testimonial lihat §7 — kutipan TIDAK tercatat, hanya nama).
13. H1 "BUILD BETTER SYSTEMS—FASTER"; H2 "GET IN TOUCH WITH US".
14. Footer (lihat §10).

## 6. HARGA & STATISTIK
- Homepage (teaser paket, $): "FREE – $0"; "PRO – $12/month per editor"; "TEAM – $39/month per editor"; "ORGANIZATION – $499/month".
- /pricing (€, di bagian atas): "FREE — €0" / "€0 per month"; "TEAM — €39" / "€39 per month billed annually"; "ORGANIZATION — €499" / "€499 per month billed annually". Editor tambahan: "€39/mo for Team (max 150)" dan "€49/mo for Organization". TIDAK ada tier PRO dan TIDAK ada harga "$" di bagian atas /pricing — berbeda dari teaser homepage (dicatat di §12 + laporan-beda).
- Statistik: lihat §5 butir 8.

## 7. DETAIL HOMEPAGE
- Nama orang (testimonial/tim, hanya nama yang tercatat — TIDAK ada kutipan yang tercatat): "Jan Six", "Jörg Lünsmann", "Marco-Christian Krenn", "Esther Cheran", "Marcel van Zwieten", "Andrew Coles", "Javier Garcia", "Gareth James", "Tahira Khan", "Sydney N. Hunsdale".
- Tombol/link lain saat scroll: "Get Forma Lab West", "Get started", "Try Forma Lab West", "Start building today", "Get Forma Lab West free", "Book a demo", "Browse upcoming events", "See the event schedule", "Talk to an Expert", "Start free trial", "Book a Demo", "Explore Docs".
- Video: frame "Studio Overview" di bawah hero; tidak ada video yang dimainkan dan tidak ada kontrol player yang terlihat. "Watch how it works" adalah link, bukan video yang dimainkan.
- Cookie dialog (kiri bawah, sepanjang scroll homepage): heading "We value your privacy"; "We and our partners use cookies and similar technologies to improve your browsing experience, analyze site traffic, and personalize content. By clicking "Accept", you consent to our use of cookies."; "Do you consent to the use of cookies to enhance your experience? Read our Cookie Policy here."; tombol "Accept" dan "Manage Preferences". TIDAK diklik/ditutup. Setelah reload, dialog tidak terlihat di screenshot footer.
- Chat widget (kanan bawah, tidak diklik): "Got a question? Leave it here and someone from the team will get back to you."
- Loader/animasi: tidak ada loading spinner atau teks loader. Tidak ada animasi yang terverifikasi bergerak dari screenshot diam; baris "TINY Forma Lab West. BIG IMPACT." yang berulang mengisyaratkan ticker, tetapi gerakannya tidak terverifikasi.
- Gambar: pada satu langkah scroll, browser melaporkan 4 gambar sementara tidak tersedia (termasuk 1 × 1, logo 192 × 36, dan dua gambar lain) dan pada langkah lain 1 gambar pending; di screenshot berikutnya gambar tampil — tidak ada gambar rusak yang terverifikasi.
- Reload: homepage di-reload sekali setelah mencapai footer; reload di URL dan judul yang sama dengan footer terlihat; tidak ada redirect.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Marquee "TINY Forma Lab West. BIG IMPACT." | tidak tercatat; 0 keyframe di CSS | tidak tercatat | BELUM terverifikasi |
| 3 | Video "Studio Overview" (raw HTML) | 2 <video> di HTML mentah; tidak dimainkan di browser; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 4 | Cookie dialog | cookie dialog teramati di browser (Accept / Manage Preferences) | tidak tercatat | terverifikasi |
| 5 | Header (sticky/fixed) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Tombol/hover | tanpa aturan transition di CSS inline | tidak tercatat | BELUM terverifikasi |
| 7 | Chat widget | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Toggle billing Month/Year (/pricing) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Loader | 1 "loader" di HTML mentah; loader tidak terlihat di browser; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 11 | Statistik / section scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header sticky di homepage (logo + 6 link + 2 tombol + Search).
- Marquee/ticker "TINY Forma Lab West. BIG IMPACT." (gerakan tidak terverifikasi).
- Video frame "Studio Overview" (panel berlabel; tidak dimainkan).
- Cookie dialog kiri bawah (Accept / Manage Preferences) — muncul di homepage dan /blog; tidak terlihat di /pricing, /about, /contact, /careers.
- Chat widget kanan bawah (tidak diklik).
- Toggle billing "Month" / "Year" dengan label "Cheaper" di "Year" (/pricing).
- Pencarian blog (placeholder "Search blog...") — hanya teramati, tidak dipakai.

## 9. SUBPAGE
- /pricing: H1 "ONE PLATFORM. ENDLESS POSSIBILITIES."; H2 "TAILORED TO YOUR ENTERPRISE NEEDS" (satu-satunya H2 di tampilan atas); tombol "Get Started" (Free), "Get Started" (Team), "Talk to Sales" (Organization), "Contact Sales"; toggle "Month" / "Year" ("Cheaper" di "Year"); link integrasi "Figma", "GitHub", "Style Dictionary", "Forma Lab West"; harga € sesuai §6; "Additional editors"; "Extra editors per month". TIDAK ada cookie dialog di tampilan atas; tidak ada video/loader/animasi di atas; tidak ada kegagalan load di atas.
- /about: H1 "MAKING DESIGN SYSTEMS EXCITING AND BUILT TO LAST"; H1 lain di bawah atas: "WE'RE SYSTEM ARCHITECTS, TINKERERS, AND COMMUNITY BUILDERS AT HEART"; H3 "GET IN TOUCH WITH US"; tombol "Join the team", "Explore our products", "Check out our timeline", "Meet the team"; "FROM FIGMA PLUGIN TO DESIGN SYSTEM POWERHOUSE"; "THE TIMELINE OF Forma Lab West"; tahun timeline 2019, 2020, 2022, 2023, 2024, 2025, 2026; nama tim: "Jan Six", "Jörg Lünsmann", "Esther Cheran", "Mike Gajda", "Javier Garcia", "Tahira Khan", "Gareth James", "Andrew Coles", "Sydney N. Hunsdale" (dan lainnya di bawah tampilan atas). Gambar besar 1536 × 864 (laptop dengan stiker "DESIGNED TO STICK TO BUILD TO SCALE") dilaporkan masih loading saat pertama disampel, tetapi tampil di screenshot. TIDAK ada H2; tidak ada cookie dialog di atas; tidak ada video/loader di atas.
- /blog: H1 "STORIES & SYSTEMS"; H2: "Native design Forma Lab West in Penpot", "My Journey into the Cosmic Code", "Bringing The Soul Into Saas"; filter "All", "Forma Lab West", "Product", "Announcement", "Community", "Design", "Engineering", "Research", "Events", "Company", "Figma", "Case studies", "Tutorials"; kolom search "Search blog..."; "Load more posts"; "subscribe via email". Artikel di atas: "Native design Forma Lab West in Penpot" oleh "Esther Cheran", "Feb 12, 2026", "Product", "Forma Lab West"; "My Journey into the Cosmic Code" oleh "Marco-Christian Krenn", "Nov 11, 2025", "Announcement"; "Bringing The Soul Into Saas" oleh "Marcel van Zwieten", "Dec 16, 2025", "Announcement". Cookie dialog hadir lagi di halaman ini (teks sama seperti homepage). Header tidak terbaca di screenshot atas — sticky tidak terverifikasi. Tidak ada video/loader/gagal load di atas.
- /contact: H1 "GET IN TOUCH WITH Forma Lab West"; H1 lain di bawah atas: "Explore Your Connection Options with Forma Lab West", "Connect with Our Vibrant Community"; H3 "GET IN TOUCH WITH US"; tombol "Contact", "Talk to Sales", "Join Slack Community". TIDAK ada alamat email dan TIDAK ada form yang terlihat di atas. TIDAK ada H2; tidak ada cookie dialog di atas; tidak ada video/loader di atas. Satu blok gambar persegi 564 × 564 (tampil sebagai blok kuning polos) dilaporkan masih loading saat disampel.
- /careers: 404. Judul tab: "Page Not Found | Framer". H1 "Page not found". Teks persis: "This page doesn’t exist or has moved." Satu-satunya link: "Back to home". TIDAK ada header, footer, cookie dialog, video, loader, atau konten lain. TIDAK diklik.

## 10. FOOTER
- "GET IN TOUCH WITH US", "Follow our journey". Kolom "Company": "About", "Pricing", "Contact", "Blog", "Careers", "Terms & Conditions", "Privacy Policy", "Cookie Policy". Kolom "Resources": "Docs", "Figma Plugin", "GitHub", "YouTube", "Figma Variables", "Support", "Brand Guidelines", "Changelog". Kolom "Products": "Forma Lab West", "Figma Plugin", "Pro", "Team", "Organization". Kolom "Tools": "Figma Forma Lab West", "Second Screen", "Export to Tailwind", "Export to Style Dictionary", "Export to Forma Lab West", "W3C Design Forma Lab West", "Transformers", "Format Converter", "Figma Variables", "Theme Manager". Tombol "Get started for free" dan "Sign in"; ikon sosial X, LinkedIn, YouTube; "© 2026 Forma Lab West. All rights reserved."; link "Cookie Policy", "Privacy Policy", "Terms & Conditions".

## 11. ALUR PENGGUNA
- Hero → video frame → section H1/H2 → statistik → integrasi → marquee → tim → CTA → footer.
- Nav header ke Product / Docs / Pricing / About / Contact / Blog; /careers menuju 404 Framer.

## 12. YANG BELUM PASTI
- Perbedaan harga: teaser homepage memakai $ dengan tier PRO ($12), sedangkan /pricing memakai € tanpa tier PRO. Keduanya dibangun apa adanya per halaman; perbedaan dicatat di sini dan di laporan-beda.
- Gerakan marquee "TINY Forma Lab West. BIG IMPACT." tidak terverifikasi; di build marquee dibuat statis berulang (bukan animasi berjalan) — dicatat di laporan-beda.
- Isi kutipan testimonial TIDAK tercatat (hanya nama) — TIDAK dibangun sebagai kutipan; panel catatan "quote text not verified".
- Sticky header TIDAK terverifikasi di /pricing, /about, /blog, /contact (header tidak terbaca di screenshot atas).
- Cookie dialog terlihat di homepage dan /blog saja — TIDAK terlihat di /pricing, /about, /contact, /careers.
- Tidak ada nilai durasi/easing di CSS (Framer: animasi JS-driven; 0 keyframe, 0 transition di CSS inline maupun lenis.css) — §8A hanya terisi dari temuan terminal negatif + observasi.
- 2 <video> di HTML mentah TIDAK terlihat/dimainkan di browser; TIDAK dibangun sebagai video.
- H1 counts: 11/1/2/1/3/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 11 baris (2V/8B/1X); sel Durasi/Easing terisi: 6.
