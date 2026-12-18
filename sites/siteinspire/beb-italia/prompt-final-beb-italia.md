# Prompt Final — Northbound 53 (northbound53.example)

Replika 1:1 situs Northbound 53 (https://northbound53.example → https://northbound53.example), berdasarkan observasi visual langsung Agot via browser, 28 Nov 2026.

## Halaman utama
- Redirect ke /en-us/. Tab title: "Modern Furniture | Contemporary Furniture | Northbound 53".
- Hero carousel 3 slide (tab dot "1 of 3" / "2 of 3" / "3 of 3"): slide 1 H2 "The Outdoor Collection 2026" + "DISCOVER MORE"; slide 2 H1 "Salone del Mobile 2026"; slide 3 H1 "Before & Beyond" (dari page listing). Slide berubah selama observasi; durasi TIDAK terukur — jangan klaim durasi.
- H1 "Indoor" + "DISCOVER INDOOR PRODUCTS --------"; H1 "Outdoor" + "DISCOVER OUTDOOR PRODUCTS --------" (hanya heading + tautan, tanpa nama produk/harga). H2 "DESIGN SERVICE" (paragraf DIRINGKAS) + "BOOK AN APPOINTMENT". H1 "Ready to Redefine the Way You Live?" + "PROJECTS" + "CLICK HERE". H1 "Explore our Contract services" + foto lounge (terlihat setelah reload).
- TIDAK ADA H3 di halaman mana pun. Newsletter: "SUBSCRIBE TO OUR NEWSLETTER", "Subscribe to our newsletter", "Sign up for email updates on the latest Northbound 53 products, news and videos", "SUBSCRIBE NOW".
- Cookie banner fixed di bawah (H2 "Cookies", teks diringkas, tombol "Accept all" / "Change settings >" / "Refuse unnecessary" / "Settings >" / "Close banner" (X), "Cookiebot by Usercentrics"), menutupi sepertiga bawah, tidak pernah ditutup.
- Panel welcome (HANYA setelah reload): H2 "Welcome", H1 "For the optimum experience please confirm your country/region", tombol "UNITED STATES" / "OTHER" / Close (×).
- Gambar homepage lambat (22 pending saat first load, decoded setelah reload — BUKAN gagal permanen). 0 video, 0 iframe.
- Footer HANYA dari page listing (hanya tautan: ABOUT, PRODUCTS, BE INSPIRED, CONTRACT, SHOP, CATALOGUES, LIBRARY, DEALERS AREA, STORE LOCATOR, CONTACTS, "?FAQ's", "Contact us", MAXALTO, AZUCENA, ARCLINEA, sosial, legal; "© 2026 Northbound 53 SPA", "Language:", "UNITED STATES – ENGLISH"). Tanpa email/alamat/telepon. Tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /careers: 404 (versi it-it, tab title "404 Not Found"; tanpa H1/H2/H3 di konten utama, hanya H2 "Cookies"). Copy: "The page you requested was not found, and we have a fine guess why.", "What can you do?", "Go back", "Store Home", "My Account", "Magento Store". Newsletter Northbound 53: "Iscriviti alla Newsletter" / "Iscriviti per rimanere aggiornato sulle novità di prodotto Northbound 53, le notizie e i video", "ISCRIVITI ORA". Panel welcome Northbound 53 (H2 "Benvenuto", H1 "Per una migliore esperienza conferma la tua nazione", "Northbound 53" / "ALTRO") di /about, /blog, /careers; TIDAK ada di tampilan atas /pricing.
- /contact HIDUP di /it-it/contact (H1 "Contacts", band abu-abu kosong di atas tanpa detail kontak, panel welcome Northbound 53, banner cookie). Satu-satunya sub-halaman yang bukan 404.

## Aturan build
- Semua teks hanya dari laporan observasi; jangan tambah teks sendiri. Jangan bangun H1 di halaman tanpa H1 live — /pricing TIDAK PUNYA H1. Kutipan verbatim hanya untuk string pendek (heading, tombol, harga, statistik, nama); paragraf panjang DIRINGKAS. Tidak ada testimoni di batch ini. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (eksternal src= saja); video = panel berlabel. Marker CSS "b194-base" 1× di style.css. Tidak ada preview gambar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound53.example — dicek terminal 28 Nov 2026.
- BELUM TERAMATI — terminal diblokir (HTTP 403 Forbidden, Error 54113, ×2 termasuk 1 retry). Nilai CSS tidak bisa diambil. Jangan bypass.
- Jumlah mentah: BELUM TERAMATI (homepage tidak terdownload).
- Literal "USD": BELUM TERAMATI.
- Font / durasi & easing / layout: BELUM TERAMATI.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video di semua halaman) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 2 | Iframe (0 iframe di semua halaman) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 3 | Carousel hero 3 slide | tidak tercatat (slide carousel berubah, durasi tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 4 | Gambar 22 pending lalu decoded | tidak tercatat (22 gambar pending lalu decoded, teramati) | tidak tercatat | Terverifikasi |
| 5 | Cookie banner fixed di bawah | tidak tercatat (banner cookie fixed di bawah, scroll tidak dicegah, teramati) | tidak tercatat | Terverifikasi |
| 6 | Panel welcome di tengah | tidak tercatat (panel welcome di tengah, teramati) | tidak tercatat | Terverifikasi |
| 7 | Gerakan lain di homepage | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 8 | 4 sub-halaman 404 | tidak tercatat (4 sub-halaman 404, teramati) | tidak tercatat | Terverifikasi |
| 9 | Terminal diblokir (403 Forbidden) | terminal diblokir | tidak tercatat | BELUM TERAMATI |
| 10 | Transition CSS | tidak tercatat (terminal diblokir) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 2/20.
