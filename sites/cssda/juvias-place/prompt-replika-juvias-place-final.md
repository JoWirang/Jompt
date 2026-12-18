# PROMPT FINAL — REPLIKA Hearth & Mill Digital

Bangun ulang website Hearth & Mill Digital (https://hearthmilldigital.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Harga ditulis apa adanya ("$" saja — kode mata uang tiga huruf TIDAK boleh muncul di build). Jangan ubah angka/harga/tanggal. Jangan invent isi slide hero 2–6 atau harga Bestsellers tanpa nama produk. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — Hearth & Mill Digital

- URL: https://hearthmilldigital.example
- Jenis situs: toko online / e-commerce (kosmetik/makeup — eyeshadow palette, foundation, lipstick, lip gloss, blush, bronzer, eyeliner, brush & tools, bundles, koleksi, skincare)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Hearth & Mill Digital
- URL: https://hearthmilldigital.example
- Jenis situs: toko online / e-commerce (toko kosmetik/makeup yang menjual eyeshadow palette, foundation, lipstick, lip gloss, blush, bronzer, eyeliner, brush & tools, bundles, koleksi, dan skincare)
- Tanggal observasi: 26 Nov 2026 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Eyeshadow Palettes, Foundation, Lipstick & More - Juvia’s Hearth & Mill Digital"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /collections/bestsellers-juvias-place + /pages/about + /blogs/tribe-talk + /pages/contact-juvias-place; halaman 404 untuk /pricing/, /about/, /blog/, /careers/.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Bestsellers | /collections/bestsellers-juvias-place | Nav "BESTSELLERS" |
| About | /pages/about | Footer "About Juvia’s Hearth & Mill Digital" |
| Blog / Tribe Talk | /blogs/tribe-talk | Footer "Tribe Talk" |
| Contact | /pages/contact-juvias-place | Footer "Contact Us" |
| Pricing | /pricing | 404 ("404 Not Found - Juvia’s Hearth & Mill Digital", H1 "404 Page Not Found", "The page you requested does not exist. Click here to continue shopping.", tautan "here"); padanan live terdekat: tidak ada halaman pricing khusus — harga hanya per produk di beranda dan koleksi |
| About | /about | 404 yang sama; padanan live: /pages/about |
| Blog | /blog | 404 yang sama; padanan live: /blogs/tribe-talk |
| Contact | /contact | Redirect live ke /pages/contact-juvias-place |
| Careers | /careers | 404 yang sama; padanan live: tidak ada tautan karir di footer dan tidak ada padanan langsung yang ditemukan; terdekat yang terkait: /pages/about |

Catatan peta situs:

- Header/nav: bar pengumuman berganti ("Black Friday Starts NOW — Shop Up to 70% Off Sitewide", "Free Shipping Over $40", "Free Blushed Cream Blush With Orders $50+"); logo "Juvia’s Hearth & Mill Digital"; "Search"; "Login"; "Cart"; nav "NEW", "BESTSELLERS", "MAKEUP", "BRUSHES & TOOLS", "BUNDLES", "COLLECTIONS", "SKINCARE".
- Situs dalam keadaan sale Black Friday saat observasi.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #111111 | Teks utama, bar pengumuman |
| Putih | #FFFFFF | Latar utama |
| Krem | #F7F0E6 | Latar section koleksi |
| Cokelat kopi | #6B4226 | Aksen koleksi Coffee Shop |
| Merah sale | #C0392B | Harga sale / badge diskon |
| Abu-abu | #6E6E6E | Teks sekunder, harga coret |

## §4. TIPOGRAFI

- Font serif untuk judul besar dan logo (teramati).
- Font sans-serif untuk teks tubuh, nav, dan harga (teramati).
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Header: bar pengumuman di paling atas; logo "Juvia’s Hearth & Mill Digital" tengah; "Search", "Login", "Cart" kanan; nav "NEW", "BESTSELLERS", "MAKEUP", "BRUSHES & TOOLS", "BUNDLES", "COLLECTIONS", "SKINCARE".
- Hero: carousel gambar 6 slide, tombol titik "• 1"–"• 6".
- Footer: "YOUR ACCOUNT" — "My Account", "Create Free Account"; "CUSTOMER SERVICE" — "FAQ", "Privacy Policy", "Terms & Conditions", "Shipping & Returns"; "ABOUT JUVIA’S" — "Shop All", "About Juvia’s Hearth & Mill Digital", "Tribe Talk", "Contact Us"; "CONNECT WITH US" — "Facebook", "Instagram", "YouTube", "Tiktok"; "Copyright © 2026", "Juvia’s Hearth & Mill Digital".

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://hearthmilldigital.example):

1. Header — lihat §5.
2. Hero carousel — slide terlihat: "THE COFFEE SHOP", "Pair it with ALL COFFEE AND CHOCOLATE", tombol gambar "SHOP NOW"; tombol titik "• 1"–"• 6".
3. Koleksi Coffee Shop — "13 PIGMENTED SHADES", "INSPIRED BY AROMATIC WORLD OF CAFÈ CULTURE", "SHOP THE COLLECTION", "4 SHIMMER Shades", "9 MATTE Shades".
4. "BLEND, BUILD, PAIR AND COMPLETE IT" — "Blushed & Bronzed Blurring Pro Palette" "$25", "The Coffee Shop Luxe Lip Liner" "$7.80" "$13", "The Coffee Shop Lip Gloss" "$9" "$15", "The Coffee Shop Palette" "$15" "$25", tombol "ADD THE COLOR TO BAG", "ADD THE SHADE TO BAG", "ADD TO BAG".
5. Kategori — "EYESHADOW PALETTES", "LIPSTICK", "FOUNDATION", "EYELINER".
6. "Flash Deals" — "Black Friday Bestsellers Vault" "$74" "$164", "Coffee Shop Date Night Set" "$32" "$70", "Sleigh the Night Set" "$37" "$83", "Wrapped in Red Lip Trio" "$19" "$43", tombol "ADD TO BAG".
7. Footer newsletter — "JOIN THE TRIBE", "For discounts, product drops, and more!", kolom "Email Address", tombol "SIGN UP".
8. Footer — lihat §5.
9. Pop-up "POPUP Form" (muncul setelah scroll/waktu) dan tombol tetap kiri bawah "GET 20% OFF".

Bestsellers (/collections/bestsellers-juvias-place): H1 (banner gambar) "BEST SELLERS"; subteks "Discover the best sellers for eyes, face, cheeks and lips from Hearth & Mill Digital"; breadcrumb "HOME > BESTSELLERS"; "SORT BY: DEFAULT". Produk: "Blushed Duo" "$12" "$20", "4.7 out of 5 stars. 226 reviews"; "Blushed & Bronzed Blurring Pro Palette" "$25", "4.7 out of 5 stars. 3 reviews"; "Bronzed Duo" "$14.40" "$24", "4.7 out of 5 stars. 239 reviews"; "Luxe Lip Liner" "$7.80" "$13", "4.6 out of 5 stars. 542 reviews"; "Culture Palette" "$22.80" "$38"; "The Warrior Palette" "$15" "$25"; tombol "ADD THE SHADE TO BAG", "ADD THE COLOR TO BAG", "ADD TO BAG".

About (/pages/about): H1 "IT ALL BEGINS IN AFRICA"; subteks "Created to celebrate the rebels, rulers, and queens of the African kingdoms who honored beauty through their innovative and soulful techniques that we still use today." Bagian lain: "WE BELIEVE IN", "INCLUSIVE BEAUTY", "MEET CHICHI", "CHICHI’S FAVORITES". Tanpa formulir.

Blog / Tribe Talk (/blogs/tribe-talk): H1 "TRIBE TALK", tanpa subteks; artikel pertama "DEMYSTIFYING MAKEUP SETTING SPRAY", tombol "READ MORE", "EXPLORE", "LOAD MORE". Tanpa formulir (selain newsletter footer).

Contact (/pages/contact-juvias-place): H1 "CONTACT US"; subjudul "GET IN TOUCH"; subteks "Have a question or inquiry? Send us a message and we’ll get back to you." Formulir: "NAME *", "Your Name", "EMAIL *", "Your Email", "MESSAGE *", "Your Message", tombol "SEND MESSAGE".

Halaman 404: judul "404 Not Found - Juvia’s Hearth & Mill Digital"; H1 "404 Page Not Found"; teks "The page you requested does not exist. Click here to continue shopping."; tautan "here".

## §7. PER SECTION

- Hero: slide terlihat "THE COFFEE SHOP", "Pair it with ALL COFFEE AND CHOCOLATE", tombol gambar "SHOP NOW"; tombol titik "• 1"–"• 6".
- Koleksi Coffee Shop: "13 PIGMENTED SHADES", "INSPIRED BY AROMATIC WORLD OF CAFÈ CULTURE", "SHOP THE COLLECTION", "4 SHIMMER Shades", "9 MATTE Shades".
- "BLEND, BUILD, PAIR AND COMPLETE IT": "Blushed & Bronzed Blurring Pro Palette" "$25"; "The Coffee Shop Luxe Lip Liner" "$7.80" "$13"; "The Coffee Shop Lip Gloss" "$9" "$15"; "The Coffee Shop Palette" "$15" "$25"; tombol "ADD THE COLOR TO BAG", "ADD THE SHADE TO BAG", "ADD TO BAG".
- Kategori: "EYESHADOW PALETTES", "LIPSTICK", "FOUNDATION", "EYELINER".
- "Flash Deals": "Black Friday Bestsellers Vault" "$74" "$164"; "Coffee Shop Date Night Set" "$32" "$70"; "Sleigh the Night Set" "$37" "$83"; "Wrapped in Red Lip Trio" "$19" "$43"; tombol "ADD TO BAG".
- Footer newsletter: "JOIN THE TRIBE", "For discounts, product drops, and more!", "Email Address", "SIGN UP".
- Harga: tidak ada paket/plan/tarif/langganan. Semua angka uang memakai "$" seperti ditampilkan, tanpa kode mata uang yang dinyatakan. Beranda: "$25", "$7.80" / "$13", "$9" / "$15", "$15" / "$25", "$74" / "$164", "$32" / "$70", "$37" / "$83", "$19" / "$43", "20% OFF", "70% Off", "Free Shipping Over $40", "Free Blushed Cream Blush With Orders $50+". Bestsellers (tambahan): "$12" / "$20", "$14.40" / "$24", "$22.80" / "$38", "$10.80" / "$18", "$18", "$15", "$3.90" / "$13", "$3.60" / "$12", "$13.20" / "$22", "$16", "$11", "$8.40" / "$14". Harga tambahan Bestsellers yang tidak terikat nama produk tidak dimasukkan ke build — lihat §12.
- Loader: tidak ada loader atau preloader yang terlihat pada pemuatan awal maupun pada dua kali reload beranda; halaman langsung menampilkan hero. Durasi: tidak tercatat.
- Video: tidak ada video, video embedded, autoplay, video player, atau durasi video yang terlihat di beranda atau halaman yang dibuka.
- Cookie banner / pop-up / modal / form: tidak ada cookie banner yang terlihat. Pop-up/modal: "POPUP Form" muncul setelah scroll/waktu di beranda, About, dan Contact, tidak diklik — judul "JOIN THE TRIBE!", "GET 20% OFF!", kolom "Your Email", tombol "JOIN!", teks "Unlock first-looks at new launches, early-access invites, exclusive discounts, pro tips & more.", tombol "Close dialog". Tombol tetap di kiri bawah: "GET 20% OFF". Formulir lain (tidak diisi/dikirim): footer "JOIN THE TRIBE", "For discounts, product drops, and more!", "Email Address", "SIGN UP"; pencarian "Search"; formulir kontak seperti di §6.

## §8. KOMPONEN & INTERAKSI

- Carousel hero 6 slide dengan tombol titik "• 1"–"• 6".
- Bar pengumuman dengan teks yang berganti antar pemuatan.
- Carousel produk dengan tombol "Previous", "Next" dan titik "• 1"–"• 6".
- Marquee teks berulang "CHICHI’S FAVORITES CHICHI’S FAVORITES", "#JUVIASPLACE #JUVIASPLACE", "LET’S SHOP LET’S SHOP".
- Pop-up "POPUP Form" yang muncul setelah jeda/scroll; tombol tetap "GET 20% OFF" di kiri bawah.
- Tidak ada counter, typing, atau hover yang terukur.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel hero 6 slide | Klik | Carousel hero 6 slide dengan tombol titik "• 1"–"• 6"; slide berubah saat kembali ke atas | 1400ms (speed, slick config; autoplay 6000ms) | V |
| 2 | Teks bar pengumuman berganti antar pemuatan | Page load | Teks bar pengumuman berganti antar pemuatan ("Black Friday Starts NOW — Shop Up to 70% Off Sitewide", "Free Shipping Over $40", "Free Blushed Cream Blush With Orders $50+") | tidak tercatat | V |
| 3 | Carousel produk | Klik | Carousel produk dengan tombol "Previous", "Next" dan titik "• 1"–"• 6" | 1400ms (speed, slick config; autoplay tidak aktif) | V |
| 4 | Marquee teks berulang | Page load | Teks marquee berulang "CHICHI'S FAVORITES CHICHI'S FAVORITES", "#JUVIASPLACE #JUVIASPLACE", "LET'S SHOP LET'S SHOP" | tidak tercatat | V |
| 5 | Pop-up "JOIN THE TRIBE!" muncul setelah jeda/scroll | Scroll | Pop-up "POPUP Form" muncul setelah scroll/waktu di beranda, About, dan Contact | tidak tercatat | V |
| 6 | Scroll halaman antar section | Scroll | Halaman scrolling antar section | tidak tercatat | V |
| 7 | Pencarian "Search" | Klik | Pencarian tidak diuji | tidak tercatat | B |
| 8 | Login | Klik | Login tidak diuji | tidak tercatat | B |
| 9 | Keranjang, checkout, pembelian | Klik | Keranjang, checkout, dan pembelian tidak diuji | tidak tercatat | B |
| 10 | Menu dropdown "MAKEUP" dan "COLLECTIONS" | Klik | Dropdown tidak dibuka/diuji | tidak tercatat | B |
| 11 | Halaman produk individual | Klik | Halaman produk individual tidak dibuka/diuji | tidak tercatat | B |
| 12 | "ADD TO BAG", "ADD THE COLOR TO BAG", "ADD THE SHADE TO BAG" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 13 | Pendaftaran newsletter / pop-up "JOIN!" | Klik | Pendaftaran newsletter tidak diuji; tombol "JOIN!" tidak diklik | tidak tercatat | B |
| 14 | Pengiriman "SEND MESSAGE" | Klik | Form kontak tidak diisi/dikirim | tidak tercatat | B |
| 15 | Tautan footer ("FAQ", "Privacy Policy", "Terms & Conditions", "Shipping & Returns", "My Account", "Create Free Account", "Shop All") | Klik | Tautan footer tidak dibuka/diuji | tidak tercatat | B |
| 16 | Tautan media sosial | Klik | Tautan media sosial tidak dibuka/diuji | tidak tercatat | B |
| 17 | Efek hover | Hover | Efek hover tidak terverifikasi | 150ms ease (transition warna tautan nav .header-v2__nav-link, CSS inline) | B |
| 18 | Autoplay carousel hero | Page load | Perubahan slide teramati, tetapi autoplay tidak terverifikasi | 6000ms (autoplaySpeed, slick config) | B |
| 19 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 20 | Loader / preloader | Page load | TIDAK ADA loader atau preloader yang terlihat di load awal maupun di kedua reload homepage | tidak tercatat | X |
| 21 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat di beranda atau halaman yang dibuka | tidak tercatat | X |
| 22 | Cookie banner | Page load | TIDAK ADA cookie banner yang terlihat | tidak tercatat | X |
| 23 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 24 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |

Documented: 6 movement(s). Not observed: 18 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://hearthmilldigital.example — dicek terminal 27 Nov 2026, homepage 597.619 byte, CSS 6 file, total 542.733 karakter (freegifts-main.min.css 65.442; glider.min.css 1.823; global.scss.css 35.441; style-global.css 12.402; theme-place.scss.css 413.813; accelerated-checkout-backwards-compat.css 13.812) + 23 blok `<style>` inline di homepage, total 42.591 karakter.
- Font: Amboy (display), TSTAR, Krub, Lato, Poppins, Roboto. File font TTF (Amboy-Black.ttf, Krub-*.ttf, TSTAR_W00_Heavy.ttf, Poppins-*.ttf) — tidak ada woff2 di HTML mentah.
- Warna token: #fff (135×), #392c22 teks coklat tua (121×), #fff5e8 krem (90×), #000, #181818, aksen #ff7458, #d93f26, emas nav #c69a4c.
- Prompt box / elemen utama: H1 berupa logo gambar (`<h1 class="header-v2__logo-wrap">`, img 1179×628) — tanpa ukuran teks; tautan nav `.header-v2__nav-link` font-size 13px, `transition: color .15s ease`; tombol `.btn-custom-purple:hover` box-shadow `.2s ease-in-out`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Carousel hero (slick, data-section-type=slideshow) | 1400ms (speed); autoplay 6000ms | — | HTML mentah, data-slick-config |
  | Carousel produk (slick, slidesToShow 4) | 1400ms (speed); autoplay tidak aktif | — | HTML mentah, data-slick-config |
  | Hover tautan nav | 150ms | ease | CSS inline, .header-v2__nav-link |
  | Nilai lain yang terukur tapi tidak terpetakan ke §8A: overlay video-popup 500ms (animation overlay-on .5s forwards, theme-place.scss.css); spinner Shopify 1,4s linear infinite (shopify-rotator/shopify-dash); shimmer BOGOS 1,5s linear infinite (bogos-shimmer); toast BOGOS 0,3s (bogos-toast-show/hide); checkmark BOGOS 0,3–0,6s cubic-bezier(.65,0,.45,1). |
- Layout & mobile: container max-width tidak ada nilai tunggal di CSS tema (max-width per section 1200–1700px); breakpoint max-width 749/989/1199/1399px, min-width 750/1440/1600px; radius tersering 50% (28×), 8px (22×), 6px (17×); font-size tersering 14px (114×), 16px, 12px; `prefers-reduced-motion` tidak ada di CSS yang terambil.
- Yang BELUM TERAMATI: teks marquee ("CHICHI'S FAVORITES" dst.) tidak ada di HTML mentah maupun CSS — durasi marquee tidak tercatat; bar pengumuman tidak punya class/durasi di code (rotasi digerakkan JS); pop-up "JOIN THE TRIBE!" tidak ada di HTML/CSS statis (popup pihak ketiga, diinjeksikan JS) — durasi pop-up tidak tercatat; tidak ada @keyframes marquee; durasi scroll, pencarian, login, keranjang, dropdown, halaman produk, "ADD TO BAG", newsletter, "SEND MESSAGE", tautan footer/sosial tidak ada di CSS; tidak ada elemen `<video>` di HTML mentah (konsisten dengan observasi).

## §9. ALUR

- Belanja: homepage → "BESTSELLERS" atau koleksi Coffee Shop → halaman produk (tidak dibuka) → "ADD TO BAG" → keranjang/checkout (tidak diuji).
- Menghubungi: footer "Contact Us" → /pages/contact-juvias-place → isi "NAME *", "EMAIL *", "MESSAGE *" → "SEND MESSAGE" (tidak diisi).
- Newsletter: footer "Email Address" → "SIGN UP" (tidak diisi); pop-up "Your Email" → "JOIN!" (tidak diisi).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada paket/plan/tarif/langganan; tidak ada halaman pricing khusus; tidak ada loader; tidak ada video; tidak ada cookie banner; tidak ada counter atau efek typing yang teramati.

## §12. YANG BELUM PASTI

- Login, keranjang, checkout/pembelian, pengiriman pencarian, menu dropdown "MAKEUP" dan "COLLECTIONS", halaman produk individual, "ADD TO BAG", pendaftaran newsletter/pop-up "JOIN!", pengiriman "SEND MESSAGE", tautan footer "FAQ", "Privacy Policy", "Terms & Conditions", "Shipping & Returns", "My Account", "Create Free Account", "Shop All", tautan media sosial, efek hover, autoplay carousel hero, dan layout mobile.
- CATATAN REPLIKA: harga memakai "$" seperti ditampilkan, tanpa kode mata uang yang dinyatakan. Slide hero 2–6 tidak teramati isinya — replika memakai panel berlabel jujur "Slide hero N — konten tidak teramati di observasi". Harga tambahan Bestsellers ("$10.80" / "$18", "$18", "$15", "$3.90" / "$13", "$3.60" / "$12", "$13.20" / "$22", "$16", "$11", "$8.40" / "$14") tidak terikat nama produk di observasi — tidak dimasukkan ke build, hanya dicatat di spesifikasi ini. Interval rotasi bar pengumuman di build (6 detik) dan pemicu tampil pop-up (scroll melewati 400 px atau jeda 10 detik) adalah pilihan replika, bukan durasi/pemicu teramati. Tombol pop-up "JOIN!" dan "Close dialog" di replika menutup pop-up — perilaku ini tidak terverifikasi di situs asli. Foto/gambar produk diganti panel berlabel.
