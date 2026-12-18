# Prompt Final — Velora 478 (Batch 200)

## Informasi situs
- Nomor: #999
- Situs: Velora 478 — velora478.example
- Sumber: OnePageLove
- Judul tab: homepage "Velora 478 - Executive Search for Quantitative Finance & Tech"; kelima sub-halaman "Velora 478 - 404".
- Lingkungan observasi: Environment 1.
- Redirect: velora478.example → velora478.example (www di-drop).

## Struktur halaman
- index.html: homepage (top bar dari listing; hero; statistik; H2 listing; layanan; klien; testimoni nama saja; tim; kontak; footer).
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 yang sama ("404" besar kiri + grafik halftone titik + "Page Not Found" kanan, tombol "BACK TO HOME").
- Jumlah H1 per halaman: index 1, pricing 0, about 0, blog 0, contact 0, careers 0 (halaman 404 tidak punya heading — "404"/"Page Not Found" adalah teks biasa di listing).

## Isi homepage
- Top bar HANYA dari listing: logo "A", jam live "04:58PM NYC", nav "About"/"Clients"/"Testimonials"/"Team", toggle tema, tombol hitam "Contact" — dibangun + panel catatan listing-only.
- H1 "Velora 478" HANYA dari listing (hero tidak tertahan di screenshot) — dibangun sebagai H1 + panel catatan listing-only + tombol "START A CONVERSATION".
- Splash hitam logo "A" putih di awal tiap load (durasi TIDAK diukur).
- H2 HANYA dari listing (urutan lengkap): "PLACING WINNERS, NOT FILLING SEATS", "THE ROLE WE PLACE TODAY WILL BE THE MARKET'S BENCHMARK TOMORROW", "WHAT WE DO", "THE COMPANIES BEHIND THE PLACEMENTS", "WE WORK WITH THE WORLD'S MOST DEMANDING FUNDS AND FIRMS", "WHAT CLIENTS SAY", "THE TEAM", "LET'S START A CONVERSATION" — dibangun sebagai heading + panel catatan listing-only.
- H3 (dari listing): "EXECUTIVE SEARCH", "SEARCH & PLACEMENT", "TALENT ADVISORY", "Our Candidates", "Team Members", "Ben M.", "Kunal Batra", "Luke W.", "Max W.".
- Teks footer "Raise your trajectory" (bukan heading).
- Statistik: "500+", "95%", "$1M-5M" ("Range of recent offers" HANYA dari listing — "$1M-5M" sempat tidak terlihat di satu frame — catat di §12).
- Label seksi terlihat: "PLACING WINNERS", "WHAT WE DO", "01 EXECUTIVE SEARCH", "02 SEARCH & PLACEMENT", "03 TALENT ADVISORY", "04 CLIENTS", "05 TESTIMONIALS", "06 TEAM", "07 CONTACT".
- Copy DIRINGKAS: perusahaan boutique executive search untuk keuangan kuantitatif dan teknologi, mengutamakan kualitas di atas volume, menempatkan orang senior bukan mengisi banyak peran.
- Klien terlihat: "MERCOR", "SYNTRIA", "TWO SIGMA", "CITADEL".
- Testimoni NAMA saja: Alex Mott, Roy Xiong, Colman Seery, Max D. (satu frame nama kosong saat transisi carousel — TIDAK diklaim nama kelima; counter carousel "02"/"03/09"/"05/09"/"06/09", carousel berputar sendiri tanpa klik, durasi TIDAK diukur) + panel "quote text not verified".
- Footer: email "hello@velora478.example", "Linkedin", jam live "NYC" + "LA" (berdetak per menit), "©2026 Velora 478", "WEBSITE BY CODE RESOLUTION". TANPA alamat/telepon.
- 0 video, 0 iframe.
- Satu frame testimoni sempat kosong putih saat transisi + foto Kunal Batra ada pinggiran pelangi (artefak render) — catat di §12.

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA 404 yang sama — splash hitam "A" dulu, lalu "404" besar kiri + grafik halftone titik + "Page Not Found" kanan + "The page you are looking for could not be found" + tombol hitam "BACK TO HOME" kanan bawah, header normal + footer sama; "404"/"Page Not Found" adalah teks biasa di listing, BUKAN heading — dibangun sebagai teks biasa + panel catatan.

## §8A — Durasi dan easing animasi (10 baris; filled 6/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 `<video>` di HTML mentah (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (39 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (2 `<h1>` di HTML mentah, keduanya "Velora 478") | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Jam NYC/LA | tidak tercatat (berdetak per menit, interval detik tidak diklaim, teramati) | tidak tercatat | Terverifikasi |
| 6 | Carousel testimoni | tidak tercatat (berputar sendiri tanpa klik, counter 02/03/09/05/09/06/09, interval tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi logo (CSS) | 20 detik linear infinite (hero-logo-coin, terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Animasi kursor + marquee (CSS) | 1 detik step-end infinite (typewriter-cursor-blink) / 1,2 detik theme-sweep-ltr/rtl (terukur di CSS) | step-end / tidak tercatat (terukur di CSS) | Terverifikasi |
| 9 | Splash hitam "A" | tidak tercatat (muncul di awal tiap load, durasi tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 6/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>`, 39 `<img>`, 2 `<h1>` (keduanya "Velora 478"), 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- Raw stats: "$1M" 2 kemunculan, "500+" 2 kemunculan, "95%" 0 kemunculan di HTML mentah — "95%" hanya dari browser; build mengikuti browser.
- Marquee konten punya inline `animation-duration: 0s` di HTML mentah — durasi marquee tidak terukur.
- Terminal: OK — homepage 421.205 byte; 2 file CSS Next.js (56.047 karakter). Lihat "INSPEKSI TERMINAL" di prompt-final.
- Satu frame testimoni sempat kosong putih saat transisi; foto Kunal Batra ada pinggiran pelangi (artefak render).
- Reload mengembalikan posisi scroll ke bawah (footer), bukan ke atas.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 421.205 byte; 2 file CSS Next.js (56.047 karakter).
- Jumlah mentah: 0 `<video>`, 39 `<img>`, 2 `<h1>` (keduanya "Velora 478"), 0 `<iframe>`. Literal "USD": 0 kali.
- Keyframes terukur (7 nama): hero-logo-coin 20 detik linear infinite; typewriter-cursor-blink 1 detik step-end infinite; marqyL/R/U/D (inline `animation-duration: 0s` pada konten marquee — durasi marquee tidak terukur); theme-sweep-ltr/rtl 1,2 detik.
- Easing: --default-transition-timing-function tidak dicatat di langkah ini; easing tersering tidak dihitung.
- Transition terukur: --default-transition-duration 0,15 detik.
- Font: Suisse Intl / Suisse Intl Mono.
- Breakpoint: tidak dicatat di langkah ini; prefers-reduced-motion: reduce (1 aturan).
- Yang BELUM TERAMATI: durasi marquee (inline `animation-duration: 0s`); interval tick jam NYC/LA; durasi splash hitam "A" (tidak ada di CSS); durasi carousel testimoni (tidak ada di CSS); nilai layout container/grid dari class tidak dibedah di langkah ini.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>`, 39 `<img>`, 2 `<h1>` (keduanya "Velora 478"), 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- Raw stats: "$1M" 2×, "500+" 2×, "95%" 0× di HTML mentah — "95%" hanya dari browser.
- Satu frame testimoni sempat kosong putih saat transisi; foto Kunal Batra ada pinggiran pelangi (artefak render).
- Reload mengembalikan posisi scroll ke bawah, bukan ke atas.
