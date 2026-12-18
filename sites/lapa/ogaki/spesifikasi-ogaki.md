# SPESIFIKASI REPLIKA — Velora 67 (#731, Lapa, batch 147)

## 1. IDENTITAS
- Situs: Velora 67 — https://velora67.example
- Nomor: #731 (fase 2 Lapa)
- Folder: `lapa/Velora 67/`
- Judul tab homepage: "Velora 67 | The Social-First Beauty Agency"
- Meta description (terminal): "Velora 67 is the leading social-first agency for prestige beauty brands."

## 2. RINGKASAN
Velora 67 adalah agensi social-first untuk prestige beauty. Homepage: hero "(WE ARE)" + H1 "The social-first agency for prestige beauty." + grafis besar "Velora 67®"; intro + baris logo press bergerak; awards; services (5 layanan); "WE ARE Velora 67" + values; 3 case study; newsletter + footer. Header TIDAK sticky. Cookie dialog ada di semua halaman (tidak ditutup saat observasi). TIDAK ADA harga di mana pun. /pricing dan /careers 404 dengan template yang sama; /about, /blog, /contact halaman nyata (hanya bagian atas yang dibaca).

## 3. STRUKTUR NAVIGASI
- Header (tidak sticky): logo "Velora 67" kiri; nav "ABOUT", "SERVICES", "EXPERTISE", "WORK", "O-WORD", "CONTACT"; kanan "NYC ● 9:17 PM" (9:22 PM di akhir observasi; "LA" dan "6:17 PM / 6:22 PM" ada di page content tapi tidak terlihat di screenshot). TIDAK ADA header button.
- Header hilang setelah scroll 0,7 layar pertama dan tidak muncul lagi di scroll homepage; muncul lagi di atas setelah reload dan di atas sub-page.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #221F20 (teks, 29×), #F2EDEB (latar krem, 11×), #e8e4e1, #007aff.
- Font (terminal): "GTAmerica" (+ Fallback), "Reckless" (+ Fallback), Monaco monospace.
- H1 (terminal): Reckless 300, font-size clamp(4.2rem → 8.8rem), line-height 0.95, letter-spacing -0.03em, max-width 17ch.
- Breakpoint (terminal): 64rem (1024px), 80rem (1280px), 48rem (768px), 90rem (1440px), 125rem (2000px). Radius tersering: 50%, 0.4rem, 0.8rem.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: "(WE ARE)", H1 "The social-first agency for prestige beauty.", grafis besar "Velora 67®". TIDAK ADA hero button.
2. Intro: H2 "From Feed To Forefront, We Build Social-First Beauty Brands." + intro copy (ringkasan laporan) + baris logo press bergerak: "THE CUT", "ELLE", "GLOSSY", "BUSINESS INSIDER", "THE FASHION LAW", "DAILY FRONT ROW", "NYLON", "NEXT".
3. Awards: "AWARD WINNING WORK" — 5 baris (2025 Beauty Innovator Awards Winner/Best New Agency; 2025 Beauty Matter Awards Winner/Best New Agency; 2025 Beauty Inc Awards Honoree/Best Agency — Beauty Beyond The Basics; 2024 Global Beauty & Wellness Awards Winner/Best Independent Beauty Agency; 2024 Beauty Matter Awards Finalist/Best New Beauty Brand Or Business).
4. Services: H2 "A Full-Service Social-First Beauty Agency", link "OUR SERVICES →", "OUR APPROACH" + approach copy (ringkasan laporan). 5 layanan: 01 Organic Social, 02 Influencer Marketing, 03 Paid Social, 04 Creator-Led Affiliate, 05 Content Creation.
5. We are Velora 67: "WE ARE Velora 67", H2 "Social-first, beauty-fluent, influence-led.", intro copy (ringkasan laporan), "Founded By A Beauty Insider.", "OUR VALUES": 01 Influence Is The New Media; 02 Prestige, Never Compromised; 03 Built On Trust, Not Trends; 04 We Go First. Media "BTS HORIZONTAL_4" (iframe di page content; motion tidak terkonfirmasi sebagai video).
6. Case studies: link "SEE MORE WORK →", H2 "Our Work Speaks In Results". T3 Micro — "A Full-Funnel Social Revamp That Generated 2x Revenue"; Laura Mercier — "Rebuilding The Brand's Social Presence To Drive 26% YoY Growth"; NUFACE — "Rebuilding A Creator-Led Affiliate Program for Scale". Masing-masing "View Case Study →".
7. Newsletter/footer: H2 "Don’t Miss A ThingWith Velora 67®" (visual: "Don't Miss A Thing" / "With Velora 67®" dua baris), "EXPERT INSIGHTS DIRECT TO YOUR INBOX", field "Email", tombol "Submit".

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage maupun sub-page. TIDAK ADA angka/statistik selain tahun award dan "2x Revenue" / "26% YoY Growth" di judul case study.

## 7. DETAIL HOMEPAGE
- Hero: H1 persis "The social-first agency for prestige beauty."; grafis "Velora 67®" dibangun sebagai teks besar, bukan gambar.
- Intro copy (ringkasan laporan, BUKAN verbatim): social adalah dunia tempat brand hidup — tempat content, commerce dan influence bertemu; Velora 67 membangun ekosistem social-first yang digerakkan creator, expert dan tastemaker, membantu prestige beauty brand tumbuh tanpa mengorbankan keunikannya.
- Services: 01 Organic Social — deskripsi ringkasan (post, pin dan reel yang menghentikan jempol dan memulai percakapan; feed sebagai storefront terkuat). 02 Influencer Marketing — "Beyond transactions, we build partnerships that feel like friendships. …". 03 Paid Social — "Paid that performs like organic. …". 04 Creator-Led Affiliate — "Your best customers become your best marketers. …". 05 Content Creation — "Content that captures the culture before it captures the feed. …".
- We are Velora 67 intro (ringkasan laporan, BUKAN verbatim): dari boardroom sampai beauty counter, Velora 67 fasih dua bahasa — apa yang membuat formula layak dibicarakan, dan apa yang membuat cerita layak dibagikan.
- Case T3 Micro (ringkasan laporan, BUKAN verbatim): dari social presence yang berjuang menjadi mesin penghasil revenue; seluruh strategi social T3 dibangun ulang dari nol.
- Loader: TIDAK ADA loader bernama. Capture pertama homepage blank krem pucat sebelum hero render; tiap navigasi langsung mula-mula layar hitam/blank sebelum konten fade in — terlihat seperti page-transition/fade, bukan loader bernama.
- Video: TIDAK ADA video player/kontrol. Gambar besar di "WE ARE Velora 67" berubah antar posisi scroll (aplikasi lipstick, lalu orang menandatangani papan) dan terdaftar di page content sebagai iframe "BTS HORIZONTAL_4"; tidak terkonfirmasi sebagai video dari screenshot saja — dibangun sebagai panel media berlabel.
- Cookie dialog (semua halaman, kanan bawah, tidak ditutup): "(COOKIE POLICY)" / "WE USE COOKIES TO ENHANCE SITE NAVIGATION, ANALYZE SITE USAGE, AND ASSIST IN OUR MARKETING EFFORTS. VIEW OUR PRIVACY POLICY FOR MORE DETAILS." Tombol: "ACCEPT ALL", "DENY ALL".
- Footer: "GET IN TOUCH", "hello@velora67.example", "Find Us", "NYC / LA", "6 St Johns Ln", "New York, NY 10013", besar "Velora 67", nav "ABOUT", "SERVICES", "EXPERTISE", "WORK", "O-WORD", "CONTACT", "SITEMAP", "COOKIE POLICY", "FOLLOW US", "INSTAGRAM", "LINKEDIN", "TIKTOK", "©2026 Velora 67, LLC", "PRIVACY POLICY", "TERMS & CONDITIONS". Link footer kanan sebagian tertutup cookie dialog di screenshot.
- Gambar gagal load: di satu posisi scroll browser melaporkan 6 gambar tidak tersedia (gambar kecil 111px di area awards/logo + satu gambar lebih besar di atas viewport); di posisi "WE ARE Velora 67" 3 gambar tidak tersedia. Di view lain gambar dilaporkan ter-decode. TIDAK ADA error page di homepage.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (split-text reveal) | 1s (transition opacity/transform ada di CSS) | cubic-bezier(0.650, 0.070, 0.075, 0.950) | terverifikasi |
| 2 | Baris logo press (bergerak) | tidak tercatat (marquee disebut 10× di HTML; durasi tidak ada di CSS) | tidak tercatat | BELUM terverifikasi |
| 3 | Page transition / fade-in | 0.4s (transition opacity ada di CSS) | cubic-bezier(0.650, 0.070, 0.075, 0.950) | terverifikasi |
| 4 | Header (tidak sticky) | tidak tercatat (header tidak sticky teramati) | tidak tercatat | BELUM terverifikasi |
| 5 | Cookie dialog | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 6 | Hover link/tombol | 0.3s (transition background-color/color ada di CSS) | tanpa easing di aturan transition background-color/color | terverifikasi |
| 7 | Media "BTS HORIZONTAL_4" | 0 <video> di HTML mentah; iframe tidak ada di HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Newsletter submit | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Kartu case study | 0.5s (transition transform ada di CSS) | cubic-bezier(0.49, 0.62, 0.17, 1) | terverifikasi |
| 10 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie dialog: panel kanan bawah dengan "ACCEPT ALL" / "DENY ALL" (tombol menyembunyikan dialog di replika).
- Newsletter: field "Email" + "Submit"; sukses menampilkan "You’re in! Thanks for subscribing!" (heading sukses tersembunyi di page content live).
- Jam header "NYC ● 9:17 PM": dibangun sebagai nilai snapshot observasi pertama; jam live tidak dibangun (interval tick tidak tercatat).
- Baris logo press: dibangun sebagai baris teks statis (logo sebagai teks); gerakan marquee tidak diverifikasi durasinya.

## 9. SUBPAGE
- /pricing — 404. Judul tab: "Velora 67". H1: "The page you’re looking for does not exist". Link: "GO BACK HOME →". Breadcrumb: "HOME / PRICING". Grafis "O" hitam besar kiri atas. TIDAK ADA harga.
- /about — halaman nyata. Judul tab: "About Velora 67 - The Social-First Beauty Agency | Velora 67". Hero foto studio/beauty shoot full-screen (panel media berlabel) dengan header di atas; TIDAK ADA teks hero terlihat di screenshot atas. H1 di page content (di bawah hero, tidak terlihat di screenshot atas): "Made For Prestige Beauty". H2: "In prestige beauty, the brands redefining the category don't just have great formulas – they have great stories." TIDAK ADA harga. Cookie dialog seperti homepage.
- /blog — halaman nyata. Judul tab: "The O-Word Blog | Velora 67". Grafis "W" besar, "THE O-Word", H3: "Inside the trends, ideas, and insights shaping prestige beauty." TIDAK ADA H1 di page content. Featured: "Beauty Beyond the Surface", "09/2026", "Beauty Trend Report: September 2026", link "READ →". Filter: "All", "Expert Insights", "Social Media", "Beauty & Culture", "AI", "Creator Marketing", "Press & Coverage". TIDAK ADA harga. 2 gambar pending di view ini.
- /contact — halaman nyata. Judul tab: "Contact Us | Velora 67". H1: "Get In Touch". Eyebrow: "(CONTACT US)". Grafis miring "Velora 67®" besar di kiri. Form (tidak diisi): "First Name *", "Last Name *", "Email *", "Company" ("WHERE DO YOU WORK?"), "HOW CAN WE HELP?" ("PLEASE LET US KNOW WHAT YOU'RE LOOKING FOR AND HOW WE CAN HELP YOUR BRAND GROW."), tombol "SEND MESSAGE →". Breadcrumb: "HOME / CONTACT". TIDAK ADA harga. Cookie dialog seperti homepage.
- /careers — 404, template sama dengan /pricing. Judul tab: "Velora 67". H1: "The page you’re looking for does not exist". Link: "GO BACK HOME →". Breadcrumb: "HOME / CAREERS". TIDAK ADA konten careers/jobs/harga.

## 10. FOOTER
- Lihat §7. "GET IN TOUCH", "hello@velora67.example", "Find Us", "NYC / LA", "6 St Johns Ln", "New York, NY 10013", besar "Velora 67", "©2026 Velora 67, LLC", "PRIVACY POLICY", "TERMS & CONDITIONS".

## 11. ALUR PENGGUNA
- Hero → Intro/press → Awards → Services → We are Velora 67 → Case studies → Newsletter → Footer.
- /pricing dan /careers → 404 dengan link "GO BACK HOME →" ke homepage.

## 12. YANG BELUM PASTI
- Apakah gambar "WE ARE Velora 67" (iframe "BTS HORIZONTAL_4") adalah video — tidak terkonfirmasi dari screenshot; 0 <video> dan 0 <iframe> di HTML mentah.
- Apakah page-transition/fade punya durasi bernama — hanya transition opacity 0.4s di CSS.
- Jam header "LA" (6:17 PM) hanya ada di page content, tidak terlihat di screenshot.
- Heading sukses newsletter "You`re in!,[object Object],Thanks for subscribing!" hanya ada di page content (tersembunyi); "[object Object]" TIDAK dibangun.
- TIDAK ADA harga di situs ini — tidak ada masalah mata uang.
- H1 counts: 1/1/1/0/1/1 (index/pricing/about/blog/contact/careers — blog tanpa H1).
- §8A counts: 10 baris (4V/3B/3X); sel Durasi/Easing terisi: 12.
