# Spesifikasi — Lumen Craft 39 (#938, SiteInspire)

- Situs: Lumen Craft 39 — https://lumencraft39.example
- Redirect: homepage https://lumencraft39.example → https://lumencraft39.example /contact → https://lumencraft39.example (homepage, tanpa halaman kontak terpisah); /pricing, /about, /blog, /careers tanpa redirect (live 404)
- Judul tab: homepage dan /contact "Official Online Store | Lumen Craft 39"; /pricing, /about, /blog, /careers "404 Not Found | Lumen Craft 39"
- H1 per halaman: homepage 1, /pricing 0, /about 0, /blog 0, /contact 1, /careers 0
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 1–6 decoded per viewport, 0 pending, 0 unavailable; sub-halaman 0 pending, 0 unavailable

## Inspeksi terminal
Terminal diblokir: curl https://lumencraft39.example mengembalikan HTTP 403 (Cloudflare "Verifying your connection..."), 10.499 byte pada percobaan pertama dan 10.493 byte pada retry — tanpa bypass. Jumlah mentah BELUM TERAMATI; §8A dari observasi browser.

## Halaman utama (index.html)
- Keterbatasan: dialog lokasi terpusat muncul di homepage, setelah reload, dan di setiap sub-halaman, dan TIDAK didismiss — dialog meredup dan menutupi tengah halaman sepanjang scroll, sehingga teks/gambar di tengahnya tidak bisa dibaca penuh secara visual. Header, sisi, dan tepi footer tetap terlihat.
- Header: "Lumen Craft 39", "NEW ARRIVALS", "ALESSI | Lumen Craft 39", "WOMEN", "MEN", "BAGS", "SHOES", "ACCESSORIES", "OBJECTS", "GIFTS", "SHOWS", "PROJECTS", "STORES", "ABOUT", "CART (0) 0 ITEMS", "SEARCH", "MY ACCOUNT", "SKIP TO CONTENT".
- H2 "FAMILIAR AND SURREAL" + "DISCOVER THE COLLECTION" (fitur koleksi; tanpa tahun/kategori/tagline).
- H2 "SMALL HELMET BAG" + "DISCOVER THE BAG". Paragraf di bawahnya DIRINGKAS: tas sebagai teman ringkas dari siluet ikonik, dari kulit sapi berbutir, dalam berbagai warna termasuk burgundy, dengan semangat musim gugur. Tanpa tahun/harga di homepage.
- H2 "STORES" + "SELECT A LOCATION".
- H3 "Lumen Craft 39 PROJECTS" — "Explore the latest projects by Lumen Craft 39." + "DISCOVER MORE". Tanpa nama proyek, tahun, atau kategori di level ini.
- H1 "Official Online Store | Lumen Craft 39" — teks sama dengan judul tab, ada di struktur halaman dekat footer; TIDAK terlihat sebagai heading besar di screenshot. Dibangun sebagai H1 dengan panel catatan.
- Menu navigasi juga mencantumkan musim: "SPRING/SUMMER 2027", "AUTUMN/WINTER 2026", "SPRING/SUMMER 2026", "AUTUMN/WINTER 2025", "SPRING/SUMMER 2025", "AUTUMN/WINTER 2024"; dan lini tas: "HELMET", "CROISSANT", "FORTUNE CROISSANT", "FILT", "BELTED", "QUIVER", "GEAR", "SCARF", "SOFT GAME", "MOLDED", "OTHERS".
- Footer services: "SERVICES", "WORLDWIDE SHIPPING & RETURNS", "Free standard shipping", "Free returns within 14 days", "CUSTOMER SERVICE", "SECURED PAYMENTS", "Visa, Mastercard, American Express, Paypal, Apple Pay, Google Pay".
- Newsletter: "SUBSCRIBE TO OUR NEWSLETTER" + "A space dedicated to the Lumen Craft 39 universe, where you can discover writings and other curiosities." Kalimat persetujuan di bawahnya (tentang tracking pixel di email) terpotong di tampilan — diringkas, bukan dikutip penuh.
- Grup footer: "About" (Lumen Craft 39, STORES), "Help" (SHIPPING & DELIVERIES, CUSTOMER SERVICE, FAQ, RETURN REQUEST, RIGHT OF WITHDRAWAL, TRACEABILITY), "Social" (INSTAGRAM, RED, LINKEDIN, FACEBOOK, APPLE MUSIC, WEIBO, PINTEREST, YOUTUBE), "Legal" (TERMS & CONDITIONS, PRIVACY POLICY, LEGAL NOTICE, GENDER EQUALITY INDEX, COOKIE SETTINGS), "Select Country — France", "Select Language — English".
- Kontak footer: email hello@lumencraft39.example; telepon Prancis +33 1 72 95 21 21; telepon Internasional +33 9 74 75 58 58; jam "Monday to Friday, 10am to 7pm CET time". TIDAK ADA alamat pos/jalan.
- TIDAK ADA cookie banner — footer hanya berisi tombol "COOKIE SETTINGS" dan tautan "PRIVACY POLICY" / "LEGAL NOTICE". TIDAK ADA testimoni. TIDAK ADA harga di homepage.
- Dialog lokasi (bukan cookie banner), teks persis: heading H2 "You are located in the United States"; "Would you like to update your shipping country?"; field "Country — United States (USD $)" — ditulis deskriptif "Country — United States (US dollar)" di build, literal hanya di sini + laporan beda; "Language — English"; tombol "Shop now"; kontrol "Close" (×). Gambar bendera Amerika Serikat di atas heading. Dialog dibiarkan.
- Gerakan: tidak ada yang teramati; foto diam dan teks statis; satu-satunya perubahan adalah viewport saat scroll, dengan dialog lokasi tetap di tengah. Durasi tidak diukur.

## Sub-halaman
- /pricing, /about, /blog, /careers (pricing.html, about.html, blog.html, careers.html): semuanya live 404 dengan template atas yang sama: H2 "PAGE NOT FOUND" + intro "The page you are looking for cannot be found. We invite you to return to the homepage to continue browsing." Di bawahnya H3 "THE ICONIC COLLECTION" (intro diringkas: keanggunan abadi untuk wanita dan pria) + tautan "SEE THE COLLECTION" + 6 produk berlabel "Regular price": "SHORT WRAP COAT IN FELTED WOOL ALPACA" 1,290€; "RELAXED TWISTED CARDIGAN IN MERINO BLEND" 450€; "SOFT LEATHER BLOUSON IN PAPER COW LEATHER" 2,200€; "WRAP COAT IN DOUBLE WOOL" 1,250€; "SHORT DUFFLE COAT IN DOUBLE WOOL" 1,190€; "ANATOMIC SLIP ON IN SHINY LEATHER" 580€. Area abu-abu besar di atas "PAGE NOT FOUND" tampak sebagai desain halaman, bukan kegagalan load. Dialog lokasi sama di semua halaman 404.
- /contact (contact.html): TIDAK ADA halaman kontak terpisah — redirect ke homepage. Dibangun sebagai homepage + panel catatan redirect.
- TIDAK ADA konten pricing, about, blog, atau careers yang live di URL langsung yang diminta.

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

## §12 Catatan lain
- Literal "USD $" di field dialog lokasi: "Country — United States (USD $)" — dibangun deskriptif "Country — United States (US dollar)"; literal hanya di sini + laporan beda. TIDAK ADA token "USD" di HTML/CSS/JS build.
- H1 homepage "Official Online Store | Lumen Craft 39" ada di struktur dekat footer, bukan heading besar terlihat — dibangun sebagai H1 dengan panel catatan.
- /contact redirect ke homepage — dibangun sebagai homepage + panel catatan redirect.
- Paragraf tas "SMALL HELMET BAG" dan intro "THE ICONIC COLLECTION" diringkas, bukan dikutip penuh; kalimat persetujuan newsletter terpotong.
- Terminal diblokir (Cloudflare 403, 2 percobaan) — jumlah mentah BELUM TERAMATI.
