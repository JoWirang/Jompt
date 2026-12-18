# PROMPT FINAL — Solstice Works 35 (#748, Lapa, batch 150)

Replika situs Solstice Works 35 (https://solsticeworks35.example) — hybrid production company dari Frankfurt. Latar hitam #000, teks putih, aksen biru #00f (404). Font "DrukWide" Bold (heading) + "TronicaMono" Regular (mono/body). Hero: ASCII-art besar "Solstice Works 35" di tengah latar hitam bergrid halus; kiri bawah "FILM PRODUCTION." / "REIMAGINED."; kanan bawah H1 lengkap visual: "solsticeworks35.example IS A HYBRID PRODUCTION COMPANY FUSING HIGH-END COMMERCIAL WORK WITH A DRIVE TO EXPLORE THE UNCONVENTIONAL." Header: logo "Solstice Works 35", nav WORKS / ABOUT / INSTAGRAM / hello@solsticeworks35.example, kanan atas "PRODUCTION STUDIO" / "FRANKFURT, GERMANY". Section: "01 SELECTED WORKS / 05" (FUTURE STARS — EA X FC BAYERN, COMMERCIAL, 2026; link "Future Stars", "SEE ALL WORKS"), "OUR IDENTITY 02 CAMERA OR CODE?" ("A HYBRID FILM / PRODUCTION / VISUAL ENGINEERING / EXPERTISE"), "03 FROM VISION TO SCREEN" — H2 "WE SHOOT. WE PRODUCE. WE FINISH. COMMERCIALS MADE FROM PASSION." dengan 4 kolom (CREATIVE DIRECTION 01, PRODUCTION 02, POST 03, HYBRID APPROACH 04 + daftar item persis laporan). Footer: "solsticeworks35.example GMBH", "VILBELER LANDSTRASSE 36", "60386 FRANKFURT", "GET IN TOUCH", "hello@solsticeworks35.example", "LEGALS", "WEBSITE BY T. MONAVON & G. LALLÉ", ":/ BACK TO TOP". TIDAK ADA harga, cookie dialog, video bermain. /about live (H1 varian "BASED IN FRANKFURT, solsticeworks35.example IS A HYBRID PRODUCTION COMPANY FUSING HIGH-END COMMERCIAL WORK WITH A DRIVE TO EXPLORE THE UNCONVENTIONAL.", teks besar "Solstice Works 35 .MOV"). /pricing, /blog, /contact, /careers = 404 biru gaya terminal TANPA H1/H2 (teks persis laporan).

## STRUKTUR HOMEPAGE
1. Header (logo "Solstice Works 35" + nav + "PRODUCTION STUDIO / FRANKFURT, GERMANY").
2. Hero — ASCII-art "Solstice Works 35", "FILM PRODUCTION. / REIMAGINED.", H1.
3. "01 SELECTED WORKS / 05" — kartu FUTURE STARS (panel video berlabel).
4. "OUR IDENTITY 02 CAMERA OR CODE?"
5. "03 FROM VISION TO SCREEN" — H2 + 4 kolom layanan.
6. Footer.

## SUB-HALAMAN
- /about: H1 varian "BASED IN FRANKFURT...", "Solstice Works 35 .MOV", tanpa H2 di atas.
- /pricing, /blog, /contact, /careers: 404 biru terminal — "SYSTEM: solsticeworks35.example_404_HANDLER", "RUNNING ERROR ROUTINE...", ">>> PAGE NOT FOUND_EXCEPTION", "404 ERROR : PAGE NOT FOUND", ">> PAGE NOT FOUND.", "THE REQUESTED PATH DOES NOT EXIST ON THIS SERVER.", "THIS IS NOT A DEAD END. IT IS A RESTART.", "CHECK THE ADDRESS, GO BACK, OR PRESS [ENTER] TO RETURN TO THE LAST KNOWN GOOD STATE.", ">> RETURNING TO HOME WILL RESET YOUR NAVIGATION.", "HOLD [ENTER] TO NAVIGATE BACK", ">> END OF ERROR ROUTINE. THE SYSTEM IS STABLE. PRESS [ENTER] TO RETURN TO SAFETY." — TANPA H1/H2.

## ATURAN
- Tulis semua copy dari teks laporan inspeksi; yang tidak tercatat, tulis "tidak tercatat" / panel catatan — jangan karang.
- Jangan pernah invent kata-kata testimoni/quote.
- Jangan membangun <h1> di halaman yang tidak punya H1 live (halaman 404 biru TIDAK punya H1/H2 — bangun tanpa H1).
- 0 tag <video>, 0 tag <img>, 0 inline <script>; video = panel berlabel; jangan ada literal \uXXXX atau backslash nyasar.
- Jangan generate gambar preview.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader (div.loader) | loader ada di HTML mentah (div.loader fixed full-screen bg-black, z-loader 120); tidak terlihat di screenshot browser | tidak tercatat | terverifikasi |
| 2 | Blink (kursor terminal) | 1s (animation:1s step-end infinite blink di CSS) | step-end | terverifikasi |
| 3 | Header (sticky) | header terlihat di atas; sticky tidak terverifikasi visual (screenshot scroll tidak tersedia) | tidak tercatat | BELUM terverifikasi |
| 4 | H1 (hero) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Transisi hover | 500ms (transition:color/opacity/background-color .5s var(--ease-out) di CSS) | cubic-bezier(.23,1,.32,1) (--ease-out) | terverifikasi |
| 6 | Transisi .15s | 150ms (transition-duration .15s di CSS) | tidak tercatat | terverifikasi |
| 7 | Video work-card | 6 <video> di HTML mentah (data-src lazy); tidak ada video teramati bermain di browser | tidak tercatat | tidak terverifikasi |
| 8 | Cookie dialog | 0 "cookie" di HTML mentah; dialog tidak pernah tampil (terverifikasi observasi) | tidak tercatat | tidak terverifikasi |
| 9 | Halaman 404 biru | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 10 | ASCII-art hero | tidak tercatat | tidak tercatat | BELUM terverifikasi |

- §8A counts: 10 baris (4V/3B/3X); sel Durasi/Easing terisi: 8.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks35.example — dicek terminal 28 Nov 2026, homepage 50.576 byte (WordPress), CSS 1 file 67.334 karakter.
- Font: "DrukWide" Bold (heading) + "TronicaMono" Regular (mono/body). File: DrukWide-Bold-C5cdApem.woff2, TronicaMono-Regular-DP9p8G8u.woff2.
- Warna token: latar hitam #000; abu #292929, #858585; biru 404 `--color-blue:#00f`; token Tailwind blue-50 s.d. blue-950 (oklch). Warna teks putih tidak terisolasi sebagai token di CSS.
- Durasi & easing: --ease-out: cubic-bezier(.23,1,.32,1); transisi color/opacity/background-color .5s var(--ease-out); transition-duration .15s (1×); animation:1s step-end infinite blink; keyframes blink, bounce, ping, pulse, spin (Tailwind default, tanpa durasi pasangan tercatat). Easing: ease-out (8×), ease (7×), linear (3×), cubic-bezier(.4,0,.2,1) (2×), cubic-bezier(0,0,.2,1) (2×).
- Layout & mobile: breakpoint min-width 40rem/48rem/64rem/80rem/96rem (640/768/1024/1280/1536px) + min-width 1600px; hover:hover. Ukuran teks di CSS: 6rem, 11rem, 12vw, 12.3vw, 16rem, 1.1rem, 1.2rem. TANPA border-radius di CSS.
- Loader: div.loader ada di HTML mentah (`<div class="loader fixed top-0 left-0 w-screen h-screen bg-black pointer-events-none z-loader">`, --z-index-loader:120). 6 <video>, 1 <img>, 0 "cookie" di HTML mentah. H1 TIDAK ditemukan di HTML mentah (di-render JS).
- Folder /tmp/artefakt-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
