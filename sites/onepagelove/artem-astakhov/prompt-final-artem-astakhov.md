# Prompt Final — Lumen Craft 334 (batch 214, #1066)

Replika website https://lumencraft334.example (Lumen Craft 334 — portfolio account manager). Semua copy ditulis dari laporan inspeksi visual batch 214 bagian #1066; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: bar atas + lokasi, H1 "Lumen Craft 334", kartu miring, perusahaan, testimoni (nama saja), cerita, galeri, CTA "Let's build something".
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 custom yang sama: latar hitam, foto Binbows miring, "Lost the page, found Binbows", tombol "Back to reality", TANPA H1/H2.

## Struktur homepage
- Bar atas: "Work", "Story", "Life" kiri; "Say hi!" + ikon Instagram/LinkedIn/X kanan.
- Lokasi: green dot + "Porto, PT · Remote · CET/EST-friendly".
- H1 SEEN: "Lumen Craft 334".
- Copy SEEN: "Account Manager who keeps customers close and revenue growing - without pretending the product doesn't matter."
- Pita gradient teal-ke-hijau di bawah layar pertama.
- "What makes me useful" dan "A quick pitch" sebagai teks biasa + panel catatan (listing-only, bukan H2/H3).
- Tiga kartu miring: H3 SEEN "Where I help" (pills "Sales", "Growth", "Product"), "How I got here" (portrait + foto masa kecil), "Life off-screen" (mobil hijau "My cute bird", iPod nano kuning).
- "Trusted by users, loved by my cat" sebagai teks biasa + panel catatan (listing-only, bukan H2).
- H3 SEEN "Companies I've helped grow": Deepengine, Caldera, Pipedrive, Vistatec, Webflow, GoDaddy, Wrike, HubSpot.
- H3 SEEN "Kind words from my favorite humans": nama testimoni saja — Chance Heath (SEEN), Sam Olayinka, Michael Bickford, Alexander Krol (listing-only); teks kutipan tidak terverifikasi, bangun panel catatan "quote text not verified".
- H2 SEEN "How I found my way in"; H3 SEEN "Origins", "Going places", "The turning point"; ringkasan cerita (masa kecil di Rusia, komputer/game, pindah, sales/SaaS).
- H2 SEEN "What my world looks like" + galeri foto personal (panel berlabel).
- H2 SEEN "Let's build something" + ajakan kontak diringkas + link "Say hi!". Tanpa footer terpisah; tanpa email/alamat/telepon.

## Gaya
- Latar #f7f6f2; teks #070607; aksen hijau #16a34a; gradient teal-ke-hijau.
- Font: "Inter Display", "Inter", system-ui, sans-serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b214-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft334.example — dicek terminal 29 Nov 2026, homepage 769.771 byte, CSS inline saja (5 blok `<style>`, total 195.903 karakter), tanpa file CSS eksternal; situs Framer.
- Font: "Instrument Sans Variable", "Inter Display", "Inter", "Caveat", "IBM Plex Mono".
- Warna token: latar #f7f6f2; gelap #070607.
- Durasi & easing: tanpa @lumencraft334; tanpa aturan `transition-duration`; "ease" hanya 2× di CSS; Framer JS-driven appear (13× data-framer-appear, durasi tidak terukur di CSS).
- Keyframes: tidak ada.
- Layout & mobile: breakpoint 940px, 744px, 640px; radius tersering 8px; `prefers-reduced-motion: reduce` tidak ada.
- Yang BELUM TERAMATI: durasi scroll-reveal, durasi blank white stretches/pending images, durasi kartu miring dan gradient band.
- Raw: 0 tag `<video>`; 0 `<iframe>`; 211 `<img>`; 0 literal "USD". H1 mentah "Lumen Craft 334" = browser; H2/H3 mentah berbeda dari browser ("Where I drive revenue" / "How I move the needle" / "What clients actually say") — build mengikuti browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Framer appear (data-framer-appear 13×, JS-driven, durasi tidak terukur di CSS) | Framer JS-driven (durasi tidak terukur di CSS) | Framer JS-driven (durasi tidak terukur di CSS) | Terverifikasi |
| 2 | Tidak ada @lumencraft334 di CSS | tidak ada @lumencraft334 di CSS | tidak ada @lumencraft334 di CSS | Terverifikasi |
| 3 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 4 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 5 | Scroll-reveal (konten muncul saat scroll, durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | Blank white stretches + 7 gambar pending saat load pertama (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | Kartu miring/rotated statis (transform, tanpa animasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Gradient band teal-hijau statis (tanpa animasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Easing "ease" (2× di CSS, tanpa aturan transition) | tidak tercatat | ease (2× di CSS) | Terverifikasi |
| 10 | Tidak ada gerakan teramati di browser (halaman statis) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=5, B=5, X=0. Filled: 9/20.
