# Spesifikasi — Meridian Studio 990 (#945, SiteInspire)

- Situs: Meridian Studio 990 — https://meridianstudio990.example
- Redirect: https://meridianstudio990.example → https://meridianstudio990.example (tanpa path); /pricing, /about, /blog, /contact, /careers tanpa redirect tambahan
- Judul tab: homepage "Meridian Studio 990"; /pricing, /about, /blog, /careers "404 Not Found – Meridian Studio 990"; /contact "404 Not Found" (halaman error polos)
- H1 per halaman: homepage 1 (H1 flyout newsletter "Subscribe to our newsletter"), /pricing 1, /about 1, /blog 1, /contact 0, /careers 1
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 0 pending dan 0 unavailable di semua cek (1 decoded di atas, sampai 9 decoded per viewport saat scroll); sub-halaman tidak dicatat jumlah gambarnya di observasi

## Inspeksi terminal
Homepage curl 194.400 byte; CSS 1 file, total 87.884 karakter (index.css). Raw HTML: 0 `<video>`, 20 `<img>`, 0 `<h1>`, 0 `<iframe>`. Literal "USD" 31× — semuanya di JSON/konfigurasi (data-currency="USD", Shopify.currency "USD"), bukan teks terlihat. Font: ITCBlairPro, NeueHaasUnica. Transition tersering: opacity .3s (3×), transform .3s cubic-bezier(.165,.84,.44,1) (2×), opacity .4s (2×), background .3s (2×); easing tersering linear (20×), cubic-bezier(.165,.84,.44,1) (7×), ease (5×), cubic-bezier(.39,.575,.565,1) (5×). TIDAK ADA @meridianstudio990 dan TIDAK ADA shorthand animation di CSS. Breakpoint: min-width 1024px (152×), max-width 1023px (19×), 1440px (2×). Radius: 100% (2×). Font-size tersering .75rem (105×).

## Halaman utama (index.html)
- TIDAK ADA headline hero yang terlihat: hero adalah foto cowboy di atas kuda di lapangan (full-bleed), dengan satu tombol "shop rodeo bodeo".
- Judul section (level heading TIDAK bisa diverifikasi dari observasi visual saja; dibangun sebagai H2 dengan panel catatan): "Holiday Stockings"; "Fall 2026 - Men's New Arrivals"; "Fall 2026 - Women's New Arrivals". Label grup footer: "Stores", "Information", "Legal".
- Satu-satunya heading yang levelnya (H1) terverifikasi eksplisit adalah "Subscribe to our newsletter" di flyout/dialog newsletter. TIDAK ADA heading structure-only tanpa teks terlihat.
- Tile kategori di bawah stocking: "Holiday", "Fall 2026 Men's", "Fall 2026 Women's". "View more" (di bawah grid pria dan wanita).
- Footer newsletter: "Subscribe to our newsletter" — "Receive exclusive offers and first access to products, collections and events." Field placeholder: "Email Address".
- Flyout/dialog newsletter: H1 "Subscribe to our newsletter" — "Join us as we continue to celebrate the traditions and folklore of storytelling." Field: "Email Address"; tombol: "Subscribe"; kontrol tutup: "Close dialog". Flyout muncul setelah scroll sebagian dan menutupi bawah viewport, menghalangi footer sampai halaman di-reload; setelah satu reload, dengan posisi scroll di footer, flyout tidak ada dan footer terlihat penuh. Tidak didismiss.
- TIDAK ADA copy paragraf panjang di homepage; tidak ada paragraf intro/tentang.
- Produk (nama + harga saja, tanpa tagline/deskripsi; satu-satunya tahun adalah "Fall 2026" di judul koleksi):
  - Holiday Stockings: "Christmas Tree Stocking" — $220; "Candy Cane Stocking" — $280; "Cowboy Boot Stocking" — $300.
  - Fall 2026 - Men's New Arrivals: "Stockton Jacket" — $1,500; "Dot Crêpe Pajama Pants" — $650; "Buffalo Tweed Coat" — $2,100; "Horse Ribbon Brooch" — $180; "Denim Western Shirt" — $530; "Pearly Royal Side-Buckle Trousers" — $1,700.
  - Fall 2026 - Women's New Arrivals: "Fringe Cardigan" — $870; "Dot Crêpe Fringe Dress" — $1,800; "Velvet Maize Jacket" — $2,800; "County Clare Shoes - Metallic" — $720; "Loving Dress" — $1,250; "Beaded Round-Up Sweater" — $1,300.
- Harga: 15 produk, $180–$2,800, semuanya dengan "$" saja. Pemilih negara/wilayah default "United States (USD $)" — harga disajikan dalam konteks toko itu (ditulis deskriptif di build — literal di §12). TIDAK ADA harga di sub-halaman mana pun (semuanya 404).
- TIDAK ADA testimoni. TIDAK ADA cookie banner (satu-satunya overlay adalah flyout/dialog newsletter di atas, bukan cookie banner).
- Footer: pemilih negara/wilayah ("United States (USD $)" — deskriptif di build); "Stores" — "Meridian Studio 990 Tokyo", "Meridian Studio 990 Paris", "Meridian Studio 990 New York - Men's", "Meridian Studio 990 New York - Women's", "Meridian Studio 990 Los Angeles", "Meridian Studio 990 Fine Tailoring" (nama saja, tanpa alamat); "Information" — "About", "FAQ", "Returns", "Contact", "Instagram"; "Legal" — "Newsletter", "Accessibility", "Privacy Policy", "Privacy Rights", "Terms of Service"; "©2026 Meridian Studio 990". TIDAK ADA kontak footer (email, alamat jalan, telepon).
- Gerakan: tidak ada yang teramati; hero dan gambar produk adalah foto statis; tidak ada carousel, autoplay video, atau elemen bergerak. Satu-satunya perubahan sepanjang waktu adalah flyout newsletter yang muncul saat scroll. Durasi tidak diukur.

## Sub-halaman
- /pricing, /about, /blog, /careers: keempatnya 404, semuanya identik bentuknya. H1 "Page not found". Satu-satunya copy utama lain: tautan "Click here to continue shopping". Header Meridian Studio 990 (Menswear / Womenswear / Etc., Account, search, cart) ada; footer di bawah fold dan bukan bagian tampilan atas. Area di bawah "Page not found" adalah ruang putih kosong besar di tampilan atas.
- /contact: 404, tetapi halaman error polos yang berbeda tanpa header/footer Meridian Studio 990. Teks terlihat: "Something went wrong."; heading "What happened?" dengan "404 Not Found"; heading "What can I do?" dengan tautan "Return to the previous page." Berbeda dari keempat halaman 404 lainnya saat diamati.
- Catatan: footer sendiri memuat tautan berlabel "About" dan "Contact" di bawah "Information", jadi halaman-halaman itu ada di alamat berbeda dari URL langsung /about dan /contact yang dites; tautan footer itu tidak diikuti, karena penugasan membatasi sub-halaman pada tampilan atas URL langsung.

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

## §12 Catatan lain
- Raw-vs-browser: 0 `<video>` mentah vs 0 browser; 20 `<img>` mentah vs 1–9 decoded per viewport browser; 0 `<h1>` mentah vs 1 H1 browser (flyout newsletter, di-render JS — tidak ada di HTML mentah); 0 `<iframe>` mentah vs 0 browser.
- Literal "USD" 31× di HTML mentah — semuanya di JSON/konfigurasi (data-currency, Shopify.currency), bukan teks terlihat; pemilih negara/wilayah live "United States (USD $)" ditulis deskriptif "United States (US dollar)" di build; TIDAK ADA token "USD" di HTML/CSS/JS build.
- Level heading section homepage tidak terverifikasi dari observasi visual — dibangun sebagai H2 dengan panel catatan.
- Footer memuat tautan "About" dan "Contact" — halaman itu ada di alamat lain yang tidak diikuti (di luar cakupan URL langsung).
- TIDAK ADA testimoni, kontak footer, atau cookie banner di situs ini.
