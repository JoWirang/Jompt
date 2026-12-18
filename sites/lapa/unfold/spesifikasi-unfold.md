# SPESIFIKASI REPLIKA — Kestrel Works 35 (#727, Lapa, batch 146)

## 1. IDENTITAS
- Situs: Kestrel Works 35 — https://kestrelworks35.example
- Nomor: #727 (fase 2 Lapa)
- Folder: `lapa/Kestrel Works 35/`
- Judul tab homepage: "Kestrel Works 35 — Agency for the Intelligent Era"
- Meta description (terminal): "Premium design agency merging timeless design principles with intelligent systems. Brand, web, product design, and illustration for the world's most ambitious companies."

## 2. RINGKASAN
Kestrel Works 35 adalah agency untuk "Intelligent Era": hero carousel case-study, Selected Works, The Studio, Augmented (AI), industri, Capabilities, timeline milestone, Insights, CTA, marquee, footer hitam. TIDAK ADA cookie dialog dan TIDAK ADA harga layanan. Sub-halaman /pricing, /blog, /careers semuanya 404; /about dan /contact ada.

## 3. STRUKTUR NAVIGASI
- Header: tampak fixed/sticky — terlihat di atas di setiap screenshot scroll, tanpa latar solid, di atas seksi gelap maupun terang. Logo: mark setengah lingkaran + wordmark "Kestrel Works 35" (putih di slide gelap, hitam di seksi terang). Nav: "Case Studies", "Services ⌄" (dropdown, isi tidak terlihat — tidak diklik), "Partner with us".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #1a1a1a (57×, teks utama), #e6e6e6 (37×), #d4af37 (13×, emas), #f0f0f0, #FF0055, #0a0a0a.
- Font (terminal): Inter + FK Grotesk + Cormorant Garamond (serif, untuk "Intelligent" italic di H1).
- Ukuran teks tersering (terminal): 5rem, 6rem, 8rem, 4rem, 3.5rem, 3rem, 2.5rem, 2rem, 1.8rem. Radius tersering: 4px (.25rem), 2px. Breakpoint: 640 / 768 / 1024 / 1280 / 1536 px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — carousel case-study; H1 "Agency for the Intelligent Era" ("Intelligent" italic serif); subheading "Shaping the next generation of brands."; tombol "VIEW PROJECT →"; kontrol carousel; kontrol mengambang "DEMO REEL" / "EXPAND".
2. "Selected Works" — 6 proyek (Oura, XOTC, PayPal / Zettle, Jukebox, Ripple Markets, Facebook (Libra)); link "MORE WORK".
3. "The Studio" — stats "10x MORE CONCEPTS EXPLORED", "50% FASTER FROM BRIEF TO DELIVERY", "2x MORE IMPACT" (counter animasi dari 0).
4. "Augmented." — 6 item AI.
5. "Every industry. One standard." — 10 industri.
6. "Capabilities" — 8 item (Product Design, Illustration, Motion, Content Strategy, Branding, Product Strategy, AI Solutions, Creative Development).
7. "They grow up so fast" — milestone 2018–2026; tombol "MORE MILESTONES".
8. "Insights" — 3 artikel; link "MORE INSIGHTS".
9. "Have a project in mind?" — tombol "GET STARTED".
10. Marquee berulang: "LET'S CREATE SOMETHING REMARKABLE".
11. Footer (hitam) — kolom SITEMAP, CONTACT ("hello@kestrelworks35.example"), SOCIALS; "©2026 Kestrel Works 35 🍉 — All rights reserved"; "Sarasota FL — 9:30:50 PM EST" (jam berjalan); wordmark besar "Kestrel Works 35".

## 6. HARGA & STATISTIK
- TIDAK ADA harga layanan di homepage. Budget di /contact adalah rentang budget ("UNDER $10K" … "$100K+"), BUKAN harga layanan; nama mata uang tidak dinyatakan.
- Stats: "10x MORE CONCEPTS EXPLORED", "50% FASTER FROM BRIEF TO DELIVERY", "2x MORE IMPACT".

## 7. DETAIL HOMEPAGE
- Hero carousel: slide saat load pertama dan setelah reload: "Ripple Markets" / "FINTECH ARCHITECTURE". Slide lain di page text: "Facebook (Libra)" / "BLOCKCHAIN & DIGITAL CURRENCY", "XOTC", "Jukebox", "PayPal / Zettle", "Oura". Tiga kontrol carousel tanpa nama di kiri bawah.
- Video: "DEMO REEL" ("Kestrel Works 35 Reel 2024" iframe) ada di kanan bawah homepage — dibangun sebagai panel berlabel, BUKAN video. Video case-study XOTC gagal terlihat: player menampilkan "Unable to play media."
- Footer clock: jam Sarasota berjalan (terlihat 9:30:50 PM EST); interval detik tidak tercatat.
- Loader: TIDAK ADA — halaman render langsung. Satu gambar sempat pending di capture pertama lalu decode.
- Cookie dialog: TIDAK ADA di titik mana pun.
- Gagal load: hanya video XOTC ("Unable to play media."). TIDAK ADA redirect dan TIDAK ADA 404 di homepage.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel (slide berputar) | tidak tercatat (slide berputar; durasi tidak tercatat di CSS) | tidak tercatat | BELUM terverifikasi |
| 2 | Marquee "LET'S CREATE SOMETHING REMARKABLE" | 18s / 40s linear infinite (scroll-left/scroll-right di CSS) | linear | terverifikasi |
| 3 | Stats counter (10x / 50% / 2x) | tidak tercatat (counter animasi dari 0; durasi tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 4 | Caret blink | 1.25s ease-out infinite (caret-blink di CSS) | ease-out | terverifikasi |
| 5 | Header (fixed, tanpa latar) | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 6 | DEMO REEL iframe | 0 <video> di HTML mentah; iframe "Kestrel Works 35 Reel 2024" tidak ada di HTML mentah; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Video XOTC ("Unable to play media.") | 0 <video> di HTML mentah; video gagal diputar teramati di browser; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Jam footer (Sarasota, berjalan) | tidak tercatat (jam footer berubah-ubah; interval tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 9 | Accordion / enter-exit | 0.2s ease-out (accordion-down/up); 0.15s ease (enter/exit) di CSS | ease-out / ease | terverifikasi |
| 10 | Hover / transform | transform .6s cubic-bezier(.23,1,.32,1), opacity .3s, filter .3s di CSS | cubic-bezier(.23,1,.32,1) | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Hero carousel berputar (slide berganti otomatis; interval tidak terukur — interval 5 detik di script.js replika adalah placeholder, bukan nilai situs).
- Marquee berulang (animasi 18s/40s linear infinite dari CSS).
- Counter stats animasi dari 0 ke nilai akhir saat scroll.
- Jam footer berjalan (waktu live di build; snapshot observasi 9:30:50 PM EST).

## 9. SUBPAGE
- /pricing — 404. Judul: "Page Not Found — Kestrel Works 35". URL tidak redirect. H1: "404". Teks: "This page doesn't exist." Link: "BACK TO HOME". TIDAK ADA harga.
- /about — ada. Judul: "About — Kestrel Works 35". H1: "We make things people actually enjoy using." Eyebrow: "ESTABLISHED 2018". Kolom kanan: ringkasan tim (lihat index/about). Kolom kiri dimulai "Great design doesn't show off — it just works. We're obsessed with the details that make you go 'oh, that's nice' — and the craft…" dan berjalan di bawah viewport sehingga tidak terbaca penuh.
- /blog — 404, identik dengan /pricing. Footer homepage menautkan "Blog" ke /insights (di luar URL yang diobservasi).
- /contact — ada. Judul: "Contact — Kestrel Works 35". H1: "Begin the conversation." Subtext: "We are selective with our partnerships, focusing on projects that demand absolute precision and high-scale impact." Form berupa kalimat: "Hello my name is [Your Name] and my email is [Email Address] I represent [Company]." Budget: "UNDER $10K", "$10K–$25K", "$25K–$50K", "$50K–$75K", "$75K–$100K", "$100K+". Juga: "Select service", "ADD A NOTE", "SEND INQUIRY". TIDAK ADA H2 di atas.
- /careers — 404, identik dengan /pricing dan /blog.

## 10. FOOTER
- "Have a project in mind?" / "Let's talk about it. It might just be the best decision you make today. Or at least the most fun." / "GET STARTED"; marquee "LET'S CREATE SOMETHING REMARKABLE"; kolom SITEMAP (Case Studies, Services, Studio, Insights, Blog, Careers, Contact), CONTACT ("hello@kestrelworks35.example"), SOCIALS (Instagram, Dribbble, X, LinkedIn); "©2026 Kestrel Works 35 🍉 — All rights reserved"; "Sarasota FL — 9:30:50 PM EST" (jam berjalan); wordmark besar "Kestrel Works 35".

## 11. ALUR PENGGUNA
- Hero → Selected Works → The Studio → Augmented. → Industri → Capabilities → Milestone → Insights → CTA → Marquee → Footer.
- /pricing, /blog, /careers → halaman 404 hitam yang sama; /about dan /contact halaman nyata.

## 12. YANG BELUM PASTI
- Durasi putaran carousel hero — tidak ada di CSS; interval 5 detik di script.js replika adalah placeholder.
- Isi dropdown "Services" — tidak dibuka saat observasi.
- Apakah jam footer bergerak per detik — terlihat berubah, interval tidak tercatat.
- H1 di HTML mentah: TIDAK ADA (0 <h1> — homepage di-render JS; H1 hanya dari observasi browser).
- 0 <video> di HTML mentah; iframe "Kestrel Works 35 Reel 2024" tidak ada di HTML mentah.
- H1 counts: 1/1/1/1/1/1 (semua halaman punya 1 H1).
- §8A counts: 10 baris (4V/3B/3X); sel Durasi/Easing terisi: 10.
