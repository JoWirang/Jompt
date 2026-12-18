# Prompt Final — Meridian Studio 990 (#945, SiteInspire)

Replikakan situs Meridian Studio 990 (https://meridianstudio990.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Meridian Studio 990". Situs ini redirect ke https://meridianstudio990.example

## Halaman utama
- Header: logo "Meridian Studio 990"; navigasi Menswear, Womenswear, Etc., Account, Search, Cart.
- Hero: TIDAK ADA headline hero yang terlihat — panel foto (cowboy di atas kuda di lapangan) + tombol "shop rodeo bodeo"; panel catatan (tidak ada headline hero; level heading section tidak terverifikasi — dibangun sebagai H2).
- H2 "Holiday Stockings" — tile "Holiday"; 3 produk: "Christmas Tree Stocking" — $220; "Candy Cane Stocking" — $280; "Cowboy Boot Stocking" — $300.
- H2 "Fall 2026 - Men's New Arrivals" — tile "Fall 2026 Men's"; 6 produk: "Stockton Jacket" — $1,500; "Dot Crêpe Pajama Pants" — $650; "Buffalo Tweed Coat" — $2,100; "Horse Ribbon Brooch" — $180; "Denim Western Shirt" — $530; "Pearly Royal Side-Buckle Trousers" — $1,700; "View more".
- H2 "Fall 2026 - Women's New Arrivals" — tile "Fall 2026 Women's"; 6 produk: "Fringe Cardigan" — $870; "Dot Crêpe Fringe Dress" — $1,800; "Velvet Maize Jacket" — $2,800; "County Clare Shoes - Metallic" — $720; "Loving Dress" — $1,250; "Beaded Round-Up Sweater" — $1,300; "View more".
- Flyout/dialog newsletter (panel): H1 "Subscribe to our newsletter" — "Join us as we continue to celebrate the traditions and folklore of storytelling."; field "Email Address"; tombol "Subscribe"; "Close dialog"; panel catatan (muncul saat scroll, menutupi footer sampai reload; tidak ada setelah reload; tidak didismiss). Ini SATU-SATUNYA H1 di homepage.
- Footer: newsletter "Subscribe to our newsletter" — "Receive exclusive offers and first access to products, collections and events."; field "Email Address"; pemilih negara/wilayah "United States (US dollar)" (deskriptif — literal di §12); grup Stores (Meridian Studio 990 Tokyo, Meridian Studio 990 Paris, Meridian Studio 990 New York - Men's, Meridian Studio 990 New York - Women's, Meridian Studio 990 Los Angeles, Meridian Studio 990 Fine Tailoring), Information (About, FAQ, Returns, Contact, Instagram), Legal (Newsletter, Accessibility, Privacy Policy, Privacy Rights, Terms of Service); "©2026 Meridian Studio 990". TIDAK ADA kontak footer, testimoni, atau cookie banner. 0 video, 0 iframe.

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 yang SAMA — H1 "Page not found"; tautan "Click here to continue shopping"; header Meridian Studio 990; panel catatan (area putih kosong besar di bawah, footer di bawah fold).
- /contact: halaman error polos yang berbeda — "Something went wrong."; H3 "What happened?" + "404 Not Found"; H3 "What can I do?" + tautan "Return to the previous page."; tanpa header/footer Meridian Studio 990.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- SATU H1 di homepage (flyout newsletter "Subscribe to our newsletter"); SATU H1 di /pricing, /about, /blog, /careers ("Page not found"); TIDAK ADA H1 di /contact. JANGAN membuat <h1> tambahan. Judul section homepage dibangun sebagai H2 dengan panel catatan (level tidak terverifikasi).
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. 15 harga produk ditulis apa adanya dengan "$".
- Pemilih negara/wilayah "United States (USD $)" ditulis deskriptif "United States (US dollar)"; TIDAK ADA token "USD" di HTML/CSS/JS.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio990.example — dicek terminal 28 Nov 2026, homepage 194.400 byte, CSS 1 file, total 87.884 karakter (index.css).
- Font: ITCBlairPro, NeueHaasUnica.
- Warna token: tidak tercatat (tidak ada token warna situs yang diekstrak dari CSS yang dicek).
- Durasi & easing: transition tersering opacity .3s (3×), transform .3s cubic-bezier(.165,.84,.44,1) (2×), opacity .4s (2×), background .3s (2×); easing tersering linear (20×), cubic-bezier(.165,.84,.44,1) (7×), ease (5×), cubic-bezier(.39,.575,.565,1) (5×); TIDAK ADA @meridianstudio990 dan TIDAK ADA shorthand animation di CSS.
- Layout & mobile: breakpoint min-width 1024px (152×), max-width 1023px (19×), 1440px (2×); radius 100% (2×); font-size tersering .75rem (105×).
- Raw HTML: 0 `<video>`, 20 `<img>`, 0 `<h1>`, 0 `<iframe>`; literal "USD" 31× di JSON/konfigurasi (data-currency, Shopify.currency) — bukan teks terlihat.
- Yang BELUM TERAMATI: token warna situs; H1 flyout newsletter di-render JS (tidak ada di HTML mentah).

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 2 | 20 <img> di HTML mentah | 20 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | 0 <h1> di HTML mentah | 0 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | 0 <iframe> di HTML mentah | 0 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Transition tersering opacity .3s (CSS) | 0,3 detik (terukur di CSS) | tidak tercatat | Terverifikasi |
| 6 | Transform .3s cubic-bezier(.165,.84,.44,1) (CSS) | 0,3 detik (terukur di CSS) | cubic-bezier(.165,.84,.44,1) (terukur di CSS) | Terverifikasi |
| 7 | Tidak ada @meridianstudio990 di CSS | tidak ada @meridianstudio990 di CSS | tidak tercatat | Terverifikasi |
| 8 | Tidak ada gerakan teramati (terverifikasi) | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 9 | Newsletter flyout muncul saat scroll, menutupi footer sampai reload (teramati) | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada cookie banner (teramati) | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 6/20.
