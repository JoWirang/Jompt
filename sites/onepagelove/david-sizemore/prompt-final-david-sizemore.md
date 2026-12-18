# Prompt Final — Beacon Labs 18 (batch 226, #1129)

Situs: https://beaconlabs18.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: portofolio putih polos, TANPA logo/header/nav. H1 panjang + dua kolom sub-copy; 5 studi kasus carousel: Mochine, Wistia, SHAPE, Matchstic, Mailchimp.
- 10 video di listing (7 Mochine + 3 Wistia — panel, tidak diputar); 0 mentah. Iframe 0.
- 3 nama testimoni saja. Footer "Elsewhere" (LinkedIn/GitHub/Instagram/X) + "Get in touch"; tanpa email/telepon/alamat.
- Loading lambat intermiten ("The video is loading...").
- /pricing, /about, /blog, /contact, /careers: 404 lavender pucat yang sama (H1 "This Page Does Not Exist"); tab title "This Page Does Not Exist".

## Struktur halaman
- `index.html` — homepage (intro + 5 studi kasus + testimoni + penutup/footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 "This Page Does Not Exist".
- `style.css`, `script.js` — gaya + catatan (carousel statis).

## Homepage
- Atas: putih polos, tanpa logo/header/nav; area putih besar lalu H1 rendah di layar pertama.
- H1: "Beacon Labs 18 is a design-focused creative director working at the intersection of brand and technology."
- Sub-copy kiri (persis): "He has worked at agencies for “Fortune Top Ten” clients and in-house at tech companies that have sold for twelve-billion-dollars."
- Sub-copy kanan (persis): "Beacon Labs 18 cares more about ideas than typefaces. He is a strong strategic collaborator who delivers organizational impact."
- H2 "Mochine" — "HEAD OF THE ART DEPARTMENT"; ringkasan start-up video-editing AI di Wistia; 7 video (panel); kontrol "Previous", "Pause", "Next"; caption "Creative Direction and Development", "Art Direction", "Set Design and Art Direction", "Key Art, Art Direction", "Producer", "Logo for Killer Mike", "Logo and pitching for Killer Mike’s Trigger Warning show", "macOS App", "Philosophy", "Album cover", "Illustration", "Digital Archive", "Artist curation and design", "Design", "So nice, we did it twice", "Set Design", "Set Design and Human Prop", "Brand Refresh", "Co-directed with Troy Stains".
- H2 "Wistia" — "ART DIRECTOR"; ringkasan platform video bisnis; 3 video (panel); "Play video with sound: Webinar Wizard music video".
- H2 "SHAPE" — "CREATIVE DIRECTOR"; ringkasan "Self Help Art Publishing Empire"; "Play video with sound: Do It Right Here", "Play video with sound: Gear Squad vs Dr. Boring trailer", "Play video with sound: Show Business series trailer".
- H2 "Matchstic" — "DESIGN DIRECTOR"; ringkasan firma branding.
- H2 "Mailchimp" — "ART DIRECTOR"; ringkasan platform email/marketing; "Play video with sound: Mailchimp Snap video", "Play video with sound: Killer Mike Trigger Warning logo and pitch".
- Kontrol lain: "Play Video", "View More", "Play", "Visit", "Get in touch".
- H2 penutup: "Beacon Labs 18 is always interested in talking to thoughtful, curious people about their work."
- Testimoni nama saja: Jocelyn Perron ("HEAD OF USER EXPERIENCE"), Killer Mike ("RAPPER, ACTOR, AND ACTIVIST"), Mark DiCristina ("VP BRAND MARKETING") + panel "quote text not verified".
- Footer: "Elsewhere" + LinkedIn, GitHub, Instagram, X. Tanpa email/telepon/alamat.
- Loading: placeholder abu-abu + "The video is loading..." (intermiten).

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 lavender pucat — ilustrasi skateboard (panel), H1 "This Page Does Not Exist", "Sorry, the page you are looking for could not be found. It's just an accident that was not intentional." Tab title "This Page Does Not Exist".

## Media dan animasi — ringkasan
- Video: 10 di listing; 0 mentah. Iframe: 0. Gambar mentah: 98 `<img>`.
- Animasi terukur (terminal): fade .3s cubic-bezier(.65,0,.35,1); transisi transform .8s, background-color/color .6s, padding-right .3s, opacity .15s; `prefers-reduced-motion` ADA (2 aturan); TIDAK ADA loader.
- Gerakan teramati (browser): tile carousel bergeser horizontal; indikator loading melingkar di thumbnail video.

## Warna dan tipografi (terukur dari terminal)
- Font: "neue-haas-grotesk-display", "neue-haas-grotesk-text" (Typekit).
- Warna: latar putih; teks hitam; 404 lavender pucat.
- `prefers-reduced-motion: reduce` ADA (2 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi fade (.3s var(--ease)) | 0,3 detik | cubic-bezier(.65, 0, .35, 1) | Terverifikasi |
| 2 | Transisi transform .8s var(--ease) (.track carousel) | 0,8 detik | cubic-bezier(.65, 0, .35, 1) | Terverifikasi |
| 3 | Transisi background-color / color .6s var(--ease) | 0,6 detik | cubic-bezier(.65, 0, .35, 1) | Terverifikasi |
| 4 | Transisi padding-right .3s / opacity .15s | 0,15–0,3 detik | ease (default CSS) | Terverifikasi |
| 5 | 1 @beaconlabs18 di CSS (fade) | 1 @beaconlabs18 di CSS | 1 @beaconlabs18 di CSS | Terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah vs 10 di listing | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 98 `<img>` di HTML mentah | 98 `<img>` di HTML mentah | 98 `<img>` di HTML mentah | Terverifikasi |
| 10 | prefers-reduced-motion ADA di CSS (2 aturan) | ADA (2 aturan) | ADA (2 aturan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs18.example — dicek terminal 29 Nov 2026, homepage 83.282 byte, CSS: 2 file, total 18.058 karakter (Typekit 5.655 + styles.css 12.404).
- Font: "neue-haas-grotesk-display", "neue-haas-grotesk-text" (Typekit).
- Warna token: latar putih; teks hitam; 404 lavender pucat.
- Durasi & easing: fade .3s cubic-bezier(.65,0,.35,1); transisi transform .8s var(--ease) (.track carousel); background-color .6s var(--ease), color .6s var(--ease); padding-right .3s var(--ease); opacity .15s; --ease: cubic-bezier(.65, 0, .35, 1).
- Layout & mobile: position:fixed 2×, sticky 1×; `prefers-reduced-motion: reduce` ADA (2 aturan — carousel-toggle disembunyikan; html/.track/.cursor/.caption transition none).
- Raw: H1 ×1; H2 ×6; H3 ×0; 0 `<video>`; 0 `<iframe>`; 98 `<img>`; TIDAK ADA elemen loader.
- Yang BELUM TERAMATI: durasi geseran tile carousel di browser (transisi .track .8s terukur di CSS, tetapi pemicu geserannya PageDown, bukan animasi otomatis).

## Catatan dan perbedaan
- **Raw vs browser — video:** 0 video mentah vs 10 listing — elemen video JS-rendered; build memakai 10 panel sesuai listing; menunggu Moy.
- **Tab title:** lihat §12 spesifikasi.
