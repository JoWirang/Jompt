# Prompt Final — Halcyon Co Prime (batch 228, #1137)

Situs: https://halcyoncoprime.example (redirect ke https://halcyoncoprime.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: hero video full-screen autoplay (Mux); logo "Halcyon Co Prime"; "Menu" + hamburger; H1 "Videoproductie Groningen" kiri bawah; bentuk parallelogram putih kanan bawah.
- H2 intro "Filmmaker uit Groningen"/"uut Grunn"/"Verhalen die blijven hangen"/"Video's die je wél afkijkt" (bergantian "uit Groningen"/"uut Grunn"); H2 "Over Halcyon Co Prime"; H2 "Project" (My year 2025 / Groningen stad — Regiofilm / Holland Malt — Bedrijfsfilm); H2 "Bekijk ook"; H2 "Contact" listing-only di footer.
- Footer: hello@halcyoncoprime.example + +31 6 27 45 70 06 (tanpa alamat); Socials; "Trotse samenwerkingen" (daftar partner tidak diklaim); "Made by Studio Kogel"; "©2026 Halcyon Co Prime".
- SEMUA 6 URL redirect ke https://halcyoncoprime.example (tab title sama); TIDAK ADA 404; kelima sub-halaman Inggris tidak ada sebagai halaman distinct. Video 2 (listing), iframe 0. Tanpa harga/testimoni.

## Struktur halaman
- `index.html` — homepage (hero video + intro + Over Halcyon Co Prime + Project + Bekijk ook + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — top homepage + panel catatan redirect.
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Hero video (panel berlabel): logo "Halcyon Co Prime"; "Menu" + hamburger; H1 "Videoproductie Groningen"; bentuk parallelogram putih.
- Intro H2: "Filmmaker uit Groningen" / "uut Grunn" / "Verhalen die blijven hangen" / "Video's die je wél afkijkt".
- "Over Halcyon Co Prime" (H2) + ringkasan + "Meer over mij".
- "Project" (H2): H3 "My year 2025" (tanpa label), "Groningen stad" — "Regiofilm", "Holland Malt" — "Bedrijfsfilm"; "Alle projecten".
- "Bekijk ook" (H2): Home / Over Halcyon Co Prime / Projecten / Contact.
- Footer: H2 "Contact" (listing-only); hello@halcyoncoprime.example; +31 6 27 45 70 06; "Klik om te kopiëren"/"Gekopieerd!"; "Stuur een berichtje via WhatsApp"; Socials; "Trotse samenwerkingen"; "Made by Studio Kogel"; "©2026 Halcyon Co Prime".
- Gambar: 0 decoded di screenshot listing (citra terlihat secara visual).

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: redirect ke https://halcyoncoprime.example — hanya top homepage; TIDAK ADA konten distinct, TIDAK ADA 404. Tab title sama di keenam halaman.

## Media dan animasi — ringkasan
- Video: 2 di listing (Mux); 0 `<video>` mentah. Iframe: 0. Gambar mentah: 30 `<img>`.
- Animasi terukur (terminal): grain .6s steps(1,end) infinite; loader-fill-in .7s cubic-bezier(.38,.005,.215,1) forwards; transisi transform .5s cubic-bezier(.33,1,.68,1) + opacity 1s; opacity .3s ease; all .5s cubic-bezier(.16,1,.3,1); transform .6s var(--np-ease); loader ADA; position:fixed 15 aturan.

## Warna dan tipografi (terukur dari terminal)
- Font: Pacaembu.
- Warna: latar #121212; teks #efeeec; aksen #ff6b6b; #25D366; #5766ab.
- `prefers-reduced-motion: reduce` ADA di CSS (3 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi grain (.6s steps(1,end) infinite) | 0,6 detik | steps(1, end) | Terverifikasi |
| 2 | Animasi loader-fill-in (.7s cubic-bezier(.38,.005,.215,1) forwards) | 0,7 detik | cubic-bezier(.38,.005,.215,1) | Terverifikasi |
| 3 | Transisi transform .5s cubic-bezier(.33,1,.68,1) + opacity 1s | 0,5 detik / 1 detik | cubic-bezier(.33,1,.68,1) | Terverifikasi |
| 4 | Transisi opacity .3s ease | 0,3 detik | ease (default CSS) | Terverifikasi |
| 5 | Transisi all .5s cubic-bezier(.16,1,.3,1) | 0,5 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 6 | Loader ADA di HTML mentah (.loader, .loader-fill .7s) | 0,7 detik | cubic-bezier(.38,.005,.215,1) | Terverifikasi |
| 7 | 2 video di listing browser (Mux; 0 `<video>` di HTML mentah) | 2 video di listing browser | 2 video di listing browser | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 30 `<img>` di HTML mentah | 30 `<img>` di HTML mentah | 30 `<img>` di HTML mentah | Terverifikasi |
| 10 | `prefers-reduced-motion` ADA di CSS (3 aturan) | ADA (3 aturan) | ADA (3 aturan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyoncoprime.example (redirect ke https://halcyoncoprime.example) — dicek terminal 29 Nov 2026, homepage 136.790 byte, CSS: 1 file (/_astro/contact.SYMl1sEy.css), total 58.390 karakter.
- Font: Pacaembu.
- Warna token: latar #121212/#131313/#1D1D1D; teks #efeeec; aksen #ff6b6b; #25D366; #5766ab/#5f6fb6.
- Durasi & easing: grain .6s steps(1,end) infinite; loader-fill-in .7s cubic-bezier(.38,.005,.215,1) forwards; transisi transform .5s cubic-bezier(.33,1,.68,1) + opacity 1s, opacity .3s ease, all .5s cubic-bezier(.16,1,.3,1), transform .6s var(--np-ease) = cubic-bezier(.625,.05,0,1), scale .735s .05s var(--button-040-ease-hover), translate var(--button-040-duration=.5s) var(--button-040-ease-hover); easing tersering ease (20×), cubic-bezier(.625,.05,0,1) (8×), cubic-bezier(.16,1,.3,1) (7×).
- Layout & mobile: breakpoint 480/768/1200/1920px; position:fixed 15 aturan; `prefers-reduced-motion` ADA (3 aturan).
- Raw: H1 ×1 ("Videoproductie Groningen"); H2 ×2; H3 ×0 (H3 proyek + H2 "Project"/"Bekijk ook"/"Contact" dirender JS); 0 `<video>` mentah (video Mux = elemen custom `mux-video`); 0 `<iframe>`; 30 `<img>`; title mentah cocok dengan tab title browser.
- Yang BELUM TERAMATI: durasi pasti pergantian heading intro "uit Groningen"/"uut Grunn" (teramati bergantian, interval tidak terukur); durasi frame transisi hitam saat navigasi /about.

## Catatan dan perbedaan
- **Raw vs browser — heading:** H1 mentah "Videoproductie Groningen" COCOK dengan listing; H3 proyek dan H2 "Project"/"Bekijk ook"/"Contact" TIDAK ADA di HTML mentah (dirender JS) — build memakai heading sesuai listing browser; menunggu Moy.
- **Raw vs browser — video:** 2 video di listing browser (Mux), 0 `<video>` di HTML mentah.
- **Redirect:** keenam URL redirect ke https://halcyoncoprime.example tab title sama.
- **Footer:** H2 "Contact" + detail kontak bertumpu pada listing, bukan screenshot footer; daftar partner tidak diklaim.
