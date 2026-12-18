# Prompt Final — Vespera House (batch 251, #1253)

Replika satu situs: Vespera House, https://vesperahouse.example Bangun 6 halaman HTML statis (index, pricing, about, blog, contact, careers) + style.css + script.js dari spesifikasi di bawah. Semua copy diambil dari laporan observasi visual 29 Nov 2026. Jangan mengarang teks apa pun.

## Struktur
- index.html — beranda: nav TIDAK fixed ("Tastes", "Vespera House Set", "Benefits" kiri, logo "Vespera House" kanan), hero H1 "Vespera House" + H2 terpecah "SPARKLING" / "REVIVE OF" / "YOUR" / "HEALTH", label botol hero "lime", "ginger", "chokeberry", panel video tidak dapat diputar "Unable to play media. [disabled]", rasa Chokeberry (H3; "unpasteurized", "330 ml", "fermented carbonatedtea", "non-alcoholic"), Strawberry (H1; "strawberry puree", "330 ml"; "Aromatic sweet and sour strawberry taste will plunge you into the ocean of carelessness."), Ginger (H1; "ginger juice", "330 ml"; "The spicy and savory ginger kombucha is all about it."), H2 "LIVE HAPPY DRINK HEALTHY", "SAY NO MORE", "NO MARKETING JARGON", "WHY NOT TRY RIGHT NOW?", teks biasa "Vespera House Set" + "Hang out with friends or colleagues with a company set we've designed for such special occasions." + pembawa enam botol, tautan "Try Now", footer logo "Vespera House", tautan "Tastes", "Vespera House Set", "Benefits", "Try Now", "Made by" + "Outcrowd", badge "Made in Webflow" fixed kanan bawah.
- pricing.html, about.html, blog.html, contact.html, careers.html — semuanya 404 Webflow identik: TANPA H1; H2 "Page Not Found" + "The page you are looking for doesn't exist or has been moved" + "Back to Home".

## Aturan
- JANGAN pernah mengarang teks testimoni/kutipan — tidak ada testimoni di situs ini.
- JANGAN pernah membangun `<h1>` di halaman yang TIDAK punya H1 live — kelima sub-halaman TANPA `<h1>`.
- "Vespera House Set" adalah teks biasa, BUKAN heading. "watermelon" dan "lime" hanya label botol, BUKAN heading.
- Build: 0 `<video>`, 0 `<img>`, 0 inline `<script>` (hanya `<script src="script.js">`). Video = panel berlabel "tidak dapat diputar".
- Marker `b251-base` tepat 1× di style.css.
- Tidak ada harga di situs ini; tidak ada literal "USD" di build.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Nav atas TIDAK fixed (teramati, tanpa aturan position di CSS) | tidak berlaku (nav tidak fixed, terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Badge "Made in Webflow" fixed kanan bawah (teramati; aturan position tidak ada di CSS) | tidak tercatat (fixed di browser, tidak ada aturan position di CSS) | tidak tercatat | Belum terverifikasi |
| 3 | Botol tengah berputar/miring saat scroll (terikat posisi scroll) | tidak berlaku (terikat posisi scroll, terverifikasi di browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 4 | Huruf "Vespera House" raksasa bergerak horizontal (terikat posisi scroll) | tidak berlaku (terikat posisi scroll, terverifikasi di browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 5 | Heading/deskripsi rasa memudar masuk/keluar (fade terikat scroll) | tidak berlaku (fade terikat posisi scroll, terverifikasi di browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 6 | Teks hero lebih pudar lalu pekat (first load) | tidak tercatat (fade masuk, durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 7 | Transisi umum all .3s (terverifikasi di CSS) | 0,3 detik (transition: all .3s) | ease (nilai default CSS) | Terverifikasi |
| 8 | Transisi all .555s (terverifikasi di CSS) | 0,555 detik (transition: all .555s) | ease (nilai default CSS) | Terverifikasi |
| 9 | 1 `<video>` di HTML mentah (autoplay muted playsinline) | tidak berlaku (video autoplay muted playsinline, mekanisme terverifikasi di HTML mentah) | tidak berlaku (tidak ada easing video) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | tidak berlaku (TIDAK ADA di CSS — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 82.419 byte (82.398 karakter). CSS: 1 file, 104.779 byte / 104.768 karakter (Vespera House.webflow.20b20614f.css). Inline `<style>`: 3 blok.
- HTML mentah: 1 `<video>` (style object-fit cover, preload auto, playsinline, autoplay, muted; sumber https://vesperahouse.example), 45 `<img>`, 0 `<iframe>`, 6 tag `<h1>` (duplikat animasi scroll — lihat §12), 12 tag `<h2>` (duplikat + seksi form), USD ×0, "$" ×11.
- Keyframes: 1 — "spin" (hanya spinner lightbox Webflow: animation .8s linear infinite spin; selector .w-lightbox-spinner).
- Transisi: "transition: all .3s", "transition: all .555s", "transition: background-color .1s, color .1s", "transition: background-color .4s", "transition: color .3s", "transition: color .4s", "transition: transform .3s", "transition: none". Tidak ada kata kunci easing eksplisit (nilai default CSS: ease).
- Aturan position:fixed/sticky: TIDAK ADA di CSS. prefers-reduced-motion: 0 penyebutan.
- Font: "Archivo condensed" dan "Archivo expanded". Breakpoint: max-width 479px, 767px, 991px; min-width 1280px, 1440px, 1920px.
- Nilai browser yang dipertahankan: nav TIDAK fixed; badge "Made in Webflow" fixed (tanpa aturan CSS); gerakan scroll-linked; teks hero lebih pudar saat pertama dimuat.
