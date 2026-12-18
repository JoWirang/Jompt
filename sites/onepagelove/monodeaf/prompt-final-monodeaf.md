# Prompt Final — Ridgeline 307 (batch 225, #1125)

Situs: https://ridgeline307.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: one-page gelap, sidebar hitam kiri FIXED (~368px) + area utama abu-abu gelap ke hitam. Sidebar: logo "Ridgeline 307", sosial ikon-only, nav HOME/CONTACT/TOUR & SHOWS/LIFETIME FAN/"INSTALL APP", "New Journal", "Journal Entries", "JOURNALS", 9 rilis.
- Hero: label "LATEST MUSIC", H1 "SIKK KIDD" sangat besar, sub-copy, "Stream on Spotify"/"Stream on Soundcloud", cover album 3D menutupi huruf. Banner cookie tengah bawah (tidak ditutup).
- TIGA H1 total: "Ridgeline 307", "SIKK KIDD", "Ridgeline 307". Label section (teks, BUKAN heading): "SONIC SOURCE", "THE MARK", "THE STATS", "SPOTIFY WRAPPED 2025".
- Statistik count-up — NILAI TIDAK STABIL (tidak ada satu set nilai stabil). Wrapped 2025: Listeners 13.2K, Hours 1.9K, Streams 37.7K, Countries 115, gains ↑814%/↑305%/↑676%/↑350%, top track "Too Crazy" 23.3K Streams.
- Scroll MACET di Wrapped (~70 PageDown, footer TIDAK PERNAH tercapai).
- /pricing, /about, /blog, /contact, /careers: 404 gelap polos yang sama (H1 "Page not found"), tab title "Page not found".

## Struktur halaman
- `index.html` — homepage (sidebar fixed + hero + Ridgeline 307 + Sonic Source + The Mark + The Stats + Spotify Wrapped 2025 + cookie banner; footer tidak teramati).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 gelap polos.
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Sidebar fixed hitam (~368px): logo H1 "Ridgeline 307"; sosial "Spotify", "SoundCloud", "X", "Instagram", "Email" (ikon-only); nav "HOME", "CONTACT", "TOUR & SHOWS", "LIFETIME FAN", "INSTALL APP"; "New Journal", "Journal Entries", "JOURNALS"; 9 rilis (thumbnail + ikon not, panel berlabel).
- Hero: "LATEST MUSIC"; H1 "SIKK KIDD"; sub-copy; "Stream on Spotify", "Stream on Soundcloud"; cover album 3D (panel berlabel) + panel catatan animasi (durasi tidak tercatat).
- H1 "Ridgeline 307" besar.
- Label "SONIC SOURCE" (teks) + ringkasan Nate Sterling; label "THE MARK" (teks) + ringkasan logo "M" retak; label "THE STATS" (teks) + 3 label statistik + panel catatan nilai tidak stabil.
- Label "SPOTIFY WRAPPED 2025" (teks) + ringkasan + 10 kartu Wrapped + "Go to Spotify" + panel catatan "9.3K" tanpa label.
- Banner cookie tengah bawah (panel, tidak ditutup): "This site uses cookies for features and to better understand traffic and performance." + "Got It".
- Panel catatan: scroll macet di Wrapped — footer dan konten di bawahnya tidak teramati.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 gelap polos — H1 "Page not found", "Sorry, the requested page could not be found." Tab title "Page not found".

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 2 mentah (music player + hypeddit). Gambar mentah: 21 `<img>`.
- Animasi terukur (terminal): blink 1 detik infinite; spinner 1 detik linear infinite; slowFlash 3 detik ease-in-out infinite; transisi 0,1–0,75 detik ease; loader ADA (#loader, #080808); count-up ADA di HTML.
- Gerakan teramati (browser): spinner saat first load; huruf hero animate-in; cover album berputar 3D; angka count-up (interval tidak diketahui); kartu Wrapped bergeser sangat lambat.

## Warna dan tipografi (terukur dari terminal)
- Font: "Geist", "Funnel Display", "Geist Mono", "Instrument Serif" (Google Fonts).
- Warna: latar #080808 / #0a0a0a; sidebar #000.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi blink (1 detik infinite, delay 0,3333/0,6666/0,9999 detik) | 1 detik | ease (default CSS) | Terverifikasi |
| 2 | Animasi spinner (loading-spinner / button-spinner / gallery-component-modal-spinner) | 1 detik | linear | Terverifikasi |
| 3 | Animasi slowFlash | 3 detik | ease-in-out | Terverifikasi |
| 4 | Transisi (0,1–0,75 detik) | 0,1–0,75 detik | ease | Terverifikasi |
| 5 | Loader ADA di HTML mentah (#loader, latar #080808, loading-spinner 1 detik linear infinite) | 1 detik | linear | Terverifikasi |
| 6 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 7 | 2 `<iframe>` di HTML mentah (music player + hypeddit) vs 0 di listing | 2 `<iframe>` di HTML mentah | 2 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | 21 `<img>` di HTML mentah | 21 `<img>` di HTML mentah | 21 `<img>` di HTML mentah | Terverifikasi |
| 9 | Statistik count-up (teramati browser, interval tidak diketahui) | tidak tercatat | tidak tercatat | Terverifikasi |
| 10 | Hero "SIKK KIDD" animate-in + cover album berputar 3D (teramati browser, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline307.example — dicek terminal 29 Nov 2026, homepage 432.939 byte, CSS: TIDAK ADA file CSS eksternal, 52 blok `<style>` inline (269.737 karakter).
- Font: "Geist", "Funnel Display", "Geist Mono", "Instrument Serif" (Google Fonts).
- Warna token: latar #080808 / #0a0a0a; sidebar #000.
- Durasi & easing: blink 1 detik infinite (delay 0,3333/0,6666/0,9999 detik); button-spinner 1 detik infinite linear; gallery-component-modal-spinner 1 detik infinite linear; loading-spinner 1 detik infinite linear; slowFlash 3 detik ease-in-out infinite; transisi 0,1–0,75 detik (ease 89×, ease-in-out 10×, ease-out 2×).
- Layout & mobile: sidebar position:fixed (7 aturan di CSS); `prefers-reduced-motion: reduce` TIDAK ADA.
- Raw: H1 ×12 (9 judul rilis sebagai H1); H2 ×0; H3 ×1 (placeholder template "${rec.title}"); 0 `<video>`; 2 `<iframe>`; 21 `<img>`; loader ADA (#loader, #080808); count-up ADA di HTML.
- Yang BELUM TERAMATI: durasi animate-in huruf hero dan rotasi cover 3D (hanya teramati di browser); nilai statistik stabil (count-up, nilai bervariasi).

## Catatan dan perbedaan
- **Raw vs browser — iframe:** 2 mentah vs 0 listing — tidak dibangun sebagai iframe; menunggu Moy.
- **Raw vs browser — heading:** H1 mentah ×12 (rilis sebagai H1) vs 3 di browser — build memakai 3 H1 sesuai browser; menunggu Moy.
- **Tab title:** lihat §12 spesifikasi.
