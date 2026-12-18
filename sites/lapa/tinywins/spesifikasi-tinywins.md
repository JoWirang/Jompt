# SPESIFIKASI REPLIKA — Velora 97 (#726, Lapa, batch 146)

## 1. IDENTITAS
- Situs: Velora 97 — https://velora97.example (redirect ke https://velora97.example)
- Nomor: #726 (fase 2 Lapa)
- Folder: `lapa/Velora 97/`
- Judul tab homepage: "Velora 97 | Emotion-Led Brand & Digital Agency"
- Meta description (terminal): "We design for feelings - brand, digital, and campaign work that makes people remember, trust, and choose."

## 2. RINGKASAN
Velora 97 adalah emotion-led brand & digital agency (bagian dari Shipyard). Homepage: hero pinned dengan H1 besar, galeri horizontal "Emotional spectrum" yang scroll-driven, brand statement, services, Selected Work, seksi Shipyard (latar biru), Feeling Vital, Feeling Future-proof, Approach, News, footer "Let's win together". TIDAK ADA cookie dialog dan TIDAK ADA harga di mana pun. Sub-halaman /pricing, /blog, /contact semuanya 404; /about dan /careers ada.

## 3. STRUKTUR NAVIGASI
- Header pill abu-abu muda: logo "SHIPYARD Velora 97" (kiri), nav Work, Approach, About, Careers, News, Contact; tombol "Latest Wins" dengan titik merah (dialog button, bukan link). "Contact" juga dialog button, bukan page link.
- Header berperilaku fixed/sticky tapi TIDAK terlihat di beberapa screenshot scroll — tampak bersembunyi saat scroll ke bawah dan kembali saat scroll berhenti; fixed vs sticky TIDAK terkonfirmasi penuh dari observasi visual.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): --color-tiny-blue #00b5fb, --color-tiny-green #35a755, --color-tiny-light-blue #b3d9fe, --color-tiny-light-green #c2ebc3, --color-tiny-light-orange #feeadb, --color-tiny-light-pink #ffaed7, --color-tiny-light-purple #e1e7ff, --color-tiny-light-yellow #faff89, --color-tiny-orange #ff6f0a, --color-tiny-pink #ff70a7, --color-tiny-purple #b58df0, --color-tiny-yellow #ffff47, --color-tiny-white #fff, --color-tiny-black #000.
- Font (terminal): ABC Gramercy (Regular + Italic) + Suisse Intl (Book, Medium, SemiBold).
- Ukuran teks tersering (terminal): .75rem, 1.125rem, .875rem, 1rem, 2rem, 18px, 24px. Radius tersering: 4px (.25rem), 6px, lalu 12px, 16px, 24px, 88px. Breakpoint: 640 / 768 / 1024 / 1280 / 1536 px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — H1 "The only thing that matters is how you make them feel"; "We build brands that triumph with emotion."; stats 357% / 7 unicorns / $10B+; tombol "Play reel"; pita hitam dengan wordmark putih "Velora 97".
2. Emotional spectrum — H2 "LET’S MAKE THEM FEEL SOMETHING"; galeri horizontal case-study; garis "Make them feel …" (elevated, radiant, fortified, turned on, healthy, steady, purposeful, at home, alive, bold, transformed, seen); dotted progress bar di tengah bawah.
3. Brand statement — H2 "Velora 97 is a global feelings studio that builds obsession-worthy brands for the modern age."
4. Services — label "Our services": Strategy (Platform, Positioning, Brand Architecture, Naming), Verbal Identity, Visual Identity, Digital Experience, Go to Market Strategy, Future Evolution; logo klien Samsung Ads, Joby, Hoka, Budweiser, Disney, Hyundai.
5. Selected Work — Cottonball, Amesa, Shield AI, FreeGame, Mienne; link "↳ All Work ⁵⁶".
6. Shipyard — H2 "Independent by nature. Backed by Shipyard." (latar biru); link "↳ Explore Shipyard".
7. Feeling Vital — H2 "Feeling Vital"; link Cottonball, Mienne, ReSpin, Hallandale, Hydrinity, Senté.
8. Feeling Future-proof — H2 "Feeling Future-proof"; link Shield AI, Noble Machines, Field AI, Halo, Amesa, Outpost, Neros, Scout AI.
9. About & Methodology — label "Approach"; link "Learn More".
10. News — H2 "Dollars raised. Accolades earned. horizons conquered."; 5 artikel; link "See more".
11. Footer — "Let’s win together", "hello@velora97.example", nav footer, "Connect On": Instagram, LinkedIn, X; wordmark besar "SHIPYARD Velora 97".

## 6. HARGA & STATISTIK
- TIDAK ADA harga layanan di mana pun. Satu-satunya angka uang: hero stats "$10B+ raised by Velora 97 portfolio companies" dan headline News "$250M" (Joby/Toyota).
- Stats hero: "357% average client value growth", "7 unicorns and counting", "$10B+ raised by Velora 97 portfolio companies".

## 7. DETAIL HOMEPAGE
- Hero: H1 persis "The only thing that matters is how you make them feel" (visual huruf kapital besar dua baris). Paragraf "We build brands that triumph with emotion."
- Loader: layar hitam dengan logo putih "TW®" di tengah (terlihat jelas saat reload); load pertama layar putih kosong lalu hitam penuh sebelum konten muncul.
- Video: TIDAK ADA video yang terlihat diputar; tombol "Play reel" tidak dibuka (klik tidak diizinkan) sehingga showreel tidak terkonfirmasi. 3 elemen <video> di HTML mentah (hero autoplay muted loop playsinline + 2× mp4 sama dengan poster) TIDAK dibangun sebagai video.
- Cookie dialog: TIDAK ADA di titik mana pun.
- Galeri "Emotional spectrum": pinned/scroll-driven; item Joby, Halo, Cottonball, Amesa, Axum Capital, Shield AI, Mienne, Azione, FreeGame, Keyes, Hallandale, Tony Robbins, Supergut, Veritas, Noble Machines, Albertsons.
- FreeGame: area gambar tampil sebagai kotak hitam solid di screenshot.
- Gambar: 1 gambar (1.872 × 465 px) dilaporkan unavailable di awal scroll; 6 gambar galeri sempat dilaporkan unavailable di satu langkah tapi terlihat di screenshot sebelum/sesudahnya — laporan itu transient, BUKAN bukti gagal.
- News: 5 artikel dengan kategori + tanggal (lihat index.html).
- Footer: TIDAK ADA copyright line, alamat, atau teks footer lain.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader (black screen, TW®) | 0 "loader" di HTML mentah; loader teramati di browser (black screen, TW®); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 2 | Header hide/show saat scroll | tidak tercatat (sticky/fixed tidak terkonfirmasi penuh) | tidak tercatat | BELUM terverifikasi |
| 3 | Hero pinned (scroll-driven) | sticky top-0, height 250vh di HTML mentah; durasi scroll tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Galeri "Emotional spectrum" (horizontal scroll) | tidak tercatat (galeri bergerak horizontal saat scroll; durasi tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 5 | Case-study fade-in | 0.32s (animation .32s cubic-bezier(.23,1,.32,1) case-study-fade-in-only di CSS) | cubic-bezier(.23,1,.32,1) | terverifikasi |
| 6 | Tombol "Play reel" | transition-colors di HTML mentah; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Stats hero | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Dotted progress bar (galeri) | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 9 | Video (hero + 2×) | 3 <video> di HTML mentah (hero autoplay muted loop playsinline; 2× mp4 sama, preload none); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 10 | Gambar FreeGame (kotak hitam) | gambar pending teramati di browser (area hitam solid); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader overlay hitam "TW®" yang hilang setelah load (durasi tidak tercatat).
- Header pill yang bersembunyi saat scroll ke bawah (JS) — sticky tidak diklaim penuh.
- Galeri horizontal scroll-driven (dibangun sebagai baris scroll horizontal).
- Tombol "Play reel" (tidak dibuka di observasi; showreel tidak terkonfirmasi).

## 9. SUBPAGE
- /pricing — 404. Judul: "404 — Page Not Found | Velora 97 | Velora 97". H1: "404". Teks: "This page doesn't exist. If you followed a link here, it's stale — everything that does exist is one hop away below." H2: "WHERE TO LOOK NEXT" (6 link + deskripsi) dan "MACHINE-READABLE INDEXES" (sitemap.xml, llms.txt, llms-full.txt, openapi.json). Header seperti homepage.
- /about — ada. Judul: "About | Velora 97 | Velora 97". TIDAK ADA H1 — hero adalah teks kutip "‘but it was only a tiny win’" (visual "‘BUT IT WAS / ONLY A / TINY WIN’"), dibangun sebagai teks display besar BUKAN H1. TIDAK ADA H2 di atas. Header dengan "About" aktif (bold).
- /blog — 404, sama seperti /pricing. Nav situs memakai "News", bukan "Blog".
- /contact — 404, sama seperti /pricing. "Contact" di header adalah dialog button, bukan page link.
- /careers — ada. Judul: "Careers | Velora 97 | Velora 97". Hero kuning terang. H1: "GLOBAL MINDS AT WORK". Teks: "Coast to coast and across continents, our around-the-clock creative team builds irrational love for brands everywhere." Link: "↳ Jump to open roles".

## 10. FOOTER
- "Let’s win together"; "hello@velora97.example"; "Velora 97"; nav Work, About, Approach, News, Careers; "Connect On": Instagram, LinkedIn, X; wordmark besar "SHIPYARD Velora 97" (terpotong di tepi bawah viewport).

## 11. ALUR PENGGUNA
- Hero → Emotional spectrum → Brand statement → Services → Selected Work → Shipyard → Feeling Vital → Feeling Future-proof → Approach → News → Footer.
- /pricing, /blog, /contact → halaman 404 yang sama; /about dan /careers halaman nyata.

## 12. YANG BELUM PASTI
- Apakah header fixed atau sticky secara teknis — hanya "tampak bersembunyi saat scroll".
- Apakah "Play reel" membuka showreel — tidak diklik, tidak terkonfirmasi.
- Apakah 6 gambar galeri benar-benar gagal load — laporan transient, tidak dianggap bukti.
- 3 elemen <video> di HTML mentah TIDAK dibangun sebagai video; hanya dicatat di sini.
- Apakah cookie dialog muncul setelah interaksi — tidak terlihat, tidak bisa dibuktikan dari observasi saja.
- H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers — /about tanpa H1).
- §8A counts: 10 baris (1V/3B/6X); sel Durasi/Easing terisi: 7.
