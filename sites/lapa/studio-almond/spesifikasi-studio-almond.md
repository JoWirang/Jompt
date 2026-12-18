# SPESIFIKASI REPLIKA — Module Nine West (#777, Lapa, batch 156)

## 1. IDENTITAS
- Situs: Module Nine West — https://moduleninewest.example
- Nomor: #777 (fase 2 Lapa)
- Folder: `lapa/studio-almond/`
- Judul tab homepage: "Module Nine West | Shopify Plus Experts"

## 2. RINGKASAN
Module Nine West adalah studio ecommerce premium (Shopify Plus) untuk lifestyle brands, berbasis di Auckland, Selandia Baru. Homepage hijau olive dengan H1 raksasa "Module Nine West" biru pucat; marquee "STUDIOHENRYWILSON"; daftar RESOURCES 001–009; carousel INSIGHT dan FEATURED; 14 klien pilihan; blok newsletter. /pricing, /about dan /blog semuanya 404 polos ("Page not found"). /contact live (gelap, tanpa H1) dengan form enquiry. /careers redirect ke /studio (halaman About, tanpa H1). TIDAK ADA cookie dialog, TIDAK ADA harga.

## 3. STRUKTUR NAVIGASI
- Header: logo titik kecil + "WORK", "STUDIO", "NEWSLETTER", "CONTACT". Sticky header TIDAK terverifikasi.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #475e3d (hijau olive), #b9d5e6 (biru pucat), #f7f7f5, #222, #c2c9be, #3898ec.
- Font (terminal): ABC Social, ABC Social Condensed, GT America Mono.
- Ukuran teks tersering (terminal): 11px, 16px, 24px, 40px, 19px, 14px, 18px. H1: font-size 14.49vw (site-logo) / 15.3vw (logo-text), letter-spacing -5px, line-height 100%. Radius tersering: 2px, 3px, 4px. Breakpoint: 991px, 767px, 479px. prefers-reduced-motion: 0 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero (hijau olive): H1 "Module Nine West" biru pucat raksasa; area hijau kosong besar di bawah H1. Saat kembali ke homepage, hero sempat hijau polos tanpa teks sebelum H1 tampil (loading/intro delay).
2. Strip tiga kolom: "WORKING WITH..." / "NEWS" / "WHAT WE DO".
3. Marquee berulang "STUDIOHENRYWILSON" di samping foto lampu batu pahat di dinding beton.
4. News: "Welcome to Windsor Hardware, Studio HENRY WILSON, Papinelle, Flo & Frankie..." + "1 MIN READ".
5. "WE HELP LIFESTYLE BRANDS ON SHOPIFY POSITION THEMSELVES AS THE PREMIUM SOLUTION TO THEIR IDEAL CUSTOMERS."
6. "RESOURCES" 001–009: "CHOOSING THE RIGHT ECOMMERCE PLATFORM", "VETTING YOUR DESIGN + DEVELOPMENT PARTNERS", "THE ECOMMERCE BRAND'S GUIDE TO UX", "UTILISING UI DESIGN FOR ECOMMERCE SUCCESS", "HOW TO WORK WITH A SHOPIFY DEVELOPER", "QA + TESTING YOUR NEW WEBSITE", "ACHIEVING DIGITAL AUTONOMY POST-LAUNCH", "A GUIDE TO EFFECTIVE CHANGE MANAGEMENT", "TROUBLESHOOTING WEBSITE BUGS".
7. "INSIGHT" carousel, 1 of 2: "How To Create Viral Compounding Profits - Without Any Ad Spend", "4 MIN READ", kontrol previous/next + dot.
8. "FEATURED" carousel, 1 of 3: "HEIREST - DESIGN - BUILD - SHOPIFY PLUS - 100k CONFIGURATIONS - BUILD YOUR OWN".
9. Pernyataan "Through innovation and artful design, we lead lifestyle brands towards their ecommerce independence." + prosa diawali "An aesthetically pleasing interface is just one part of a well-designed website. Strategic content e..." + tautan "GET IN TOUCH".
10. "SELECT CLIENTS" — 14 nama: Abel (AB-01, ACCESSORIES, NZ, SHOPIFY PLUS), ACME, Becuming, Blunt Umbrellas, Deadly Ponies, Elle & Riley, Flooring Xtra, Halcyon, Leif, Muse, Nodi, RUBY, Two Islands, Woodwrights.
11. Foto studio/tim full-bleed; "OUR APPROACH" dan "OUR FOCUS" dengan "FIND OUT MORE".
12. Newsletter: "IMPOSSIBLY PERSUASIVE ECOMMERCE" + "Sign up to our newsletter for ecommerce tools and features, marketing ideas and data-led strategies." + "SIGN UP TO NEWSLETTER".
13. Footer.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun. Statistik: "100k CONFIGURATIONS" (HEIREST) dan penomoran 001–009.

## 7. DETAIL HOMEPAGE
- H1: "S T U D I O A L M O N D" — dirender "Module Nine West" biru pucat raksasa di hero hijau olive (class site-logo logo-text; font-size 14.49vw/15.3vw, letter-spacing -5px).
- H2 (berurutan): "WORKING WITH...", "NEWS", "WHAT WE DO", "RESOURCES", "INSIGHT", "FEATURED", "SELECT CLIENTS".
- Animasi/gerakan: teks marquee berulang; dua carousel dengan kontrol previous/next. TIDAK ADA autoplay atau gerakan lain yang teramati.
- Loading/kegagalan: di satu langkah scroll, pengecekan gambar browser melaporkan 8 gambar tidak tersedia, padahal screenshot masih menunjukkan gambar-gambar itu. Konten halaman juga memuat teks "Verification failed" dengan tautan "Troubleshoot" / "Cloudflare" di bagian paling akhir; TIDAK ADA challenge, dialog atau banner Cloudflare yang terlihat di screenshot mana pun.
- Cookie dialog: TIDAK ADA. Video/iframe: TIDAK ADA yang teramati di browser (lihat §12 untuk temuan HTML mentah).
- Footer: "L1/36 KARAKA ST EDEN TERRACE AUCKLAND 1010 NEW ZEALAND", "INSTAGRAM", "LINKEDIN", "NEWSLETTER", "SCORECARD", "PRIVACY POLICY", "Module Nine West LABS", "ROADMAP", "2026 S/A", wordmark raksasa "Module Nine West" biru pucat terpotong di bagian bawah.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 intro (huruf translate + opacity 0) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Marquee "STUDIOHENRYWILSON" | animation scroll 5s linear infinite ada di CSS (inline &lt;style&gt;) | linear | terverifikasi |
| 4 | Carousel INSIGHT | transition all .3s ada di CSS | tidak tercatat | terverifikasi |
| 5 | Carousel FEATURED | transition all .3s ada di CSS | tidak tercatat | terverifikasi |
| 6 | Underline animation (hover tautan) | transition transform 0.4s ease-out ada di CSS (inline &lt;style&gt;) | ease-out | terverifikasi |
| 7 | Tombol/hover umum | transition all .3s ada di CSS (17×) | tidak tercatat | terverifikasi |
| 8 | Video | 3 <video> di HTML mentah (autoplay, loop, muted, playsinline); tidak ada video teramati di browser | tidak tercatat | tidak terverifikasi |
| 9 | Loader | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | tidak terverifikasi |
| 10 | Gambar pending | 8 gambar dilaporkan tidak tersedia di satu langkah scroll, tapi terlihat di screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header dengan 4 tautan nav.
- Marquee berulang (animasi scroll 5s linear infinite).
- Dua carousel dengan kontrol previous/next + dot.
- Newsletter block + footer dengan wordmark raksasa.
- Form kontak (/contact) dengan tombol "Let's Talk" yang ditampilkan disabled.

## 9. SUBPAGE
- /pricing — 404. H1: "Page not found". TIDAK ADA H2, navigasi, footer, atau copy lain. Halaman putih polos. URL ini tidak ada di situs; TIDAK ADA harga.
- /about — 404, identik bentuknya dengan /pricing. H1: "Page not found". TIDAK ADA H2, navigasi, footer, atau copy lain.
- /blog — 404, identik bentuknya dengan /pricing dan /about. H1: "Page not found". TIDAK ADA H2, navigasi, footer, atau copy lain.
- /contact — live. TIDAK ADA H1. H2: "FIND US", "GET IN TOUCH". H3 intro: "If you're a brand on Shopify (or keen to switch), we'd love to hear from you." Halaman charcoal gelap dengan teks intro serif biru pucat. Dua kolom: kiri foto anjing pug di lantai studio + "FIND US" dengan "L1/36 KARAKA ST, EDEN TERRACE, AUCKLAND 1010, NEW ZEALAND", "+64 9 889 2025", "hello@moduleninewest.example"; kanan form enquiry "SA Website Contact Form" dengan field "Name*", "Email*", "Company Name", "Website URL*", "How can we help?", "Select one" / "Select project type", "Budget", "What is your current platform?", "Start date", tombol "Let's Talk" (disabled). Blok newsletter + footer sama seperti homepage. Teks "Verification failed" / Cloudflare juga muncul di konten halaman di akhir, tanpa challenge terlihat. TIDAK ADA harga.
- /careers — REDIRECT ke /studio. TIDAK ADA H1. H2: "ABOUT", "OUR PROCESS", "OUR SERVICES", "THE TEAM". Ini halaman About/Studio, bukan halaman careers: TIDAK ADA lowongan atau copy careers. Copy: "We're Module Nine West, a premium ecommerce studio...", "We partner with lifestyle brands that see their website as the most important asset of their business.", "We're a small, dedicated team...", "Design, development, and ongoing support...", "We're a fully remote team of dedicated ecommerce specialists." "THE TEAM" 10 orang: Sophie — Director; Matt — Director; Alex — Ecommerce Strategist; Ash — Design Director; Dan — Head of Design; Lauren — Design Lead; Lana — Head of Development; Callum — Developer; Roshni — Ecommerce Strategist; Shaan — Ecommerce Strategist. Blok newsletter + footer sama seperti homepage.

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → strip 3 kolom → marquee → Resources → Insight → Featured → pernyataan → klien → Approach/Focus → newsletter → footer.
- /pricing, /about, /blog → 404 polos; /contact → live; /careers → redirect /studio.

## 12. YANG BELUM PASTI
- 3 <video> di HTML mentah (Webflow background video: autoplay, loop, muted, playsinline, dengan poster) — TIDAK ADA video yang teramati di browser; dibangun sebagai panel berlabel, bukan &lt;video&gt;. 1 <iframe> di HTML mentah = Google Tag Manager tersembunyi (display:none). 0 "loader"; 0 "cookie" di HTML mentah.
- File CSS locomotive-scroll (raw.githubusercontent.com) mengembalikan "404: Not Found" saat di-download terminal — nilainya tidak tercatat; situs memakai locomotive-scroll untuk efek scroll/marquee.
- Detail proses dan layanan di /studio TIDAK tercatat — dibangun sebagai catatan.
- H1 counts: 1/1/1/1/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (6V/2B/2X); sel Durasi/Easing terisi: 10.
