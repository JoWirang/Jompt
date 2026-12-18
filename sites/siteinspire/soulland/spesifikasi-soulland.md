# Spesifikasi — Northbound 461 (northbound461.example)

- Situs: https://northbound461.example → https://northbound461.example
- Batch: 192 (#956)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: OK — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 1 — "Northbound 461 MEETS SLAVA VORONTSOV"
- pricing.html: 0 — halaman 404; heading hanya H3 "404" + H2 footer "Stay up to date"
- about.html: 0 — sama seperti /pricing
- blog.html: 0 — sama seperti /pricing
- contact.html: 0 — halaman error polos; heading hanya H3 ("What happened?", "What can I do?")
- careers.html: 0 — sama seperti /pricing

## Video per halaman (teramati di browser)
- Semua halaman: 0 video.

## Iframe per halaman (teramati di browser)
- Semua halaman: 0 iframe.

## Gambar per halaman (teramati di browser)
- Homepage: 0 decoded + 3 pending saat load pertama (termasuk hero besar 1.106 × 1.383 px); setelah scroll 4–9 decoded, 0 pending, 0 tidak tersedia.
- /pricing, /about, /blog, /careers: 1 gambar decoded (logo), 0 pending.
- /contact: 0 gambar.

## Inspeksi Terminal — Nilai CSS Terukur
- Sumber: https://northbound461.example — dicek terminal 28 Nov 2026, homepage 210.879 byte, CSS 7 file (theme.css 234.177, custom.css 32.241, c2s.css 1.213, instant-*.css 18.508 + 14.290 + 10.424 + 13.028), total 323.886 karakter.
- Jumlah mentah: 0 `<video>`, 103 `<img>`, 1 `<h1>` ("Northbound 461 meets Slava Vorontsov" — sama dengan H1 browser, hanya beda kapitalisasi; build mengikuti kapitalisasi browser), 1 `<iframe>` (GTM noscript, hidden).
- Literal "USD" 1× HANYA di konfigurasi JSON, bukan teks terlihat.
- Font: **Theinhardt** (heading/teks via var --heading-font-family / --text-font-family); Google Fonts Inter + Newsreader.
- Durasi & easing (terukur di CSS): variantSelectorInfoOpeningAnimation 0,3 detik ease-in-out; variantSelectorInfoClosingAnimation 0,15 detik ease-in-out; shopTheLookDotKeyframe 1,4 detik ease-in-out infinite; bouncingSpinnerAnimation 1,4 detik ease-in-out infinite; buttonFromLeftToRight / buttonFromRightToLeft / buttonFromTopToBottom 0,5 detik ease-in-out forwards; cartEmptyOpening 0,8 detik cubic-bezier(0.215, 0.61, 0.355, 1); lazyLoader 3 detik infinite (tanpa easing); testimonialClosing 0,4 detik cubic-bezier(0.55, 0.055, 0.675, 0.19) forwards; testimonialOpening 0,4 detik cubic-bezier(0.25, 0.46, 0.45, 0.94) dengan delay 0,8 detik; transition-duration tersering 0,15 detik (6×); transition tersering transform 0.2s ease-in-out (6×) dan all 0.3s ease-in-out (6×); easing tersering ease-in-out (105×); --drawer-transition-timing: cubic-bezier(0.645, 0.045, 0.355, 1).
- Layout & mobile: breakpoint min-width 641px / 1008px / 1140px; max-width 640px.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## Halaman utama
- Redirect: northbound461.example → /en-us. Tab title: "Northbound 461".
- Header: "SHOP", "NEW IN", "COMMUNITY", logo "Northbound 461", "SEARCH", "CART (0)".
- H1: "Northbound 461 MEETS SLAVA VORONTSOV".
- LIMA H2 kosong structure-only tanpa teks terlihat — dibangun sebagai elemen heading kosong + panel catatan, tanpa teks karangan.
- H3: "NEW IN" (dua kali), "Discover the story of Northbound 461", "Scavenger Hunt", "Scavenger Hunt — A treasure hunt in the city", "Inside Northbound 461: A visit with Sune and Romain", "From the journal", "Denim".
- H2: "The Story", "Inside Northbound 461: A visit with Sune and Romain", "Stay up to date" (footer).
- Dialog lokasi di tengah, H2 "Your location is set to the United States", body deskriptif (literal kode mata uang dicatat di §12), tombol "Shop Now" / "Close". Dialog tetap di tengah selama scroll, meredupkan halaman, menutupi bagian tengah setiap viewport; tidak pernah ditutup; tidak muncul lagi setelah reload. Isi kolom tengah dibaca dari daftar isi halaman, bukan terlihat jelas secara visual.
- Hero: panel foto + copy "From tailored blazers to laid-back tees — find the pieces that fit your everyday."
- Produk "NEW IN" (nama generik saja, tanpa nama model): Blazer €285.00; Trousers €150.00; T-Shirt €85.00; Shirt €150.00; Blazer €285.00; Trousers €150.00; Hoodie €160.00; T-Shirt €85.00. Baris kedua (bagian "Denim"): Trousers €150.00 ×3; Blazer €285.00.
- Paragraf "The Story", "Scavenger Hunt", "Inside Northbound 461", "Denim" DIRINGKAS di build (bukan dikutip penuh). Link jurnal: "Inside Northbound 461: A visit with Sune and Romain — The Story"; "The story behind the scenes of Northbound 461's first fashion show"; "Scavenger Hunt — A treasure hunt in the city".
- Footer: H2 "Stay up to date"; "For regular updates please subscribe and follow. New drops, stories from the community and first access to limited editions. — direct to your inbox."; field "Email" + tombol "SUBSCRIBE"; "STORE", "DUBAI STORE", "DUBAI HILLS MALL", "1ST FLOOR", telepon "+971-4-351-2094"; "FOLLOW", "INSTAGRAM"; "COUNTRY / REGION: GERMANY (EUR €)"; nav Shop (NEW IN, VIEW ALL, COMMUNITY, ABOUT) dan Customer care (CONTACT, SHIPPING & RETURNS, TERMS & CONDITIONS, PRIVACY POLICY, START YOUR RETURN).
- Tidak ada alamat email, alamat jalan kantor pusat, atau nomor telepon umum di footer. Tidak ada testimoni. Tidak ada cookie banner.
- Area putih kosong besar terlihat di bawah hero, antar bagian, dan setelah reload di bawah gambar produk denim.

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 yang SAMA. H3 "404" (TANPA H1), copy "The page you are looking for cannot be found.", link "Back to homepage", area putih kosong besar, footer H2 "Stay up to date".
- /contact: halaman error polos tanpa merek. H3 "What happened?", "404 Not Found", H3 "What can I do?", "Something went wrong.", link "Return to the previous page." TANPA H1/H2, tanpa header/footer/logo/navigasi.
- Tidak ada konten pricing/about/blog/contact/careers yang sesungguhnya di URL mana pun.

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video di semua halaman) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar (103 `<img>` di HTML mentah) | 103 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (1 `<h1>` di HTML mentah) | 1 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (1 `<iframe>` GTM noscript di HTML mentah) | 1 `<iframe>` GTM noscript di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Dialog lokasi di tengah, halaman redup selama scroll | dialog tetap di tengah selama scroll, halaman redup (teramati) | tidak tercatat | Terverifikasi |
| 6 | Hero image pending saat load pertama (0 decoded, 3 pending) | 3 gambar pending saat load pertama, lalu decoded setelah scroll (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi variantSelectorInfoOpening (CSS) | 0,3 detik (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 8 | Animasi lazyLoader (CSS) | 3 detik (terukur di CSS) | tidak tercatat | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,15 detik (terukur di CSS, transition-duration tersering) | ease-in-out (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.

## §12 Catatan lain
- Literal "USD" di situs: body dialog lokasi menampilkan literal kode mata uang — di build ditulis deskriptif "shop in US dollar"; literal "USD" 1× di HTML mentah HANYA di konfigurasi JSON, bukan teks terlihat.
- Raw-vs-browser (menunggu Moy): 0 `<video>` mentah vs 0 browser; 103 `<img>` mentah vs 0 decoded + 3 pending saat load pertama di browser; 1 `<h1>` mentah ("Northbound 461 meets Slava Vorontsov") vs 1 browser (kapitalisasi berbeda); 1 `<iframe>` mentah (GTM noscript) vs 0 browser.
- Dialog lokasi tidak menghalangi scroll secara mekanis, tetapi menutupi bagian tengah setiap viewport — isi kolom tengah dibaca dari daftar isi halaman (page listing), dicatat sebagai batasan observasi.
- Lima H2 kosong structure-only dibangun sebagai elemen heading kosong + panel catatan; tidak ada teks yang dikarang untuknya.
- Nama produk generik (Blazer/Trousers/T-Shirt/Shirt/Hoodie) tanpa nama model — entri berulang dibangun apa adanya, tidak didedup.
