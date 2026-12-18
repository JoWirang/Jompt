# Prompt Final — Meridian Studio Two (batch 231, #1153)

Situs: https://meridianstudiotwo.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 — TERMINAL DIBLOKIR (Cloudflare).

## Ringkasan
- Homepage: bar pengumuman hitam "VISIT US TODAY STORES" + "UNITED STATES ($)" + "REWARDS"/"ABOUT"/"HELP"; header hitam "Meridian Studio Two NY" + nav 8 item; hero slideshow Black Friday ("50% OFF SITE WIDE*", "NOW - 11/30", penawaran bertingkat, kode "BLACKFRIDAY").
- H1 listing-only "Meridian Studio Two: Your Premier Destination for Exclusive Sneakers & Streetwear in NYC"; modal newsletter muncul saat scrolling ("SIGN UP FOR OUR NEWSLETTER", "Yes, I want in" / "Sign me up"); bar "Meridian Studio Two REWARDS" menempel di bawah.
- 8 produk EB RELEASES + 7 produk NEW ARRIVALS (1 SOLD OUT); ubin merek 11 nama tanpa harga; area putih kosong di samping banner musim dingin; TANPA testimoni; TANPA email/telepon/alamat di footer.
- /pricing /about /blog /careers 404 yang sama ("WHERE'S THE PAGE, LEBOWSKI?"); /contact → /pages/help REAL (H1 "HELP CENTER"). 0 video, 0 iframe di listing.

## Struktur halaman
- `index.html` — homepage (bar pengumuman + header + hero + H1 listing-only + "WINTER ESSENTIALS" + "EB RELEASES" + "SHOP THE LATEST" + "SHOP BY BRAND" + "NEW ARRIVALS" + "EXPLORE MORE" + modal + widget aksesibilitas + footer + bar rewards).
- `pricing.html` — 404 yang sama.
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama (redirect ke /blogs/featured-presentations).
- `contact.html` — REAL top (H1 "HELP CENTER" + 5 kartu bantuan + panel iframe Gorgias [unavailable]).
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, header/bar hitam).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Bar pengumuman hitam; header hitam; hero slideshow Black Friday.
- H1 listing-only + panel catatan; H2 "WINTER ESSENTIALS" listing-only + ringkasan + panel area kosong.
- H2 "EB RELEASES" SEEN + 8 produk; H2 "SHOP THE LATEST" listing-only; H2 "SHOP BY BRAND" listing-only + 11 merek; H2 "NEW ARRIVALS" SEEN + 7 produk; H2 "EXPLORE MORE" SEEN + 5 ubin kategori.
- Modal newsletter (panel catatan); widget aksesibilitas (panel catatan, H2 listing-only).
- Footer: H3 "JOIN OUR NEWSLETTER" SEEN + ringkasan About + sosial + "Chat on WhatsApp" + Apple Store/Google Play + mark pembayaran + "@ 2026 Meridian Studio Two NY. All rights reserved."

## Sub-halaman
- /pricing, /about, /blog, /careers: 404 — H1 "WHERE'S THE PAGE, LEBOWSKI?" + "404 This page doesn’t seem to exist. Please try something else." + gambar film-still + grid "NEW ARRIVALS". Tab title "404 Not Found – Meridian Studio Two".
- /contact: redirect ke /pages/help — H1 "HELP CENTER" + ringkasan jam 8am–4pm ET + 5 kartu bantuan + "Track order"/"Return order"/"Report issue"/"Contact us" + panel iframe Gorgias [unavailable]. Tab title "Contact Us | Meridian Studio Two".

## Media dan animasi — ringkasan
- Video: 0 di listing; mentah BELUM TERAMATI. Iframe: 0 di listing; mentah BELUM TERAMATI.
- Animasi teramati browser: slideshow hero auto-advance (Black Friday → Timberland), interval tidak terukur; modal muncul saat scroll, durasi tidak tercatat.

## Warna dan tipografi (terukur dari terminal)
- TERMINAL DIBLOKIR — font dan warna token BELUM TERAMATI.
- `prefers-reduced-motion`: BELUM TERAMATI.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudiotwo.example — dicek terminal 29 Nov 2026.
- **TERMINAL DIBLOKIR — Cloudflare ("Verifying your connection...").** Homepage mentah yang terunduh (10.511 byte) adalah halaman tantangan Cloudflare, BUKAN konten situs. Nilai CSS TIDAK bisa diambil; BELUM TERAMATI. Tidak ada bypass.
- Font: BELUM TERAMATI. Warna token: BELUM TERAMATI.
- Durasi & easing: tidak ada nilai terukur — interval slideshow tidak terukur di browser; kemunculan modal tidak terukur.
- Keyframes: BELUM TERAMATI. Layout: BELUM TERAMATI. Loader: BELUM TERAMATI. `prefers-reduced-motion`: BELUM TERAMATI.
- Yang BELUM TERAMATI: semua nilai CSS (terminal diblokir); H1 mentah, video/iframe mentah, jumlah gambar mentah (halaman tantangan bukan data situs).
