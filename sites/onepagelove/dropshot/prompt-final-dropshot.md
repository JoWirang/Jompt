# Prompt Final — Bramble Labs 936 (batch 220, #1098)

Replika website https://bramblelabs936.example (Bramble Labs 936 — cinematic product shots di browser). Semua copy ditulis dari laporan inspeksi visual batch 220 bagian #1098; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: header + hero (H1 "Cinematic product shots in your browser.") + panel demo live + WHY + HOW IT WORKS + use-case + testimoni (nama saja) + FEATURES + preset + pricing $29 + FAQ + Compare + Changelog + footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — homepage top (redirect ke homepage), masing-masing dengan catatan URL-nya.

## Struktur homepage
- Header: logo "Bramble Labs 936"; nav "How it works", "Features", "Pricing", "FAQ", "Compare", "Changelog"; tombol biru "Try it for free".
- Hero: pill "v1.3" — "Ambient backgrounds, pixel grid and bokeh"; H1 "Cinematic product shots in your browser."; "Drop an image or a video. Tilt it, tweak it, or frame it in a device. Export 4K."; "Early access price. $29 one-time."; "Try it for free"; panel demo live (layar device miring + panel kontrol FREESHOT/DEVICE, Image/Live/Path, STYLE, DISTANCE, MOTION; opsi MOTION None/Float/Drift/Tilt Loop/Pulse/Showoff).
- Label "WHY Bramble Labs 936" (teks biasa); ringkasan WHY; kalimat listing-only (teks biasa + catatan): "Built for indie devs, designers, and founders launching their own products."; "Drop a screenshot, get a cinematic video with perspective tilt, ambient backgrounds, effects, device" (terpotong di listing); "No After Effects. No motion designer. All in your browser."
- Label "HOW IT WORKS" (teks biasa); H2 "Drop. Tweak. Shot."; langkah Drop/Tweak/Shot + copy; H2 "Works wherever you need it."; 7 label use-case (deskripsi satu kalimat listing-only — tidak dibangun).
- H2 "Built for the shot. Every time."; testimoni nama saja Edvard Vajgl (Experience Designer) + panel "quote text not verified"; panel potret.
- Label "FEATURES" (teks biasa); nama fitur (teks biasa, BUKAN heading): "Path mode", "Freeshot", "Effects", "Ambient backgrounds", "Transparency", "Pixels"; "Effects" — "Glitch, heat distortion, chromatic shift, shimmer sweeps. Stack freely until it looks exactly right."; "Ambient backgrounds" — "The background samples your video’s dominant colours live. Bg breathes with the clip."; panel "Pixels"; deskripsi lengkap Path mode/Freeshot/Pixels/Transparency listing-only — tidak dibangun; ringkasan fitur.
- Label "FAST TO DEEP" (teks biasa); H2 "Pick a preset. Or tweak every pixel."; ringkasan preset demo; preset None, Arctic, Sahara Dusk, Barbie Blush, Golden Boy, Countly Green, Prince, Muted 80s, Full Metal Jacket, Turrell Haze; "hover to zoom".
- Pricing: "One price."; "Everything included."; "$29"; "Early access price."; "One-time payment."; "No subscription. All future updates included."; "Buy Bramble Labs 936"; "Everything included. No tiers, no limits, no watermarks."
- FAQ: H2 "Questions?"; 8 pertanyaan; jawaban "Answer not recorded".
- Compare: "vs Rotato", "vs Screen Studio", "vs Smartmockups", "vs Shots.so", "See all comparisons" (tidak dibuka — tanpa konten); Changelog: "v1.3 — Ambient backgrounds, pixel grid and bokeh".
- Footer: wordmark "Bramble Labs 936"; "hello@bramblelabs936.example"; tautan Manifesto, Changelog, Compare, Privacy Policy, Terms, Cookie Policy; "© 2026 Bramble Labs 936. All rights reserved."; TANPA alamat/telepon.

## Gaya
- Latar hitam/gelap; teks terang; tombol biru.
- Font: Switzer.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b220-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs936.example — dicek terminal 29 Nov 2026, homepage 5.955 byte (JS app shell, `<div id="root">`), CSS eksternal 1 file (index.css, 63.555 karakter).
- Font: Switzer (--font-sans).
- Durasi & easing: 12 keyframes (empty-halo-pulse, empty-halo-spin, login-drop-fall, logo-drop-idle, modal-in, modal-out, phrase-sweep, preloader-drop-fall, preloader-text-in, pulse, toast-in, toast-out); preloader-drop-fall .9s linear; preloader-text-in 1.2s linear .3s forwards; logo-drop-idle 12s ease-in-out infinite; empty-halo-pulse 4s ease-in-out infinite; toast-in .22s cubic-bezier(.22,1,.36,1); toast-out .18s cubic-bezier(.4,0,1,1); phrase-sweep .7s cubic-bezier(.22,1,.36,1); login-drop-fall var(--drop-dur,3s) ease-in var(--drop-delay,0s) infinite; transisi color .15s, filter .3s; position:fixed 1×, sticky 1×; `prefers-reduced-motion: reduce` TIDAK ADA.
- Layout & mobile: breakpoint min-width 40rem / 48rem / 64rem / 80rem / 96rem.
- Yang BELUM TERAMATI: durasi perubahan demo hero antar load (live canvas, durasi tidak terukur); durasi keyframes empty-halo-spin, modal-in, modal-out, pulse (tidak ada deklarasi animation yang memakainya di CSS).
- Raw: H1 ×0 (JS-rendered — build mengikuti browser); H2 ×0; 0 tag `<video>` (listing browser 8 — dibangun sebagai panel); 0 `<iframe>`; 0 `<img>` (listing browser 2 — dibangun sebagai panel).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | preloader-drop-fall | 0,9 detik | linear | Terverifikasi |
| 2 | preloader-text-in | 1,2 detik (delay 0,3 detik) | linear | Terverifikasi |
| 3 | logo-drop-idle | 12 detik | ease-in-out | Terverifikasi |
| 4 | empty-halo-pulse | 4 detik | ease-in-out | Terverifikasi |
| 5 | toast-in | 0,22 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 6 | toast-out | 0,18 detik | cubic-bezier(.4,0,1,1) | Terverifikasi |
| 7 | phrase-sweep | 0,7 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 8 | login-drop-fall | 3 detik (var(--drop-dur, 3s)) | ease-in | Terverifikasi |
| 9 | Hero demo berubah antar load (live canvas, durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | 8 `<video>` di listing, tidak dapat diputar | 8 `<video>` di listing (tidak dapat diputar) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.
