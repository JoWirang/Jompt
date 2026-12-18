# Spesifikasi — Meridian Studio Two (batch 231, #1153)

Situs: https://meridianstudiotwo.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 — TERMINAL DIBLOKIR (Cloudflare).

## §1 Ringkasan
- Homepage: bar pengumuman hitam "VISIT US TODAY STORES" kiri; kanan "UNITED STATES ($)", "REWARDS", "ABOUT", "HELP". Header hitam: logo "Meridian Studio Two NY", nav "RELEASES", "NEW ARRIVALS", "FOOTWEAR", "APPAREL", "ACCESSORIES", "BRANDS", "SALE", "BLOG"; ikon pencarian, akun, wishlist, keranjang "0".
- Hero: slideshow foto selebar penuh. Saat pertama dimuat slide Black Friday: "BLACK FRIDAY", "50% OFF SITE WIDE*", "NOW - 11/30", "SHOP SALE", penawaran bertingkat "$100 OFF $500", "$75 OFF $400", "$50 OFF $300", "$25 OFF $200", kode "BLACKFRIDAY", catatan pengecualian berlaku.
- H1 listing-only: "Meridian Studio Two: Your Premier Destination for Exclusive Sneakers & Streetwear in NYC". Tidak ada sub-copy yang terlihat langsung di bawahnya.
- Modal newsletter muncul selama scrolling (sekitar PageDown ke-6, di sekitar "EB RELEASES"), berkepala "SIGN UP FOR OUR NEWSLETTER", tombol "Yes, I want in" dan "Sign me up", tidak ditutup, tetap di tengah sampai footer dan setelah Home.
- Bar gelap "Meridian Studio Two REWARDS" menempel di bawah sepanjang waktu + tombol aksesibilitas bundar kiri bawah.
- 8 produk EB RELEASES ($200/$120/$150/$160/$160/$110/$170/$170) + 7 produk NEW ARRIVALS ($200/$205/$230 SOLD OUT/$165/$90/$105/$185). Ubin merek 11 nama tanpa harga.
- Area putih kosong besar di samping banner musim dingin (banner menempati ~2/3 kiri viewport).
- TANPA testimoni. TANPA email/telepon/alamat di footer (hanya nama lingkungan Lower East Side + Long Island City, Queens).
- 0 video, 0 iframe di homepage. Slideshow hero auto-advance tanpa interaksi (Black Friday → Timberland); interval tidak terukur.
- /pricing /about /blog /careers 404 yang sama ("WHERE'S THE PAGE, LEBOWSKI?"); /contact → /pages/help REAL (H1 "HELP CENTER").

## §2 Struktur halaman
- `index.html` — homepage (bar pengumuman + header hitam + hero slideshow + H1 listing-only + "WINTER ESSENTIALS" + "EB RELEASES" + "SHOP THE LATEST" + "SHOP BY BRAND" + "NEW ARRIVALS" + "EXPLORE MORE" + modal newsletter + panel widget aksesibilitas + footer + bar rewards).
- `pricing.html` — 404 yang sama (H1 "WHERE'S THE PAGE, LEBOWSKI?" + gambar film-still + grid "NEW ARRIVALS").
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama (panel catatan redirect ke /blogs/featured-presentations).
- `contact.html` — REAL top (H1 "HELP CENTER" + panel catatan redirect ke /pages/help + 5 kartu bantuan + panel iframe Gorgias [unavailable]).
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, header/bar hitam).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Bar pengumuman: "VISIT US TODAY STORES"; "UNITED STATES ($)" — dibangun apa adanya (simbol "$", bukan literal "USD", jadi aturan USD Jo tidak berlaku); "REWARDS", "ABOUT", "HELP".
- Header: logo "Meridian Studio Two NY"; nav RELEASES/NEW ARRIVALS/FOOTWEAR/APPAREL/ACCESSORIES/BRANDS/SALE/BLOG; ikon pencarian, akun, wishlist, keranjang "0".
- Hero: panel slideshow; slide Black Friday ("BLACK FRIDAY", "50% OFF SITE WIDE*", "NOW - 11/30", "SHOP SALE", "$100 OFF $500" / "$75 OFF $400" / "$50 OFF $300" / "$25 OFF $200", kode "BLACKFRIDAY", catatan pengecualian berlaku).
- H1 listing-only + panel catatan.
- H2 "WINTER ESSENTIALS" listing-only + ringkasan (layering cuaca dingin) + panel catatan area putih kosong.
- H2 "EB RELEASES" SEEN + 8 kartu produk (H3 nama + harga $).
- H2 "SHOP THE LATEST" listing-only; H2 "SHOP BY BRAND" listing-only + 11 ubin merek tanpa harga (Nike, Adidas, New Balance, Jordan, Vans, Puma, Asics, Saucony, Timberland, Dr. Martens, Hoka).
- H2 "NEW ARRIVALS" SEEN + 7 kartu produk (H3 nama + harga $; Air Jordan 4 "Bred" $230 SOLD OUT).
- H2 "EXPLORE MORE" SEEN + 5 ubin kategori H3 (EB RELEASES, FOOTWEAR, APPAREL, NEW ARRIVALS, ACCESSORIES).
- Modal newsletter (panel catatan): "SIGN UP FOR OUR NEWSLETTER" + salinan diringkas + kolom email + "Yes, I want in" / "Sign me up".
- Widget aksesibilitas (panel catatan, tidak dibuka): H2 listing-only "Accessibility Assistant", "Accessibility Statement:", "Accessibility Features:", "WCAG Compliance:", "Technical Info:", "Feedback:".
- Footer: H3 "JOIN OUR NEWSLETTER" SEEN; ringkasan About (dimulai 2007; Lower East Side + Long Island City, Queens); ringkasan newsletter; formulir; sosial Twitter/Facebook/Instagram/TikTok/YouTube; "Chat on WhatsApp" (tanpa nomor); Apple Store + Google Play; mark pembayaran American Express/Apple Pay/Mastercard/PayPal/Shop Pay/Venmo/Visa; "@ 2026 Meridian Studio Two NY. All rights reserved."; TANPA email/telepon/alamat.
- Bar "Meridian Studio Two REWARDS" menempel di bawah.

## §4 Sub-halaman
- /pricing: 404 — H1 "WHERE'S THE PAGE, LEBOWSKI?"; teks "404 This page doesn’t seem to exist. Please try something else."; gambar film-still besar; grid "NEW ARRIVALS" (produk dan harga yang sama seperti homepage). Tanpa redirect. Tab title "404 Not Found – Meridian Studio Two".
- /about: 404 yang sama dengan /pricing. Tab title "404 Not Found – Meridian Studio Two".
- /blog: 404 setelah redirect ke /blogs/featured-presentations — H1 dan teks yang sama, gambar dan grid yang sama. Tab title "404 Not Found – Meridian Studio Two".
- /contact: redirect ke /pages/help — H1 "HELP CENTER" SEEN; ringkasan (pertanyaan dijawab di hari yang sama 8am–4pm ET Senin–Jumat; akhir pekan/di luar jam dijawab hari kerja berikutnya); 5 kartu bantuan ("I would like to exchange my order?", "What is Swap Package Protection?", "I have not received my package?", "How to cancel draw entry", "Do you have a loyalty program?") + "Track order", "Return order", "Report issue", baris "Contact us" tertutup; iframe "Gorgias Contact Form" terdaftar [unavailable], tidak ada kolom formulir di atas; TANPA email/telepon/alamat di atas. Tab title "Contact Us | Meridian Studio Two".
- /careers: 404 yang sama dengan /pricing. Tab title "404 Not Found – Meridian Studio Two".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah BELUM TERAMATI (terminal diblokir). Iframe: 0 di listing; mentah BELUM TERAMATI. "Video Hide" hanya label kontrol di dalam widget aksesibilitas.
- Animasi teramati browser: slideshow hero auto-advance tanpa interaksi (slide Black Friday → slide Timberland "THE POWER OF BOOTS", "ICONIC DESIGNS. BUILT FOR EVERYDAY WEAR.", "SHOP NOW"); interval tidak terukur. Tidak ada animasi lain.
- Loader: tidak teramati di browser; mentah BELUM TERAMATI (terminal diblokir).
- Modal newsletter muncul saat scrolling dan tetap di tengah; durasi kemunculan tidak tercatat.

## §6 Warna dan tipografi (terukur dari terminal)
- TERMINAL DIBLOKIR (Cloudflare) — font dan warna token BELUM TERAMATI. Warna observasi browser: bar pengumuman dan header hitam, hero foto.
- `prefers-reduced-motion`: BELUM TERAMATI (terminal diblokir).

## §7 Animasi — ringkasan
- Keyframes: BELUM TERAMATI (terminal diblokir).
- Durasi terukur: tidak ada — interval slideshow tidak terukur; kemunculan modal tidak terukur.
- Transisi: BELUM TERAMATI (terminal diblokir).
- Loader: BELUM TERAMATI (terminal diblokir).
- Bar rewards menempel di bawah; tombol aksesibilitas bundar kiri bawah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Slideshow hero auto-advance | tidak tercatat (interval tidak terukur) | tidak tercatat (interval tidak terukur) | Terverifikasi |
| 2 | Modal newsletter muncul saat scroll | tidak tercatat (durasi kemunculan tidak tercatat) | tidak tercatat (durasi kemunculan tidak tercatat) | Terverifikasi |
| 3 | 0 `<video>` di listing browser | 0 `<video>` di listing browser | 0 `<video>` di listing browser | Terverifikasi |
| 4 | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | Terverifikasi |
| 5 | H1 listing-only | H1 listing-only | H1 listing-only | Terverifikasi |
| 6 | Area putih kosong di samping banner musim dingin | tidak tercatat (area kosong, tanpa durasi) | tidak tercatat (area kosong, tanpa durasi) | Terverifikasi |
| 7 | Elemen loader | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 8 | `prefers-reduced-motion` di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 9 | Posisi header di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 10 | Transisi di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |

§8A counts: V=6, B=4, X=0. Filled: 2/20.

## §9 Media
- Video: 0 di listing; mentah BELUM TERAMATI. Iframe: 0 di listing; mentah BELUM TERAMATI. Gambar mentah: BELUM TERAMATI.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni.

## §11 Harga
- EB RELEASES: Jordan 1 Retro High OG SP 'Union LA' Mens Shoes $200; Puma x Aries Mostro Leather Shoes $120; Adidas Mens Adizero Evo SL $150; Adidas Mens Bad Bunny Adizero SL 72 $160; Adidas Womens Bad Bunny Adizero SL 72 $160; Adidas Mens Campus 00s Shoes $110; Jordan 1 Retro Low OG SP 'Union LA' Mens Shoes $170; Jordan 1 Retro Low OG SP 'Union LA' Womens Shoes $170.
- NEW ARRIVALS: Dr Martens x Neighborhood Mens Lowell Boot $200; Air Jordan 41 Mens Basketball 'Fort Knox' Shoes $205; Air Jordan 4 Mens Retro OG Shoes 'Bred' $230 (SOLD OUT); Air Jordan 4 Kids Retro OG Shoes $165; Air Jordan 4 Infants Retro OG Shoes $90; Air Jordan 4 Little Kids Retro OG Shoes $105; Hoka x WTAPS U Speedgoat TS Shoes $185.
- Black Friday: "50% OFF SITE WIDE*", "$100 OFF $500", "$75 OFF $400", "$50 OFF $300", "$25 OFF $200", kode "BLACKFRIDAY".

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** TERMINAL DIBLOKIR — homepage mentah adalah halaman tantangan Cloudflare ("Verifying your connection...", H1 "Your connection needs to be verified before you can proceed"). BUKAN konten situs. Nilai CSS, H1 mentah, video/iframe mentah BELUM TERAMATI; jangan dipakai.
- **Raw vs browser — video/iframe:** tidak dapat dibandingkan (terminal diblokir).
- **Varian hero:** slide Black Friday (keadaan awal, dibangun) → slide Timberland ("THE POWER OF BOOTS", "ICONIC DESIGNS. BUILT FOR EVERYDAY WEAR.", "SHOP NOW") setelah reload; interval tidak terukur.
- **USD:** bar pengumuman menampilkan "UNITED STATES ($)" — simbol "$", bukan literal "USD", jadi dibangun apa adanya (harga dengan simbol "$" ditulis apa adanya); aturan USD Jo tidak berlaku di sini.
- **Tab title:** homepage "Meridian Studio Two NY | Premium Sneaker Boutique | New Meridian Studio Two"; /pricing, /about, /blog, /careers "404 Not Found – Meridian Studio Two"; /contact "Contact Us | Meridian Studio Two".
- **Redirect:** /blog → /blogs/featured-presentations; /contact → /pages/help.
- **§8A counts:** V=6, B=4, X=0. Filled: 2/20.
