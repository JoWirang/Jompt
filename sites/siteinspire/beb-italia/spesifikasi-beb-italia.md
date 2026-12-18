# Spesifikasi — Northbound 53 (northbound53.example)

- Situs: https://northbound53.example → https://northbound53.example
- Batch: 194 (#970)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: DIBLOKIR — HTTP 403 Forbidden (Error 54113) ×2; raw counts BELUM TERAMATI, lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 7 — "Salone del Mobile 2026", "Before & Beyond", "Indoor", "Outdoor", "Ready to Redefine the Way You Live?", "Explore our Contract services", "For the optimum experience please confirm your country/region" (panel welcome, hanya setelah reload)
- pricing.html: 0 — tidak ada H1 di konten utama (hanya H2 "Cookies" dari banner)
- about.html: 1 — "Per una migliore esperienza conferma la tua nazione" (panel welcome Northbound 53)
- blog.html: 1 — "Per una migliore esperienza conferma la tua nazione" (panel welcome Northbound 53)
- contact.html: 2 — "Contacts", "Per una migliore esperienza conferma la tua nazione" (panel welcome Northbound 53)
- careers.html: 1 — "Per una migliore esperienza conferma la tua nazione" (panel welcome Northbound 53)

## Video per halaman (teramati di browser)
- Semua halaman: 0 video; tidak ada video yang diputar.

## Iframe per halaman (teramati di browser)
- Semua halaman: 0 iframe.

## Gambar per halaman (teramati di browser)
- Homepage: saat first load hero dan bagian "Indoor" / "Outdoor" berupa area abu-abu muda kosong yang besar tanpa gambar terlihat. Cek gambar melaporkan 2 decoded, 22 pending, 0 unavailable pada awalnya, dan tetap 22 pending (3 decoded) setelah beberapa scroll 0,7 layar. Setelah reload, cek melaporkan 5 decoded, 0 pending, 0 unavailable, dan foto Contract / Projects (ruang lounge dengan meja, kursi, dan pemandangan air) terlihat. Tidak ada gambar yang dilaporkan tidak tersedia, jadi area kosong adalah loading lambat/pending, bukan kegagalan permanen yang terkonfirmasi.
- /pricing, /about, /blog, /contact, /careers: masing-masing 5 decoded, 0 pending, 0 unavailable.

## Inspeksi Terminal — Nilai CSS Terukur
- Sumber: https://northbound53.example — dicek terminal 28 Nov 2026.
- BELUM TERAMATI — terminal diblokir (HTTP 403 Forbidden, Error 54113, ×2 termasuk 1 retry). Nilai CSS tidak bisa diambil. Jangan bypass.
- Jumlah mentah: BELUM TERAMATI (homepage tidak terdownload).
- Literal "USD": BELUM TERAMATI.
- Font / durasi & easing / layout: BELUM TERAMATI.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## Halaman utama
- Redirect: northbound53.example → northbound53.example Tab title: "Modern Furniture | Contemporary Furniture | Northbound 53". Reload 1×; scroll ~0,7 layar sampai bawah.
- TIDAK ADA H3 di halaman mana pun, dan tidak ada heading kosong. Heading homepage, sesuai urutan scroll dan setelah reload: H2 "The Outdoor Collection 2026" (slide hero pertama yang terlihat); H1 "Salone del Mobile 2026" (slide hero 2 dari 3, terlihat setelah scroll / reload); H1 "Before & Beyond" (slide hero, di page listing saat scroll pertama); H1 "Indoor"; H1 "Outdoor"; H2 "DESIGN SERVICE"; H1 "Ready to Redefine the Way You Live?"; H1 "Explore our Contract services"; H2 "Cookies" (cookie banner); hanya setelah reload: H2 "Welcome" dan H1 "For the optimum experience please confirm your country/region" (panel welcome/country).
- Navigasi atas: "ABOUT", "PRODUCTS", "BE INSPIRED", "CONTRACT", "SHOP", "A&D AREA", ikon pencarian dan store-locator, dan logo "Northbound 53".
- Copy pendek: "The Outdoor Collection 2026", "DISCOVER MORE", "SUBSCRIBE TO OUR NEWSLETTER", "DISCOVER INDOOR PRODUCTS --------", "DISCOVER OUTDOOR PRODUCTS --------", "BOOK AN APPOINTMENT", "PROJECTS", "CLICK HERE", "SUBSCRIBE NOW", "Subscribe to our newsletter", "Sign up for email updates on the latest Northbound 53 products, news and videos", "© 2026 Northbound 53 SPA", "Language:", "UNITED STATES – ENGLISH". Paragraf Design Service yang lebih panjang DIRINGKAS: mengundang konsultasi one-on-one bespoke, di toko atau virtual, menampilkan tim desain yang mengubah ruang pengunjung dengan keanggunan kontemporer dan kecanggihan Northbound 53.
- Produk unggulan: tidak ada yang dinamai, dan tidak ada harga yang ditampilkan. Bagian "Indoor" dan "Outdoor" hanya berisi heading dan tautan "DISCOVER INDOOR PRODUCTS" / "DISCOVER OUTDOOR PRODUCTS"; tidak ada nama produk, gambar bernama, atau harga yang terlihat.
- Tidak ada harga di homepage maupun di atas sub-halaman mana pun. Tidak ada testimoni.
- Footer (dibaca dari page listing, TIDAK terlihat visual): hanya tautan — "ABOUT", "PRODUCTS", "BE INSPIRED", "CONTRACT", "SHOP", "CATALOGUES", "LIBRARY", "DEALERS AREA", "STORE LOCATOR", "CONTACTS", "?FAQ's", "Contact us", merek lain "MAXALTO", "AZUCENA", "ARCLINEA", sosial "Instagram", "Pinterest", "Facebook", "Youtube", "Linkedin", dan legal "Company Data", "Corporate Social Responsibility", "Legals", "Privacy Policy", "Cookie Policy", "Accessibility", "Certifications". Tidak ada alamat email, alamat pos, atau nomor telepon.
- Cookie/privacy banner: banner yang sama di homepage dan setiap sub-halaman, fixed di bawah. Heading "Cookies"; body diringkas di build (teks lengkap ada di laporan observasi); tombol "Accept all", "Change settings >", "Refuse unnecessary", "Settings >", "Close banner" (X). Banner berlabel "Cookiebot by Usercentrics". Baris akhir, termasuk tautan "Cookie Policy", tampak pudar/kontras rendah di screenshot. Banner tidak ditutup.
- Panel pemblokir: scroll tidak dicegah, tetapi pembacaan terhalang — banner cookie menutupi sekitar sepertiga bawah layar sepanjang waktu, menutupi area tombol newsletter dan footer; setelah satu reload homepage, panel welcome di tengah muncul di atas tengah halaman ("Welcome" / "For the optimum experience please confirm your country/region", tombol "UNITED STATES" dan "OTHER", Close (X)), tidak ditutup; di /about, /blog, /contact, /careers panel yang sama muncul dalam bahasa Northbound 53 ("Benvenuto" / "Per una migliore esperienza conferma la tua nazione", tombol "Northbound 53" dan "ALTRO"), menutupi bagian tengah halaman-halaman itu; tidak terlihat di tampilan atas /pricing.
- Gerakan/animasi: hero adalah carousel tiga slide dengan tiga tab dot ("1 of 3", "2 of 3", "3 of 3"). Slide yang terlihat berubah selama observasi, dari "The Outdoor Collection 2026" saat first load menjadi "Salone del Mobile 2026" (2 of 3) setelah scroll / reload. Tidak ada durasi yang diukur. Tidak ada gerakan/animasi lain yang teramati di screenshot diam, dan tidak ada video yang diputar.

## Sub-halaman
- /pricing, /about, /blog, /careers: SEMUA 404 (redirect ke bentuk /it-it/; tab title "404 Not Found"). Heading: tidak ada H1/H2/H3 di konten utama; hanya H2 "Cookies" (banner). Copy pendek: "The page you requested was not found, and we have a fine guess why." dan "What can you do?" Sisa teks 404 DIRINGKAS: menyarankan memeriksa ejaan, mencatat tautan mungkin sudah usang, dan menawarkan "Go back", pencarian, "Store Home", "My Account", merujuk ke "Magento Store". Teks newsletter Northbound 53: "Iscriviti alla Newsletter" / "Iscriviti per rimanere aggiornato sulle novità di prodotto Northbound 53, le notizie e i video", tombol "ISCRIVITI ORA". Panel welcome Northbound 53 menutupi bagian tengah di /about, /blog, /careers; TIDAK terlihat di tampilan atas /pricing. Gambar: 5 decoded, 0 pending, 0 unavailable. Tidak ada produk, harga, atau testimoni.
- /contact: redirect ke /it-it/contact, tab title "Contact Us" — satu-satunya dari kelima sub-halaman yang bukan 404. Heading di atas: H1 "Contacts"; H2 "Cookies" (banner); H2 "Benvenuto" dan H1 "Per una migliore esperienza conferma la tua nazione" (panel welcome). Di bawah "Contacts", area atas berupa band abu-abu kosong, tanpa detail kontak, formulir, atau copy lain yang terlihat di atas; panel welcome Northbound 53 menutupi bagian tengah dan banner cookie menutupi bagian bawah. Listing footer lagi-lagi tanpa email, alamat, atau nomor telepon, hanya "STORE LOCATOR", "CONTACTS", "?FAQ", "Contattaci" dan tautan footer lainnya. Gambar: 5 decoded, 0 pending, 0 unavailable. Tidak ada produk, harga, atau testimoni.
- Catatan perubahan bahasa: homepage mendarat di versi en-us, sedangkan kelima URL sub-halaman langsung mendarat di versi it-it (Northbound 53), dengan navigasi Northbound 53 ("PRODOTTI", "Cerca", "Storelocator") dan teks newsletter Northbound 53 di halaman 404.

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

## §12 Catatan lain
- Raw-vs-browser: BELUM TERAMATI — terminal diblokir, tidak ada jumlah mentah (menunggu Moy bila observasi terminal berhasil di lain waktu).
- Perubahan bahasa: homepage en-us, sub-halaman it-it — build mengikuti versi yang teramati di setiap halaman.
- Teks banner cookie diringkas di build, bukan dikutip penuh; baris akhir banner tampak pudar di screenshot.
- H1 "For the optimum experience please confirm your country/region" hanya muncul setelah reload (panel welcome) — dibangun dengan catatan.
- Tidak ada literal "USD" yang teramati di browser.
