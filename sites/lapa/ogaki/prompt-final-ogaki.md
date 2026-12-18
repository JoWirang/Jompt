# PROMPT FINAL — Velora 67 (#731, Lapa, batch 147)

Replika 1:1 situs Velora 67 (https://velora67.example) — homepage + 5 sub-halaman (/pricing dan /careers 404; /about, /blog, /contact halaman nyata, hanya bagian atas yang teramati). Tulis SEMUA copy dari spesifikasi `spesifikasi-ogaki.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header (TIDAK sticky): logo "Velora 67", nav "ABOUT", "SERVICES", "EXPERTISE", "WORK", "O-WORD", "CONTACT", kanan "NYC ● 9:17 PM" (snapshot observasi pertama).
- Hero: "(WE ARE)" + H1 "The social-first agency for prestige beauty." + grafis besar "Velora 67®". TIDAK ADA hero button.
- Intro: H2 "From Feed To Forefront, We Build Social-First Beauty Brands." + intro copy sebagai teks deskriptif mengikuti ringkasan spesifikasi §7; baris logo press: "THE CUT", "ELLE", "GLOSSY", "BUSINESS INSIDER", "THE FASHION LAW", "DAILY FRONT ROW", "NYLON", "NEXT".
- Awards: "AWARD WINNING WORK" + 5 baris sesuai spesifikasi §5.
- Services: H2 "A Full-Service Social-First Beauty Agency", link "OUR SERVICES →", "OUR APPROACH" + approach copy sebagai teks deskriptif mengikuti ringkasan spesifikasi §7; 5 layanan sesuai spesifikasi §7 (01 Organic Social, 02 Influencer Marketing, 03 Paid Social, 04 Creator-Led Affiliate, 05 Content Creation).
- We are Velora 67: "WE ARE Velora 67", H2 "Social-first, beauty-fluent, influence-led.", intro copy sebagai teks deskriptif mengikuti ringkasan spesifikasi §7, "Founded By A Beauty Insider.", media panel berlabel "BTS HORIZONTAL_4" (BUKAN video), "OUR VALUES": 01 Influence Is The New Media; 02 Prestige, Never Compromised; 03 Built On Trust, Not Trends; 04 We Go First.
- Case studies: "SEE MORE WORK →", H2 "Our Work Speaks In Results", 3 case sesuai spesifikasi §5 (T3 Micro, Laura Mercier, NUFACE), masing-masing "View Case Study →".
- Newsletter/footer: H2 "Don’t Miss A Thing" / "With Velora 67®", "EXPERT INSIGHTS DIRECT TO YOUR INBOX", field "Email", tombol "Submit" (sukses: "You’re in! Thanks for subscribing!"); footer "GET IN TOUCH", "hello@velora67.example", "Find Us", "NYC / LA", "6 St Johns Ln", "New York, NY 10013", besar "Velora 67", "©2026 Velora 67, LLC", "PRIVACY POLICY", "TERMS & CONDITIONS".
- Cookie dialog di semua halaman, kanan bawah: "(COOKIE POLICY)" / "WE USE COOKIES TO ENHANCE SITE NAVIGATION, ANALYZE SITE USAGE, AND ASSIST IN OUR MARKETING EFFORTS. VIEW OUR PRIVACY POLICY FOR MORE DETAILS." + "ACCEPT ALL" / "DENY ALL".

## SUB-HALAMAN
- pricing.html: 404. Judul tab "Velora 67". H1 "The page you’re looking for does not exist". Link "GO BACK HOME →". Breadcrumb "HOME / PRICING". Grafis "O" hitam besar.
- about.html: judul tab "About Velora 67 - The Social-First Beauty Agency | Velora 67". Panel media hero (foto studio/beauty shoot). H1 "Made For Prestige Beauty" (di bawah hero). H2 "In prestige beauty, the brands redefining the category don't just have great formulas – they have great stories."
- blog.html: judul tab "The O-Word Blog | Velora 67". Grafis "W" besar, "THE O-Word", H3 "Inside the trends, ideas, and insights shaping prestige beauty." TIDAK ADA H1 di halaman ini. Featured: "Beauty Beyond the Surface", "09/2026", "Beauty Trend Report: September 2026", "READ →". Filter: "All", "Expert Insights", "Social Media", "Beauty & Culture", "AI", "Creator Marketing", "Press & Coverage".
- contact.html: judul tab "Contact Us | Velora 67". H1 "Get In Touch", eyebrow "(CONTACT US)", grafis miring "Velora 67®". Form: "First Name *", "Last Name *", "Email *", "Company" ("WHERE DO YOU WORK?"), "HOW CAN WE HELP?" ("PLEASE LET US KNOW WHAT YOU'RE LOOKING FOR AND HOW WE CAN HELP YOUR BRAND GROW."), tombol "SEND MESSAGE →". Breadcrumb "HOME / CONTACT".
- careers.html: 404, template sama dengan pricing.html. H1 "The page you’re looking for does not exist". Link "GO BACK HOME →". Breadcrumb "HOME / CAREERS".

## ATURAN
- 0 video, 0 gambar, 0 inline script. Media "BTS HORIZONTAL_4" dibangun sebagai panel berlabel, BUKAN video (0 <video> dan 0 <iframe> di HTML mentah).
- JANGAN membangun H1 di blog.html (tidak punya H1 live).
- JANGAN mengarang testimoni atau teks apa pun. Teks ringkasan dibangun sebagai teks deskriptif mengikuti ringkasan spesifikasi, BUKAN kutipan verbatim.
- Jam header adalah snapshot observasi pertama ("NYC ● 9:17 PM"), bukan jam live.
- "[object Object]" dari heading sukses newsletter tersembunyi TIDAK dibangun.
- TIDAK ADA harga di situs ini.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora67.example — dicek terminal 28 Nov 2026, homepage 230.797 byte, CSS 3 file (6.406 + 325 + 1.205 karakter) + 1 inline style block 61.587 karakter, total 69.557 karakter (Next.js).
- Font: "GTAmerica" (+ Fallback), "Reckless" (+ Fallback), Monaco monospace. File woff2: 3582f3c0309ef02d-s.p.woff2, 6a3a6b9b6ed5d1fb-s.p.woff2, 944fec3f19b05ad3-s.p.woff2, d2f736b85ce1753d-s.p.woff2, f1c33117647e1241-s.p.woff2.
- Warna token: #221F20 (29×, teks), #F2EDEB (11×, latar krem), #e8e4e1, #007aff.
- H1 di HTML mentah: 1 <h1>, class TextStyles__H1Styled — font Reckless 300, font-size clamp(4.2rem → 8.8rem), line-height 0.95, letter-spacing -0.03em, max-width 17ch.
- Durasi & easing: 63 aturan transition; opacity 0.2s–1.5s, transform 0.4s–1.5s; easing tersering cubic-bezier(0.130, 0.875, 0.455, 0.970) 22×, cubic-bezier(0.49, 0.62, 0.17, 1) 14×, cubic-bezier(0.650, 0.070, 0.075, 0.950) 11×, cubic-bezier(0.84, 0.00, 0.16, 1.00) 9×; background-color/color 0.3s tanpa easing. Satu-satunya keyframes: swiper-preloader-spin 1s linear infinite.
- Breakpoint: min-width 64rem (1024px) 24×, 80rem (1280px), 125rem (2000px), 48rem (768px), 90rem (1440px), 20rem (320px). Radius tersering: 50%, 0.4rem, 0.8rem. Ukuran teks tersering: 1.6rem, 1.3rem, 1.8rem, 1.2rem. prefers-reduced-motion: 0 aturan.
- 0 <video> di HTML mentah; 0 <iframe> di HTML mentah; 0 "loader" di HTML mentah; 13 "cookie" di HTML mentah; "marquee" disebut 10× di HTML.
- Meta description: "Velora 67 is the leading social-first agency for prestige beauty brands."
- Folder /tmp/ogaki-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
