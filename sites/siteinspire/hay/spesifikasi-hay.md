# Spesifikasi — Meridian Studio 71 (meridianstudio71.example)

- Situs: https://meridianstudio71.example → https://meridianstudio71.example
- Batch: 194 (#966)
- Sumber: SiteInspire
- Observasi visual langsung oleh pengamat via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: OK — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 0 — tidak ada H1
- pricing.html: 0 — tidak ada H1 (hanya H2 "WHOOPS WE MESSED UP!")
- about.html: 0 — tidak ada H1
- blog.html: 0 — tidak ada H1
- contact.html: 0 — tidak ada H1
- careers.html: 0 — tidak ada H1

## Video per halaman (teramati di browser)
- Semua halaman: 0 video terlihat/didaftar; tidak ada video yang diputar.

## Iframe per halaman (teramati di browser)
- Semua halaman: 0 iframe terlihat/didaftar.

## Gambar per halaman (teramati di browser)
- Homepage: cek gambar browser melaporkan "0 decoded; 0 pending; 0 unavailable" pada setiap tampilan. Keenam gambar unggulan tidak pernah tampil secara visual, sehingga di bawah header halaman tampak putih kosong — di atas, setelah setiap langkah scroll ~0,7 layar, di bawah, dan lagi setelah reload.
- /pricing, /about, /blog, /contact, /careers: 0 decoded; 0 pending; 0 unavailable pada setiap halaman.

## Inspeksi Terminal — Nilai CSS Terukur
- Sumber: https://meridianstudio71.example — dicek terminal 28 Nov 2026, homepage 54.575 byte, CSS 2 file (brand.css 206.951, fonts.css 2.839), total 209.773 karakter.
- Jumlah mentah: 0 `<video>`, 11 `<img>`, 0 `<h1>`, 1 `<iframe>`.
- Literal "USD" 0× di HTML mentah.
- Font: grotesk sans (sans-serif fallback); transitional serif (serif fallback).
- Durasi & easing (terukur di CSS): animasi searching 4 detik ease infinite; pageFadein 2 detik; spinning 1,2 detik infinite; keyframes busyAnimation, pageFadein, searching, spinning; transition tersering 400ms (81×; transform/opacity 400ms dengan delay 100ms/200ms/250ms); transition lain 0,3 detik, 0,15 detik linear, 0,5 detik, 0,8 detik cubic-bezier(0.68, -0.55, 0.27, 1.55), 0,5 detik cubic-bezier(0.03, 0.69, 0.36, 1.01); easing tersering ease (27×), lalu ease-out (15×), ease-in-out (12×).
- Layout & mobile: breakpoint min-width 768px (44×), 40em, 1024px, 640px; max-width 768px; radius tersering 50%; font-size tersering .75rem (34×); prefers-reduced-motion tidak ada.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan tim 28 Nov 2026 00:15 WIB).

## Halaman utama
- Redirect: meridianstudio71.example → meridianstudio71.example. Tab title: "meridianstudio71.example – latest products, designer news and retailer info". Reload 1×; scroll ~0,7 layar sampai bawah.
- Header: navigasi "PRODUCTS", "NEWS", "INSPIRATION", "PROFESSIONALS", "FIND STORE", ikon pencarian, dan wordmark besar "Meridian Studio 71" — satu-satunya copy yang terlihat secara visual.
- TIDAK ADA H1 dan TIDAK ADA H2 di homepage. Enam H3 (hanya dari page listing, tidak terlihat visual): "GIFTS FROM Meridian Studio 71 /", "DRIFT SOFT LOW ARMREST WITH REMOVABLE COVER /", "CANDLES AND CANDLEHOLDERS /", "SLOW HOLIDAY MORNINGS /", "OLDMARK MANOR, LINDVIK (NORTHMERE) /", "PIVOT CHAIR BY ARI SOLBERG /" (trailing " /" seperti terdaftar). Setiap item terdaftar dua kali — sekali sebagai tautan gambar dan sekali sebagai tautan H3.
- Tidak ada harga untuk item mana pun. Tidak ada testimoni.
- Footer (hanya dari page listing, tidak terlihat visual meski sudah scroll ke bawah): "Meridian Studio 71", "Harbour Row 3, 0000 Fernvik, Northmere", "+00 0000 0000", "Vat nr 00000000", "Part of the Halden Group collective", tautan "ABOUT", "B2B", "CAREER", "CONTACT", "DESIGNERS", "CATALOGUES", "DIGITAL LIBRARY", "VIDEOS", "Meridian Studio 71 STORES", "Meridian Studio 71 OFFICES & SHOWROOMS", "PRESS", "SUSTAINABILITY", "SELECT COUNTRY", "PRIVACY NOTICE", "COOKIE NOTICE", "COOKIE SETTINGS", "FOLLOW US", LinkedIn, facebook, instagram, Pinterest, Vimeo, Newsletter. Tidak ada alamat email di footer.
- Tidak ada cookie banner/modal di homepage. Strip biru pucat di pojok kanan bawah muncul setelah reload dan hanya menampilkan "Want to stay in the loop?" — terpotong di tepi viewport, tanpa teks lebih lanjut yang terlihat.
- Tidak ada gerakan/animasi yang teramati.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA 404 yang sama. Tab title: "Page not found". H2: "WHOOPS WE MESSED UP!" (dilaporkan dari page listing — tidak terlihat penuh di screenshot mana pun: di /pricing tidak terlihat sama sekali; di /about, /blog, /contact, /careers sebagian tersembunyi di balik dialog cookie, hanya fragmen "W…" dan "…P!" di tepinya). Tanpa H1/H3, tanpa heading kosong.
- Copy 404: "The page you were looking for could not be found...", "You can always use our Search Function to find our products.", "Please do not hesitate to get in touch if you need help: hello@meridianstudio71.example", "404".
- Dialog cookie (modal di tengah, tanpa kontrol close yang terlihat): muncul secara visual di /about, /blog, /contact, /careers (dan terdaftar di page listing untuk /blog); TIDAK muncul di screenshot /pricing. Heading "At Meridian Studio 71, we respect your privacy"; body diringkas di build; tombol (atas ke bawah): "Only Necessary Cookies", "Accept All Cookies", "Cookies Settings"; tautan "view our Cookie Notice" di dalam body. Dialog tidak ditutup dan menutupi bagian tengah setiap halaman 404, termasuk H2 dan sebagian copy 404.
- Footer (terlihat secara visual di /about, /blog, /contact, /careers; hanya listing di /pricing dan homepage): email "hello@meridianstudio71.example" di badan 404; alamat "Harbour Row 3, 0000 Fernvik, Northmere"; telepon "+00 0000 0000"; "Vat nr 00000000"; "Part of the Halden Group collective"; tautan footer dan ikon sosial "FOLLOW US" (LinkedIn, Facebook, Instagram, Pinterest, Vimeo, Newsletter). Di /pricing footer hanya terdaftar, tidak terlihat — hanya teks 404 yang tampil dengan ruang kosong putih di bawahnya. Di /contact baris kontak footer tampak sangat pucat/memudar di balik dialog cookie.
- Strip "Want to stay in the loop?" juga ada di halaman-halaman ini, terpotong di pojok kanan bawah.
- Video 0; iframe 0; gambar 0 decoded/0 pending/0 unavailable di setiap halaman. Tidak ada produk/harga/testimoni. Tidak ada gerakan.

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video browser; 0 `<video>` di HTML mentah) | 0 video teramati di browser; 0 `<video>` di HTML mentah | tidak tercatat | Terverifikasi |
| 2 | Gambar (11 `<img>` di HTML mentah) | 11 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (0 `<h1>` di HTML mentah) | 0 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (1 `<iframe>` di HTML mentah; 0 iframe browser) | 1 `<iframe>` di HTML mentah; 0 iframe (teramati) | tidak tercatat | Terverifikasi |
| 5 | Dialog cookie modal di tengah (404) | tidak tercatat (dialog cookie modal di tengah, teramati) | tidak tercatat | Terverifikasi |
| 6 | Halaman putih kosong persisten | halaman putih kosong persisten, tidak pernah termuat (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi pageFadein (CSS) | 2 detik (terukur di CSS) | tidak tercatat | Terverifikasi |
| 8 | Animasi spinning (CSS) | 1,2 detik infinite (terukur di CSS) | tidak tercatat | Terverifikasi |
| 9 | Transition tersering (CSS) | 400ms (terukur di CSS, transition tersering) | ease (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7/20.

## §12 Catatan lain
- Raw-vs-browser (menunggu Moy): 0 `<video>` mentah vs 0 video browser; 11 `<img>` mentah vs 0 decoded di browser pada setiap tampilan (gambar unggulan tidak pernah tampil secara visual); 0 `<h1>` mentah vs 0 H1 browser; 1 `<iframe>` mentah vs 0 iframe di browser.
- Homepage adalah kandidat wholesale-replacement bila observasi berikutnya berhasil menampilkan konten secara visual (build saat ini hanya dari struktur/listing).
- Body dialog cookie diringkas di build, bukan dikutip penuh.
- Literal "USD" 0× di HTML mentah.
