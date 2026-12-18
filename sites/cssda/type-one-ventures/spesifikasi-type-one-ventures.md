# Spesifikasi — Clearway Plus (batch 253, #1265)

Situs: https://clearwayplus.example Observasi visual 30 Nov 2026; inspeksi terminal 30 Nov 2026 (OK).

## §1 Ringkasan
- Perusahaan modal ventura multi-tahap yang berinvestasi pada founder yang membangun teknologi, infrastruktur, dan sistem industri untuk masa depan antarplanet. Beranda: hero Bumi dari luar angkasa + H1 "Progressing Humanity Forward" + marquee area tesis + marquee logo portofolio (12 nama) + "From our Newsroom" (2 artikel) + footer.
- KELIMA sub-path adalah 404 Nuxt polos (H1 "404", H2 "Page not found: /…", "Back to homepage"). Menu hamburger: Vision, Team, Portfolio, Newsroom, Careers, Linkedin, Twitter, Instagram.
- Tidak ada harga, tidak ada testimoni, tidak ada alamat pos/telepon/email di footer. Header TIDAK persistently fixed di browser (terlihat saat load baru/reload, tidak terlihat saat di-scroll) — tetapi CSS mengukur position:fixed (lihat §12).

## §2 Struktur halaman
- `index.html` — beranda (header fixed + menu overlay + hero Bumi + H1 + marquee tesis + H2 invest + marquee portofolio + Newsroom + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Nuxt polos identik kecuali path di H2/judul tab (H1 "404" + H2 "Page not found: /pricing" dst. + "Back to homepage", latar putih polos, tanpa header/footer).
- Navigasi header (saat load baru): logo "T" bundar di kiri, teks tengah "Clearway Plus", ikon menu hamburger (dua garis horizontal) di kanan. Menu overlay menutupi hero + kontrol tutup X di kanan atas.

## §3 Homepage
- Teks hero: "Progressing Humanity Forward" dan "We are investing in an interplanetary future", dengan tombol bundar "SCROLL" di bawah.
- Semua heading, semuanya SEEN: H1 "Progressing Humanity Forward"; H2 "We are Visionaries & Explorers"; H2 "We invest in leaders who are reimagining human civilization."; H2 "From our Newsroom"; H3 "Abdo John Hajj Shares Frontier Summit Tokyo Takeaways Live on NYSE TV"; H3 "Opinion: The Moon: A Port, Not a Resort".
- Tautan: "Discover Our Vision", "Meet Our Team", "Discover Our Portfolio", "Newsroom".
- Area investasi (teks marquee, berulang): "Space Technologies", "Artificial Intelligence & Automation", "Robotics", "Future of Mobility", "Nanotechnology", "Human Longevity".
- Portofolio (12 nama unik, berulang di baris marquee): "Gravitics", "Orbit Fab", "Space Forge", "Radian Aerospace", "Emerge", "Coco Robotics", "RoboTire", "Plaid", "Moons", "Cosmic Shielding Corporation", "Esusu Financial", "Hubble Network".
- Hero: gambar besar Bumi dari luar angkasa dengan latar langit berbintang gelap dan busur orbit biru; logo portofolio sebagai gambar dalam dua baris scrolling.
- Footer: "Join us in shaping the future of humanity as we evolve into an interplanetary species."; tautan "Pitch us", "Invest with us", "Vision", "Team", "Portfolio", "Newsroom", "Careers", "Linkedin", "Twitter", "Instagram". Alamat pos, telepon, email — TIDAK ADA. Copyright: "© 2026 Clearway Plus".

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: masing-masing halaman 404 nyata — H1 "404", H2 "Page not found: /pricing" / "/about" / "/blog" / "/contact" / "/careers", tautan "Back to homepage", latar putih polos. Tidak ada konten pricing/about/blog/contact/careers. "Careers" juga tautan di footer dan menu beranda, tetapi /careers mengembalikan 404 yang sama.
- Judul tab: beranda "Clearway Plus"; /pricing "404 - Page not found: /pricing | Nuxt"; /about "404 - Page not found: /about | Nuxt"; /blog "404 - Page not found: /blog | Nuxt"; /contact "404 - Page not found: /contact | Nuxt"; /careers "404 - Page not found: /careers | Nuxt".

## §5 Media dan animasi — ringkasan
- Video: 0 yang terlihat di browser; 1 `<video>` di HTML mentah (class "VideoAutoplay-video", loop + muted, file mp4 Prismic). Iframe: 0. Gambar: 80 `<img>` di HTML mentah; browser melaporkan 1 gambar HTML ter-decode di viewport beranda dan 0 di halaman 404.
- Gerakan: tidak ada loader/splash — beranda langsung ter-render. Marquee: teks area tesis dan baris logo portofolio bergerak horizontal; urutan/posisi logo berbeda di antara screenshot scroll berturut-turut; interval/kecepatan tidak tercatat. Tidak ada carousel auto-advance. Tidak ada counter beranimasi. Scroll-triggered reveal: gambar Bumi membesar/menskala dan teks hero memudar saat di-scroll; bagian-bagian berikutnya fade/slide ke tampilan saat scroll (tidak di-timing).
- Kegagalan: tidak ada di beranda — tidak ada pita putih/hitam kosong, tidak ada gambar yang tidak pernah dimuat. Kelima sub-halaman adalah halaman putih polos hanya dengan teks "404" / "Page not found: /…" + "Back to homepage" — itu seluruh kontennya, bukan kegagalan pemuatan.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: tidak ada font-family di 4 file CSS (font tidak tercatat).
- Warna: #fcfcfc (7×), #010614 (5×), #e6e9f2 (2×).
- Ukuran teks: tidak ada font-size di CSS (tidak tercatat).

## §7 Animasi — ringkasan
- Keyframes: pulse, rotate (didefinisikan di CSS, tanpa durasi terpasang — tidak ada animation shorthand yang memakainya di 4 file CSS).
- Transisi: clip-path/transform .6s cubic-bezier(.165,.84,.44,1); clip-path/transform .6s cubic-bezier(.77,0,.175,1); fill .3s cubic-bezier(.25,.46,.45,.94); opacity .6s cubic-bezier(.55,.085,.68,.53); opacity .6s/.8s/1.2s cubic-bezier(.25,.46,.45,.94); transform .3s cubic-bezier(.25,.46,.45,.94); transform .3s cubic-bezier(.455,.03,.515,.955); transform .8s cubic-bezier(.165,.84,.44,1); opacity .8s cubic-bezier(.25,.46,.45,.94) (.App fade-in).
- Easing tersering: cubic-bezier(.25,.46,.45,.94) (6×), cubic-bezier(.77,0,.175,1) (4×), cubic-bezier(.165,.84,.44,1) (3×).
- Header: .Header position:fixed, top:0, width:100%, z-index:2000, mix-blend-mode:difference (terverifikasi di CSS).
- prefers-reduced-motion TIDAK ADA (0 penyebutan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (position:fixed, top:0, z-index:2000, terverifikasi di CSS; tidak terlihat saat di-scroll — disembunyikan JS, lihat §12) | tidak berlaku (header fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Marquee tesis + logo portofolio (bergerak horizontal, interval tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Scroll-triggered reveal (gambar Bumi membesar, teks hero memudar, bagian fade/slide saat scroll; opacity .8s–1,2s + transform .8s di CSS) | 0,8–1,2 detik (transition: opacity .8s / 1.2s cubic-bezier(.25,.46,.45,.94); transform .8s cubic-bezier(.165,.84,.44,1)) | cubic-bezier(.25,.46,.45,.94) / cubic-bezier(.165,.84,.44,1) | Terverifikasi |
| 4 | Menu overlay (opacity/visibility .6s, terverifikasi di CSS) | 0,6 detik (transition: opacity .6s cubic-bezier(.77,0,.175,1), visibility .6s cubic-bezier(.77,0,.175,1)) | cubic-bezier(.77,0,.175,1) | Terverifikasi |
| 5 | App fade-in (opacity .8s, terverifikasi di CSS) | 0,8 detik (transition: opacity .8s cubic-bezier(.25,.46,.45,.94)) | cubic-bezier(.25,.46,.45,.94) | Terverifikasi |
| 6 | Loader/splash (tidak ada loader — beranda langsung ter-render, terverifikasi di browser) | tidak berlaku (tidak ada loader, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | 1 `<video>` di HTML mentah (class VideoAutoplay-video, loop + muted, terverifikasi) | tidak berlaku (video loop muted, terverifikasi di HTML mentah) | tidak berlaku (tidak ada gerakan video yang di-timing) | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Keyframes pulse/rotate (ada di CSS, tanpa durasi terpasang) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS (TIDAK ADA — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 terlihat di browser; 1 `<video>` di HTML mentah (VideoAutoplay-video, loop + muted). Iframe: 0. Gambar: 80 `<img>` di HTML mentah.
- Video mentah dibangun sebagai panel berlabel (bukan `<video>`); gambar hero Bumi dibangun sebagai panel berlabel (tanpa `<img>`).

## §10 Testimoni
- Tidak ada testimoni yang terlihat di halaman mana pun.

## §11 Harga
- Tidak ada harga di mana pun.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — video: mentah 1 `<video>` (loop + muted) vs listing 0 video terlihat — build memakai panel berlabel; menunggu Moy.
- Header: CSS mengukur .Header position:fixed (top:0, z-index:2000), tetapi observasi browser menunjukkan header tidak terlihat di screenshot saat di-scroll ke bawah atau setelah Home (terlihat saat load baru/reload) — kemungkinan disembunyikan JS saat scroll (durasi tidak terukur). Build memakai header fixed per nilai terminal; menunggu Moy.
- Keyframes pulse/rotate ada di CSS tetapi tidak ada animation shorthand yang memakainya di 4 file CSS — durasi tidak tercatat.
- Load pertama dan reload: tampilan atas identik. Setelah Home dari bawah: konten hero sama, header tidak terlihat di screenshot itu.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearwayplus.example — dicek terminal 30 Nov 2026, homepage 132.526 byte, CSS 4 file, total 7.544 karakter (DefaultLayout.7f62aab6.css 6.114 + ObjectFit.fa74f660.css 333 + entry.79a85e6d.css 767 + gradient.d3b519da.css 326).
- Font: tidak ada font-family di CSS (tidak tercatat).
- Warna token: #fcfcfc, #010614, #e6e9f2.
- Durasi & easing: opacity .8s / 1.2s cubic-bezier(.25,.46,.45,.94); transform .8s cubic-bezier(.165,.84,.44,1); clip-path/transform .6s cubic-bezier(.165,.84,.44,1) dan cubic-bezier(.77,0,.175,1); opacity/visibility .6s cubic-bezier(.77,0,.175,1); transform .3s cubic-bezier(.25,.46,.45,.94) dan cubic-bezier(.455,.03,.515,.955); fill .3s cubic-bezier(.25,.46,.45,.94).
- Layout & mobile: .Header position:fixed, top:0, width:100%, z-index:2000, mix-blend-mode:difference; .App opacity:0 → 1 (transition opacity .8s).
- Yang BELUM TERAMATI: kecepatan/interval marquee; durasi keyframes pulse/rotate (ada, tanpa durasi terpasang); font dan font-size (tidak ada di CSS).
