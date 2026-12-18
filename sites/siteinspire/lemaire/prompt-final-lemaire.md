# Prompt Final — Lumen Craft 39 (#938, SiteInspire)

Replikakan situs Lumen Craft 39 (https://lumencraft39.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Official Online Store | Lumen Craft 39".

## Halaman utama
- Header: logo "Lumen Craft 39"; navigasi NEW ARRIVALS, ALESSI | Lumen Craft 39, WOMEN, MEN, BAGS, SHOES, ACCESSORIES, OBJECTS, GIFTS, SHOWS, PROJECTS, STORES, ABOUT; CART (0) 0 ITEMS, SEARCH, MY ACCOUNT, SKIP TO CONTENT.
- Dialog lokasi (panel, di tengah, tidak didismiss, di semua halaman): H2 "You are located in the United States" / "Would you like to update your shipping country?" / "Country — United States (US dollar)" (literal situs "USD $" ditulis deskriptif) / "Language — English" / tombol "Shop now" / "Close" (×).
- H2 "FAMILIAR AND SURREAL" + "DISCOVER THE COLLECTION".
- H2 "SMALL HELMET BAG" + "DISCOVER THE BAG" + paragraf DIRINGKAS (teman ringkas siluet ikonik, kulit sapi berbutir, warna termasuk burgundy, semangat musim gugur). Tanpa tahun/harga.
- H2 "STORES" + "SELECT A LOCATION".
- H3 "Lumen Craft 39 PROJECTS" — "Explore the latest projects by Lumen Craft 39." + "DISCOVER MORE". Tanpa nama proyek/tahun/kategori.
- H1 "Official Online Store | Lumen Craft 39" — ada di struktur dekat footer, BUKAN heading besar terlihat — bangun sebagai H1 dengan panel catatan.
- Services: SERVICES, WORLDWIDE SHIPPING & RETURNS, Free standard shipping, Free returns within 14 days, CUSTOMER SERVICE, SECURED PAYMENTS, Visa, Mastercard, American Express, Paypal, Apple Pay, Google Pay.
- Newsletter: "SUBSCRIBE TO OUR NEWSLETTER" + "A space dedicated to the Lumen Craft 39 universe, where you can discover writings and other curiosities." (kalimat persetujuan terpotong — tidak dikutip penuh).
- Footer: grup About, Help, Social, Legal + "Select Country — France", "Select Language — English"; kontak hello@lumencraft39.example, +33 1 72 95 21 21 (Prancis), +33 9 74 75 58 58 (Internasional), "Monday to Friday, 10am to 7pm CET time"; TIDAK ADA alamat pos.
- TIDAK ADA cookie banner (hanya tombol "COOKIE SETTINGS" di footer). TIDAK ADA testimoni. TIDAK ADA harga di homepage.

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 yang sama — H2 "PAGE NOT FOUND" + intro "The page you are looking for cannot be found. We invite you to return to the homepage to continue browsing." + H3 "THE ICONIC COLLECTION" (intro diringkas) + tautan "SEE THE COLLECTION" + 6 produk dengan harga € berlabel "Regular price" (SHORT WRAP COAT IN FELTED WOOL ALPACA 1,290€; RELAXED TWISTED CARDIGAN IN MERINO BLEND 450€; SOFT LEATHER BLOUSON IN PAPER COW LEATHER 2,200€; WRAP COAT IN DOUBLE WOOL 1,250€; SHORT DUFFLE COAT IN DOUBLE WOOL 1,190€; ANATOMIC SLIP ON IN SHINY LEATHER 580€). Dialog lokasi sama.
- /contact: redirect ke homepage — bangun sebagai homepage + panel catatan redirect.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya — hanya homepage dan /contact (redirect homepage) yang punya H1 (homepage 1, /pricing 0, /about 0, /blog 0, /contact 1, /careers 0).
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. Tidak ada testimoni di situs ini.
- TIDAK ADA token "USD" di HTML/CSS/JS — field dialog "USD $" ditulis deskriptif "US dollar".

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft39.example — dicek terminal 28 Nov 2026, HTTP 403 (Cloudflare "Verifying your connection...") pada percobaan pertama (10.499 byte) dan retry (10.493 byte).
- Font: tidak tercatat (terminal diblokir).
- Durasi & easing: tidak tercatat (tidak ada CSS yang bisa diambil).
- Raw HTML: BELUM TERAMATI — terminal diblokir (Cloudflare 403, 2 percobaan), tanpa bypass.
- Yang BELUM TERAMATI: semua nilai CSS terukur (durasi, easing, font, warna token, layout) — §8A dari observasi browser.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Dialog lokasi tetap di tengah saat scroll + halaman meredup | dialog tetap di tengah saat scroll (teramati) | tidak tercatat | Terverifikasi |
| 2 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 gambar pending di semua halaman (browser) | 0 gambar pending, 0 tidak tersedia, 1–6 decoded per viewport (teramati) | tidak tercatat | Terverifikasi |
| 5 | Area abu-abu besar di atas "PAGE NOT FOUND" (desain halaman) | tidak tercatat (area abu-abu, bukan fakta timing) | tidak tercatat | Terverifikasi |
| 6 | Tidak ada gerakan/animasi teramati | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 7 | Terminal diblokir (Cloudflare 403) | terminal diblokir | tidak tercatat | BELUM TERAMATI |
| 8 | Dialog lokasi muncul lagi setelah reload | tidak tercatat (dialog muncul lagi setelah reload, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Tidak ada cookie banner | tidak tercatat (tidak ada cookie banner) | tidak tercatat | Terverifikasi |
| 10 | 6 produk "THE ICONIC COLLECTION" di halaman 404 | tidak tercatat (jumlah produk bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 4/20.
