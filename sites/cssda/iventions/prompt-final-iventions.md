# Prompt Final — Bramble Labs Prime (batch 253, #1261)

Replika satu situs: Bramble Labs Prime, https://bramblelabsprime.example Bangun 6 halaman HTML statis (index, pricing, about, blog, contact, careers) + style.css + script.js dari spesifikasi di bawah. Semua copy diambil dari laporan observasi visual 30 Nov 2026. Jangan mengarang teks apa pun.

## Struktur
- index.html — beranda: header fixed ("MENU" lime kiri atas, "Bramble Labs Prime" tengah, "GOT A PROJECT?" lime kanan atas) + overlay menu diagonal lime ("About", "Events", "Exhibits", "Congresses", "Sports", "Projects", "Insights", "Contact", "CLOSE", H6 "Have an event in mind?" / "Got a big vision? or a big idea?"), hero H1 "Step into the Spotlight" + kartu lime "Where experiences take center stage" + panel video showreel ("Showreel" / "MUTE" / play-pause, diputar muted), H2 "We craft world-class spaces & events that create memories, initiate conversations and elevate ambitions.", H3 "Highlight projects" + H3 "UEFA Champions League Final 2026: Budapest. Nine spaces. One night to remember." + "Budapest" + "10,498 VIP guests. 9 distinct hospitality spaces. One city, one concept, one night that delivered it all." + tombol "NEXT" / "PREVIOUS" + caption "Master Makers" + panel catatan, H2 "Designed to be remembered. We build experiences that audiences feel, not just attend." + logo klien (Qualimetrix, SGS, NL, UEFA, Turkish Airlines, Pfizer, FedEx, Adidas, Euroleague, Ribbon Communications, Centrient, Corden Pharma, Radisys, YPO, Menzies, Adevinta, European Commission, ISE, Fiat, VEEAM), H4 "Events" / "Exhibits" / "Congresses" / "Sports", H2 "We've produced events in Europe's most iconic cities." + daftar kota + "Western Europe" / "Eastern Europe" / "Middle East & Asia", H3 "Bringing together audiences, cultures and ideas. Boundless reach. Seamless delivery. We bring the spotlight anywhere you need it.", H3 "Quote" / "Contact", footer H2 "Step into the Spotlight" + H3 "EXPLORE" / "CONNECT" + alamat Barcelona + London + tel + "COPYRIGHT © Bramble Labs Prime 2026" + badge "Great Place To Work. Certified AGO 2024-AGO 2025 SPAIN" + "CSSDA WOTM".
- pricing.html, blog.html, careers.html — halaman 404 identik: H1 "404" + H2 "This page could not be found." + header fixed + footer hitam. Judul tab ketiganya: "Bramble Labs Prime Event Architects - International Event Agency based in Barcelona".
- about.html — "SINCE 2010" + wordmark "IVE NTIONS" + panel video showreel + H1 "The global event agency behind powerful brand moments and events" + H3 "Beyond flawless execution, it's our mindset that makes the difference. As a global event agency, we" + panel catatan, H2 "What we're made of" + H5 "1" / "2" / "3", H2 "Our secret? The people" + kontrol "SHOW FACT" / "HIDE FACT" + grid tim 37 H6 + panel catatan peran, H2 "Join our team" + H3 "Apply here" + strip statistik listing-only ("270+ Projects Delivered", "90% Loyal Clients", "22 Team Nationalities", "31 Countries Reached", "~1.2K Lightbulb Moments") + panel catatan, H3 "Quote" / "Contact" + footer.
- contact.html — H2 "Get a quote" + H3 "Have a project in mind?" + formulir (Full name*, Email address*, Phone number, Company name*, PROJECT TYPE) + tombol "NEXT" + panel iframe reCAPTCHA + H3 "OTHER INQUIRIES" listing-only + panel catatan + footer.

## Aturan
- JANGAN pernah mengarang teks testimoni/kutipan — tidak ada testimoni di situs ini.
- Peran tim /about tidak dipasangkan dengan nama (pasangan lengkap tidak terbaca jelas) — hanya nama + panel catatan.
- Slide proyek "Master Makers": heading lengkap tidak terbaca jelas — hanya caption + panel catatan.
- Statistik /about adalah listing-only — bangun sebagai strip statistik + panel catatan.
- Formulir kedua "OTHER INQUIRIES" di /contact adalah listing-only — jangan bangun field-nya.
- Build: 0 `<video>`, 0 `<img>`, 0 inline `<script>` (hanya `<script src="script.js">`). Video showreel = panel berlabel; iframe reCAPTCHA = panel berlabel.
- Marker `b253-base` tepat 1× di style.css.
- Tidak ada harga di situs ini; tidak ada literal "USD" di build.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (position:fixed, top:0, terverifikasi di CSS) | tidak berlaku (header fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Animasi wave styles_wave__0LOc1 (terverifikasi di CSS) | 1,5 detik (animation: styles_wave__0LOc1 1.5s ease-in-out infinite) | ease-in-out | Terverifikasi |
| 3 | Animasi link-underline-hover (terverifikasi di CSS) | 1 detik (animation: link-underline-hover 1s linear) | linear | Terverifikasi |
| 4 | Transisi opacity .2s ease (terverifikasi di CSS) | 0,2 detik (transition: opacity .2s ease) | ease | Terverifikasi |
| 5 | Intro hero / layar putih load pertama (beberapa detik, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | 1 `<video>` di listing (0 `<video>` di HTML mentah; showreel diputar muted, teramati di browser) | tidak berlaku (video di-inject JS, autoplay muted teramati di browser) | tidak berlaku (tidak ada gerakan video yang di-timing) | Terverifikasi |
| 7 | Carousel proyek NEXT/PREVIOUS (auto-advance tidak terkonfirmasi) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | Scroll-triggered fade (tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 9 | Transisi clip-path overlay (terverifikasi di CSS) | 1,2 detik (transition: clip-path 1.2s var(--easeInOutQuart)) | easeInOutQuart (cubic-bezier(0.76,0,0.24,1)) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS (TIDAK ADA — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabsprime.example — dicek terminal 30 Nov 2026, homepage 257.602 byte, CSS 3 file, total 73.391 karakter (37682c6d324e11ab.css 49.263 + 82b5bde0e47ddccc.css 7.206 + 8fb42a0177568e49.css 16.919).
- Font: ABCArizonaMix + Soehne.
- Warna token: #1e1e1e, #f3efeb, #f3efe9, #e0ff98 (lime), #9c93e8.
- Durasi & easing: wave 1.5s ease-in-out infinite (delay .1s/.2s); link-underline-hover 1s linear; opacity .2s ease; transform .3s easeInOutQuart; clip-path 1.2s easeInOutQuart; all 1.2s ease; background .4s easeOutQuart; --easeOutQuart cubic-bezier(0.165,0.84,0.44,1); --easeInOutQuart cubic-bezier(0.76,0,0.24,1).
- Layout & mobile: header position:fixed (mix-blend-mode:difference, z-index:100); font-size tersering 2.4rem / 1.8rem / 1.6rem.
- Yang BELUM TERAMATI: durasi intro hero/layar putih load pertama; interval auto-advance carousel proyek; durasi scroll-triggered fade; 0 `<video>` dan 0 `<iframe>` di HTML mentah (keduanya di-inject JS).
