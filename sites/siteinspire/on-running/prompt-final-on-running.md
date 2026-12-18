# Prompt Final — Solstice Works 57 (#920, SiteInspire)

Replikakan situs Solstice Works 57 (https://solsticeworks57.example → https://solsticeworks57.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "On | Swiss Performance Solstice Works 57 Shoes & Clothing".

## Halaman utama
- Ticker promo atas, berulang: "UP TO 40% OFF. NEW STYLES JUST ADDED." dan "SHOP LAST SEASON".
- H1 "Best sellers"; sub-copy "Shop the gear everyone’s talking about."; tombol "Shop men’s" dan "Shop women’s".
- H2 "Shop"; H3 structure-only tanpa teks; H2 "New arrivals"; H2 "Stories that move"; H2 "Our mission".
- Kategori "Shop": "Shoes", "Apparel", "Accessories", "Solstice Works 57", "Marathon", "Trail Solstice Works 57", "Lifestyle", "Hiking and outdoor", "Tennis", "Training and gym".
- Best-sellers slideshow (nama saja, tanpa harga): Cloudmonster, Cloud, Cloudtilt, Cloudnova, Cloudrunner, THE ROGER, Cloudsurfer, Cloud X, Cloudzone, Cloudswift.
- "New arrivals" (tagline + harga + label persis seperti spesifikasi): Climate Zip Hoodie $130.00 BESTSELLER; Core Jacket $200.00 BESTSELLER; Performance-T $80.00 BESTSELLER; Cloud X 5 $160.00 NEW COLOR; Club Pants $100.00 BESTSELLER; Cloud 6 Wide $160.00 BESTSELLER; Digital Gift Card $10.00 BESTSELLER; Cloudnova 2 $170.00 BESTSELLER; Club Crew $110.00 BESTSELLER.
- "Stories that move": "On's shoe finder", "Tenniscore styling", "Lane 1: The Solstice Works 57 mindset", "Discover our athletes" (tanpa tahun/kategori/tagline).
- "Our mission": "Ignite the human spirit through movement" + ringkasan misi (lihat spesifikasi).
- Newsletter: "Stay in the loop, with exclusive offers and product previews."
- Pop-up newsletter (panel, bukan banner cookie): "Don't miss a step" — "Be first to discover the latest news, product drops and more from On. Enjoy 10% off your first order when you spend $125 or more." Tombol "Sign up now".
- Footer: tautan seperti spesifikasi; region "United States"; "© On 2026". TIDAK ADA email/alamat/telepon.
- Cookie banner TIDAK ADA. Testimonial homepage: TIDAK ADA nama.

## Sub-halaman
- /pricing (pricing.html): 404 live. Judul tab kosong di tampilan (judul build memakai teks halaman "404 - Not Found"). Teks "404 - Not Found" dan "Oops. You've run off course. But don’t worry — you’re not lost. Let’s get you back on track." Tombol "Home". Halaman hitam, grafis garis putih tipis. TIDAK ADA heading. 0 video, 0 iframe.
- /about (about.html): live, redirect ke /en-us/explore/about-on. H1 "Dream On." Intro "Our mission is to ignite the human spirit through movement." Hero still video (wanita di trek lari merah). 1 video (panel: "Pause video"). Tautan "The On story", "Our people", "Innovation", "Sustainability"; tombol "The On story". 0 iframe.
- /blog (blog.html): 404 live — SAMA seperti /pricing. 0 video, 0 iframe.
- /contact (contact.html): 404 live — SAMA seperti /pricing dan /blog. 0 video, 0 iframe.
- /careers (careers.html): live, redirect ke https://solsticeworks57.example H1 "Welcome to On". Intro "We're a global sportswear brand defined by innovation. Like to carve your own path? Us too. We're here to challenge the status quo!" "Work with us", "Our teams". 1 video (panel: tombol play). H2 "Life at On", "Meet our people", "Ready to make an impact?", "Our values" (+ H2 structure-only). Nama pendiri saja: Olivier (teks kutipan TIDAK dibuat). 0 iframe.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> di /pricing, /blog, /contact (TIDAK ADA heading live).
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi.
- TIDAK ADA token "USD" di HTML/CSS/JS.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks57.example — dicek terminal 28 Nov 2026, homepage 553.532 byte, CSS 69 file, total 358.839 karakter.
- Font: On / On Diatype Standard (sans) + On Mono / On Semi Mono / On Diatype Mono (mono).
- Durasi & easing: transisi tersering 0.2 detik (background .2s, all .2s ease-out, opacity .2s, transform .2s), lalu 0.25 detik dan 0.3 detik; var inline --transition-duration:300ms. Animasi: fade-in-slide-up .1s/.25s/.4s ease-in-out; display-fade-in .25s; slide-in-from-bottom .25s ease-in; button-fade .2s; transform .6s cubic-bezier(.83,0,.17,1); loading 1.2s ease-in-out infinite; spinner 1.5s; shimmer 3s; swiper-preloader-spin 1s linear infinite. Easing tersering: linear (43), ease-out (35), ease-in-out (22), ease-in (22), cubic-bezier(.25,1,.5,1) (8), cubic-bezier(.83,0,.17,1) (7). Ticker: `animation:_ticker var(--ticker-animation-duration) linear infinite` — var tidak diset di CSS/HTML yang dicek.
- Hitungan mentah: 0 <video>, 39 <img>, 1 <h1> ("Best sellers"), 0 <iframe>. Literal "USD" 1× hanya di atribut data-currency="USD".
- Yang BELUM TERAMATI: nilai var --ticker-animation-duration; durasi video /about dan /careers.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Ticker promo atas ("UP TO 40% OFF...") | animasi ticker (var --ticker-animation-duration; durasi tidak tercatat di CSS/HTML yang dicek) | linear (terukur di CSS) | Terverifikasi |
| 2 | Pop-up newsletter "Don't miss a step" muncul saat scroll + setelah reload | tidak tercatat (hanya kemunculan; teramati) | tidak tercatat | Terverifikasi |
| 3 | Video /about (Pause video, tidak diputar) | tidak tercatat (durasi video tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 4 | Video /careers (play control, tidak diputar) | tidak tercatat (durasi video tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 5 | 0 video di homepage (browser) | 0 video di homepage (teramati) | tidak tercatat | Terverifikasi |
| 6 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 7 | 0 <iframe> di HTML mentah | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 8 | 39 <img> di HTML mentah | 39 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 9 | Transition CSS tersering | 0.2 detik (tersering; terukur di CSS) / 0.3 detik (var --transition-duration di HTML) | ease-out (tersering; terukur di CSS) | Terverifikasi |
| 10 | Animasi CSS (fade-in, loading, spinner, shimmer) | 0.1–0.25 detik (fade-in-slide-up / display-fade-in) / 1.2 detik (loading) / 1.5 detik (spinner) / 3 detik (shimmer) | ease-in-out (fade-in-slide-up / loading) / ease-in (slide-in-from-bottom) | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.
