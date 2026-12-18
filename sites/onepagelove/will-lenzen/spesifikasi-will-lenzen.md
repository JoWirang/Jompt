# Spesifikasi — Solstice Works 79 (batch 221, #1105)

Situs: https://solsticeworks79.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: hero pucat berlatar bayangan daun, mark "WL" tulisan tangan kiri atas, dua tombol ikon kanan atas; H1 "Design partner for ambitious teams" SEEN + subheading "I build human experiences that solve challenging problems with thoughtful design." SEEN; screenshot proyek besar miring di bawahnya; player "Burū nōto" tetap di kanan bawah di SEMUA halaman (tanpa audio/autoplay); slider "Scrub through projects" (nilai 1 di listing) — kartu proyek miring/berubah saat scroll; kartu proyek Sunbound/Fintech, Lamina1/Creator economy, Northstar/Fintech, Onword/Storytech, Lot2/Storytech, Even Financial/Fintech (carousel mengulang kartu saat loop); tab "Design projects" / "Kind words" / "About me" — panel "Kind words" (testimoni) dan "About me" TIDAK PERNAH dibuka (klik dilarang) → isinya TIDAK dibangun; footer H2 "Ready to chat?" SEEN + "Say hello" (ke /contact) + "© 2026 Solstice Works 79" + link "Writing", "Poetry", "Photos".
- /about REAL: H1 "About" listing-only (teks biasa + catatan); copy terlihat "Studio / Gachapon" dan "RESET"; listing-only "0 of 12 capsules collected" (teks biasa + catatan); mesin gachapon putih dengan kapsul berwarna, 12 lingkaran kecil kiri atas, tombol "Reset the machine"; link "Home", "Studio", "Email Solstice Works 79" + tombol "Menu" + player "Burū nōto".
- /pricing, /blog, /contact, /careers: 404 (H1 "404" SEEN + H2 "This page could not be found." SEEN) + link "Home", "Email Solstice Works 79" + tombol "Menu" + player "Burū nōto". Tautan "Say hello" di homepage mengarah ke /contact yang mengembalikan 404 ini.
- Video: 0 di listing; 1 `<video>` di HTML mentah (/video/homepage-video.mp4, muted loop, preload metadata — vs 0 di listing browser). Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (hero + slider proyek + tab + footer + player).
- `about.html` — halaman REAL (gachapon).
- `pricing.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 identik (H1 "404" + H2 "This page could not be found.").
- `style.css`, `script.js` — gaya + player tanpa audio.

## §3 Homepage
- Header: mark "WL" (tulisan tangan, teks biasa); dua tombol ikon kanan atas; link listing-only "Home", "Email Solstice Works 79" + tombol "Menu" (teks biasa).
- Hero: latar bayangan daun (panel berlabel, video latar bergerak — tombol "Pause video" listing-only, teks biasa + catatan); H1 "Design partner for ambitious teams"; subheading "I build human experiences that solve challenging problems with thoughtful design."; screenshot proyek besar miring (panel berlabel); slider "Scrub through projects" (nilai 1).
- Proyek: tab "Design projects" (aktif), "Kind words", "About me"; panel "Kind words" dan "About me" TIDAK dibangun (tidak pernah dibuka — catatan panel, tanpa nama testimoni); kartu Sunbound/Fintech, Lamina1/Creator economy, Northstar/Fintech, Onword/Storytech, Lot2/Storytech, Even Financial/Fintech; "All projects".
- Footer: H2 "Ready to chat?"; "Say hello" (ke /contact); "Writing", "Poetry", "Photos"; "X", "LinkedIn", "Substack" listing-only (teks biasa + catatan); "© 2026 Solstice Works 79".
- Player "Burū nōto" tetap kanan bawah (panel, tanpa audio/autoplay; tombol "Play music" / "Next song" listing-only).
- Tidak ada email/alamat/telepon; tidak ada harga.

## §4 Sub-halaman
- /about (REAL): H1 "About" listing-only (teks biasa + catatan); "Studio / Gachapon"; "RESET"; "0 of 12 capsules collected" listing-only (teks biasa + catatan); mesin gachapon putih berkapsul warna + 12 lingkaran kecil kiri atas (panel berlabel) + tombol "Reset the machine"; link "Home", "Studio", "Email Solstice Works 79" + tombol "Menu" + player "Burū nōto".
- /pricing, /blog, /contact, /careers: 404 identik — H1 "404"; H2 "This page could not be found."; link "Home", "Email Solstice Works 79" + tombol "Menu" + player "Burū nōto"; selebihnya putih kosong.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 `<video>` di HTML mentah (/video/homepage-video.mp4, muted loop, preload metadata — dicatat di §12, menunggu verifikasi Moy). Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 34 `<img>` (listing browser 44 gambar; gambar hero berbeda antar load: pertama layar story/Imagery, buka ulang dashboard "Cedar Crest" Accounts — judul/H1/copy identik, bukan varian kedua).
- Animasi terukur (terminal): keyframes (13) — logo-draw 1.62s linear delay 0.2s; video-glyph 0.65s var(--ease-standard); eq-bounce 1s ease-in-out infinite; gleam-ring-fade 1.3s var(--ease-standard); gleam-spin 1.3s var(--ease-standard); marquee-slide var(--marquee-duration, 90s) linear infinite; status-dot-beat 3s var(--ease-standard) infinite; status-pulse 3s var(--ease-standard) infinite; tw-shimmer var(--shimmer-duration, 2s) linear infinite; enter/exit 0.15s ease (default Tailwind); papers-land dan vhs-land ADA sebagai keyframes TANPA deklarasi animation di CSS (durasi tidak tercatat); --ease-standard: cubic-bezier(.25, .1, .25, 1); kelas durasi 75/100/150/200/300; transisi default 0.15s; transisi opacity 1.2s var(--ease-standard); `prefers-reduced-motion: reduce` ADA di CSS.
- Gerakan teramati di browser tanpa durasi terukur: latar hero bergerak (tombol "Pause video"); kartu proyek miring/berubah saat scroll (slider "Scrub through projects").
- Image-check transien (4 gambar proyek unavailable di satu tampilan, 9 gambar di tampilan lain — kebanyakan di luar viewport; gambar terlihat di screenshot) — dicatat di §12 saja, BUKAN kegagalan terkonfirmasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: GeistSans, GeistMono, av05, Courier New.
- Warna: latar pucat #f7f5f0; teks gelap; player gelap.
- `prefers-reduced-motion: reduce` ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes (13): logo-draw (1.62s linear, delay 0.2s); video-glyph (0.65s var(--ease-standard)); eq-bounce (1s ease-in-out infinite); gleam-ring-fade (1.3s var(--ease-standard)); gleam-spin (1.3s var(--ease-standard)); marquee-slide (90s linear infinite); status-dot-beat (3s var(--ease-standard) infinite); status-pulse (3s var(--ease-standard) infinite); tw-shimmer (2s linear infinite); enter/exit (0.15s ease); papers-land dan vhs-land (keyframes ADA, TANPA deklarasi animation — durasi tidak tercatat).
- Transisi: default 0.15s; opacity 1.2s var(--ease-standard); opacity 0.15s.
- --ease-standard: cubic-bezier(.25, .1, .25, 1).
- Pilihan replika (dicatat, bukan nilai situs): player tanpa audio/autoplay; slider proyek hanya visual (range input); tidak ada durasi karangan.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | logo-draw | 1,62 detik | linear | Terverifikasi |
| 2 | marquee-slide | 90 detik | linear | Terverifikasi |
| 3 | status-dot-beat | 3 detik | cubic-bezier(.25,.1,.25,1) | Terverifikasi |
| 4 | status-pulse | 3 detik | cubic-bezier(.25,.1,.25,1) | Terverifikasi |
| 5 | gleam-ring-fade | 1,3 detik | cubic-bezier(.25,.1,.25,1) | Terverifikasi |
| 6 | gleam-spin | 1,3 detik | cubic-bezier(.25,.1,.25,1) | Terverifikasi |
| 7 | eq-bounce | 1 detik | ease-in-out | Terverifikasi |
| 8 | tw-shimmer | 2 detik | linear | Terverifikasi |
| 9 | video-glyph | 0,65 detik | cubic-bezier(.25,.1,.25,1) | Terverifikasi |
| 10 | papers-land / vhs-land (keyframes ada, tanpa deklarasi animation di CSS) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 1 `<video>` di HTML mentah (/video/homepage-video.mp4, muted loop, preload metadata); 0 di listing. Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 34 `<img>`.

## §10 Testimoni
- Tidak ada testimoni yang terlihat: panel "Kind words" tidak pernah dibuka; tidak ada nama testimoni. Tidak ada teks testimoni yang dikutip.

## §11 Harga
- Tidak ada harga di situs (portofolio desain, bukan toko).

## §12 Catatan dan perbedaan
- **Raw video berbeda dari browser:** 1 `<video>` di HTML mentah (/video/homepage-video.mp4, muted loop, preload metadata) vs 0 video di listing browser — build mengikuti browser (panel berlabel, tanpa video); dicatat di sini, menunggu verifikasi Moy.
- **Raw heading sama dengan browser:** H1 ×1 ("Design partner for ambitious teams"), H2 ×1 ("Ready to chat?") — cocok dengan listing browser.
- **Gambar hero berbeda antar load:** pertama layar story/Imagery, buka ulang dashboard "Cedar Crest" Accounts — judul/H1/copy identik, bukan varian kedua (dicatat di sini saja).
- **"Say hello" mengarah ke 404:** tautan footer "Say hello" mengarah ke /contact yang mengembalikan 404 — dicatat di sini saja.
- **Image-check transien:** 4 gambar proyek unavailable di satu tampilan, 9 gambar (kebanyakan di luar viewport) di tampilan lain — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×1; H2 ×1; 1 tag `<video>`; 0 `<iframe>`; 34 `<img>`; CSS eksternal 2 file (total 101.441 karakter); homepage 99.582 byte.
- **Tab title:** keenam halaman "Solstice Works 79".
- **§8A counts:** V=9, B=1, X=0. Filled: 18/20.
