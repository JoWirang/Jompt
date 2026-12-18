# Prompt Final — Northbound 461 (northbound461.example)

Replika 1:1 situs Northbound 461 (https://northbound461.example → https://northbound461.example), berdasarkan observasi visual langsung Agot via browser, 28 Nov 2026.

## Halaman utama
- Redirect ke /en-us. Tab title: "Northbound 461".
- Header: "SHOP", "NEW IN", "COMMUNITY", logo "Northbound 461", "SEARCH", "CART (0)".
- H1: "Northbound 461 MEETS SLAVA VORONTSOV".
- LIMA H2 kosong structure-only tanpa teks terlihat — bangun sebagai elemen heading kosong + panel catatan, tanpa teks karangan.
- H3: "NEW IN" (dua kali), "Discover the story of Northbound 461", "Scavenger Hunt", "Scavenger Hunt — A treasure hunt in the city", "Inside Northbound 461: A visit with Sune and Romain", "From the journal", "Denim".
- H2: "The Story", "Inside Northbound 461: A visit with Sune and Romain", "Stay up to date" (footer).
- Dialog lokasi di tengah, H2 "Your location is set to the United States", body deskriptif (literal kode mata uang dicatat di spesifikasi §12), tombol "Shop Now" / "Close". Dialog tetap di tengah selama scroll, meredupkan halaman; tidak pernah ditutup; tidak muncul lagi setelah reload.
- Hero: panel foto + copy "From tailored blazers to laid-back tees — find the pieces that fit your everyday."
- Produk "NEW IN" (nama generik saja): Blazer €285.00; Trousers €150.00; T-Shirt €85.00; Shirt €150.00; Blazer €285.00; Trousers €150.00; Hoodie €160.00; T-Shirt €85.00. Baris kedua: Trousers €150.00 ×3; Blazer €285.00.
- Paragraf "The Story", "Scavenger Hunt", "Inside Northbound 461", "Denim" DIRINGKAS (bukan dikutip penuh). Link jurnal: "Inside Northbound 461: A visit with Sune and Romain — The Story"; "The story behind the scenes of Northbound 461's first fashion show"; "Scavenger Hunt — A treasure hunt in the city".
- Footer: H2 "Stay up to date"; "For regular updates please subscribe and follow. New drops, stories from the community and first access to limited editions. — direct to your inbox."; field "Email" + tombol "SUBSCRIBE"; "STORE", "DUBAI STORE", "DUBAI HILLS MALL", "1ST FLOOR", telepon "+971-4-351-2094"; "FOLLOW", "INSTAGRAM"; "COUNTRY / REGION: GERMANY (EUR €)"; nav Shop dan Customer care seperti di spesifikasi.
- Tidak ada alamat email, alamat jalan kantor pusat, atau nomor telepon umum di footer. Tidak ada testimoni. Tidak ada cookie banner.
- Area putih kosong besar di bawah hero, antar bagian, dan setelah reload di bawah gambar produk denim.

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 yang SAMA. H3 "404" (TANPA H1), copy "The page you are looking for cannot be found.", link "Back to homepage", area putih kosong besar, footer H2 "Stay up to date".
- /contact: halaman error polos tanpa merek. H3 "What happened?", "404 Not Found", H3 "What can I do?", "Something went wrong.", link "Return to the previous page." TANPA H1/H2, tanpa header/footer/logo/navigasi.
- Tidak ada konten pricing/about/blog/contact/careers yang sesungguhnya di URL mana pun.

## Aturan build
- Semua teks hanya dari laporan observasi; jangan tambah teks sendiri. Jangan bangun H1 di halaman tanpa H1 live. Kutipan verbatim hanya untuk string pendek (heading, tombol, harga, statistik, nama); paragraf panjang DIRINGKAS. Tidak ada testimoni di batch ini. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (eksternal src= saja); video = panel berlabel. Marker CSS "b192-base" 1× di style.css. Literal "USD" ditulis deskriptif "US dollar" di build. Tidak ada preview gambar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound461.example — dicek terminal 28 Nov 2026, homepage 210.879 byte, CSS 7 file, total 323.886 karakter.
- Jumlah mentah: 0 `<video>`, 103 `<img>`, 1 `<h1>` ("Northbound 461 meets Slava Vorontsov"), 1 `<iframe>` (GTM noscript, hidden). Literal "USD" 1× hanya di konfigurasi JSON.
- Font: Theinhardt (heading/teks); Google Fonts Inter + Newsreader.
- Durasi & easing: variantSelectorInfoOpeningAnimation 0,3 detik ease-in-out; variantSelectorInfoClosingAnimation 0,15 detik ease-in-out; shopTheLookDotKeyframe 1,4 detik ease-in-out infinite; bouncingSpinnerAnimation 1,4 detik ease-in-out infinite; buttonFrom* 0,5 detik ease-in-out forwards; cartEmptyOpening 0,8 detik cubic-bezier(0.215, 0.61, 0.355, 1); lazyLoader 3 detik infinite; testimonialClosing 0,4 detik cubic-bezier(0.55, 0.055, 0.675, 0.19) forwards; testimonialOpening 0,4 detik cubic-bezier(0.25, 0.46, 0.45, 0.94) delay 0,8 detik; transition-duration tersering 0,15 detik; transition tersering transform 0.2s ease-in-out dan all 0.3s ease-in-out; easing tersering ease-in-out (105×); --drawer-transition-timing cubic-bezier(0.645, 0.045, 0.355, 1).
- Layout & mobile: breakpoint min-width 641px / 1008px / 1140px.
- §8A di bawah memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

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
