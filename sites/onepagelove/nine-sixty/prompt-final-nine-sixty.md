# Prompt Final — Bramble Labs 31 (batch 216, #1078)

Replika website https://bramblelabs31.example (Bramble Labs 31 — design & digital studio). Semua copy ditulis dari laporan inspeksi visual batch 216 bagian #1078; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: hero H1, layanan, tim, karya/blog, panel testimoni tanpa nama, CTA, footer, cookie banner.
- `about.html`, `contact.html` — sama dengan homepage (redirect).
- `pricing.html`, `blog.html`, `careers.html` — halaman catatan biru kosong (tanpa heading; judul tab "404 - Page not found - Bramble Labs 31"); header redup "NINE…" + "Design & Digital Studio" / "Say Hello" (listing-only) + pita "SAY HELLO" di bawah.

## Struktur homepage
- Header: "● Design & Digital Studio" (kiri atas) + "Say Hello" (kanan atas, link); wordmark "Bramble Labs 31".
- H1 "We're a design and digital studio. We deliver beautifully crafted brands and websites that help you grow."
- H2 "We make a real effort to get to know you and your business."; "Bramble Labs 31 is a design and digital studio based in Manchester & Chester. We work worldwide."
- H3 "Design", H3 "Digital"; layanan teks biasa "Web Design" / "Web Development" / "WordPress" / "Mobile App Design" + panel catatan.
- H2 "We're a small team with a strong skillset."; H3 "Andy" + "Design & Art Direction"; H3 "Mark" + "Founder & Creative Director".
- Caption "VFC" / "Vegan Fried Chick*n" / "Frozen"; kartu blog "Leo Natsume brings Facebook into the third dimension" + tag "INSPIRATION" / "ILLUSTRATION".
- Panel bergaya testimoni TANPA nama — "quote text not verified", tanpa nama.
- H2 "Do you have a project you'd like to discuss? Let's talk..."; pita "SAY HELLO" (teks biasa, BUKAN heading); email hello@bramblelabs31.example.
- Wordmark raksasa "Bramble Labs 31".
- Footer: "Privacy Policy", "Cookie Policy"; "© 2026 Bramble Labs 31 Design LTD" + "Registered in England and Wales No.08531938" listing-only (teks biasa + catatan).
- Cookie banner fixed kanan-bawah: "By visiting our site, you agree to our privacy policy regarding cookies, tracking statistics, etc." + "Read more" / "Accept" / "Decline".
- Interstitial verifikasi otomatis awal TIDAK dibangun.

## Gaya
- Latar biru terang (perkiraan, terminal diblokir); teks putih.
- Font: Helvetica Neue / Helvetica / Arial, sans-serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b216-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs31.example — DIBLOKIR. curl mengembalikan halaman challenge Cloudflare ("One moment, please...", 13.224 byte) pada percobaan pertama DAN retry dengan UA Chrome penuh (13.564 byte). §8A dari observasi browser saja, TANPA bypass.
- Nilai challenge (spinner "spin 1s ease-out", reload 5 detik) TIDAK dipakai — itu CSS halaman challenge, bukan situs.
- Raw: 0 tag `<video>`; 0 `<iframe>`; 0 `<img>` di halaman challenge.
- Tidak ada nilai CSS terukur dari situs (font dan warna adalah perkiraan dari observasi browser).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Cookie banner fixed (fixed kanan-bawah, teramati) | position:fixed (teramati) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | 0 <video> di listing | 0 <video> di listing | 0 <video> di listing | Terverifikasi |
| 3 | 0 <iframe> di listing | 0 <iframe> di listing | 0 <iframe> di listing | Terverifikasi |
| 4 | H1 masuk (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 5 | Layanan (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | Marquee "SAY HELLO" (gerakan tidak dikonfirmasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | Wordmark raksasa (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Scroll tertahan antara seksi Andy dan Mark (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Kartu blog (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Transisi hover (tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=3, B=7, X=0. Filled: 6/20.
