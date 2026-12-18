# Spesifikasi — Bramble Labs 936 (batch 220, #1098)

Situs: https://bramblelabs936.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage gelap/hitam: header (logo Bramble Labs 936, nav "How it works" / "Features" / "Pricing" / "FAQ" / "Compare" / "Changelog", tombol biru "Try it for free"); pill "v1.3" — "Ambient backgrounds, pixel grid and bokeh"; H1 "Cinematic product shots in your browser." (SEEN); hero copy + "Early access price. $29 one-time."; panel demo live (layar device miring + panel kontrol FREESHOT/DEVICE, Image/Live/Path, STYLE, DISTANCE, MOTION); label "WHY Bramble Labs 936" + ringkasan; H2 "Drop. Tweak. Shot."; H2 "Works wherever you need it." (7 use-case); H2 "Built for the shot. Every time."; testimoni nama saja Edvard Vajgl; label "FEATURES" (Path mode, Freeshot, Effects, Ambient backgrounds, Transparency, Pixels); label "FAST TO DEEP"; H2 "Pick a preset. Or tweak every pixel." (10 preset); pricing "$29" one-time; FAQ H2 "Questions?" (8 pertanyaan, jawaban tidak dibuka); footer email hello@bramblelabs936.example.
- Semua 5 sub-halaman REDIRECT ke homepage — dibangun sebagai homepage top.
- Video: 8 di listing, semua "Unable to play media." (disabled); 0 di HTML mentah (JS-rendered). Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — homepage top (redirect ke homepage), masing-masing dengan catatan URL-nya.
- `style.css`, `script.js` — gaya + preset chip lokal (klik mengubah state aktif di halaman ini saja).

## §3 Homepage
- Header: logo "Bramble Labs 936" kiri atas; nav "How it works", "Features", "Pricing", "FAQ", "Compare", "Changelog"; tombol biru "Try it for free" kanan atas.
- Hero: pill/tautan "v1.3" — "Ambient backgrounds, pixel grid and bokeh" (SEEN); H1 "Cinematic product shots in your browser." (SEEN); "Drop an image or a video. Tilt it, tweak it, or frame it in a device. Export 4K."; "Early access price. $29 one-time."; "Try it for free".
- Panel demo live (labelled panel, bukan video): layar phone/device miring + panel kontrol kanan (FREESHOT / DEVICE, Image / Live / Path, STYLE, DISTANCE, MOTION); opsi MOTION: "None", "Float", "Drift", "Tilt Loop", "Pulse", "Showoff". Media demo berbeda antar load (chronograph/watch app; iPhone 17 Pro di latar purple/yellow + "demo.mp4" dan "4.5 MB"; panel teks chronograph) — variasi konten demo, BUKAN varian homepage kedua.
- Label "WHY Bramble Labs 936" (teks biasa, bukan heading); ringkasan: ditujukan untuk indie developer, desainer, dan founder yang meluncurkan produk sendiri; Bramble Labs 936 mengubah screenshot menjadi video sinematik di browser, tanpa After Effects atau motion designer. Kalimat listing-only (teks biasa + catatan): "Built for indie devs, designers, and founders launching their own products."; "Drop a screenshot, get a cinematic video with perspective tilt, ambient backgrounds, effects, device" (terpotong di listing); "No After Effects. No motion designer. All in your browser."
- Label "HOW IT WORKS" (teks biasa, bukan heading); H2 "Drop. Tweak. Shot." (SEEN); langkah "Drop" — "Drag any image or video onto the canvas. PNG, MOV, MP4, it all works."; "Tweak" — "Tilt, animate, light, add effects. One panel."; "Shot" — "Export PNG up to 4×, MP4 or WebM at 4K. Tweak live while it records."
- H2 "Works wherever you need it." (SEEN); use-case (SEEN): "Product Hunt launches", "App Store & Play Store", "Landing page heroes", "Social clips", "Case studies & portfolio", "Investor decks", "Client deliverables". Deskripsi satu kalimat di bawah ketujuh label use-case listing-only — tidak dibangun.
- H2 "Built for the shot. Every time." (SEEN).
- Testimoni: nama saja Edvard Vajgl ("Experience Designer") + panel "quote text not verified"; potret (panel berlabel).
- Label "FEATURES" (teks biasa, bukan heading); nama fitur (teks biasa, BUKAN heading — level tidak dinyatakan): "Path mode", "Freeshot", "Effects", "Ambient backgrounds", "Transparency", "Pixels". "Effects" — "Glitch, heat distortion, chromatic shift, shimmer sweeps. Stack freely until it looks exactly right."; "Ambient backgrounds" — "The background samples your video's dominant colours live. Bg breathes with the clip."; panel "Pixels" (labelled panel). Deskripsi lengkap "Path mode", "Freeshot", "Pixels", "Transparency" listing-only (sebagian terpotong) — tidak dibangun; deskripsi "Pixels" di listing dimulai "A subpixel mask that makes a flat screenshot read as a real screen. RGB stripe + scanline gap on the" (terpotong di listing). Ringkasan fitur: Path mode flythrough kamera/keyframe gratis; Freeshot kanvas datar dengan perspective tilt, shadow, following background; plus effects, ambient background, pixel/subpixel treatment, transparency/pilihan background.
- Label "FAST TO DEEP" (teks biasa, bukan heading); H2 "Pick a preset. Or tweak every pixel." (SEEN); ringkasan preset demo (preset "Atmospheres" sekali klik, iluminasi Key/Fill/Rim + arah cahaya, kontrol warna penuh, banyak device, browser-only tanpa install/akun, export 4K, depth of field, privasi default, live recording); preset: "None", "Arctic", "Sahara Dusk", "Barbie Blush", "Golden Boy", "Countly Green", "Prince", "Muted 80s", "Full Metal Jacket", "Turrell Haze"; "hover to zoom".
- Pricing: "One price."; "Everything included."; "$29"; "Early access price."; "One-time payment."; "No subscription. All future updates included."; "Buy Bramble Labs 936"; "Everything included. No tiers, no limits, no watermarks."
- FAQ: H2 "Questions?" (SEEN); 8 pertanyaan (SEEN di listing, tombol tidak dibuka): "Does it work on Windows?", "Do I need to install or sign up?", "What's the difference between Freeshot and Device mode?", "Can I use a screen recording?", "What is Ambient background?", "Where does my content go?", "How good is the export?", "Can I use it for client or commercial work?"; jawaban "Answer not recorded".
- Compare (nav): "vs Rotato", "vs Screen Studio", "vs Smartmockups", "vs Shots.so", "See all comparisons" — tercantum di navigasi, tidak dibuka; tidak ada konten perbandingan yang dibangun.
- Changelog: "v1.3" — "Ambient backgrounds, pixel grid and bokeh".
- Footer: wordmark besar "Bramble Labs 936"; email "hello@bramblelabs936.example"; tautan "Manifesto", "Changelog", "Compare", "Privacy Policy", "Terms", "Cookie Policy"; "© 2026 Bramble Labs 936. All rights reserved."; TANPA alamat/telepon.

## §4 Sub-halaman
- Semua 5 sub-halaman (pricing, about, blog, contact, careers) REDIRECT ke https://bramblelabs936.example — dibangun sebagai homepage top (H1 + hero copy + nav yang sama), masing-masing dengan catatan URL-nya. BUKAN halaman berbeda, BUKAN 404.
- Tab title keenam halaman sama: "Bramble Labs 936 — Cinematic product shots & app store preview videos in your browser".

## §5 Media dan animasi — ringkasan
- Video: 8 di listing, semua "Unable to play media." dan disabled (panel tampak sebagai panel still/gelap, bukan video yang diputar); 0 di HTML mentah (JS-rendered — dibangun sebagai panel berlabel). Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 0 `<img>` (2 gambar di listing: "Edvard Vajgl" dan "Pixels").
- Animasi terukur (terminal): preloader-drop-fall .9s linear; preloader-text-in 1.2s linear .3s forwards; logo-drop-idle 12s ease-in-out infinite; empty-halo-pulse 4s ease-in-out infinite; toast-in .22s cubic-bezier(.22,1,.36,1); toast-out .18s cubic-bezier(.4,0,1,1); phrase-sweep .7s cubic-bezier(.22,1,.36,1); login-drop-fall var(--drop-dur,3s) ease-in var(--drop-delay,0s) infinite. Keyframes (12): empty-halo-pulse, empty-halo-spin, login-drop-fall, logo-drop-idle, modal-in, modal-out, phrase-sweep, preloader-drop-fall, preloader-text-in, pulse, toast-in, toast-out.
- Gerakan teramati di browser tanpa durasi terukur: demo hero berubah antar load/tampilan (live/animated demo canvas, bukan gambar statis); tidak ada video yang diputar.
- Diskrepansi image-check browser (1 gambar unavailable di area Features/Pixels, 1 gambar 40×40 di posisi avatar testimoni, padahal panel dan potret tampak ada) + 2 tangkapan awal hitam sebelum konten demo ter-render — dicatat di §12 saja, BUKAN kegagalan terkonfirmasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Switzer (--font-sans); mono var(--font-mono).
- Warna: latar hitam/gelap; tombol biru.
- `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes (12): lihat §5. Terukur: preloader-drop-fall .9s linear; preloader-text-in 1.2s linear .3s forwards; logo-drop-idle 12s ease-in-out infinite; empty-halo-pulse 4s ease-in-out infinite; toast-in .22s cubic-bezier(.22,1,.36,1); toast-out .18s cubic-bezier(.4,0,1,1); phrase-sweep .7s cubic-bezier(.22,1,.36,1); login-drop-fall var(--drop-dur,3s) ease-in var(--drop-delay,0s) infinite.
- Tanpa durasi di CSS: keyframes empty-halo-spin, modal-in, modal-out, pulse (tidak ada deklarasi animation yang memakainya di CSS).
- Transisi: color .15s; filter .3s; duration-200/300 (kelas Tailwind).
- Preloader: kelas .preloader-wordmark dan .preloader-drop-o ada di CSS (animasi .9s + 1.2s); TIDAK ada elemen preloader di HTML mentah (JS-rendered).
- position:fixed 1×, sticky 1× (kelas utilitas).
- Pilihan replika (dicatat, bukan nilai situs): animasi logo-drop-idle 12s diterapkan pada panel demo sebagai pilihan replika; tidak ada durasi karangan lain.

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

## §9 Media
- Video: 0 di HTML mentah; 8 di listing (semua "Unable to play media." — dibangun sebagai panel berlabel). Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 0 `<img>`; 2 gambar di listing ("Edvard Vajgl", "Pixels").

## §10 Testimoni
- Nama saja: Edvard Vajgl ("Experience Designer"). Teks testimoni TIDAK dikutip — panel "quote text not verified".

## §11 Harga
- "$29" one-time, "Early access price.", "One-time payment.", "Buy Bramble Labs 936". Bukan produk e-commerce (tidak ada daftar produk).

## §12 Catatan dan perbedaan
- **Raw H1 berbeda dari browser:** 0 H1 di HTML mentah (JS-rendered) vs H1 "Cinematic product shots in your browser." SEEN di browser — build mengikuti browser. Menunggu verifikasi Moy.
- **Raw video berbeda dari browser:** 0 `<video>` di HTML mentah vs 8 di listing browser (semua "Unable to play media.") — build mengikuti browser (panel berlabel). Menunggu verifikasi Moy.
- **Raw gambar berbeda dari browser:** 0 `<img>` di HTML mentah vs 2 gambar di listing — build mengikuti browser (panel berlabel).
- **Diskrepansi image-check:** 1 gambar unavailable di area Features/Pixels (323,190 dan 323,474, 616×462) dan 1 gambar 40×40 di posisi avatar testimoni (932,904), padahal panel dan potret tampak ada — dicatat di sini saja, BUKAN kegagalan terkonfirmasi. Dua tangkapan awal hitam (tab /contact dan hero /blog) sebelum konten demo ter-render — timing load/render, bukan blank persisten.
- **Raw HTML (terminal):** H1 ×0; H2 ×0; 0 tag `<video>`; 0 `<iframe>`; 0 `<img>`; CSS eksternal 1 file (63.555 karakter); homepage 5.955 byte (JS app shell, `<div id="root">`).
- **Redirect:** semua 5 sub-halaman → homepage https://bramblelabs936.example
- **Tab title:** "Bramble Labs 936 — Cinematic product shots & app store preview videos in your browser" di keenam halaman.
- **§8A counts:** V=9, B=1, X=0. Filled: 18/20.
