# Prompt Final — Meridian Studio One (batch 252, #1260)

Replika satu situs: Meridian Studio One, https://meridianstudioone.example Bangun 6 halaman HTML statis (index, pricing, about, blog, contact, careers) + style.css + script.js dari spesifikasi di bawah. Semua copy diambil dari laporan observasi visual 30 Nov 2026. Jangan mengarang teks apa pun.

## Struktur
- index.html — beranda: bar pengumuman ("Snabba leveranser" / "Fri frakt från 99 kr på kosttillskott & hälsokost" / "Prisgaranti"), header TIDAK fixed (tombol oranye "Meny", logo "PROTEIN BOLAGET", pencarian "Sök produkt, varumärke, kategori", "Logga in / registrera", "Favoriter", "Varukorg", "Betala med Klarna"), hero gelap (slide 1 H1 "CYBER WEEK" + "Spara upp till 60% på toppsäljarna." + "Handla nu"; slide 2 H1 listing-only "UPP TILL 60% RABATT"; kontrol "Pausa bildspel" / "Föregående" / "Nästa" / "1 av 2" / "2 av 2" + panel catatan latar hitam), H2 "Bästsäljare" + 6 produk (796 kr, 449 kr, 449 kr, 569 kr, 299 kr, 1,349 kr), H2 "Golden Deals" + 6 produk (199 kr, 779 kr, 179 kr, 109 kr, 389 kr, 389 kr) + panel catatan (H3 carousel lain listing-only, judul tidak tercatat), H2 "Nyheter" + band teks besar bergaris + panel catatan, H2 "Ta hand om din hälsa med vårt sortiment" / "Hitta din favorit" / "Varför handla hos Meridian Studio One?" + H4 "Fri frakt över 99 kr" / "Snabba leveranser" / "Prisgaranti" / "Trygg e-handel", H2 "Meridian Studio One Magazine", H2 "Prenumerera på vårt nyhetsbrev." + "E-POST" + "Prenumerera", footer (H3 "KUNDSERVICE" / "SHOPPING" / "INFORMATION", "Meridian Studio One i Sverige AB", "Häsängsvägen 10, 691 42 Karlskoga,", "Sweden (org.nr 556884-6132)", "© Copyright Meridian Studio One 2026"), widget chat lingkaran oranye fixed kanan bawah.
- pricing.html, about.html, blog.html, careers.html — 404 bermerek yang identik: header + H1 "Sidan hittades inte" + "Sidan du letar efter verkar inte existera." + "Tillbaka till startsidan" + pita putih kosong + carousel Bästsäljare + newsletter + footer + widget chat.
- contact.html — halaman error Shopify polos: TANPA header/footer; H1 "Något gick fel.", H2 "Vad hände?", "Denna butik är inte tillgänglig just nu.", H2 "Vad kan jag göra?", heading "404 hittades inte", "Gå tillbaka till föregående sida." + panel catatan.

## Aturan
- Harga dalam kr ditulis apa adanya (796 kr, 449 kr, dst.).
- H1 slide 2 "UPP TILL 60% RABATT" listing-only (tidak pernah tampil) — bangun sebagai slide kedua dengan panel catatan.
- Latar hero hampir seluruhnya hitam/gelap tanpa foto yang terlihat jelas — bangun sebagai panel hero gelap + panel catatan.
- H3 carousel lain di luar layar kanan adalah listing-only — judul tidak tercatat dan TIDAK ditambahkan.
- Header TIDAK fixed; widget chat oranye fixed kanan bawah di setiap layar termasuk 404.
- Build: 0 `<video>`, 0 `<img>`, 0 inline `<script>` (hanya `<script src="script.js">`). Widget chat = tombol lingkaran oranye fixed, bukan iframe.
- Marker `b252-base` tepat 1× di style.css.
- Tidak ada testimoni di situs ini; tidak ada literal "USD" di build.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudioone.example — dicek terminal 30 Nov 2026. Homepage curl mengembalikan halaman verifikasi Cloudflare "Verifying your connection..." (10.517 byte pada percobaan pertama; 9.144 byte pada 1 retry yang diizinkan — halaman verifikasi yang sama). → BELUM TERAMATI untuk semua nilai CSS; §8A bersandar pada observasi browser saja.
- Yang BELUM TERAMATI: semua nilai CSS (file CSS tidak dapat diunduh); jumlah `<h1>`/`<video>`/`<iframe>`/`<img>` di HTML mentah; durasi/easing transisi; keyframes; prefers-reduced-motion; interval slideshow hero (tidak berubah selama kunjungan).
