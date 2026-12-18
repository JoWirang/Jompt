# PROMPT FINAL — Meridian Studio 31 (#749, Lapa, batch 150)

Replika situs Meridian Studio 31 (https://meridianstudio31.example) — creative studio kecil yang purposefully small & nimble. Latar hijau lime #d3ed6b, teks #0e0e0e. Font "Spoof Medium" / "Spoof Regular" (display) + "Inter" (body) + "Tay Kari Regular" (script). H1: "Meridian Studio 31: The SECRET to making GREAT work is knowing GOOD people" (hero visual "GREAT" / "Meridian Studio 31"). Header STICKY: hamburger kiri atas, kupu-kupu tengah atas, ikon email + Instagram kanan atas; logo lingkaran "Meridian Studio 31" + kupu-kupu di kanan atas hero. Hero: sub-teks "A purposefully small & nimble creative studio", "SCROLL" kiri bawah, tombol "PLAY REEL" tengah (tidak diputar — panel berlabel). Section: Statement "THE SECRET TO MAKING GREAT WORK IS KNOWING GOOD PEOPLE" (studio kecil merakit orang berbakat per proyek), "OUR WORK" / "FEATURED" ("HBO Original U.S. Against the World", "Cash App F1", "GitHub Universe ’25" — gambar tampil sebagai blok warna solid pending, bukan foto; link "SEE IT ALL"), "GOOD PEOPLE" (link "SEE IT ALL"), "SERVICES" (BRAND IDENTITY, STRATEGY, SOCIAL & CONTENT, CAMPAIGNS, MOTION & 3D, EXPERIENTIAL, DEVELOPMENT, AI), footer CTA "WOW. YES. SOLD." / "GET IN TOUCH" + "Say hello - hello@meridianstudio31.example" + "© 2026 Meridian Studio 31". TIDAK ADA harga atau cookie dialog. /about live (H1 "OUR NOT-SO-SECRET SAUCE: TRUST YOUR TEAM"). /pricing, /blog, /contact, /careers = Framer 404 tanpa H1.

## STRUKTUR HOMEPAGE
1. Header sticky (hamburger + kupu-kupu + email/Instagram).
2. Hero — "GREAT" / "Meridian Studio 31", sub-teks, "PLAY REEL", "SCROLL", panel showreel berlabel.
3. Statement — "THE SECRET TO MAKING GREAT WORK IS KNOWING GOOD PEOPLE".
4. "OUR WORK" / "FEATURED" — 3 proyek sebagai panel blok warna + "SEE IT ALL".
5. "GOOD PEOPLE" + "SEE IT ALL".
6. "SERVICES" — 8 label.
7. Footer — "WOW. YES. SOLD." / "GET IN TOUCH" / "© 2026 Meridian Studio 31".

## SUB-HALAMAN
- /about: H1 "OUR NOT-SO-SECRET SAUCE: TRUST YOUR TEAM", teks "From small startups to global corporations, we’ve served just about everything—and we know the bits we’re best at.", panel video abu-abu berlabel di atas H1, heading "OUR" (berikutnya "OUR MANIFESTO"), kata layanan 3D/2D/ANIMATION/DESIGN/UI/UX/EDITING/FILM/TV/SCRIPTING/CHARACTER/EXPLAINER/PRODUCT/EXPERIENTIAL/REAL-TIME/STRATEGY/CAMPAIGN/OOH.
- /pricing, /blog, /contact, /careers: Framer 404 — "Page not found", "This page doesn’t exist or has moved.", "Back to home". TANPA H1.

## ATURAN
- Tulis semua copy dari teks laporan inspeksi; yang tidak tercatat, tulis "tidak tercatat" / panel catatan — jangan karang.
- Jangan pernah invent kata-kata testimoni/quote.
- Jangan membangun <h1> di halaman yang tidak punya H1 live (halaman 404 Framer TIDAK punya H1 — bangun tanpa H1).
- 0 tag <video>, 0 tag <img>, 0 inline <script>; video = panel berlabel; jangan ada literal \uXXXX atau backslash nyasar.
- Jangan generate gambar preview.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader / first paint | 0 "loader" di HTML mentah; capture pertama layar hijau lime solid hanya ikon hamburger sebelum hero muncul | tidak tercatat | terverifikasi |
| 2 | Header (sticky) | header tetap terlihat saat scroll (terverifikasi observasi); posisi tidak tercatat di CSS | tidak tercatat | terverifikasi |
| 3 | PLAY REEL video | 9 <video> di HTML mentah (banner video loop muted playsinline); tombol PLAY REEL tidak diklik, video tidak terlihat bermain | tidak tercatat | tidak terverifikasi |
| 4 | Gambar work pending | gambar work tampil sebagai blok warna solid (pending) teramati di browser | tidak tercatat | terverifikasi |
| 5 | H1 / hero | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Animasi Framer | tidak ada transition/animation di CSS inline (animasi Framer JS-driven); durasi tidak tercatat di CSS/HTML | tidak tercatat | BELUM terverifikasi |
| 7 | Cookie dialog | 0 "cookie" di HTML mentah; dialog tidak pernah tampil (terverifikasi observasi) | tidak tercatat | tidak terverifikasi |
| 8 | Halaman 404 Framer | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 9 | Video /about | persegi video abu-abu dengan segitiga play di atas H1 /about, tidak diputar | tidak tercatat | terverifikasi |
| 10 | Footer CTA | tidak tercatat | tidak tercatat | BELUM terverifikasi |

- §8A counts: 10 baris (4V/3B/3X); sel Durasi/Easing terisi: 7.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio31.example — dicek terminal 28 Nov 2026, homepage 226.024 byte (Framer, dipublikasi 8 Sep 2026), CSS inline di HTML 5 blok <style>, total 107.900 karakter (TIDAK ADA file CSS eksternal).
- Font: "Inter" + "Spoof Medium" / "Spoof Regular" + "Tay Kari Regular". Ukuran font-size eksplisit di CSS inline: 12px, 16px.
- Warna token: hijau lime #d3ed6b (latar hero); teks #0e0e0e; token lain: #58ba98, #6464ff, #db53e2, #efefef, #f1584b.
- Durasi & easing: TANPA transition/animation di CSS inline (animasi Framer JS-driven); easing `ease` (2×) saja yang tercatat. Durasi animasi tidak tercatat di CSS/HTML.
- Layout & mobile: breakpoint Framer 810px / 1200px / 1800px (min-width 1800px; 1200–1799.98px; 810–1199.98px; max-width 809.98px). TANPA border-radius di CSS inline.
- 9 <video>, 2 <img>, 0 "loader", 0 "cookie" di HTML mentah. Teks H1 TIDAK ditemukan di HTML mentah (Framer JS-rendered). Video banner pertama: loop, preload none, muted, playsinline.
- Folder /tmp/good-secrets-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
