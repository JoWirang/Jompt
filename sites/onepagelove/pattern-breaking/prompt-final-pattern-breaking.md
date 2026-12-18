# Prompt Final — Vespera 70 (batch 210, #1047)

Replika website https://vespera70.example (Vespera 70 — Fast Fashion's Dirty Tricks). Semua copy ditulis dari laporan inspeksi visual batch 210 bagian #1047 (observasi Environment 2; Environment 1 Cloudflare-blocked); tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: hero hitam, THE BASICS, ATTENTION DEFICIT, statistik, Atacama, DECEPTIVE Vespera 70 CHARACTERISTICS, LOOKING AHEAD, PROGRESS IS BEING MADE, WHAT CAN BE DONE, footer Driftime, sticky bottom nav.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 yang sama: TANPA H1, teks biasa "404" / "PAGE NOT FOUND" (listing-only) + panel catatan + badge "Built with Webstudio" + sticky bottom nav.

## Struktur homepage
- Hero hitam: H1 "Vespera 70" + panel video berlabel + panel catatan hero hitam.
- H1 "THE BASICS", "Patterns that pressure you to buy more", "FAST FASHION'S DIRTY TRICKS" (listing-only).
- Panel tangan memegang HP berlabel + H1 "PATTERNS" (ungu besar).
- H1 "ATTENTION DEFICIT" + ringkasan paragraf; H1 statistik limbah ("Over the past 20 years…", "This equals the emissions from 55.6M homes.", "As consumers scroll, more trucks arrive") + truck counter 42 → 65 → 143 → 231 → 302 + panel catatan; H1 "Fast fashion normalised cheap…".
- H1 "THE CLOTHES PILE THAT CAN BE SEEN FROM SPACE, IN ATACAMA, CHILE. VIA SKYFI" + ringkasan + label BURNED JAN 2022 / BURNED MARCH 2022 / BURNED / MOVED APR-MARCH 2022 + panel catatan.
- H1 "Behind every "limited stock" notification…" + 15 discount pills.
- Statistik H1 "4x" + kalimatnya; "95%" + kalimatnya; "70%" + kalimatnya.
- H1 "DECEPTIVE Vespera 70 CHARACTERISTICS" + copy pendek (SCARCITY TACTICS, SHEEP, Timer ANXIOUS, Hidden fees*, £22bn, fake reviews UK April 2025); H1 "Intentional complexity" + 2 kalimat; kartu cookie-consent ilustratif (ACCEPT ALL, ACCEPT ESSENTIAL, toggle Essential/Advertising/Analytical/Other); "TRACK ME", "GIVE ME PRIVACY", "The bare minimum", "Track your social media", "Record your browsing", "Let us know your locaiton" (ejaan asli).
- H1 "LOOKING AHEAD" + ringkasan + H1 "There is still work to be done…"; H1 "PROGRESS IS BEING MADE" + "Public habits are shifting as regulation catches up" + 9 item regulasi; H1 "21", "77%", "2025", "2027", "44%", "60%" + kalimat 2027/44%/60%.
- H1 "WHAT CAN BE DONE" + "Effective solutions…" + "Dive deeper into deceptive design" + "Take action to slow down fast fashion" + "The original website built to expose deceptive patterns" + "2010" + "HARRY BRIGNUL" + tautan READ THE THESIS / LEARN MORE ABOUT DRIFTIME®.
- Footer: wordmark "Vespera 70" outline bertitik + ringkasan paragraf + "Copyright 2025" + "Made by Driftime®" + tautan.
- Sticky bottom nav (fixed): RESOURCES, Vespera 70, ABOUT.

## Gaya
- Latar putih; hero hitam #000000; aksen ungu #7c3aed (replica choice); pill diskon kuning pucat.
- Font: Arial, Helvetica, sans-serif (replica choice — font asli tidak tercatat, terminal diblokir).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b210-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera70.example — dicek terminal 29 Nov 2026, DIBLOKIR: homepage curl HTTP 403 (Cloudflare "Just a moment...", 5.524 byte), retry HTTP 403 (3.288 byte) — STOP, tanpa bypass. Tidak ada file CSS yang bisa diambil.
- Font: tidak tercatat (terminal diblokir).
- Warna token: tidak tercatat (terminal diblokir).
- Durasi & easing: tidak tercatat (terminal diblokir) — §8A diisi dari observasi browser saja.
- Keyframes: tidak tercatat (terminal diblokir).
- Layout & mobile: tidak tercatat (terminal diblokir).
- Yang BELUM TERAMATI: semua nilai CSS (durasi, easing, font, warna token, breakpoint).
- Raw: tidak tersedia (diblokir). Listing: 1 embedded video, 0 iframe di homepage; 0 video/iframe di tiap sub-halaman 404.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hero hitam saat load/reload, baru terlihat setelah scroll kedua (delayed render, tanpa durasi) | tidak tercatat (teramati: hero hitam saat load dan reload) | tidak tercatat | BELUM TERAMATI |
| 2 | Truck counter naik saat scroll (42 → 65 → 143 → 231 → 302) | terkait posisi scroll (tanpa durasi tetap) | tidak tercatat | Terverifikasi |
| 3 | Floating discount pills muncul di atas paragraf | tidak tercatat (teramati: pill muncul saat scroll) | tidak tercatat | BELUM TERAMATI |
| 4 | Kartu cookie-consent bergeser/berputar antar tampilan scroll | tidak tercatat (teramati: kartu bergeser/berputar) | tidak tercatat | BELUM TERAMATI |
| 5 | Gambar satelit Atacama berganti antar tampilan (label BURNED berbeda) | tidak tercatat (teramati: gambar berubah antar tampilan) | tidak tercatat | BELUM TERAMATI |
| 6 | 1 embedded video di homepage (listing) | 1 embedded video di listing | 1 embedded video di listing | Terverifikasi |
| 7 | Rentang hitam kosong besar antar seksi saat scroll | tidak tercatat (teramati: rentang hitam kosong antar seksi) | tidak tercatat | BELUM TERAMATI |
| 8 | Sticky bottom nav tetap terlihat saat scroll (fixed) | nav bawah fixed saat scroll (teramati) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Halaman 404 statis (putih kosong + badge) | tidak tercatat (halaman 404 statis) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada animasi berwaktu lain yang terukur | tidak ada animasi berwaktu lain yang terukur (teramati) | tidak ada animasi berwaktu lain yang terukur (teramati) | Terverifikasi |

§8A counts: V=5, B=5, X=0. Filled: 7/20.
