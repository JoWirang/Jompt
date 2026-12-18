# Prompt Final — Northbound Lab Laboratories (batch 252, #1259)

Replika satu situs: Northbound Lab Laboratories, https://northboundlab.example Bangun 6 halaman HTML statis (index, pricing, about, blog, contact, careers) + style.css + script.js dari spesifikasi di bawah. Semua copy diambil dari laporan observasi visual 30 Nov 2026. Jangan mengarang teks apa pun.

## Struktur
- index.html — beranda splash "coming soon" satu viewport: header (logo "Northbound Lab", tombol "Menu"), panel loader (gradien pink/biru + "R") + panel catatan (hilang setelah 3–5 detik), hero gradien (partikel sparkle "✦", dua tautan besar "We are Northbound Lab" / "Our Expertise", H1 "We are Northbound Lab", H1 "Our Expertise", H5 "Scroll") + panel catatan, strip "Coming soon" berulang + panel catatan, menu overlay (tersembunyi; dibuka tombol "Menu": H2 "Wanna collaborate on your project?", H2 "It takes two to make a successful business", H3 "Italy" / "U.S.A" / "India" + alamat + "© Northbound Lab 2020 / ALL RIGHTS RESERVED / CORPORATE CAPITAL EURO 110.000,00 / P.IVA: IT 01139980195 / ISCR" + "PRIVACY" / "WHISTLEBLOWING" / "Linkedin" / "Instagram" + panel catatan), banner cookie fixed tengah bawah ("We use cookies to improve your experience. We will not save any personal info about you." + "Accept →").
- about.html — /we-are-regi: header + panel loader + panel catatan, H1 "We are Northbound Lab", H2 "We speak the language of cosmetics", H2 "Blue stands for our solid scientific and technical know how", H2 "Pink stands for our creativity and our attitude" + panel catatan (hanya terlihat sebagian), H2 listing-only "The future of cosmetics: a journey of innovation, passion, and a commitment to a more beautiful and sustainable world." + H3 "Innovation" / "Formulation" / "Production" / "Packaging" + panel catatan, menu overlay (tersembunyi), footer blok (Italy / U.S.A / India + copyright + tautan), banner cookie.
- pricing.html, blog.html, contact.html, careers.html — di-redirect ke beranda di situs asli: dibangun sebagai konten beranda + panel catatan redirect di atas ("Catatan: /pricing di-redirect ke beranda (northboundlab.example) — konten yang ditampilkan adalah beranda." dst.).

## Aturan
- Beranda adalah splash "coming soon" satu viewport yang TIDAK bisa di-scroll — jangan tambah konten scroll di bawah hero.
- H2 "Blue stands…" dan "Pink stands…" hanya terlihat sebagian — bangun dari fragmen yang tercatat saja; jangan tambah kata-kata berikutnya.
- Baris copyright berakhir di "ISCR" — sisanya TIDAK terlihat (tertutup banner cookie); jangan tambah sisanya.
- H1 mentah "Sorry This Browser is not Supported" adalah fallback tanpa-JS — BUKAN H1 yang teramati; build mengikuti H1 yang teramati di browser.
- Build: 0 `<video>`, 0 `<img>`, 0 inline `<script>` (hanya `<script src="script.js">`). Loader = panel berlabel; marquee "Coming soon" = teks statis berulang.
- Marker `b252-base` tepat 1× di style.css.
- Tidak ada harga, produk, atau testimoni di situs ini; tidak ada literal "USD" di build.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Loader gradien pink/biru + logo "R" (hilang setelah tunggu 3–5 detik, teramati di browser; #app-loading position:fixed di inline style) | 3–5 detik (teramati — durasi pasti tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 2 | Marquee "Coming soon" (strip bawah berulang, durasi tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Partikel sparkle animasi di hero (durasi tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Scroll-triggered reveal /we-are-regi (kata demi kata / fade, durasi tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Header (terlihat saat scroll /we-are-regi; tidak teruji di beranda — tidak bisa di-scroll) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | 0 `<video>` di HTML mentah (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 8 | Banner cookie fixed bottom-centre (terverifikasi di browser; tidak ada aturan CSS — tidak ada file CSS) | tidak tercatat (tidak ada aturan position di CSS) | tidak tercatat | Belum terverifikasi |
| 9 | Menu overlay (terbuka via tombol menu; durasi transisi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion (tidak ada file CSS; tidak ada aturan terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |

§8A counts: V=1, B=9, X=0. Filled: 3/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundlab.example — dicek terminal 30 Nov 2026. Homepage 15.090 byte, shell aplikasi React nyata, tetapi NOL href .css (CSS tinggal di dalam bundle JS; semua tag `<link>` adalah preload skrip). Inline `<style>` hanya 2.059 karakter fallback tanpa-JS (gaya panel loader, TANPA durasi animasi). → BELUM TERAMATI untuk file CSS; §8A memakai nilai inline-style + observasi browser saja.
- HTML mentah: 1 `<h1>` ("Sorry This Browser is not Supported" — fallback tanpa-JS), 0 `<video>`, 0 `<iframe>`, 0 `<img>`, USD ×0.
- Inline style terukur: font 'PP Woodland Regular'; background loader #f5f7f8; gradien radial pink rgba(255,3,139,.5), biru rgba(69,113,234,.5), cyan rgba(79,202,247,.8); #app-loading position:fixed, z-index:10.
- Yang BELUM TERAMATI: semua nilai CSS (tidak ada file CSS); durasi/easing transisi; keyframes; prefers-reduced-motion; durasi pasti loader (3–5 detik teramati, tidak di-stopwatch); durasi marquee "Coming soon"; durasi partikel sparkle; durasi reveal kata demi kata.
