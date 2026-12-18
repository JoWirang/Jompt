# Prompt Final — Meridian Studio 705 (meridianstudio705.example)

Replika 1:1 situs Meridian Studio 705 (https://meridianstudio705.example), berdasarkan observasi visual langsung Agot via browser, 28 Nov 2026.

## Halaman utama
- Tanpa redirect. Tab title: "Meridian Studio 705 Copenhagen".
- Panel cookie Cookiebot (H2 "This website uses cookies", body persis, tab "Consent" / "Details" / "About", tombol "Customize" / "Allow all cookies", header "Meridian Studio 705" / "Cookiebot by Usercentrics") memblokir scroll dan pembacaan visual di SETIAP halaman; tidak pernah ditutup; muncul lagi setelah reload dan di setiap sub-halaman. Semua konten di bawah/di belakang panel adalah LISTING-ONLY — dicatat di spesifikasi §12.
- Dialog "Currency selector" ("Select your currency" + "ACCEPT") ada di daftar isi di semua halaman tetapi TIDAK terlihat di screenshot — bangun + panel catatan.
- H1 "Black Friday Sale" (listing-only di bawah panel). H2 "Save up to 50%*"; H3 "Meridian Studio 705 House | Copenhagen"; H2 "Featured Categories", "Meridian Studio 705 Copenhagen", "The Collection", "The World of Meridian Studio 705", "Featured Products", "The Meridian Studio 705 Story", "Meridian Studio 705 House", "The Meridian Studio 705 Journal", "Discover Meridian Studio 705 Copenhagen", "Your Meridian Studio 705 Awaits"; H2 footer "Company", "Customer Service", "Professionals", "Newsletter".
- Header copy: "Black Friday | Save up to 50% until 30 November", "Extended Holiday returns - Read More", "Free shipping above €150*" (tiga pesan berputar di daftar isi — rotasi tidak terlihat; timing rotasi TIDAK dibangun). Nav FURNITURE, LIGHTING, ACCESSORIES, INSPIRATION, Meridian Studio 705 HOUSE, Black Friday Sale + "DE/EUR" (bangun apa adanya).
- Produk unggulan "Mauro Dining Chair" + "Conrad Lounge Table" TANPA harga. Footer "Meridian Studio 705 A/S, Aarhusgade 130, Floor 1, 2150 Nordhavn, Denmark", "CVR: 15214236," + "hello@meridianstudio705.example". Tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 yang SAMA (H4 "WOOPS..." + H1 "Page not found", "The page you requested could not be found.", "Go to homepage", H2 footer "Company" / "Customer Service" / "Professionals" / "Newsletter").
- /contact: redirect ke /pages/contact-us. TANPA H1; H2 "Contact Information"; tiga H2 berulang "Collapsible content" adalah heading structure-only/placeholder — bangun sebagai heading kosong + panel catatan; judul bagian H3 "General Contact" / "A&D & Contract Sales" / "Wholesale" + H4 "Sales Support & Webshop" / "Meridian Studio 705 House & Boutique Hotel" / "Press" / "Design" / "Marketing" / "Accounting"; email + telepon kontak seperti di spesifikasi (semua @meridianstudio705.com).

## Aturan build
- Semua teks hanya dari laporan observasi; jangan tambah teks sendiri. Jangan bangun H1 di halaman tanpa H1 live. Kutipan verbatim hanya untuk string pendek (heading, tombol, harga, statistik, nama); paragraf panjang DIRINGKAS. Tidak ada testimoni di batch ini. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (eksternal src= saja); video = panel berlabel. Marker CSS "b193-base" 1× di style.css. Tidak ada preview gambar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio705.example — dicek terminal 28 Nov 2026, homepage 633.329 byte, CSS 42 file (base.css 58.037, theme-styles 68.140, novicell_header 18.850, novicell_swiffy-slider 15.711, novicell_cart-drawer-new 12.478, section-footer 9.978, novicell_search-drawer 9.616, novicell_row-of-elements 7.967, novicell_component-menu-drawer 6.684, component-cart-drawer 6.467, dan 32 file komponen lainnya), total 288.043 karakter.
- Jumlah mentah: 0 `<video>`, 49 `<img>`, 1 `<h1>` ("Black Friday" — teks H1 mentah hanya "Black Friday", sedangkan H1 browser "Black Friday Sale"; build mengikuti browser), 0 `<iframe>`.
- Literal "USD" 4× di HTML mentah: 2× di JSON ("currency_code": "USD") dan 2× di opsi pemilih mata uang (value="USD") — bukan teks terlihat; lihat §12.
- Font: font body/heading via var(--font-body-family) / var(--font-heading-family); sistem sans-serif (ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto).
- Durasi & easing (terukur di CSS): textAnimateIn 0,6 detik (delay 0,3 detik) forwards; textAnimateOut 0,6 detik forwards; tw-bounce 1 detik infinite; shopify-dash 1,4 detik ease-in-out infinite; shopify-rotator / rotator 1,4 detik linear infinite; acceleratedCheckoutLoadingSkeleton var(--shopify-accelerated-checkout-skeleton-animation-duration, 4 detik); animateLocalization / animateMenuOpen var(--duration-default) ease; var --duration-short 0,1 detik, --duration-default 0,2 detik, --duration-long 0,5 detik; transition tersering box-shadow var(--duration-short) ease (8×), lalu text-decoration-thickness var(--duration-short) ease (3×); easing tersering ease (55×), lalu ease-in-out (10×) dan cubic-bezier(.4,0,.2,1) (9×).
- Layout & mobile: breakpoint min-width 750px / 990px; max-width 749px / 989px; prefers-reduced-motion ada.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video di semua halaman) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar (49 `<img>` di HTML mentah) | 49 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (1 `<h1>` di HTML mentah) | 1 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (0 `<iframe>` di HTML mentah) | 0 `<iframe>` di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Panel cookie Cookiebot — scroll terkunci | panel cookie fixed di tengah, scroll terkunci di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 6 | Hero gelap di balik panel cookie | hero gelap di balik panel, tanpa produk yang terlihat jelas (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi textAnimateIn (CSS) | 0,6 detik, delay 0,3 detik (terukur di CSS) | tidak tercatat | Terverifikasi |
| 8 | Animasi tw-bounce (CSS) | 1 detik infinite (terukur di CSS) | tidak tercatat | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,1 detik (terukur di CSS, var --duration-short, tersering) | ease (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7/20.
