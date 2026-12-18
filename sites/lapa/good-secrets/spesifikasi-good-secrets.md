# SPESIFIKASI REPLIKA — Meridian Studio 31 (#749, Lapa, batch 150)

## 1. IDENTITAS
- Situs: Meridian Studio 31 — https://meridianstudio31.example
- Nomor: #749 (fase 2 Lapa)
- Folder: `lapa/good-secrets/`
- Judul tab: "Meridian Studio 31"
- Meta description (terminal): tidak tercatat di HTML mentah (Framer; meta description tidak ditemukan).

## 2. RINGKASAN
Meridian Studio 31 adalah creative studio kecil yang purposefully small & nimble. Homepage hijau lime dengan hero besar "GREAT" / "Meridian Studio 31", tombol "PLAY REEL", statement "THE SECRET TO MAKING GREAT WORK IS KNOWING GOOD PEOPLE", section Our Work (3 proyek), Good People, Services (8 label), dan footer CTA "WOW. YES. SOLD." / "GET IN TOUCH". /about live (H1 "OUR NOT-SO-SECRET SAUCE: TRUST YOUR TEAM"). /pricing, /blog, /contact, /careers semuanya Framer 404 tanpa H1. TIDAK ADA harga atau cookie dialog.

## 3. STRUKTUR NAVIGASI
- Header: STICKY/fixed — tetap terlihat di atas selama scroll. Ikon hamburger kiri atas, mark kupu-kupu kecil di tengah atas, ikon email dan Instagram kanan atas. TIDAK ADA link nav teks atau tombol header; menu tidak dibuka (klik tidak diizinkan saat observasi).
- Hero: logo lingkaran "Meridian Studio 31" dengan kupu-kupu di kanan atas.
- Footer: "WOW. YES. SOLD.", "GET IN TOUCH", "Say hello - hello@meridianstudio31.example", "© 2026 Meridian Studio 31". Teks ekstrak juga menunjukkan "wow.yes.sold." dan "getintouch".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline Framer): hijau lime `--token-...:#d3ed6b` (latar hero); teks #0e0e0e; token lain: #58ba98, #6464ff, #db53e2, #efefef, #f1584b.
- Font (terminal): "Inter" (body) + "Spoof Medium" / "Spoof Regular" (display) + "Tay Kari Regular" (script). Ukuran teks di CSS inline hanya 12px dan 16px yang tercatat sebagai nilai font-size eksplisit.
- Breakpoint (terminal, Framer): 810px, 1200px, 1800px (min-width 1800px; 1200–1799.98px; 810–1199.98px; max-width 809.98px).
- Radius (terminal): TANPA border-radius di CSS inline.

## 5. URUTAN SECTION HOMEPAGE
1. Hero (latar hijau lime) — teks besar "GREAT" / "Meridian Studio 31"; sub-teks "A purposefully small & nimble creative studio"; "SCROLL" kiri bawah; tombol "PLAY REEL" di tengah (tidak diklik).
2. Statement — heading "THE SECRET TO MAKING GREAT WORK IS KNOWING GOOD PEOPLE" dengan ikon kecil. Ringkasan: studio kecil dan nimble yang merakit orang-orang berbakat per proyek.
3. "OUR WORK" / "FEATURED" — "HBO Original U.S. Against the World", "Cash App F1", "GitHub Universe ’25", masing-masing dengan link "SEE IT ALL". Area gambar work tampil sebagai blok warna solid (olive, ungu/biru, warna datar lain) tanpa konten fotografis, lingkaran hitam di tengah beberapa tampilan — dibangun sebagai panel blok warna (pending), bukan foto.
4. "GOOD PEOPLE" — ringkasan: orang yang tepat, dirakit di sekitar tujuan bersama, membuat perbedaan; link "SEE IT ALL".
5. "SERVICES" — "BRAND IDENTITY", "STRATEGY", "SOCIAL & CONTENT", "CAMPAIGNS", "MOTION & 3D", "EXPERIENTIAL", "DEVELOPMENT", "AI".
6. Footer CTA — "WOW. YES. SOLD." dan "GET IN TOUCH", "Say hello - hello@meridianstudio31.example".

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun; tidak ada mata uang atau tabel harga. /pricing adalah 404.
- Angka: tidak ada angka harga/statistik yang tercatat.

## 7. DETAIL HOMEPAGE
- Video: TERLIHAT tapi TIDAK DIPUTAR — tombol "PLAY REEL" di homepage dan persegi video abu-abu dengan segitiga play di atas H1 /about; tidak diklik, tidak ada video yang terlihat bermain. 9 <video> ada di HTML mentah (video banner loop muted playsinline). Dibangun sebagai panel berlabel.
- Cookie dialog: TIDAK ADA — 0 "cookie" di HTML mentah; tidak ada banner/teks/tombol consent. Footer hanya punya link "Cookie settings" (tidak dibangun sebagai dialog).
- Loader: TIDAK ADA loader teks/spinner/layar loading bernama — 0 "loader" di HTML mentah. Capture pertama homepage berupa layar hijau lime solid hanya dengan ikon hamburger sebelum hero muncul di tampilan berikutnya.
- Gambar: area gambar work tampil sebagai blok warna solid (pending) — dicatat sebagai gambar pending, bukan foto.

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

## 8. KOMPONEN & INTERAKSI
- Tombol "PLAY REEL": di build hanya meng-scroll ke panel showreel berlabel (video tidak diputar — sesuai observasi).
- Menu hamburger: tidak dibuka saat observasi; di build berupa tombol tanpa menu (isi menu tidak tercatat).
- TIDAK ADA transisi/animasi yang terukur di CSS inline (Framer JS-driven).

## 9. SUBPAGE
- /pricing, /blog, /contact, /careers — SEMUANYA Framer 404 yang sama: judul "Page Not Found | Framer", teks "Page not found" dan "This page doesn’t exist or has moved.", link "Back to home". TANPA H1, harga, atau konten lain.
- /about — live. Judul: "Our Not-So-Secret Sauce". H1: "OUR NOT-SO-SECRET SAUCE: TRUST YOUR TEAM". Teks atas: "From small startups to global corporations, we’ve served just about everything—and we know the bits we’re best at." Persegi video abu-abu dengan segitiga play di atas heading, tidak bermain. Heading berikutnya yang mulai terlihat di bawah: "OUR" (heading berikutnya di halaman adalah "OUR MANIFESTO"). Header sama (hamburger, kupu-kupu, email, Instagram). Kata layanan yang terlihat di teks halaman: "3D", "2D", "ANIMATION", "DESIGN", "UI/UX", "EDITING", "FILM/TV", "SCRIPTING", "CHARACTER", "EXPLAINER", "PRODUCT", "EXPERIENTIAL", "REAL-TIME", "STRATEGY", "CAMPAIGN", "OOH".

## 10. FOOTER
- "WOW. YES. SOLD.", "GET IN TOUCH", "Say hello - hello@meridianstudio31.example", "© 2026 Meridian Studio 31".

## 11. ALUR PENGGUNA
- Homepage → scroll (Statement → Our Work → Good People → Services) → footer CTA. Nav /pricing, /blog, /contact, /careers → Framer 404; /about live.

## 12. YANG BELUM PASTI
- Isi menu hamburger tidak tercatat (tidak dibuka saat observasi).
- Teks H1 "Meridian Studio 31: The SECRET to making GREAT work is knowing GOOD people" TIDAK ditemukan di HTML mentah (Framer JS-rendered) — dibangun dari observasi browser.
- Durasi animasi Framer tidak ada di CSS/HTML — animasi Framer JS-driven, tidak tercatat.
- Meta description tidak ditemukan di HTML mentah.
- Foto work asli tidak terlihat (blok warna pending) — dibangun sebagai panel blok warna.
