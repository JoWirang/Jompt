# SPESIFIKASI REPLIKA — Beacon Labs 78 (#766, Lapa, batch 154)

## 1. IDENTITAS
- Situs: Beacon Labs 78 — https://beaconlabs78.example (final URL https://beaconlabs78.example)
- Nomor: #766 (fase 2 Lapa)
- Folder: `lapa/Beacon Labs 78/`
- Judul tab semua halaman: "Beacon Labs 78 Official Website"

## 2. RINGKASAN
Beacon Labs 78 adalah gaming + Web3 entertainment ecosystem ("Fun Comes First"). Homepage: hero wordmark raksasa + ilustrasi koin hijau dan karakter kartun; H2 "Beacon Labs 78, Where Fun Comes First!"; section visual gelap; ticker kripto live (BLX, BTC, ETH, SOL, USDC); section "HOW TO PLAY" hijau dengan langkah 01–04; kartu game; kartu news; strip exchanges; footer hitam; cookie dialog persisten. TIDAK ADA H1 di halaman mana pun. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 polos ("404" + "This page could not be found.") tanpa header/footer. TIDAK ADA video, TIDAK ADA loader/spinner.

## 3. STRUKTUR NAVIGASI
- Header: wordmark "Beacon Labs 78" kiri; pill "HOME" (gelap/aktif), "ABOUT", "FUN", "CONNECT" kanan. Link "Skip Navigation" ada di ekstraksi teks.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #070707 (teks/hitam), #f8f8f8 (background terang), #24f351 (hijau terang), #2a2a2a, #1dc241, #4d48f1 (tombol cookie).
- Font (terminal): "Rounded Bold (stand-in)", "Pixel Mono (stand-in)", "Soft Sans (stand-in)", "Market Sans (stand-in)", dan banyak font Korea lain via font CDN the parent publisher (font.css).
- Ukuran teks tersering (terminal): 26px, 18px, 28px, 22px, 30px, 16px, 64px, 24px. Radius tersering: 20px, 100px, 10px. Breakpoint: hanya @beaconlabs78 (min-width:2100px). prefers-reduced-motion: 0 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero (background terang): wordmark raksasa "Beacon Labs 78" + koin hijau + karakter kartun; H2 "Beacon Labs 78, Where Fun Comes First!"; 2 paragraf copy; tombol pill hijau "FUN COMES FIRST".
2. Section visual gelap full-width (image-rendered).
3. Ticker kripto live: BLX, BTC, ETH, SOL, USDC.
4. "HOW TO PLAY" (hijau terang): quote + "Limitless FUN awaits." + "Which one will you choose?" + langkah 01–04.
5. Games: kartu game.
6. News: kartu artikel.
7. Exchanges/logo strip di atas footer hitam.

## 6. HARGA & STATISTIK
- Ticker (nilai pertama terlihat; nilai live berubah): BLX sekitar $0.0385, −0.9%; BTC sekitar $90,410; ETH sekitar $3,031.10; SOL sekitar $139.18; USDC $1.00, 0.0%. BTC bergerak sekitar $90,410 → $90,415 antar tampilan.
- TIDAK ADA harga beli, tombol beli, atau statistik lain.
- "USDC" adalah simbol token kripto, bukan kode mata uang USD.

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA (0 di HTML mentah; top heading adalah H2 "Beacon Labs 78").
- H2 (persis): "Beacon Labs 78" (wordmark); "Beacon Labs 78, Where Fun Comes First!".
- H3 (persis): "HOW TO PLAY"; "$BLX"; "YOUR GATEWAY TO $BLX".
- Hero copy (dikutip): "Beacon Labs 78, Where Fun Comes First!"; "Beacon Labs 78 is building a next-generation gaming and interactive ecosystem under the slogan "Fun Comes First.""; "With experts from both the gaming and blockchain industries, we deliver an immersive Web3 Entertainment Experience for users."
- "HOW TO PLAY" copy (dikutip): "Experience the thrill of gaming, the rewards of earning, and the excitement of collecting—there's endless fun to explore!"; "Limitless FUN awaits."; "Which one will you choose?"
- Game (judul terlihat di kartu, image-rendered, bukan teks DOM): "Meta Town: My Block", "Pocket Pals", "Pocket Pals: Idle RPG", "THE CROWN OF BRAWLERS ARENA", "Meta Toy WyrmZ SAGA".
- News: kartu artikel — judul tidak tercatat (image-rendered).
- Exchanges: strip logo — nama tidak tercatat.
- Cookie dialog: muncul sejak load pertama, persisten selama scroll homepage dan setelah reload; kotak gelap kiri bawah; teks lengkap: "We require consent from our site visitors to store data in the form of cookies and make your experience on our site smoother. By accepting, you are giving your consent to this data storage. For more information, please see our cookies policy page (Privacy Policy)." Tombol: "Cookie Settings", "All Accept" (ungu/biru), "All Decline". Tidak di-dismiss.
- Gambar: 0 gambar HTML ter-decode di atas, 9 di tampilan footer/exchanges. Tidak ada bukti gambar rusak di homepage.
- Reload: setelah reload, bagian atas halaman mula-mula menampilkan area terang kosong di atas headline "Beacon Labs 78, Where Fun Comes First!" — visual hero tidak langsung muncul di setiap capture.
- Video: TIDAK ADA video/iframe.
- Loader: TIDAK ADA spinner/skeleton/loading state.
- Footer: "share"; "Terms of Use / Privacy Policy / Customer service / Cookie Settings"; "Copyright © Beacon Labs 78 Corp. All Rights Reserved."; "twitter", "discord", "telegram", "medium", "facebook", "DocBook", "Docs", "Family site".

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero wordmark/ilustrasi | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (pill nav) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Background-image cycle | animation 8s step-start infinite WU3jJG_changeBg ada di CSS | step-start | terverifikasi |
| 4 | Swiper preloader spin | animation 1s linear infinite swiper-preloader-spin ada di CSS | linear | terverifikasi |
| 5 | Tombol/hover | transition all .3s ada di CSS | tidak tercatat | terverifikasi |
| 6 | Ticker kripto live | nilai ticker berubah antar tampilan (terverifikasi observasi); interval tidak tercatat | tidak tercatat | terverifikasi |
| 7 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Gambar pending | 0 gambar ter-decode di atas, 9 di footer (terverifikasi observasi); hero visual tertunda saat reload | tidak tercatat | terverifikasi |
| 9 | Cookie dialog | dialog cookie persisten sejak load pertama (terverifikasi observasi); 2 "cookie" di HTML mentah | tidak tercatat | terverifikasi |
| 10 | Loader | 0 elemen loader/spinner di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header pill nav (HOME aktif).
- Tombol pill hijau "FUN COMES FIRST".
- Ticker kripto live (nilai statis observasi pertama + catatan live).
- Section HOW TO PLAY: 4 langkah bernomor (teks langkah tidak tercatat — panel catatan).
- Kartu game: 5 panel berlabel (judul terlihat; image-rendered di aslinya).
- Kartu news: panel catatan (judul tidak tercatat).
- Cookie dialog: kotak gelap kiri bawah, persisten.

## 9. SUBPAGE
- /pricing — 404 polos: "404" + "This page could not be found." (final URL /en/pricing). TIDAK ADA H1/H2/header/footer/cookie dialog.
- /about — 404 polos, identik (final URL /en/about).
- /blog — 404 polos, identik (final URL /en/blog).
- /contact — 404 polos, identik (final URL /en/contact).
- /careers — 404 polos, identik (final URL /en/careers).

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → visual gelap → ticker → HOW TO PLAY → games → news → exchanges → footer. Sub-halaman: semuanya 404 polos tanpa navigasi kembali.

## 12. YANG BELUM PASTI
- 0 <video> di HTML mentah; 0 "loader"; 2 "cookie"; 0 <h1> di HTML mentah (konsisten dengan observasi browser).
- Teks langkah 01–04 HOW TO PLAY tidak tercatat — dibangun sebagai panel catatan.
- Judul artikel news dan nama exchanges tidak tercatat — dibangun sebagai panel catatan.
- Ticker adalah data live; nilai di build adalah observasi pertama + catatan live.
- H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (6V/3B/1X); sel Durasi/Easing terisi: 9.
