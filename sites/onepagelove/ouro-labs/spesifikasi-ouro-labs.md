# Spesifikasi — Halcyon Co 28 (batch 215, #1071)

Situs: https://halcyonco28.example — AI-native product studio. Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: latar abu-abu pucat (#f2f1ec), teks hitam, aksen merah (#ff1b00). Header putih dengan logo "Halcyon Co 28®", nav STUDIO / PROJECTS / CONTACT / LINKEDIN / MENU, tombol "Mute interaction sound" (listing-only).
- H1 "EXPERIMENTING WITH NEW METHODS OF CREATION." ("CREATION." merah). Manifesto AI-native, dua desainer, seksi "A FEW WAYS WE PLAY", tiga proyek (NOTA, OVERTURE DS, HEALTH ATLAS) tanpa harga, seksi EXPERIENCE / LEADERSHIP, footer wordmark raksasa merah "Halcyon Co 28".
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) adalah halaman 404 yang sama: H1 "Page not found".
- Tanpa email, alamat, telepon, testimoni, atau harga.

## §2 Struktur halaman
- `index.html` — homepage lengkap (hero, manifesto, play, proyek, EXPERIENCE/LEADERSHIP, footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama.
- `style.css`, `script.js` — gaya + toggle tombol mute.

## §3 Homepage
- Header: logo "Halcyon Co 28®"; nav "STUDIO", "PROJECTS", "CONTACT", "LINKEDIN", "MENU"; tombol "Mute interaction sound" (listing-only).
- Hero: copy "Halcyon Co 28® is a design studio founded in 2021."; H1 "EXPERIMENTING WITH NEW METHODS OF CREATION." ("CREATION." merah); "SCROLL"; "SCROLL TO EXPLORE".
- Label "The Studio" (teks biasa — level tidak dinyatakan di listing).
- H2 "WE ARE AN AI-NATIVE PRODUCT STUDIO EXPERIMENTING WITH NEW METHODS OF CREATION."
- H2 "WE ARE TWO DESIGNERS WITH A SHARED OBSESSION FOR DESIGN AND AI."
- H2 "A FEW WAYS WE PLAY" + tombol "LET'S PLAY".
- H2 "THE WORK" (label kecil di atas proyek).
- Proyek: "NOTA" — "Your second brain in your pocket." ("LEARN MORE"); "OVERTURE DS" — "A design system for a new era of products." ("MORE"); "HEALTH ATLAS" — "An index for living." ("VISIT SITE"). Panel proyek tampil sebagai kotak abu-abu polos di screenshot — tanpa citra fotografis yang terlihat.
- H2 "AI MOVES OUR WORK FORWARD."
- H2 "VISION STILL EARNS THE BADGE."
- H2 "EXPERIENCE"; H2 "LEADERSHIP"; lalu pita abu-abu pucat kosong besar sebelum footer.
- Footer: wordmark raksasa merah "Halcyon Co 28" (teks biasa — level tidak dinyatakan); bar bawah "STUDIO", "PROJECTS", "CONTACT", "LINKEDIN", "©2026 Halcyon Co 28"; link listing-only "ABOUT", "BLOG", "PRIVACY POLICY", "TERMS OF USE"; tombol "LET'S TALK".
- Manifesto (diringkas, bukan dikutip): AI mengubah cara desain dibuat; ketika desainer menentukan arah dan AI mendukung eksekusi, kemungkinan baru terbuka; studio AI-native yang bekerja dengan klien dan membangun produk sendiri; desain, selera, dan visi tetap yang terpenting. Bagian kedua: dua desainer — satu product design, satu brand and creative direction — berbagi obsesi desain dan AI dan memakai alat AI di seluruh pekerjaan mereka.

## §4 Sub-halaman
- Semua 5 sub-halaman 404 yang sama: H1 "Page not found"; copy "The link may be out of date or the page may have moved."; link "Back to Halcyon Co 28". Tanpa H2. Tab title "Page not found | Halcyon Co 28".

## §5 Media dan animasi — ringkasan
- 0 video, 0 iframe di listing homepage. Gambar: 1 decoded di atas, 0–4 decoded di posisi scroll berikutnya, 0 unavailable.
- Hero lettering beranimasi saat load pertama; scroll mendorong transisi antar seksi; kartu proyek bergerak horizontal saat scroll ke bawah; kursor titik hitam kecil terlihat di screenshot.
- "Mute interaction sound" listing-only — menandakan suara interaktif.

## §6 Warna dan tipografi (terukur dari terminal)
- Latar #f2f1ec; teks #0a0a0a / #141414; aksen merah #ff1b00; panel #e4e3e0; garis #dddbd6.
- Font: "Inter", sans-serif (body); "Space Grotesk", sans-serif (display); mono ui-monospace stack (--font-code).
- Breakpoint CSS: max-width 600 / 700 / 900 / 380 / 960 / 768 / 640 / 460 / 340 px. `prefers-reduced-motion: reduce` ada (15 aturan).

## §7 Animasi — ringkasan
- Keyframes di CSS: overture-ripple-core (700ms), overture-ripple-wave (880ms / 908ms), site-meta-fatal-preflash (0.16s), site-meta-min-land (0.32s), site-meta-term-cursor-blink (0.85s), site-meta-terminal-fatal-shake (0.11s), site-meta-type-caret (1.06s), third-act-particles-scale-in (0.28s).
- Easing tersering: ease (83×), ease-out (35×), cubic-bezier(0.22, 1, 0.36, 1) (4×).
- Variabel easing: --ease-out-flow cubic-bezier(0.22, 1, 0.52, 1); --ease-hcard-silk cubic-bezier(0.14, 0.98, 0.22, 1); --ease-hcard-snapshut cubic-bezier(0.45, 0, 0.2, 1); --ease-snap-out cubic-bezier(0.2, 0.88, 0.12, 1); --ease-hcard-surface cubic-bezier(0.2, 0.86, 0.1, 1); --third-act-red-iris-duration 3.55s, --third-act-red-iris-ease cubic-bezier(0.18, 1, 0.78, 1).
- Transisi tersering: opacity 0.15s ease; color 0.2s; durasi 0.05s / 0.1s / 0.12s.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Overture ripple core (700ms, 180ms delay, both) | 0,7 detik | cubic-bezier(0.37, 0, 0.63, 1) | Terverifikasi |
| 2 | Overture ripple wave (880ms / 908ms, delay 420ms / 680ms, both) | 0,88 detik | cubic-bezier(0.37, 0, 0.63, 1) | Terverifikasi |
| 3 | Terminal type caret (site-meta-type-caret 1.06s step-end infinite) | 1,06 detik | step-end infinite | Terverifikasi |
| 4 | Terminal cursor blink (site-meta-term-cursor-blink 0.85s step-end infinite) | 0,85 detik | step-end infinite | Terverifikasi |
| 5 | Min-land (site-meta-min-land 0.32s) | 0,32 detik | cubic-bezier(0.4, 0, 0.2, 1) | Terverifikasi |
| 6 | Particles scale-in (third-act-particles-scale-in 0.28s, both) | 0,28 detik | cubic-bezier(0.2, 0.88, 0.12, 1) | Terverifikasi |
| 7 | Red iris transition (clip-path, var --third-act-red-iris-duration) | 3,55 detik | cubic-bezier(0.18, 1, 0.78, 1) | Terverifikasi |
| 8 | Transisi tersering (opacity 0.15s ease) | 0,15 detik | ease | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 10 | Hero lettering animated saat load (durasi tidak terukur di CSS) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di HTML mentah (listing browser 0). Iframe: 0. Gambar mentah: 7 `<img>`.
- Panel proyek dibangun sebagai panel abu-abu berlabel — tanpa citra fotografis yang terlihat di observasi.

## §10 Responsif
- Breakpoint max-width 600 / 700 / 900 / 380 / 960 / 768 / 640 / 460 / 340 px di CSS. Grid proyek 3 kolom desktop, 1 kolom ≤900px.

## §11 Catatan teknis
- Terminal OK: homepage 55.706 byte; CSS 1 file (assets/site.css, 111.490 byte / 111.383 karakter). 0 literal "USD" di HTML mentah.
- H1 mentah: `<h1 class="hero-hl" id="hero-hl" aria-label="Halcyon Co 28">` — teks H1 TIDAK ada di HTML mentah (di-render JS); aria-label "Halcyon Co 28" berbeda dari H1 browser. Build mengikuti browser.
- H2 mentah: 7; H3 mentah: 3 — berbeda dari listing browser (8 H2, 0 H3). Build mengikuti browser.

## §12 Perbedaan dan yang menunggu Moy
- **H1 saat load pertama tertangkap di tengah animasi** ("EXPERIMENTING" + "WITHNEWMETH" terpotong, "CREATION." merah); terlihat penuh hanya setelah reload. Build memakai H1 penuh.
- **Panel proyek abu-abu polos:** di screenshot panel proyek tampil sebagai kotak abu-abu dengan teks saja, tanpa citra fotografis yang terlihat — dibangun sebagai panel berlabel.
- **Pita kosong besar** di bawah EXPERIENCE / LEADERSHIP sebelum footer — dibangun sebagai band kosong.
- **Raw H1 berbeda:** aria-label "Halcyon Co 28" vs H1 browser "EXPERIMENTING WITH NEW METHODS OF CREATION." — build mengikuti browser.
- **Raw H2/H3 berbeda:** 7 H2 / 3 H3 mentah vs 8 H2 / 0 H3 di listing browser — build mengikuti browser.
- Tanpa email, alamat, telepon, testimoni, atau harga — tidak dibangun.
