# Prompt Final — Kestrel Works 47 (batch 226, #1128)

Situs: https://kestrelworks47.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: foto meja full-bleed, logo gem oranye "Kestrel Works 47", H1 "The Intelligent File Browser" ("File Browser" serif miring + garis bawah), sub-copy + "Download Kestrel Works 47" / "▶ Watch Video", "Login" / "Join waitlist"; layar laptop hitam "Loading experience..." TIDAK PERNAH termuat.
- Scroll MACET (12 PageDown, tampilan tetap di hero) — konten di bawah hero hanya dari listing; heading fitur levelnya TIDAK dinyatakan (dibangun sebagai teks, BUKAN heading).
- Tanpa harga, testimoni, atau kontak di footer homepage.
- /pricing, /about, /blog, /contact, /careers: layar error gelap yang sama ("Whoops, something weird happened." + hello@kestrelworks47.example + "Go back to main page") — BUKAN 404, tanpa heading; tab title sama di semua 6 halaman.

## Struktur halaman
- `index.html` — homepage (hero foto meja + H1 + tombol + laptop "Loading experience..." + fitur listing-only sebagai teks + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — layar error gelap.
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Hero: foto meja full-bleed (panel berlabel); logo gem oranye + "Kestrel Works 47"; "Login" + "Join waitlist" (oranye-merah).
- H1: "The Intelligent File Browser" ("File Browser" serif miring + garis bawah gambar tangan).
- Sub-copy: "Store, browse, research, and organize your files with A.I. — available on web and desktop".
- Tombol: "Download Kestrel Works 47" (putih), "▶ Watch Video" (gelap, tautan — tidak diputar).
- Laptop: layar hitam + garis gem kecil + "Loading experience..." (panel; tidak pernah termuat) + panel catatan.
- Fitur (teks, BUKAN heading, listing-only): "Analyze large folders of content.", "Generate images from entire folders of references.", "Create intelligent notes and summaries.", "Search by content similarity, color and more.", "Read complex documents and diagrams.", "Tag and organize files automatically.", "All the features you'd expect, and then some.", "Coming to a desktop near you.", "Kestrel Works 47 is evolving every week — join the beta and be part of what comes next."
- Footer (listing): "Preserve human knowledge with Kestrel Works 47." (teks), "Support", "Privacy", "Contact", "Twitter link", "Discord link", "Join our discord" — tanpa handle/alamat.
- Ringkasan marketing: file browser AI untuk web dan desktop; analisis folder besar, generate gambar, catatan cerdas, pencarian kemiripan konten/warna, baca dokumen/diagram, tagging otomatis; versi desktop segera hadir; evolusi mingguan lewat beta waitlist.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: layar error gelap — "Whoops, something weird happened.", "... we've made a note of it", "If the issue persists, please contact us at", "hello@kestrelworks47.example", "Go back to main page". Tanpa heading; tab title sama dengan homepage.

## Media dan animasi — ringkasan
- Video: 0 di listing; 13 mentah. Iframe: 0. Gambar mentah: 280 `<img>`.
- Animasi terukur (terminal): cursor blink 1s steps(2,start) infinite; light sequence 5s (delay 0/.333/.666); transisi transform 1s ease-in-out, opacity .5s, default .15s cubic-bezier(.4,0,.2,1); TIDAK ADA elemen loader.
- Gerakan teramati (browser): TIDAK ADA gerakan; layar laptop tetap "Loading experience...".

## Warna dan tipografi (terukur dari terminal)
- Font: "Bogue", "Haffer" / "Haffer Variable", "Inter" (Nuxt).
- Warna: latar #ffffff; gelap #161616 / #1f2029 / #212122; biru #0496ff; hitam #000.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi cursor blink (1s steps(2,start) infinite) | 1 detik | steps(2, start) | Terverifikasi |
| 2 | Animasi light sequence (5s, delay 0 / .333 / .666) | 5 detik | ease (default CSS) | Terverifikasi |
| 3 | Transisi transform 1s ease-in-out | 1 detik | ease-in-out | Terverifikasi |
| 4 | Transisi default .15s (cubic-bezier(.4,0,.2,1)) | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | 13 `<video>` di HTML mentah (muted playsinline) vs 0 di listing | 13 `<video>` di HTML mentah | 13 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | 280 `<img>` di HTML mentah | 280 `<img>` di HTML mentah | 280 `<img>` di HTML mentah | Terverifikasi |
| 9 | "Loading experience..." PERSISTEN (tidak pernah termuat di semua tampilan) | persisten — tidak pernah termuat | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks47.example — dicek terminal 29 Nov 2026, homepage 138.177 byte, CSS: 2 file, total 51.123 karakter (+ 15.999 karakter inline).
- Font: "Bogue", "Haffer" / "Haffer Variable", "Inter" (Nuxt).
- Warna token: latar #ffffff; gelap #161616 / #1f2029 / #212122; biru #0496ff; hitam #000.
- Durasi & easing: cursor blink 1s steps(2,start) infinite; light1/2/3-seq 5s (delay 0 / 1,665 detik / 3,33 detik, rotasi ±4°/3,5°); transisi transform 1s ease-in-out; opacity .5s; box-shadow .3s; default .15s cubic-bezier(.4,0,.2,1); easing tersering linear (29×).
- Layout & mobile: position:fixed 1×, sticky 1×; `prefers-reduced-motion: reduce` TIDAK ADA.
- Raw: H1 ×0; H2 ×0; H3 ×0; 13 `<video>` (muted playsinline); 0 `<iframe>`; 280 `<img>`; TIDAK ADA elemen loader di HTML mentah.
- Yang BELUM TERAMATI: durasi pemuatan pengalaman laptop ("Loading experience..." tidak pernah termuat); level heading fitur (tidak dinyatakan di listing).

## Catatan dan perbedaan
- **Raw vs browser — video/heading:** 13 video mentah vs 0 listing; H1 mentah ×0 (H1 hanya terlihat di browser, JS-rendered) — build memakai H1 browser; menunggu Moy.
- **Tab title:** "Kestrel Works 47: The Intelligent Cloud File Browser" di semua 6 halaman.
