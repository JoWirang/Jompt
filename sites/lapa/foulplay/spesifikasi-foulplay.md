# SPESIFIKASI REPLIKA — Velora 61 (#719, Lapa, batch 144)

## 1. IDENTITAS
- Situs: Velora 61 — https://velora61.example
- Nomor: #719 (fase 2 Lapa)
- Folder: `lapa/Velora 61/`
- Judul tab homepage: "PERFORMANCE YOU CAN TASTE. – Velora 61 PERFORMANCE NUTRITION"
- Meta description (terminal): "Velora 61 is a performance nutrition company built on taste."

## 2. RINGKASAN
Velora 61 adalah perusahaan performance nutrition (creatine) berbasis di Singapura. Homepage: hero film (atlet lari di treadmill), THE LINE UP (hi-creatine gummies + purest-creatine powder), THE KIT (2 bundle), The Science Behind the Scoop, The Roster (6 atlet), Journal (4 artikel), footer. /pricing, /about, /blog, /careers 404 bermerek; /contact halaman error polos tanpa merek.

## 3. STRUKTUR NAVIGASI
- Header (sticky/fixed): logo "Velora 61", link "Shop", "Science", "Journal", "Country / region: Singapore (SGD)", "Account", "Cart" dengan "0".
- Announcement bar berputar di atas: "GET 15% OFF YOUR FIRST ORDER WITH CODE: NEW16" dan "FREE SHIPPING ON ALL ORDERS IN SINGAPORE" (bergantian antar screenshot).
- Tautan: "Explore All Products", "Pre-Order", "Add to cart", "View Product", "Shop All", "Shop Now", "Submit", "Skip to content", "Contact Us", "Shipping & Delivery", "Returns & Exchanges", "Refer a friend", "Privacy Policy", "Terms & Conditions", "Instagram".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #110c0c, #08131a, #161b1e, #1b1b1b (gelap); #f3f0e9, #f2f2f2, #f4f4f4, #efefef (terang); #a12620, #992a24, #b00020 (merah); #1f35c5, #202fcc (biru).
- Font (terminal): Velora 61, 'Display Grotesk', sans-serif.
- Ukuran teks tersering (terminal): 12px, 11px, 13px, 10px, 16px, 28px, 32px. Radius tersering: 40px, 50%, 30px, 24px. Breakpoint: max-width 989px / pointer coarse, min-width 990px, max-width 549px, 749px, 750px, 899px, 999px, 1199px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero (film gelap, atlet lari di treadmill): H1 "A new vision for performance nutrition"; "IN FOCUS: Jonah Teo, Velora 61 athlete."; tombol "Explore All Products"
2. "THE LINE UP" — "The Creatine That Actually Tastes Good." (hi-creatine) dan "Pure strength, nothing added" (purest-creatine)
3. "THE KIT" — "The duo" dan "The unfair advantage kit"
4. "The Science Behind the Scoop"
5. "The Roster"
6. "Journal"
7. Footer ("NEWSLETTER", "CUSTOMER CARE", "LEGAL", "SOCIAL")

## 6. HARGA & STATISTIK
- Harga (tampil "$" saja; negara Singapura (SGD), tanpa kode mata uang di harga): "hi-creatine" — "$49.90"; "purest-creatine" — "From $34.90"; "The duo" — "$77.90" (ditampilkan dengan "$84.80"); "The unfair advantage kit" — "$82.90".
- Teks pendek persis: "1800mg CREATINE PER 2 GUMMIES", "30 servings (60 gummies)", "Buy it once", "Subscribe & Save", "Coming soon", "Muscat Grape", "Hakuto Peach", "Unflavoured", "3g Creatine", "30 sachets", "100g".
- H3: "99.9% pure creatine monohydrate", "0g Sugar, 0g Fat, 0g Carbs", "Every batch is lab-tested for purity and safety."

## 7. DETAIL HOMEPAGE
- Hero: film/video full-width gelap — pria berlari di treadmill di gym; teks "IN FOCUS: Jonah Teo, Velora 61 athlete."; tombol "Explore All Products". Posisi pelari berubah antar screenshot, jadi film bergerak/memutar. Tidak ada kontrol play/pause yang terlihat di hero. 16 <video> di HTML mentah (hero background video, story video, benefit videos, flavour films, dissolution test, hover videos) — dibangun sebagai panel berlabel, BUKAN elemen video.
- Produk: dua produk utama — hi-creatine gummies dan purest-creatine powder — diikuti bundle ("The duo" dan "The unfair advantage kit"), section science, roster, dan journal. Paragraf produk dan science yang panjang hanya ringkasan di laporan, bukan verbatim — dibangun sebagai teks deskriptif mengikuti ringkasan.
- Roster: "Jonah Teo", "Mika Lau", "Wen Jia Hui", "Lin Pei Shan", "Tan Yu Ling", "Priya Nair".
- Journal: "The First 1,000 Days" — "01 OCT 2026"; "Running on Empty: Are You Really Fuelling Enough?" — "14 NOV 2025"; "Creatine for Endurance: The Overlooked Edge" — "12 NOV 2025"; "Creatine for Women: Science, Not Stigma" — "24 OCT 2025".
- Cookie dialog: TIDAK ADA di homepage maupun sub-halaman. Tidak ada banner atau teks cookie yang teramati.
- Newsletter dialog (BUKAN cookie dialog): saat load pertama dialog biru muncul di kanan bawah. Heading "GET 15% OFF YOUR FIRST ORDER", teks "Sign up for the newsletter and stay up to date on drops, events, and athlete stories.", field "Email address", teks "By subscribing, you agree to our Privacy Policy.", tombol "Submit", tombol "Close", checkbox "Don't show again". Tidak di-dismiss atau diisi.
- Keterbatasan scroll (dicatat jujur): sebelum reload, scroll tidak menggerakkan halaman — dua scroll 0,7 layar, PageDown, End, dan scroll di dalam hero semuanya membiarkan viewport di hero atas, saat dialog newsletter terbuka. Setelah satu reload dialog tidak muncul lagi dan scroll bekerja 0,7 layar ke footer. Section di bawah hero hanya terlihat secara visual setelah reload.
- Loaders, animasi, video: tidak ada loading spinner. Film hero dan section "film" berikutnya bergerak; film purest-creatine menunjukkan bubuk meledak dan sachet, kontrolnya berlabel "Pause film" dalam keadaan pressed. Sticky product bar muncul saat scroll melewati purest-creatine: "purest-creatine", "From $34.90", "Add to cart", "View Product".
- Kegagalan load: di satu langkah scroll tengah browser melaporkan 9 gambar HTML pending dan kartu produk hi-creatine dan purest-creatine berupa placeholder abu-abu muda kosong, dengan flavour-profile bars tidak terlihat; gambar muncul di screenshot berikutnya. Di langkah lain area film hi-creatine berupa persegi hitam. Tidak ada kegagalan halaman lain di homepage.
- Footer: "NEWSLETTER" — "Sign up to discover more about Velora 61.", field "Email address" dan "Submit"; "CUSTOMER CARE" — "Contact Us", "Shipping & Delivery", "Returns & Exchanges", "Refer a friend"; "LEGAL" — "Privacy Policy", "Terms & Conditions"; "SOCIAL" — "Instagram"; logo besar "Velora 61"; disclaimer "All of our products are sold as food supplements and not intended to diagnose, cure, prevent or treat any disease. Consult your physician before use if you are pregnant, nursing, taking medication, or have a medical condition. Keep out of reach of children."; selector "Country / region" di "Singapore (SGD)", tombol "Update"; "© 2026 Velora 61. All rights reserved."

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero film (treadmill) | 16 <video> di HTML mentah (hero background video muted/loop/playsinline; film terlihat bergerak di browser); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Loader | 0 loader visual; "loader" di HTML mentah hanya modul JS storefront (bukan loader visual); tidak ada spinner terlihat | tidak tercatat | BELUM terverifikasi |
| 3 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Tombol/hover | background .18s, color .18s, border-color .18s; transform .2s ease; opacity .16s ease ada di CSS | ease (8× di CSS) | terverifikasi |
| 5 | Page transition (fade) | vl-page-fade-in/out 400ms ease (view transitions) ada di CSS | ease | terverifikasi |
| 6 | Cart slide | vl-cart-slide .15s cubic-bezier(0,0,.58,1); vl-cart-dim .15s; vl-cart-undim .15s ada di CSS | cubic-bezier(0,0,.58,1) | terverifikasi |
| 7 | Cart pending | vl-cart-pending 1s ease-in-out infinite alternate ada di CSS | ease-in-out | terverifikasi |
| 8 | Localization popup | vl-localization-open .18s ease-out ada di CSS | ease-out | terverifikasi |
| 9 | Newsletter dialog | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Sticky product bar | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 11 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header sticky + announcement bar berputar (2 pesan bergantian).
- Dialog newsletter biru kanan bawah saat load pertama (tidak di-dismiss; setelah reload tidak muncul lagi).
- Sticky product bar saat scroll melewati purest-creatine.
- Kontrol "Pause film" (pressed) di film purest-creatine.
- Film hero dan film section bergerak (terverifikasi antar screenshot).

## 9. SUBPAGE
- /pricing — 404 bermerek. Judul tab: "404 Not Found – Velora 61 PERFORMANCE NUTRITION". H1: "Page Not Found". Teks persis: "404 Error" dan "We can’t seem to find the page you’re looking for. Try going back to the previous page or navigate to the homepage." Link/tombol: "Shop All". Header dan footer sama seperti homepage; H2 footer "NEWSLETTER", "CUSTOMER CARE", "LEGAL", "SOCIAL". Gambar produk purest-creatine terlihat di bawah header. Tidak ada konten pricing.
- /about — 404 bermerek, identik dengan /pricing (H1 "Page Not Found", teks dan tombol yang sama, header/footer sama). Tidak ada konten about.
- /blog — 404 bermerek, identik. Tidak ada konten blog, meski homepage punya section "Journal".
- /contact — 404, tapi halaman error BERBEDA tanpa merek. Judul tab: "404 Not Found". H1: TIDAK ADA. Halaman putih polos, simbol warning, teks "Something went wrong.", H3 "What happened?", teks "404 Not Found", H3 "What can I do?", link "Return to the previous page." TIDAK ada header, footer, logo, gambar, tombol, atau form kontak Velora 61. Satu-satunya sub-halaman yang tidak memakai template 404 bermerek.
- /careers — 404 bermerek, identik dengan /pricing. Tidak ada konten careers.

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → THE LINE UP → THE KIT → Science → Roster → Journal → Footer.
- /pricing, /about, /blog, /careers → 404 bermerek dengan tombol "Shop All". /contact → halaman error polos tanpa merek.

## 12. YANG BELUM PASTI
- Isi paragraf produk dan science yang panjang — hanya ringkasan di laporan; dibangun deskriptif, bukan verbatim.
- Apakah ada konten di bawah atas sub-halaman atau di balik link homepage — tidak dibuka/dites.
- Apakah country selector mengubah harga — tidak dibuka.
- H1 counts: 1/1/1/1/0/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 11 baris (7V/4B/0X); sel Durasi/Easing terisi: 13.
