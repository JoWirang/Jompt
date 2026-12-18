# Prompt Final — Clearway Plus (batch 253, #1265)

Replika satu situs: Clearway Plus, https://clearwayplus.example Bangun 6 halaman HTML statis (index, pricing, about, blog, contact, careers) + style.css + script.js dari spesifikasi di bawah. Semua copy diambil dari laporan observasi visual 30 Nov 2026. Jangan mengarang teks apa pun.

## Struktur
- index.html — beranda: header fixed (logo "T" bundar, "Clearway Plus" tengah, hamburger kanan) + menu overlay (Vision, Team, Portfolio, Newsroom, Careers, Linkedin, Twitter, Instagram + X), hero H1 "Progressing Humanity Forward" + "We are investing in an interplanetary future" + tombol bundar "SCROLL" + panel gambar Bumi (langit berbintang gelap, busur orbit biru) + panel video berlabel (VideoAutoplay, loop + muted), H2 "We are Visionaries & Explorers" + "Discover Our Vision" + marquee tesis ("Space Technologies", "Artificial Intelligence & Automation", "Robotics", "Future of Mobility", "Nanotechnology", "Human Longevity") + panel catatan, H2 "We invest in leaders who are reimagining human civilization." + "Meet Our Team" + "Discover Our Portfolio" + marquee portofolio (Gravitics, Orbit Fab, Space Forge, Radian Aerospace, Emerge, Coco Robotics, RoboTire, Plaid, Moons, Cosmic Shielding Corporation, Esusu Financial, Hubble Network) + panel catatan, H2 "From our Newsroom" + H3 "Abdo John Hajj Shares Frontier Summit Tokyo Takeaways Live on NYSE TV" + H3 "Opinion: The Moon: A Port, Not a Resort" + "Newsroom", footer "Join us in shaping the future of humanity as we evolve into an interplanetary species." + tautan ("Pitch us", "Invest with us", Vision, Team, Portfolio, Newsroom, Careers, Linkedin, Twitter, Instagram) + "© 2026 Clearway Plus" (TANPA alamat/tel/email).
- pricing.html, about.html, blog.html, contact.html, careers.html — halaman 404 Nuxt polos: H1 "404" + H2 "Page not found: /pricing" (dst. per path) + "Back to homepage", latar putih polos, tanpa header/footer. Judul tab: "404 - Page not found: /pricing | Nuxt" (dst.).

## Aturan
- JANGAN pernah mengarang teks testimoni/kutipan — tidak ada testimoni di situs ini.
- Header dibangun fixed per nilai terminal (position:fixed di CSS) — lihat catatan §12 tentang observasi browser.
- Marquee dibangun sebagai teks statis berulang + panel catatan (interval tidak tercatat).
- Build: 0 `<video>`, 0 `<img>`, 0 inline `<script>` (hanya `<script src="script.js">`). Video mentah = panel berlabel; gambar hero Bumi = panel berlabel.
- Marker `b253-base` tepat 1× di style.css.
- Tidak ada harga di situs ini; tidak ada literal "USD" di build.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearwayplus.example — dicek terminal 30 Nov 2026, homepage 132.526 byte, CSS 4 file, total 7.544 karakter (DefaultLayout.7f62aab6.css 6.114 + ObjectFit.fa74f660.css 333 + entry.79a85e6d.css 767 + gradient.d3b519da.css 326).
- Font: tidak ada font-family di CSS (tidak tercatat).
- Warna token: #fcfcfc, #010614, #e6e9f2.
- Durasi & easing: opacity .8s / 1.2s cubic-bezier(.25,.46,.45,.94); transform .8s cubic-bezier(.165,.84,.44,1); clip-path/transform .6s cubic-bezier(.165,.84,.44,1) dan cubic-bezier(.77,0,.175,1); opacity/visibility .6s cubic-bezier(.77,0,.175,1); transform .3s cubic-bezier(.25,.46,.45,.94) dan cubic-bezier(.455,.03,.515,.955); fill .3s cubic-bezier(.25,.46,.45,.94).
- Layout & mobile: .Header position:fixed, top:0, width:100%, z-index:2000, mix-blend-mode:difference; .App opacity:0 → 1 (transition opacity .8s).
- Yang BELUM TERAMATI: kecepatan/interval marquee; durasi keyframes pulse/rotate (ada, tanpa durasi terpasang); font dan font-size (tidak ada di CSS).
