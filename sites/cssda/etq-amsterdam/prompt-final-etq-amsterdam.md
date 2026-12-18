# Prompt Final — Cinder Works Two (batch 231, #1152)

Situs: https://cinderworkstwo.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 — TERMINAL DIBLOKIR (Cloudflare).

## Ringkasan
- Homepage: bar pengumuman hitam "Last chance." + hitung mundur + "30% off sitewide." + "Shop now"; header putih "ETQ." + nav (Black Friday merah); hero merah gelap "THE FINAL DAYS" / "BLACK FRIDAY" / "30% OFF EVERYTHING" / "Up to 70% on selected items." + hitung mundur 4 kotak + "Shop Black Friday".
- TANPA H1 di homepage. PageDown/Home tidak menggerakkan viewport (scroll aksi bekerja). 7 H2 semua SEEN; 8 item "Discover our styles." tanpa harga; 4 item "Everyday essentials." €129→€89, €89→€59, €149→€99, €119→€69; strip footer + rating 4.6/5 tanpa nama; footer lengkap (email, telepon, WhatsApp, alamat Groningen).
- /pricing /about /blog 404 bermerek ETQ; /contact 404 polos tanpa merek (TANPA H1); /careers → /pages/careers REAL. 0 video, 1 iframe "Support chat" (listing). TANPA nama testimoni.

## Struktur halaman
- `index.html` — homepage (bar pengumuman + header + hero merah + 7 H2 + 8 item + 4 item + newsletter + strip + footer; TANPA H1).
- `pricing.html` — 404 bermerek ETQ.
- `about.html` — 404 bermerek ETQ.
- `blog.html` — 404 bermerek ETQ.
- `contact.html` — 404 polos/tanpa merek (TANPA H1).
- `careers.html` — REAL top (H1 "Careers at ETQ" + 3 listing pekerjaan).
- `style.css` — gaya (putih, bar pengumuman hitam, hero merah gelap).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Bar pengumuman hitam; header putih; hero merah gelap + hitung mundur (1 detik per tick, teramati browser).
- TANPA H1 (panel catatan). PageDown/Home gagal — panel catatan.
- H2 "Made by specialists." + ringkasan; H2 "Discover our styles." + 8 item tanpa harga; H2 "Looks right. Feels good." + ringkasan; H2 "One pair. At least 25 people." + ringkasan; H2 "Everyday essentials." + 4 item; H2 "Something not right? Tell us." + ringkasan; H2 "Not sure yet?" + newsletter.
- Strip footer + footer lengkap + panel support chat.

## Sub-halaman
- /pricing, /about, /blog: 404 bermerek ETQ — H1 "Page not found" + "The link may be incorrect, or the page has been removed." + "Continue shopping" + "Discover something new". Tab title "404 Not Found - Cinder Works Two".
- /contact: 404 polos — TANPA H1; H3 "Something went wrong." / "What happened?" / "What can I do?"; "404 Not Found"; "Return to the previous page." Tab title "404 Not Found".
- /careers: redirect ke /pages/careers — H1 "Careers at ETQ" + telepon "085 40 13 553" + hello@cinderworkstwo.example + 3 listing pekerjaan. Tab title "Careers at ETQ. | Join the ETQ Team - Cinder Works Two".

## Media dan animasi — ringkasan
- Video: 0 di listing; mentah BELUM TERAMATI. Iframe: 1 di listing ("Support chat"); mentah BELUM TERAMATI.
- Animasi teramati browser: hanya hitung mundur 1 detik per tick; hero statis. Loader, transisi, keyframes BELUM TERAMATI (terminal diblokir).

## Warna dan tipografi (terukur dari terminal)
- TERMINAL DIBLOKIR — font dan warna token BELUM TERAMATI.
- `prefers-reduced-motion`: BELUM TERAMATI.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hitung mundur hero | 1 detik per tick (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Hero bidang merah statis | tidak ada gerakan teramati | tidak ada gerakan teramati | Terverifikasi |
| 3 | 0 `<video>` di listing browser | 0 `<video>` di listing browser | 0 `<video>` di listing browser | Terverifikasi |
| 4 | 1 `<iframe>` di listing browser (Support chat) | 1 `<iframe>` di listing browser | 1 `<iframe>` di listing browser | Terverifikasi |
| 5 | TANPA H1 di homepage | TANPA H1 di homepage | TANPA H1 di homepage | Terverifikasi |
| 6 | PageDown/Home tidak menggerakkan viewport | tidak tercatat (anomali scroll, tanpa durasi) | tidak tercatat (anomali scroll, tanpa durasi) | Terverifikasi |
| 7 | Elemen loader | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 8 | `prefers-reduced-motion` di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 9 | Posisi header di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 10 | Transisi di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |

§8A counts: V=6, B=4, X=0. Filled: 3/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworkstwo.example — dicek terminal 29 Nov 2026.
- **TERMINAL DIBLOKIR — Cloudflare ("Verifying your connection...").** Homepage mentah yang terunduh (9.116 byte) adalah halaman tantangan Cloudflare, BUKAN konten situs. Nilai CSS TIDAK bisa diambil; BELUM TERAMATI. Tidak ada bypass.
- Font: BELUM TERAMATI. Warna token: BELUM TERAMATI.
- Durasi & easing: hanya hitung mundur 1 detik per tick (teramati browser, dipertahankan per aturan Moy).
- Keyframes: BELUM TERAMATI. Layout: BELUM TERAMATI. Loader: BELUM TERAMATI. `prefers-reduced-motion`: BELUM TERAMATI.
- Yang BELUM TERAMATI: semua nilai CSS (terminal diblokir); H1 mentah, video/iframe mentah, jumlah gambar mentah (halaman tantangan bukan data situs).
