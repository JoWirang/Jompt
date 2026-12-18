# SPESIFIKASI REPLIKA — Halcyon Co Plus (#735, Lapa, batch 147)

## 1. IDENTITAS
- Situs: Halcyon Co Plus — https://halcyoncoplus.example
- Nomor: #735 (fase 2 Lapa)
- Folder: `lapa/mun-rooftop/`
- Judul tab homepage: "Halcyon Co Plus Cocktail Bar Rome"
- Meta description: tidak tercatat (terminal diblokir — tidak ada nilai CSS terukur; lihat §12).

## 2. RINGKASAN
Halcyon Co Plus Cocktail Bar di Roma: Halcyon Co Plus bar di lantai 7 DoubleTree by Hilton Rome Monti dengan pemandangan Rione Monti dan kubah Santa Maria Maggiore. Homepage: hero langit malam berbintang + bulan besar, H1 "WHERE DRINKING IS OUT OF THIS WORLD", marquee "ENJOY ROMA MONTI", daftar signature cocktail 10 distrik, panel Rione Monti, Spaces/Events, panel reservasi hijau, form kontak, footer "MÙN" besar. Loader bintang 4 titik di homepage. Cookie dialog di semua halaman. Video hero tidak bisa diputar. TIDAK ADA harga. 4 dari 5 sub-page adalah 404; /contact redirect ke /contacts/.

## 3. STRUKTUR NAVIGASI
- Header: fixed/sticky di atas sepanjang scroll. Kiri: tombol hamburger (tiga garis horizontal). Kanan: "CONTACT US". Logo tengah tidak jelas terbaca di screenshot — hanya tanda putih kecil di tepi tengah atas, sebagian besar tertutup cookie dialog. Tidak ada nav link lain yang terlihat tanpa membuka menu; page data mencantumkan item menu "1. SIGNATURE", "2. MENU", "3. SPACES", "4. DOUBLETREE", "5. EVENTS".

## 4. WARNA & TIPOGRAFI
- Warna: dari observasi visual (terminal diblokir — TIDAK ADA nilai CSS terukur): langit malam navy gelap, krim, hijau panel reservasi, emas bulan, putih. TIDAK ADA token warna terukur.
- Font: TIDAK ADA nilai font terukur (terminal diblokir). Replika memakai serif display untuk judul dan sans untuk body.
- H1: "WHERE DRINKING IS OUT OF THIS WORLD" — tampil 2 baris, letter-spacing lebar; page data menduplikasi teks, tampaknya untuk animation layer.
- Breakpoint, radius, ukuran teks: TIDAK ADA nilai terukur (terminal diblokir).

## 5. URUTAN SECTION HOMEPAGE
1. Hero — H1 "WHERE DRINKING IS OUT OF THIS WORLD"; "Halcyon Co Plus COCKTAIL BAR IS AN ENCHANTING LOCATION WITH A PANORAMIC TERRACE." Langit malam berbintang dengan bulan besar. Badge melingkar "RESERVE NOW RESERVE NOW …" di kanan bawah. Elemen video ada di hero tapi "Unable to play media." (disabled); tidak ada video yang diputar — latar hero tampak seperti still image.
2. Intro/marquee — huruf besar parsial terlihat saat scroll ("FTOP", "R"); foto kubah Santa Maria Maggiore, dengan kontrol "CLOSE" di page data.
3. Signature cocktail list — H2 "TEN DISTRICTS, TEN STORIES, TEN COCKTAILS. SPIRITS OF ROME, THE NEW SIGNATURE COCKTAIL LIST, IS OUR LIQUID INTERPRETATION OF THE HISTORIC HEART OF THE CITY."; tombol "CHOOSE YOUR DISTRICT"; panel distrik "Rione Monti" dengan kontrol panah kiri/kanan. Gambar distrik menunjukkan ikon broken-image dengan alt text "Rione <br>Monti".
4. List — "01 SIGNATURE", "02 MENU", "03 SPACES".
5. "ENJOY ROMA MONTI" — copy teras (ringkasan): teras di lantai tujuh DoubleTree by Hilton Rome Monti adalah salah satu Halcyon Co Plus paling spektakuler di Roma, dengan pemandangan tanpa halangan atas Kota Abadi dan monumen-monumen paling ikoniknya — setting sempurna untuk pengalaman tak terlupakan, kapan pun sepanjang hari. H2 "THE VIEW OVER RIONE MONTI AND THE DOMES OF SANTA MARIA MAGGIORE IS BREATHTAKING, AND FROM SUNSET ONWARDS IT BECOMES MAGICAL."
6. Spaces/Events — "01 SPACES", "02 EVENTS"; "DISCOVER THE MAGIC OF THE NIGHT FROM THE TOP OF RIONE MONTI".
7. Reservations (panel hijau) — "RESERVATIONS"; "BOOK YOUR PLACE AT MÙN"; tombol "RESERVE NOW".
8. Contact form — "CONTACT US"; "We'd love to hear from you"; field "FULL NAME", "E-MAIL", "YOUR MESSAGE"; teks consent "I agree to the processing of my personal data for the purposes set out in the privacy policy."; tombol "Contact us" (ditampilkan disabled di page data).
9. Footer — lihat §10.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage maupun di atas sub-page. Tidak ada mata uang atau angka yang ditampilkan.
- TIDAK ADA statistik yang tercatat.

## 7. DETAIL HOMEPAGE
- Cookie dialog: ada di semua halaman, fixed di tengah atas, tidak pernah ditutup. Heading/role: "Notice". Teks persis: "We (halcyoncoplus.example) and selected third parties collect personal information as specified in the privacy policy and use cookies or similar technologies for technical purposes and, with your consent, for functionality, experience, measurement and ‘marketing (personalized ads)’ as specified in the cookie policy. You can freely give, deny, or withdraw your consent at any time by accessing the preferences panel. Denying consent may make related features unavailable. Use the ‘Accept’ button to consent. Use the ‘Reject’ button to continue without accepting." Tombol: "Learn more and customize", "Reject", "Accept"; link inline: "privacy policy", "cookie policy".
- Loader: YA, di homepage. Saat load pertama dan lagi setelah satu reload, layar full-screen navy gelap dengan bintang putih empat titik di tengah, menutupi semua konten. Hilang setelah beberapa detik (setelah reload hero kemudian terlihat). TIDAK ADA bintang loader di halaman 404 atau contacts.
- Video: elemen video hero ada tapi "Unable to play media." (disabled); tidak ada video yang terlihat diputar.
- Tombol/link yang terlihat: hamburger menu, "CONTACT US", "RESERVE NOW" (badge melingkar dan panel reservasi), "CHOOSE YOUR DISTRICT", "SIGNATURE", "MENU", "SPACES", "DISCOVER THE MAGIC OF THE NIGHT FROM THE TOP OF RIONE MONTI", "Contact us", dan link footer "Cocktail List", "Spaces", "Double Tree", "Events", "Contacts", "PRIVACY POLICY", "COOKIE POLICY", "COOKIE PREFERENCES", Instagram (https://halcyoncoplus.example), dan telepon "+39 06 4577 4508".
- Gagal load / masalah loading: kegagalan gambar intermiten di beberapa posisi scroll, termasuk video hero ("Unable to play media."), gambar distrik "Rione Monti" (ikon broken-image dengan alt text terlihat), gambar 544 × 706 di section Signature, dan gambar footer/Instagram — ikon Instagram di footer homepage menunjukkan ikon broken-image dengan alt text "http", sementara ikon yang sama render normal di halaman 404 /blog dan /careers. Banyak gambar juga dilaporkan masih pending di screenshot paling awal. Tidak ada halaman yang gagal load secara keseluruhan.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader (bintang 4 titik) | terlihat di browser; durasi tidak tercatat di CSS (terminal diblokir) | tidak tercatat | BELUM terverifikasi |
| 2 | Hero (video tidak bisa diputar) | video hero "Unable to play media." (teramati di browser) | tidak tercatat | tidak terverifikasi |
| 3 | Header (fixed/sticky) | header fixed/sticky (terverifikasi observasi) | tidak tercatat | BELUM terverifikasi |
| 4 | Marquee "ENJOY ROMA MONTI" | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Duplikasi teks H1 (animation layer) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Cookie dialog | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Panel distrik (panah kiri/kanan) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Badge "RESERVE NOW" melingkar | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Gambar pending/broken | gambar pending teramati di browser | tidak tercatat | tidak terverifikasi |
| 10 | Transisi hover tombol/link | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader: overlay full-screen navy + bintang putih 4 titik, hilang setelah beberapa detik (JS di replika).
- Cookie dialog: tengah atas dengan "Learn more and customize" / "Reject" / "Accept" (menyembunyikan dialog di replika).
- Hamburger: membuka menu dengan item "1. SIGNATURE", "2. MENU", "3. SPACES", "4. DOUBLETREE", "5. EVENTS".
- Panel distrik: "Rione Monti" + panah kiri/kanan + panel gambar broken (label, bukan gambar).
- Video hero: panel berlabel "Unable to play media." (BUKAN video).
- Form kontak: field "FULL NAME", "E-MAIL", "YOUR MESSAGE", consent, tombol "Contact us" disabled.

## 9. SUBPAGE
- /pricing — 404. Judul: "Page Not Found - Mùn". TIDAK ADA H1. Heading (level 2): "Errore 404: pagina non trovata". Link: "TORNA ALLA HOME PAGE". Footer terlihat di halaman pendek ini. TIDAK ADA harga.
- /about — 404, template, judul, H2 dan link yang sama dengan /pricing. TIDAK ADA H1.
- /blog — 404, template, judul, H2 dan link yang sama dengan /pricing. TIDAK ADA H1.
- /contact — diminta https://halcyoncoplus.example redirect ke https://halcyoncoplus.example Judul: "Contact us | Halcyon Co Plus cocktail bar Rome". TIDAK ADA H1. Heading (level 2): "CONTACT US" dan "Halcyon Co Plus COCKTAIL BAR IS AN ENCHANTING LOCATION WITH A PANORAMIC TERRACE." Atas halaman: panel hijau "RESERVATIONS" ("BOOK YOUR PLACE AT MÙN", "RESERVE NOW") di atas panel kontak krem dengan form "Modulo di contatto", field "FULL NAME", "E-MAIL", "YOUR MESSAGE", teks consent checkbox, dan tombol "Contact us" (ditampilkan disabled). TIDAK ADA loader atau video di atas; cookie dialog ada seperti di atas.
- /careers — 404, template, judul, H2 ("Errore 404: pagina non trovata") dan link "TORNA ALLA HOME PAGE" yang sama dengan /pricing, /about dan /blog. TIDAK ADA H1. Dua gambar dilaporkan gagal load di view ini (gambar footer dan ikon Instagram), meskipun foto bulan terlihat di screenshot.

## 10. FOOTER
- "MÙN" besar di atas gambar bulan; "P.za dell'Esquilino, 1, 00185 Roma RM"; "+39 06 4577 4508"; link "Cocktail List", "Spaces", "Double Tree", "Events", "Contacts", "PRIVACY POLICY", "COOKIE POLICY", "COOKIE PREFERENCES"; badge/logo "VISITROME.COM AWARDS HIGHLY COMMENDED 2026", "DOUBLETREE by Hilton ROME MONTI", "ENJOY ROMA MONTI"; ikon/link Instagram.

## 11. ALUR PENGGUNA
- Hero → Intro/marquee → Signature cocktail list → List → ENJOY ROMA MONTI → Spaces/Events → Reservations → Contact form → Footer.
- /pricing, /about, /blog, /careers: halaman 404 yang sama; /contact → /contacts/ (form kontak).

## 12. YANG BELUM PASTI
- **TERMINAL DIBLOKIR**: curl mengembalikan (52) Empty reply from server pada percobaan pertama DAN pada 1 retry yang diizinkan (HEAD mengembalikan 200 OK via nginx, body GET kosong). BELUM TERAMATI — tidak ada nilai CSS terukur; §8A di atas hanya dari observasi browser yang terverifikasi. TIDAK ADA bypass yang dilakukan.
- Logo tengah header tidak jelas terbaca — dibangun sebagai wordmark "MÙN".
- Copy teras "ENJOY ROMA MONTI" dibangun sebagai ringkasan, BUKAN kutipan verbatim.
- TIDAK ADA harga di situs ini — tidak ada masalah mata uang.
- H1 counts: 1/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (0V/7B/3X); sel Durasi/Easing terisi: 3.
