# Prompt Final — Velora 55 (Batch 196)

## Informasi situs
- Nomor: #980
- Situs: Velora 55 — velora55.example
- Sumber: SiteInspire
- Judul tab: "Original Designed Furniture, Lighting & Art | Velora 55 & Velora 55 Guild – Velora 55 Guild" (homepage); "404 Not Found – Velora 55 Guild" (/pricing, /about, /blog, /careers); "404 Not Found" (/contact).
- Lingkungan observasi: Environment 1.
- Tidak ada redirect di halaman mana pun; kelima sub-halaman 404.

## Struktur halaman
- index.html: homepage (H1 logo "Velora 55 Guild", H2 "FURNITURE and LIGHTING" + "The COLLECTED Table", H3 "JOIN OUR LIST", H4 "Velora 55"). pricing.html / about.html / blog.html / careers.html: 404 situs (H1 "Page not found"). contact.html: 404 polos (tanpa H1).
- Jumlah H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 0, careers 1.

## Isi homepage
- Header pucat: "Velora 55" kiri; navigasi "GUILD SHOP", "BUILDINGS AND INTERIORS", "RESTAURANTS", "GUILD GALLERY", "WORLD OF RW"; kanan "SEARCH", ikon akun, "CART (0)".
- Hero: foto restoran gelap (meja bundar tertata, lilin tinggi menyala, bunga putih dalam vas, banquette coklat berumbai) + teks display besar "WORLD of RADICAL BEAUTY" (huruf akhir tertutup panel cookie; level tidak terkonfirmasi — dibangun sebagai teks biasa) + baris "Architecture, art, design, and cuisine rooted in history and high craft". Di bawah hero: foto lampu meja hitam di atas kabinet kayu berukir.
- H2 "FURNITURE and LIGHTING"; link "Discover at", "GUILD SHOP", "LIGHTING", "FURNITURE", "TABLEWARE", "GUILD GALLERY", "ACCESORIES" [sic — ejaan seperti di situs].
- Teks display besar lain (level tidak terkonfirmasi — dibangun sebagai teks biasa): "ESTELLE MANOR", "Seasonal HOSPITALITY", "The ART of GATHERING", "NAOYA ARAKAWA", "The MARCEL Collection", "ARCHITECTURE, DESIGN, ART, AND CUISINE ROOTED IN HISTORY AND HIGH CRAFT."
- H2 "The COLLECTED Table"; link "View the menus at", "LA MERCERIE", "MARCEL", "DISCOVER THE COLLECTION", "EXPLORE MORE", "SHOP NOW".
- Ringkasan: merek desain Amerika yang didirikan Robin dan Stephen Alesch, berakar pada sejarah dan kerajinan tinggi, meliputi arsitektur, interior, furnitur dan lighting, restoran, dan galeri desain. Bagian-bagian memperkenalkan Estelle Manor, hospitality musiman di La Mercerie dan Marcel, seni berkumpul, tableware Collected Table, fitur artis, dan koleksi Marcel.
- Satu kutipan terlihat di layout, atribusi NAOYA ARAKAWA — nama saja; teks kutipan tidak dikutip.
- Footer: H3 "JOIN OUR LIST" (field "EMAIL*", tombol "SUBSCRIBE"; ringkasan newsletter: update penjualan dan kampanye, akses awal eksklusif ke peluncuran produk, inspirasi mingguan); H4 "Velora 55"; link "ABOUT", "PRIVACY POLICY", "CONTACT", "TERMS AND CONDITIONS", "CAREERS", "PRESS", "TRADE", "INSTAGRAM", "FACEBOOK", "GUILD SHOP", "LA MERCERIE", "LA MERCERIE PATISSERIE", "MARCEL 945 MADISON AVENUE" (label link, bukan alamat lengkap); "Velora 55 GUILD, ALL RIGHTS RESERVED". Tanpa email/alamat/telepon.
- Panel cookie hitam di tengah SETIAP halaman (tidak ditutup; menutupi tengah konten, tetapi scroll tetap jalan): judul "We respect your privacy" hanya dari listing (tidak terlihat sebagai teks di screenshot); teks terlihat diringkas di build (cookie dipakai untuk pengalaman terbaik dan personalisasi iklan); link "Learn more", "Google's Privacy Terms"; tombol "Preferences", "Accept".
- Ikon aksesibilitas abu-abu kecil di kiri bawah setiap halaman; prompt "screen-reader mode" hanya di listing.
- Tanpa produk/harga. 0 video, 0 iframe. Foto hero tidak berubah antar tampilan atas. Indikator "Slideshow progress" 83.33% hanya di listing — tanpa klaim timing.
- Strip bawah sempat blank beige (4 gambar pending) lalu termuat (12 decoded, 0 pending) — transien.

## Isi sub-halaman
- /pricing, /about, /blog, /careers: 404 situs (H1 "Page not found", "The link may be incorrect, or the page has been removed.", link "CONTINUE SHOPPING", "Discover something new", header/footer sama seperti homepage, panel cookie di tengah; H3 "JOIN OUR LIST", H4 "Velora 55").
- /contact: 404 polos (halaman putih, segitiga peringatan kuning, "Something went wrong.", H3 "What happened?", "404 Not Found", H3 "What can I do?", link "Return to the previous page."; tanpa header/footer/navigasi/panel cookie).

## §8A — Durasi dan easing animasi (10 baris; filled 8/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 video teramati di browser (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (jumlah `<img>` mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (jumlah iframe mentah) | tidak tercatat | Terverifikasi |
| 5 | Panel cookie | tidak tercatat (panel di tengah, scroll tetap jalan, teramati) | tidak tercatat | Terverifikasi |
| 6 | Strip bawah blank beige | tidak tercatat (strip blank lalu termuat, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi fadeIn/fadeSlideIn (CSS) | fadeIn 0,4 detik; fadeSlideIn 0,3 detik (terukur di CSS) | cubic-bezier(0.16, 1, 0.3, 1) (terukur di CSS, --animation-timing-fade-in) | Terverifikasi |
| 8 | Marquee-motion (CSS) | tidak tercatat (var --marquee-speed tidak diset di CSS/HTML yang dicek) | linear (terukur di CSS) | Terverifikasi |
| 9 | Transition (CSS) | 0,4 detik (terukur di CSS, transition tersering) | ease (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 8/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 662.823 byte; 9 file CSS, 689.024 karakter.
- Jumlah mentah: 0 `<video>`, 47 `<img>`, 1 `<h1>` ("Velora 55 Guild", sama dengan browser), 0 `<iframe>`. Literal "USD": 7 kali, semuanya di konfigurasi JSON Shopify, bukan teks terlihat.
- Keyframes terukur: fadeIn 0,4 detik; fadeSlideIn 0,3 detik; fa-spin 1 detik / 2 detik; marquee-motion (var --marquee-speed tidak diset); account-drawer-slide-in/out, dll.
- Variabel (inline :root di HTML): --animation-speed: 0,125 detik; --animation-speed-medium: 0,15 detik; --animation-easing: ease-in-out; --animation-timing-fade-in: cubic-bezier(0.16, 1, 0.3, 1); --drawer-animation-speed: 0,2 detik. Override lokal: .account-drawer__dialog --animation-speed: 0,24 detik; dialog-drawer--rw-filters --animation-speed: 0,5 detik.
- Transition tersering: 0,4 detik (12 kali). Easing tersering: ease (30 kali).
- Font: Lyon Display, Lyon Text, ITC Franklin Gothic, Hansen Grotesque, Carta Nueva.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>` di HTML mentah; 47 `<img>` mentah; 1 `<h1>` mentah ("Velora 55 Guild", sama dengan browser); 0 `<iframe>` mentah.
- Terminal: OK. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Literal "USD": 7 kali di HTML mentah, semuanya di konfigurasi JSON Shopify, bukan teks terlihat. Tidak ada token literal di build.
- Teks display besar yang levelnya tidak terkonfirmasi dibangun sebagai teks biasa + catatan, bukan heading.
- Kutipan NAOYA ARAKAWA: nama saja, teks tidak dikutip.
- Typo "ACCESORIES" dipertahankan persis seperti di situs.
- Tidak ada testimoni di situs ini; tidak ada panel testimoni yang dibangun.
