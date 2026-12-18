# Spesifikasi — Meridian Studio One (batch 252, #1260)

Situs: https://meridianstudioone.example Observasi visual 30 Nov 2026; inspeksi terminal 30 Nov 2026 (TERBLOKIR — Cloudflare "Verifying your connection...").

## §1 Ringkasan
- Homepage: https://meridianstudioone.example (tanpa redirect). Judul tab: "Meridian Studio One - Hälsoprodukter till grymma priser!". /pricing, /about, /blog, /careers: "404 hittades inte – Meridian Studio One" — halaman 404 bermerek. /contact: "404 hittades inte" — halaman error Shopify polos tanpa merek (tanpa chrome situs).
- Panel pemblokir: TIDAK ada banner cookie, sign-in wall, age gate, bot check, atau modal yang menghalangi scrolling.
- Header TIDAK fixed: bar pengumuman ("Snabba leveranser" / "Fri frakt från 99 kr på kosttillskott & hälsokost" / "Prisgaranti"), tombol oranye "Meny", logo "PROTEIN BOLAGET", pencarian "Sök produkt, varumärke, kategori", "Logga in / registrera", "Favoriter", "Varukorg", strip "Betala med Klarna" di bawah.
- Widget chat FIXED: lingkaran oranye solid kanan bawah di setiap layar termasuk 404 (1 iframe, "Button to launch messaging window"; tidak dibuka).
- H1: "CYBER WEEK" (slide hero 1, dengan "Spara upp till 60% på toppsäljarna." + "Handla nu"); H1 slide 2 "UPP TILL 60% RABATT" listing-only (tidak pernah tampil).
- Heading dalam urutan halaman, semuanya SEEN kecuali yang ditandai listing-only: H1 "CYBER WEEK"; H1 listing-only "UPP TILL 60% RABATT"; H2 "Bästsäljare", "Golden Deals", "Nyheter", "Ta hand om din hälsa med vårt sortiment", "Hitta din favorit", "Varför handla hos Meridian Studio One?", "Meridian Studio One Magazine", "Prenumerera på vårt nyhetsbrev."; H4 "Fri frakt över 99 kr", "Snabba leveranser", "Prisgaranti", "Trygg e-handel"; H3 footer "KUNDSERVICE" / "SHOPPING" / "INFORMATION"; H3 Magazine: "Bygg muskler med kreatin: så fungerar det", "Börja styrketräna – så kommer du igång", "Proteinpulver – guide för nybörjare", "Julkalendrar 2025 – årets bästa adventskalendrar".
- Produk/harga (kr) yang terlihat — Bestsellers: "96 x GAAM Energy 330 ml Mixflak" 796 kr (-60%); "Christmas On The Go Julkalender" 449 kr (Lägsta pris 389 kr); "GAAM Christmas Treats Julkalender" 449 kr (Lägsta pris 499 kr); "3 x GAAM Protein 900 g" 569 kr; "24 x Latitude 65 Energidryck 330 ml Mixflak" 299 kr; "Proteinbolagets Premium Adventskalender - Strengthen Your December" 1,349 kr. Golden Deals: "24 x GAAM Energy 330 ml Mixflak" 199 kr; "2 x GAAM Whey Proteinpulver 900 g" 779 kr; "GAAM Burn 240 g" 179 kr (Lägsta pris 159 kr); "GAAM Creatine Monohydrate Kreatin 500 g" 109 kr; "2 x GAAM Clear Whey Proteinpulver 400 g" 389 kr; "24 x Celsius 355 ml Mixflak" 389 kr. H3 carousel lain di luar layar kanan = listing-only (judul tidak tercatat). Rating Bestsellers yang terlihat: "4,9 av 5, 3889 recensioner" (96 x GAAM Energy), "4,7 av 5, 10 recensioner" (Christmas On The Go), "5,0 av 5, 5 recensioner" (GAAM Christmas Treats), "3,8 av 5, 422 recensioner" (3 x GAAM Protein 900 g), "4,8 av 5, 648 recensioner" (24 x Latitude 65). Setiap kartu produk memiliki tombol "Snabbköp" dan "Lägg till i favoriter". H3 Magazine: "Bygg muskler med kreatin: så fungerar det", "Börja styrketräna – så kommer du igång", "Proteinpulver – guide för nybörjare", "Julkalendrar 2025 – årets bästa adventskalendrar".
- TIDAK ADA testimoni (hanya rating produk).
- Detail kontak footer: "Meridian Studio One i Sverige AB", "Häsängsvägen 10, 691 42 Karlskoga,", "Sweden (org.nr 556884-6132)", TANPA tel/email, "© Copyright Meridian Studio One 2026"; H3 "KUNDSERVICE" / "SHOPPING" / "INFORMATION"; newsletter "E-POST" + "Prenumerera".
- Jumlah video dan iframe dari listing halaman: 0 video terlihat; 1 iframe (chat widget). Semua gambar yang di-scroll terlihat ter-load (0 pending/unavailable).
- Gerakan/animasi: tidak ada loader/splash. Slideshow hero 2 slide ("Pausa bildspel" / "Föregående" / "Nästa", "1 av 2" / "2 av 2") — slide TIDAK berubah selama kunjungan (auto-advance tidak terkonfirmasi). Band teks besar bergaris "Nyheter" = latar bergaya scrolling (durasi tidak tercatat).
- Kegagalan pemuatan / area kosong: latar hero hampir seluruhnya hitam/gelap di setiap screenshot, tanpa foto yang terlihat jelas; pita putih kosong besar antara teks 404 dan carousel di halaman 404 bermerek.
- Variasi: tidak ada varian setelah Home.

## §2 Struktur halaman
- `index.html` — beranda (header tidak fixed + slideshow hero 2 slide + Bästsäljare + Golden Deals + Nyheter + "Ta hand om din hälsa…" + H4 manfaat + Magazine + newsletter + footer + widget chat oranye fixed).
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — 404 bermerek yang identik (H1 "Sidan hittades inte" + "Sidan du letar efter verkar inte existera." + "Tillbaka till startsidan" + pita putih kosong + carousel Bästsäljare + newsletter + footer + widget chat).
- `contact.html` — halaman error Shopify polos (tanpa header/footer): H1 "Något gick fel.", H2 "Vad hände?", "Denna butik är inte tillgänglig just nu.", H2 "Vad kan jag göra?", heading "404 hittades inte", "Gå tillbaka till föregående sida.". TANPA footer.
- `style.css` — gaya (tema oranye, hero gelap, widget chat fixed).
- `script.js` — catatan (mencegah pengiriman formulir).

## §3 Homepage
- Atas seperti SEEN: bar pengumuman; header (tombol oranye "Meny", logo "PROTEIN BOLAGET", pencarian, "Logga in / registrera", "Favoriter", "Varukorg", "Betala med Klarna").
- Hero: slide 1 H1 "CYBER WEEK" + "Spara upp till 60% på toppsäljarna." + "Handla nu"; slide 2 H1 listing-only "UPP TILL 60% RABATT"; kontrol "Pausa bildspel" / "Föregående" / "Nästa" / "1 av 2" / "2 av 2"; latar hampir seluruhnya hitam/gelap.
- Bagian: H2 "Bästsäljare" + 6 produk; H2 "Golden Deals" + 6 produk; H2 "Nyheter" + band teks besar bergaris; H2 "Ta hand om din hälsa med vårt sortiment"; H2 "Hitta din favorit"; H2 "Varför handla hos Meridian Studio One?" + H4 "Fri frakt över 99 kr" / "Snabba leveranser" / "Prisgaranti" / "Trygg e-handel"; H2 "Meridian Studio One Magazine"; H2 "Prenumerera på vårt nyhetsbrev." + "E-POST" + "Prenumerera".
- Footer: "Meridian Studio One i Sverige AB", "Häsängsvägen 10, 691 42 Karlskoga,", "Sweden (org.nr 556884-6132)", "© Copyright Meridian Studio One 2026".
- Widget chat: lingkaran oranye solid fixed kanan bawah di setiap layar.

## §4 Sub-halaman
- /pricing, /about, /blog, /careers: halaman 404 bermerek yang identik — H1 "Sidan hittades inte", "Sidan du letar efter verkar inte existera.", "Tillbaka till startsidan" + carousel Bästsäljare + newsletter + footer; pita putih kosong besar antara teks 404 dan carousel.
- /contact: halaman error Shopify polos — H1 "Något gick fel.", H2 "Vad hände?", "Denna butik är inte tillgänglig just nu.", H2 "Vad kan jag göra?", heading "404 hittades inte", "Gå tillbaka till föregående sida.". TANPA footer.

## §5 Media dan animasi — ringkasan
- Video: 0 terlihat di listing; HTML mentah tidak terverifikasi (terminal diblokir).
- Iframe: 1 di listing (chat widget); HTML mentah tidak terverifikasi (terminal diblokir).
- Gerakan: tidak ada loader; slideshow hero tidak berubah selama kunjungan; band "Nyheter" bergaya scrolling (durasi tidak tercatat).
- Loading: latar hero hampir seluruhnya hitam/gelap tanpa foto yang terlihat jelas; pita putih kosong besar di halaman 404 bermerek.

## §6 Warna dan tipografi (terukur dari terminal)
- BELUM TERAMATI (terminal diblokir — Cloudflare). Nilai di bawah adalah dari observasi browser: tombol/widget oranye solid, latar hero hitam/gelap, header putih.

## §7 Animasi — ringkasan
- Terminal diblokir — tidak ada nilai CSS terukur. Dari browser: slideshow hero 2 slide tidak berubah selama kunjungan; band "Nyheter" bergaya scrolling (durasi tidak tercatat); tidak ada loader.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Loader/splash (tidak ada loader — halaman langsung ter-render, terverifikasi di browser) | tidak berlaku (tidak ada loader, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Header TIDAK fixed (hilang saat scroll, terverifikasi di browser) | tidak berlaku (header tidak fixed, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Widget chat oranye fixed kanan bawah (terlihat di setiap layar incl. 404s, terverifikasi di browser) | tidak berlaku (widget fixed, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | 0 `<video>` di listing (HTML mentah tidak terverifikasi — terminal diblokir) | tidak berlaku (0 video di listing, terverifikasi di browser) | tidak berlaku (tidak ada video) | Terverifikasi |
| 5 | Slideshow hero 2 slide (tidak berubah selama kunjungan — auto-advance tidak terkonfirmasi) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Carousel produk manual (tidak ada auto-advance teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | 1 `<iframe>` di listing (chat widget; hitungan iframe bukan elemen timing) | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 8 | Band "Nyheter" (latar teks besar bergaris — gaya scrolling, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 9 | Transisi umum di CSS (terminal diblokir — halaman verifikasi Cloudflare) | tidak tercatat (terminal diblokir) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS (terminal diblokir — halaman verifikasi Cloudflare) | tidak tercatat (terminal diblokir) | tidak tercatat | Belum terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 8/20.

## §9 Media
- Video: 0 terlihat di listing; HTML mentah tidak terverifikasi (terminal diblokir).
- Iframe: 1 di listing (chat widget — dibangun sebagai tombol lingkaran oranye fixed, bukan iframe); HTML mentah tidak terverifikasi (terminal diblokir).
- Gambar: semua gambar yang di-scroll terlihat ter-load (0 pending/unavailable).

## §10 Testimoni
- Tidak ada testimoni (hanya rating produk).

## §11 Harga
- Harga dalam kr apa adanya: Bestsellers 796 kr, 449 kr, 449 kr, 569 kr, 299 kr, 1,349 kr; Golden Deals 199 kr, 779 kr, 179 kr, 109 kr, 389 kr, 389 kr.
- Literal "USD" tidak tercatat.

## §12 Perbedaan dan catatan
- /contact adalah halaman error Shopify polos tanpa merek — dibangun tanpa header/footer/navigasi.
- H1 slide 2 "UPP TILL 60% RABATT" listing-only (tidak pernah tampil) — dibangun sebagai slide kedua dengan panel catatan.
- Latar hero hampir seluruhnya hitam/gelap tanpa foto yang terlihat jelas — dibangun sebagai panel hero gelap + panel catatan.
- H3 carousel lain di luar layar kanan adalah listing-only — judul tidak tercatat dan tidak ditambahkan.
- Judul tab: beranda "Meridian Studio One - Hälsoprodukter till grymma priser!"; /pricing, /about, /blog, /careers "404 hittades inte – Meridian Studio One"; /contact "404 hittades inte" — dibangun di <title> masing-masing halaman.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudioone.example — dicek terminal 30 Nov 2026. Homepage curl mengembalikan halaman verifikasi Cloudflare "Verifying your connection..." (10.517 byte pada percobaan pertama; 9.144 byte pada 1 retry yang diizinkan — halaman verifikasi yang sama). → BELUM TERAMATI untuk semua nilai CSS; §8A bersandar pada observasi browser saja.
- Yang BELUM TERAMATI: semua nilai CSS (file CSS tidak dapat diunduh); jumlah `<h1>`/`<video>`/`<iframe>`/`<img>` di HTML mentah; durasi/easing transisi; keyframes; prefers-reduced-motion; interval slideshow hero (tidak berubah selama kunjungan).
