# Spesifikasi — Halcyon Co 888 (#908, SiteInspire)

- Situs: Halcyon Co 888 — https://halcyonco888.example
- Redirect: halcyonco888.example → halcyonco888.example
- Judul tab: "Halcyon Co 888"
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 0, /careers 1
- Video per halaman (browser): homepage 0, /pricing 0, /about 1, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 1 (load pertama, SMS sign-up widget; 0 setelah reload), /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 32 decoded 3 pending, /pricing 0 decoded 0 pending, /about 5 decoded 0 pending, /blog 0 decoded 0 pending, /contact 0 decoded 0 pending, /careers 4 decoded 0 pending

## Inspeksi terminal
- Homepage: 907.273 byte. CSS yang dicek: base.css 66.250 byte + theme-style.css 151.830 byte + component-slideshow.css 3.676 byte + component-slider.css 7.898 byte + section-footer.css 8.661 byte + component-card.css 11.914 byte (total 250.235 karakter). 12 blok <style> inline.
- Hitungan mentah: 0 <video>, 0 <iframe>, 49 <img>, 1 <h1>, literal "USD" 95× (di script/JSON dan format uang "${{amount}} USD", Theme.Data.currency='USD' — bukan copy terlihat).
- Variabel durasi terukur: --duration-short .1s; --duration-default .2s; --duration-medium .3s; --duration-long .5s; --duration-extra-long .6s; --duration-extra-longer .75s; --duration-extended 3s; --ease-out-slow cubic-bezier(0, 0, .3, 1).
- Animasi terukur: animateAmbient 30s linear infinite; blurAnimation .5s linear forwards; dash 1.4s ease-in-out infinite; rotating .8s linear infinite; rotator 1.4s linear infinite; spin .8s/1s linear infinite; fadeIn/slideIn var(--duration-extra-long) var(--ease-out-slow) (.6s cubic-bezier(0, 0, .3, 1)); animateMenuOpen var(--duration-default) ease (.2s ease).
- Keyframes: animateAmbient, animateLocalization, animateLocalize, animateMenuOpen, appear-down, blurAnimation, dash, fadeIn, rotating, rotator, slideIn, spin, translateAnnouncementSlideIn, translateAnnouncementSlideOut. Shorthand durasi untuk translateAnnouncementSlideIn/Out tidak ditemukan di CSS yang dicek — durasi rotasi announcement tidak tercatat.
- Transisi terukur: .2s/.3s/.4s/.42s/.5s/.56s, easing ease / ease-in-out / linear; cubic-bezier(.455,.03,.515,.955), cubic-bezier(.4,0,.2,1), cubic-bezier(0, 0, .3, 1), cubic-bezier(.25,.46,.45,.94), cubic-bezier(.52,0,.61,.99).
- Font: a geometric sans (book/bold/condensed) dan a neo-grotesque sans untuk announcement bar.
- Breakpoint: min-width 700/750/768/990/1025px; max-width 749/767/989/1024px.

## Halaman utama (index.html)
- Announcement bar berputar: "TODAY ONLY: 50% OFF SHIRTS & PANTS"; "BLACK FRIDAY: 40% OFF EVERYTHING*"; "ENJOY FREE SHIPPING ON U.S ORDERS OVER $75".
- Header: logo "Halcyon Co 888" (H1 "Logo Halcyon Co 888" — hanya wordmark, link logo); nav baris 1: "WOMEN", "MEN", "SUSTAINABILITY", "STORES", "SEARCH", "ACCOUNT", "BAG"; baris 2: "PRICED BETTER", "GIFT GUIDE", "NEW", "CULT FAVORITES", "CLOTHING", "SWEATERS", "DENIM", "TEES", "SHOES", "ACCESSORIES", "SALE".
- Panel bag: "Your bag is empty." / "Not sure where to start?"
- Hero: "TODAY ONLY"; "50% OFF SHIRTS & PANTS"; "BLACK FRIDAY"; "40% OFF EVERYTHING*"; "Exclusions Apply"; tautan "SHOP WOMEN", "SHOP MEN".
- Baris misi (teks, bukan heading): "Responsibly Crafted, Effortless Style, And Designed To Last. At Prices That Make Sense." / "It’s What Halcyon Co 888 Has Always Stood For, And What We’re Still Committed To Today."
- Judul seksi + tagline (link/teks): "BEST-SELLING GIFTS" — "Highly rated pieces that are made with better fabrics."; "BETTER SWEATERS" — "Certified cashmere, alpaca, and more at better prices."; "BETTER GIFTS FOR HER" — "Responsibly crafted styles she’ll wear for years."; "BETTER GIFTS FOR HIM" — "Made with recycled and responsibly sourced materials."; "SAME QUALITY, BETTER GIFTS. BETTER PRICES."; "NATURAL ISN’T OUR NEW DIRECTION. IT’S OUR ORIGIN." (ringkasan tertaut, terpotong di struktur); "SUSTAINABILITY IS BETTER WITH RECEIPTS" (ringkasan: bahan, pabrik dan sertifikasi terverifikasi, tertelusur, didukung pihak ketiga); "BETTER ISN’T MADE FAST" (ringkasan: kemewahan dibangun di atas umur panjang dan kualitas, bukan hanya harga); "EVERYONE’S OBSESSED" — "Better-for-you styles you’ll love, too."; "FEEL IT IN PERSON" — "Visit one of our 11 stores and experience it for yourself."; "IMPACT REPORT PART 3" / "DO RIGHT BY PEOPLE" — "The People Behind Responsible Fashion."
- Produk (nama sebagai teks, bukan heading): The Grade-A Cashmere Crew $118/$100; The Alpaca Crew $118/$100; The Alpaca Cardigan $128/$118; The Cashmere Crew Sweater $118/$100; The Boxy Alpaca Crew $118/$100; The Way-High Jean $78; The Organic Cotton Box-Cut Tee $30; The Italian Leather Day Glove $175; The Easy Pant $68.
- H4 "#HALCYONONYOU" — "Follow us on social and stay connected. @halcyonco888" (@halcyonco888, @halcyonco888, @halcyonco888, @halcyonco888).
- Pop-up SMS sign-up load pertama: "GET 15% OFF YOUR FIRST ORDER" / "JOIN TO UNLOCK" / "GET 10% OFF YOUR FIRST ORDER VIA TEXT" + field "PHONE NUMBER" — mengunci scroll, tidak pernah didismiss, hilang setelah reload.
- Pill hitam "GET 40% OFF" kiri bawah di semua halaman.
- Footer: "ACCOUNT" (MANAGE ACCOUNT, SIGN UP, REDEEM A GIFT CARD); "COMPANY" (ABOUT, ENVIRONMENTAL INITIATIVES, DEI, CAREERS, ACCESSIBILITY); "GET HELP" (HELP CENTER, LIVE CHAT, RETURN POLICY, SHIPPING INFO, BULK ORDERS, EU RIGHT OF WITHDRAWAL, EU LEGAL GUARANTEE); "CONNECT" (INSTAGRAM, TIKTOK, YOUTUBE, PINTEREST, AFFILIATES, OUR STORES); "Sign up to receive 20% off your first order." + field "EMAIL ADDRESS" + tombol "Subscribe"; pemilih "Country/region" "US / US dollar" (live: "US/USD" — ditulis deskriptif per keputusan Jo 26 Nov 2026, literal dicatat di §12); tautan PRIVACY POLICY, TERMS OF SERVICE, COOKIE SETTINGS, CA SUPPLY CHAIN TRANSPARENCY, VENDOR CODE OF CONDUCT, YOUR PRIVACY CHOICES; "© 2026 ALL RIGHTS RESERVED". TIDAK ADA kontak footer. TIDAK ADA cookie banner.

## Sub-halaman
- /pricing (pricing.html): 404 — H1 "Page not found"; teks "404"; tautan "Continue shopping". Header + footer normal Halcyon Co 888.
- /about → /pages/about (about.html): H1 "About" (structure-only); "We believe we can all make a difference."; "Our way: Exceptional quality. Ethical factories. Radical Transparency."; ringkasan intro (didirikan 2011 atas dasar exceptional quality, ethical factories dan radical transparency; bertujuan membuat wardrobe staples secara bertanggung jawab); 1 video (sempat "Video Unable to play media.").
- /blog (blog.html): 404 — H1 "Page not found"; teks "404"; tautan "Continue shopping". Header + footer normal Halcyon Co 888.
- /contact (contact.html): 404 POLOS server — tanpa chrome Halcyon Co 888: H3 "What happened?"; H3 "What can I do?"; "Something went wrong."; "404 Not Found"; tautan "Return to the previous page".
- /careers → /pages/careers (careers.html): H1 "Careers" (structure-only); H2 "Dear rule-breakers, innovators, activists and creatives — welcome to Halcyon Co 888."; ringkasan intro (tim yang passionate, entrepreneurial, collaborative, creative dan innovative; ajakan browse roles); lokasi "San Francisco, New York, LA, Austin, Seattle"; H3 "Halcyon Co 888’s values", "What we believe", "Perks & Benefits".

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Ambient animation | 30s linear infinite (terukur di CSS) | linear | Terverifikasi |
| 2 | Fade-in | .6s var(--duration-extra-long) (terukur di CSS) | cubic-bezier(0, 0, .3, 1) | Terverifikasi |
| 3 | Slide-in | .6s var(--duration-extra-long) (terukur di CSS) | cubic-bezier(0, 0, .3, 1) | Terverifikasi |
| 4 | Spin/rotator (loader) | .8s–1.4s linear infinite (terukur di CSS) | linear | Terverifikasi |
| 5 | Transisi default | .2s var(--duration-default) (terukur di CSS) | ease | Terverifikasi |
| 6 | Announcement bar rotate | tidak tercatat (durasi rotasi tidak tercatat di CSS; keyframes translateAnnouncementSlideIn/Out ada tanpa shorthand terukur) | tidak tercatat | Terverifikasi |
| 7 | Menu open | .2s var(--duration-default) ease (terukur di CSS) | ease | Terverifikasi |
| 8 | Blur animation | .5s linear forwards (terukur di CSS) | linear | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 10 | 49 <img> di HTML mentah | 49 <img> di HTML mentah | tidak tercatat | Terverifikasi |

## §12 Catatan / perbedaan mentah-vs-browser
- Mentah: 0 <video> = 0 video browser homepage; 49 <img> vs 32 decoded + 3 pending browser; 1 <h1> mentah = 1 H1 browser ("Logo Halcyon Co 888").
- Literal "USD" 95× di HTML mentah di script/JSON dan format uang "${{amount}} USD" — bukan copy terlihat; pemilih footer live "US/USD" dibangun deskriptif "US / US dollar" per keputusan Jo 26 Nov 2026. Harga terlihat memakai "$" saja.
- Homepage hanya dua heading di struktur (H1 + H4); judul seksi dan nama produk adalah link/teks, bukan heading — dibangun demikian.
- Pop-up SMS sign-up load pertama mengunci scroll, tidak pernah didismiss, hilang setelah reload; pill "GET 40% OFF" ada di semua halaman.
- /contact adalah 404 polos server tanpa chrome Halcyon Co 888.
- /about 1 video "Video Unable to play media." pada load pertama.

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15.
