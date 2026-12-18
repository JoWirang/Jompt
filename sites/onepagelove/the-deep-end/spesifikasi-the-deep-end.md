# Spesifikasi — Northbound 71 (batch 218, #1087)

Situs: https://northbound71.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: satu halaman event — foto air/kolam renang biru memenuhi viewport, panel event abu-abu tembus pandang di tengah (PINNED di atas saat scroll); H1 "Northbound 71" (ditampilkan "Northbound 71" besar), H2 "Giving Radiance", "Wednesday, December 2nd 5–8 PM", "636 N Almont Dr, West Hollywood", "RENPHO", "RSVP", H2 "In Partnership With:"; kolom gambar kanan 14 foto (panel berlabel); H2 "Northbound 71" listing-only di akhir halaman (teks biasa + catatan); TANPA header/navigasi/logo, TANPA footer, TANPA email/telepon; TANPA harga/testimoni.
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) 404 polos: H1 "Page not found" SAJA, tanpa copy/link/navigasi lain.
- Video: 0 di listing; 2 di HTML mentah. Iframe: 0. Gambar mentah: 17 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage event.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 polos yang sama.
- `style.css`, `script.js` — gaya + fade-in panel (opacity .75s, --ease-quart terukur).

## §3 Homepage
- Latar foto air biru memenuhi viewport (direplikasi sebagai panel gradasi biru, tanpa gambar); panel event abu-abu tembus pandang di tengah, PINNED di atas selama scroll (position:fixed terverifikasi di CSS: .block position:fixed; inset:0; z-index:200).
- H1 "Northbound 71" (Title Case di HTML, CSS uppercase); H2 "Giving Radiance"; "Wednesday, December 2nd 5–8 PM"; "636 N Almont Dr, West Hollywood"; "RENPHO"; tombol "RSVP"; ringkasan paragraf: undangan malam penuh cahaya, kehangatan dan kebersamaan untuk merayakan peluncuran RENPHO Eyeris 3 eye massager, digambarkan sebagai eye massager paling disukai, kini edisi terbatas Pearl White.
- H2 "In Partnership With:"; "RENPHO".
- Kolom gambar kanan (di-scroll, gambar baru muncul tiap langkah): 14 panel berlabel — "face 1", "Artemis II white", "hands", "neck", "space shape", "eyeris white", "sun", "back", "bubble", "scale", "circle", "water water", "sun 2", "hands 2 BW"; tanpa caption/harga.
- H2 "Northbound 71" listing-only (di listing setelah gambar, di akhir halaman; tidak terlihat di view mana pun) — dibangun sebagai teks biasa + panel catatan.
- Area putih besar di separuh kiri di bawah panel event saat scroll; ruang putih di bawah gambar terakhir (tanpa footer). Saat reload halaman sempat tampil layar abu-abu pucat dengan teks samar, lalu fade-in ke foto + panel (tanpa durasi terukur di browser).

## §4 Sub-halaman
- Semua 5 sub-halaman 404 polos yang sama: H1 "Page not found" SAJA, di kiri atas halaman putih kosong; tanpa heading lain, copy, link, gambar atau navigasi. Tab title: "Page not found — Northbound 71". Tab title homepage: "Northbound 71".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 2 di HTML mentah (loop muted playsinline, preload none). Iframe: 0. Gambar mentah: 17 `<img>` (14 di listing; dibangun sebagai panel berlabel).
- Tanpa @northbound71 di CSS; transisi opacity .5s/.75s var(--ease-quart), transform .4s/.75s, grid-template-rows .75s var(--ease-quart-inout); panel event position:fixed.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: PP Neue York (sans) + monospace.
- Warna: latar foto air biru; panel abu-abu tembus pandang; teks putih di panel.
- Breakpoint: 768px / 992px / 1200px. `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes: 0 (tidak ada @northbound71 di CSS).
- Transisi: opacity .5s var(--ease-quart) / .75s var(--ease-quart); transform .4s var(--ease-quart) / .75s; grid-template-rows .75s var(--ease-quart-inout); --ease-quart = cubic-bezier(.165,.84,.44,1); --ease-quart-inout = cubic-bezier(.76,0,.24,1); easing tersering ease (14×).
- Panel event: .block position:fixed; inset:0; z-index:200; pointer-events:none.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi opacity .5s/.75s var(--ease-quart) | 0,5–0,75 detik | cubic-bezier(.165,.84,.44,1) | Terverifikasi |
| 2 | Transisi transform .4s/.75s var(--ease-quart) | 0,4–0,75 detik | cubic-bezier(.165,.84,.44,1) | Terverifikasi |
| 3 | Transisi grid-template-rows .75s var(--ease-quart-inout) | 0,75 detik | cubic-bezier(.76,0,.24,1) | Terverifikasi |
| 4 | .block position:fixed (panel event pinned) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | 2 `<video>` di HTML mentah (loop muted playsinline) | 2 `<video>` di HTML mentah | 2 `<video>` di HTML mentah | Terverifikasi |
| 6 | Tanpa @northbound71 di CSS | tidak ada @northbound71 di CSS | tidak ada @northbound71 di CSS | Terverifikasi |
| 7 | Fade-in saat reload (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Kolom gambar bergerak saat scroll (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Area putih besar saat scroll (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 2 di HTML mentah (loop muted playsinline, preload none); 0 di listing. Iframe: 0. Gambar mentah: 17 `<img>` (14 di listing; dibangun sebagai panel berlabel).

## §10 Testimoni
- Tidak ada testimoni; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga; RENPHO Eyeris 3 hanya disebut di paragraf event, tanpa harga.

## §12 Catatan dan perbedaan
- **Raw H1 berbeda dari browser:** H1 mentah "Northbound 71" (satu kata) — build mengikuti browser ("Northbound 71", ditampilkan "Northbound 71"). Menunggu verifikasi Moy.
- **Raw H2 berbeda dari browser:** H2 mentah "In Partnership With" (tanpa titik dua) — build mengikuti browser ("In Partnership With:"). H2 mentah hanya 1; H2 "Giving Radiance" dan H2 "Northbound 71" (listing-only) tidak ada di HTML mentah (di-render JS).
- **Raw `<video>` (2) vs listing (0):** 2 tag `<video>` loop muted playsinline di HTML mentah, tidak ada di listing browser — dicatat di sini saja, tidak dibangun sebagai video (0 `<video>` di build).
- **Raw `<img>` (17) vs listing (14):** dicatat di sini saja; 14 panel berlabel dibangun dari listing.
- **Raw HTML (terminal):** 1 H1; 1 H2; 0 H3; 2 tag `<video>`; 0 `<iframe>`; 17 `<img>`; 0 literal "USD".
- **Tab title:** homepage "Northbound 71"; sub-halaman "Page not found — Northbound 71".
- **§8A counts:** V=7, B=3, X=0. Filled: 14/20.
