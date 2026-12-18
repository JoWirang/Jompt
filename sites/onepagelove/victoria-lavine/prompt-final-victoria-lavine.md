# Prompt Final — Halcyon Co 42 (batch 212, #1060)

Replika website https://halcyonco42.example (Halcyon Co 42 — landing penulis romance). Semua copy ditulis dari laporan inspeksi visual batch 212 bagian #1060; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: header sticky, H1 "Halcyon Co 42", hero 3 sampul + stiker, THE BOOKS (5 buku), strip press, ABOUT Halcyon Co 42, UPCOMING EVENTS, CONTACT Halcyon Co 42 (form), newsletter, footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: nav atas yang sama, H1 "404", H2 "This page could not be found.", footer listing-only.

## Struktur homepage
- Header STICKY: BOOKS, ABOUT, NEWSLETTER, logo "VL" tengah, EVENTS, BOOK CLUBS, CONTACT.
- H1 "Halcyon Co 42" (skrip merah besar) + tagline "Fall in love laughing".
- Hero 3 sampul: "This Little Piggy Stayed Home" (kiri), "Screw the Roses Send Me the Thorns" (tengah, besar), "There's No Business Like Snow Business" (kanan); stiker: "GRUMPY SUNSHINE", "Ye Olde PANTIES of Lies", "One Bed", "ENEMIES TO LOVERS", "Read More Romance", moose "BULLWINKLE", motif hati.
- H2 "THE BOOKS"; 5 buku dengan harga listing-only $19.99 masing-masing: "Screw the Roses Send Me the Thorns", "This Little Piggy Stayed Home", "The Little Red Writing Hood", "The Cow Says Oink", "There's No Business Like Snow Business".
- H2 "What readers are saying" listing-only — teks biasa + panel catatan, BUKAN heading; nama press/testimoni saja: Amazon, Best Romance Books of 2025; Harper's Bazaar; LibraryReads Top Ten Books for April 2025; Laura Piper Lee — teks kutipan tidak dikutip.
- H2 "ABOUT Halcyon Co 42" + ringkasan + "Learn More About Halcyon Co 42".
- H2 "UPCOMING EVENTS": H3 "Steamy Lit Con 2026" SEEN; H3 "ApollyCon 2026" dan "Where The Wild Moms Are" listing-only (teks biasa + panel catatan).
- H2 "CONTACT Halcyon Co 42": H3 "Let's Keep in Touch!" SEEN; form First Name/Last Name/Email/Message + tombol "Send it"; tidak ada email/alamat/telepon.
- H2 "SUBSCRIBE TO Halcyon Co 42'S NEWSLETTER"; H3 "Halcyon Co 42's Newsletter" dan "Halcyon Co 42's Newsletter" listing-only (teks biasa + panel catatan); tombol "Join the Club".
- Footer: H2 "Halcyon Co 42" (wordmark) + "Thanks for stopping by!" + "©2026 Halcyon Co 42 · Made with by James Halcyon Co 42"; sosial Instagram/Facebook/TikTok/Goodreads (nama tautan listing-only).
- Sub-halaman 404: H1 "404" + H2 "This page could not be found." + nav atas yang sama.

## Gaya
- Latar kertas bergaris pink pucat #ffebf1; merah #f73a5a; plum #723158; pink #f280a3.
- Font: newKansas (heading), moontime (skrip), Courier Prime (mono).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b212-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco42.example — dicek terminal 29 Nov 2026, homepage 179.108 byte, CSS 1 file (ca34999c25b4402e.css 47.846 byte, 47.846 karakter); 0 blok inline `<style>`.
- Font: newKansas, newKansasLightItalic, Courier Prime, moontime.
- Warna token: kertas #ffebf1; krem #f4e2d2; merah #f73a5a; plum #723158; pink #f280a3; pink muda #ffb6c1; biru muda #cce5ff; ungu #a423b2; peach #f1ac8d.
- Durasi & easing: marquee 60s linear infinite; fade-up .6s ease-out forwards; sticker-rotate .6s ease-out forwards; sparkle 2s ease-in-out infinite; float 6s ease-in-out infinite (varian -3s); blob-morph 8s ease-in-out infinite; spin var(--animate-spin) — nilai var tidak dinyatakan; transisi all .2s/.3s; all .3s cubic-bezier(.34,1.56,.64,1); color .2s; filter/rotate/scale .3s ease-in-out; transform/box-shadow .3s ease-in-out.
- Keyframes: blob-morph, fade-up, float, marquee, sparkle, spin, sticker-rotate.
- Layout & mobile: breakpoint min-width 40/48/64/80/96rem; max-width 768px; H1 mentah `<h1 class="sr-only">Halcyon Co 42</h1>`.
- Yang BELUM TERAMATI: durasi/easing spin (var(--animate-spin) tidak dinyatakan).
- Raw: 0 `<video>`; 0 `<iframe>`; 19 `<img>`; 0 literal "USD". Harga $19.99 listing-only dan tidak ada di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Marquee strip press (marquee 60s linear infinite) | 60 detik | linear infinite | Terverifikasi |
| 2 | Fade-up (fade-up .6s ease-out forwards) | 0,6 detik | ease-out | Terverifikasi |
| 3 | Sticker rotate (sticker-rotate .6s ease-out forwards) | 0,6 detik | ease-out | Terverifikasi |
| 4 | Sparkle (sparkle 2s ease-in-out infinite) | 2 detik | ease-in-out infinite | Terverifikasi |
| 5 | Float (float 6s ease-in-out infinite) | 6 detik | ease-in-out infinite | Terverifikasi |
| 6 | Blob morph (blob-morph 8s ease-in-out infinite) | 8 detik | ease-in-out infinite | Terverifikasi |
| 7 | Spin (var(--animate-spin), nilai var tidak dinyatakan) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Transisi all (all .3s, tanpa easing) | 0,3 detik | tidak dinyatakan | Terverifikasi |
| 9 | Transisi tombol (all .3s cubic-bezier(.34,1.56,.64,1)) | 0,3 detik | cubic-bezier(.34,1.56,.64,1) | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 17/20.
