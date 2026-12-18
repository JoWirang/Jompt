# Spesifikasi — Velora 15 (velora15.example)

- Situs: https://velora15.example → https://velora15.example
- Batch: 194 (#968)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: OK — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 1 — "SPACES TO GATHER"
- pricing.html: 1 — "SORRY, WE COULDN'T FIND THIS PAGE."
- about.html: 1 — "SORRY, WE COULDN'T FIND THIS PAGE."
- blog.html: 1 — "BLOG"
- contact.html: 1 — "SORRY, WE COULDN'T FIND THIS PAGE."
- careers.html: 1 — "PEOPLE"

## Video per halaman (teramati di browser)
- Semua halaman: 0 video; tidak ada video yang diputar.

## Iframe per halaman (teramati di browser)
- Semua halaman: 1 iframe di page listing (widget aksesibilitas/chat).

## Gambar per halaman (teramati di browser)
- Homepage: saat first load gambar hero besar masih pending dan hero tampak sebagai blank beige solid, dan keempat gambar "Discover by Solution" tampil sebagai area putih kosong (8 gambar pending pada posisi scroll itu). Setelah scroll, gambar Planning Ideas ter-decode. Setelah satu reload, gambar hero ter-decode dan menampilkan teras outdoor dengan sofa, kursi, dan meja. Tidak ada gambar yang dilaporkan tidak tersedia (0 unavailable di setiap cek).
- /blog: 2 gambar decoded, 1 pending (1033 × 775 di atas); gambar postingan pertama hanya terlihat sebagian.
- /careers: 2 gambar decoded, 0 pending, 0 unavailable, tetapi area hero atas tampak sebagai blank abu-abu solid di screenshot, di balik panel cookie yang diredupkan.
- /pricing, /about, /contact: tidak ada data gambar di atas yang dicatat selain panel cookie yang menutupi bagian tengah.

## Inspeksi Terminal — Nilai CSS Terukur
- Sumber: https://velora15.example — dicek terminal 28 Nov 2026, homepage 341.690 byte, CSS 7 file (calendar.css 6.316, faq.css 2.061, styles-m.css 653.109, custom.css 2.667, splide-core.min.css 1.964, styles-l.css 212.510, print.css 1.199), total 879.830 karakter.
- Jumlah mentah: 0 `<video>`, 79 `<img>`, 2 `<h1>` ("Spaces to gather", "Popup"), 3 `<iframe>`.
- Literal "USD" 0× di HTML mentah.
- Font: **Futura LT** (Futura LT, Helvetica, Arial, sans-serif); **Helvetica Neue** (Helvetica Neue, Helvetica, Arial, sans-serif); **Open Sans**.
- Durasi & easing (terukur di CSS): animasi animate-rotate 800ms linear infinite; loading 1s infinite linear; splide-loading 1s linear infinite; transition tersering all .3s ease / .3s (banyak bentuk: all .3s, all .3s ease, all ease .3s, all 300ms ease, all ease-out 300ms); transition lain .2s ease, .15s linear (opacity), .4s, .5s, 240ms, 500ms; easing tersering ease-out (108×), lalu ease (106×), ease-in-out (8×), ease-in (1×).
- Layout & mobile: breakpoint max-width 1025px / 1024px / 768px / 767px, min-width 1025px / 769px / 768px; radius tersering 40px (112×), lalu 24px (35×); font-size tersering 14px (242×), lalu 24px, 16px; prefers-reduced-motion tidak ada.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## Halaman utama
- Redirect: velora15.example → velora15.example Tab title: "The project of living | Velora 15". Reload 1×; scroll ~0,7 layar sampai bawah.
- H1: "SPACES TO GATHER". Copy pendek: "Spaces to gather." Paragraf hero DIRINGKAS: tentang furnitur Velora 15 untuk ruang hidup/kerja.
- H2, sesuai urutan scroll: "DISCOVER BY SOLUTION" (dengan "Home", "Work", "Hospitality", "Community" sebagai linked level-2 heading); "THE ROOF IS THE SPACE IN BETWEEN" / "THE ROOF IS MY ROOF."; "PLANNING IDEAS"; "PROJECTS"; "STORIES". Footer H5: "Stay Updated", "Need Information?". Tidak ada heading kosong; tidak ada structure-only heading tanpa teks terlihat.
- Copy pendek: "Spaces to gather."; "Discover by Solution"; "THE ROOF IS THE SPACE IN BETWEEN"; "PLANNING IDEAS"; "PROJECTS"; "STORIES"; "Stay Updated"; "Need Information?"; "Information about products, events, stores and news await you!"; "Fill out the form to receive information on product availability and prices." Paragraf hero, The Roof, Projects, dan Stories DIRINGKAS.
- Planning Ideas (tanpa harga di mana pun di halaman): "Aperto", "The Roof", "Velora 15 Spaces". Projects: "A workplace designed for the future of work.", "The Roof is the space in between", "Living and working at the top.", "A world to discover, in every detail." Stories: "From idea to material: the birth of Catifa Carta", "The history of Catifa: a living icon", "People: who designs the Velora 15 world", "An oasis of calm and nature in the heart of the city". Tidak ada harga. Tidak ada testimoni.
- Panel cookie "Notice" di tengah SETIAP halaman, muncul setelah jeda singkat / di tengah scroll homepage, meredupkan seluruh halaman. Teks panel diringkas di build (tiga paragraf: pengumpulan data pribadi oleh velora15.example dan 21 pihak ketiga, hak memberi/menolak/menarik persetujuan, dan instruksi tombol "Accept all"/"Reject all"/tutup). Tombol: "Learn more", "Reject all", "Accept all", "Close this notice" (×). Toggle: "Necessary" on (disabled), "Functionality" off, "Experience" off, "Measurement" off, "Marketing" off, "Sale of my personal information" on, "Sharing of my personal information" on, "Processing of my personal information for targeted advertising" on. Panel tidak ditutup; panel memblokir tampilan tengah di setiap halaman, tetapi scroll di belakangnya tetap berjalan sehingga bawah/footer bisa dicapai; bagian tengah Stories/footer dan bagian tengah atas setiap sub-halaman tidak bisa dilihat secara visual selama panel ada — heading dan copy yang tertutup dibaca dari page listing.
- Footer: tidak ada alamat email. Alamat dan telepon: "© 2011-2026 Velora 15 USA Inc. — All rights reserved — 476 Broadway, Suite 2F New York 10013 United States — T +1 (212) 647 8900". Tautan footer: "Who We Are", "Sustainability", "Find us", "People", "Privacy Policy", "Cookie Policy", "Terms & Conditions", "Contact us" (yang terakhir dibaca dari page listing, tidak terlihat visual di halaman 404).
- Tidak ada gerakan/animasi yang teramati; tidak ada durasi yang diukur.

## Sub-halaman
- /pricing, /about, /contact: SEMUA 404 yang sama (final URL /us_EN/pricing, /us_EN/about, /us_EN/contact; tab title "404 Not Found"). H1: "SORRY, WE COULDN'T FIND THIS PAGE." Tanpa H2/H3. Copy: "Back to Homepage". Video 0; iframe 1. Bagian tengah tertutup panel cookie Notice.
- /blog: final URL /us_EN/blog.html, tab title "Blog". H1: "BLOG". Tanpa H2/H3 di atas; postingan berupa tautan, bukan heading. Postingan teratas: "THE ROOF IS THE SPACE IN BETWEEN — Projects", "THE ROOF IS THE SPACE IN BETWEEN — Projects, Product" (Italia: "Il Roof è lo spazio in between"), "A WORKPLACE DESIGNED FOR THE FUTURE OF WORK.", "CATIFA CARTA, THE WORLD'S FIRST 100% CIRCULAR CHAIR" (Italia: "Catifa Carta, la prima sedia 100% circolare al mondo"), "THE HISTORY OF CATIFA: A LIVING ICON", "STOCKHOLM FURNITURE FAIR 2026". Tidak ada harga/testimoni. Video 0; iframe 1. Panel cookie Notice menutupi bagian tengah tampilan atas.
- /careers: final URL /us_EN/careers, tab title "Velora 15 People | Velora 15" (satu-satunya dari kelima sub-halaman yang tidak menambah redirect locale di luar /us_EN/ dan tidak 404). H1: "PEOPLE"; H2: "Open Positions", "PEOPLE AT THE CENTER", "PEOPLE CENTRICITY", "CULTURE", "EVOLUTION OF THE CORPORATE ORGANIZATION", "Velora 15 FLOW", "TRAINING AND GROWTH", "SLOW MOBILITY PROJECT". Copy pendek: "Want to be part of a team that strives to make a difference?"; "Join us in designing the world we live in." Paragraf pengantar DIRINGKAS: Velora 15 adalah perusahaan milik keluarga yang dijalankan secara independen, dengan manusia di pusat budayanya. Tidak ada judul lowongan, gaji, harga, atau testimoni yang terlihat di atas. Video 0; iframe 1. Tidak ada gerakan/animasi yang teramati.

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video browser; 0 `<video>` di HTML mentah) | 0 video teramati di browser; 0 `<video>` di HTML mentah | tidak tercatat | Terverifikasi |
| 2 | Gambar (79 `<img>` di HTML mentah) | 79 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (2 `<h1>` di HTML mentah) | 2 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (3 `<iframe>` mentah; 1 iframe widget browser) | 3 `<iframe>` di HTML mentah; 1 iframe widget (teramati) | tidak tercatat | Terverifikasi |
| 5 | Panel cookie Notice di tengah | tidak tercatat (panel Notice di tengah, halaman diredupkan, teramati) | tidak tercatat | Terverifikasi |
| 6 | Hero pending lalu decoded | tidak tercatat (hero pending lalu decoded, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi splide-loading (CSS) | 1 detik linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Animasi animate-rotate (CSS) | 800ms linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,3 detik (terukur di CSS, transition tersering) | ease-out (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.

## §12 Catatan lain
- Raw-vs-browser (menunggu Moy): 0 `<video>` mentah vs 0 video browser; 79 `<img>` mentah vs gambar hero/Discover pending lalu decoded di browser; 2 `<h1>` mentah ("Spaces to gather", "Popup") vs 1 H1 browser ("SPACES TO GATHER" — "Popup" adalah H1 kedua di HTML mentah yang tidak teramati di browser; build mengikuti browser); 3 `<iframe>` mentah vs 1 iframe widget di browser.
- Panel cookie Notice menutupi bagian tengah semua halaman — konten yang tertutup dibaca dari page listing, bukan dilihat visual.
- Teks panel Notice diringkas di build, bukan dikutip penuh.
- Literal "USD" 0× di HTML mentah.
