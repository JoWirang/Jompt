# Prompt Final — Type & Grid West (batch 228, #1139)

Situs: https://typegridwest.example (redirect ke https://typegridwest.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: ENTRY GATE sepenuh halaman — medan partikel gelap + 2 tombol tengah "Enter with sound" + "Without sound" (tidak diklik); isi di balik gate tidak terlihat; scroll MACET; `main` kosong; tanpa footer/produk/harga/testimoni/kontak.
- Loading 49% → 100%; judul tengah "Type & Grid West" + H1 "Mix the unexpected." terlihat saat 100% lalu pudar; counter "100 LOADED"/"100 % loaded"; statistik "Depth 4,000 m", "Particles 409,600", "Motif Jellyfish × Beautiful flower".
- /pricing, /about, /blog, /contact, /careers: 404 Vercel yang sama (H1 "This page doesn’t exist"). Video 0, iframe 0. Kandidat wholesale-replacement.

## Struktur halaman
- `index.html` — entry gate (partikel + loader + judul + 2 tombol + statistik + panel catatan).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 Vercel yang sama.
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Latar gelap #02060c, partikel putih seperti bintang/salju (bergerak/berkelip perlahan).
- TIDAK ADA header, logo kecil, menu, atau footer yang terlihat.
- Tengah: judul besar "Type & Grid West" (teks, bukan heading) + H1 "Mix the unexpected." (terlihat saat 100%, lalu pudar).
- Tombol pil: "Enter with sound" (latar cerah) + "Without sound" (latar gelap, garis tipis).
- Statistik redup kanan bawah: "Depth 4,000 m", "Particles 409,600", "Motif Jellyfish × Beautiful flower"; garis kemajuan tipis di bawah.
- Loader: "100 LOADED" / "100 % loaded" + persentase 49% → 100%.
- Gambar: 0 decoded, 0 pending, 0 unavailable.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 Vercel — "404", H1 "This page doesn’t exist", "It may have been moved, removed, or never existed.", "404 NOT_FOUND" + Request ID per-kunjungan (tidak dibangun). Tab title "404: NOT_FOUND".

## Media dan animasi — ringkasan
- Video: 0. Iframe: 0. Gambar mentah: 1 `<img>`.
- Animasi terukur (terminal): dive-drop 2.4s cubic-bezier(.65,0,.35,1) infinite; transisi opacity .9s/.7s/.6s, color .22s, transform .24s/1.2s cubic-bezier(.22,1,.36,1); loader ADA (.loader + sub-class loader__*).

## Warna dan tipografi (terukur dari terminal)
- Font: "Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", sans-serif.
- Warna: latar #02060c/#03060b; teks #efeae4; aksen #ff8fa8/#ff9dbf/#ffadc0; #2c7f8e.
- `prefers-reduced-motion: reduce` ADA di CSS (5 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi dive-drop (2.4s cubic-bezier(.65,0,.35,1) infinite) | 2,4 detik | cubic-bezier(.65,0,.35,1) | Terverifikasi |
| 2 | Transisi opacity .9s | 0,9 detik | ease (default CSS) | Terverifikasi |
| 3 | Transisi opacity .7s + transform 1.2s cubic-bezier(.22,1,.36,1) | 0,7 detik / 1,2 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 4 | Transisi color .22s | 0,22 detik | ease (default CSS) | Terverifikasi |
| 5 | Transisi transform .24s | 0,24 detik | ease (default CSS) | Terverifikasi |
| 6 | Loader ADA di HTML mentah (.loader, .loader__count, .loader__enter) | tidak tercatat | tidak tercatat | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 1 `<img>` di HTML mentah | 1 `<img>` di HTML mentah | 1 `<img>` di HTML mentah | Terverifikasi |
| 10 | `prefers-reduced-motion` ADA di CSS (5 aturan) | ADA (5 aturan) | ADA (5 aturan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 14/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://typegridwest.example (redirect ke https://typegridwest.example) — dicek terminal 29 Nov 2026, homepage 30.889 byte, CSS: 1 file (/assets/index-BBdS4_Ly.css), total 22.962 karakter.
- Font: "Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", sans-serif.
- Warna token: latar #02060c/#03060b/#03090f/#04070c/#0a2236/#0b2530/#0b3441; teks #efeae4; aksen #ff8fa8/#ff9dbf/#ffadc0; #2c7f8e.
- Durasi & easing: dive-drop 2.4s cubic-bezier(.65,0,.35,1) infinite; transisi opacity .9s, color .22s, transform .24s, opacity .7s .15s + visibility 0s linear .9s, opacity .7s + transform 1.2s cubic-bezier(.22,1,.36,1), opacity .6s, opacity .7s; easing tersering cubic-bezier(.22,1,.36,1) (5×).
- Layout & mobile: breakpoint width<=640px, width<=760px / aspect-ratio<=9/10; position:fixed 10 aturan; `prefers-reduced-motion` ADA (5 aturan).
- Raw: H1 ×1 ("Type & Grid West: Mix the unexpected."); H2 ×7; H3 ×2 (konten Jepang di balik gate — tidak dibangun); 0 `<video>`; 0 `<iframe>`; 1 `<img>`; title mentah "Type & Grid West | Mix the unexpected.".
- Yang BELUM TERAMATI: durasi pasti kenaikan persentase loader 49% → 100% (teramati naik, interval tidak terukur); durasi pudar judul tengah setelah 100% (teramati pudar, durasi tidak terukur).

## Catatan dan perbedaan
- **Raw vs browser — H1:** mentah "Type & Grid West: Mix the unexpected." (gabungan brand + tagline); browser melihat "Type & Grid West" sebagai teks generik + H1 "Mix the unexpected." — build mengikuti browser.
- **Raw vs browser — konten gate:** H2/H3 mentah berisi konten Jepang di balik gate yang tidak pernah terlihat — TIDAK dibangun; menunggu Moy.
- **Tab title:** homepage "Type & Grid West | Mix the unexpected."; 404 "404: NOT_FOUND".
- **Redirect:** ke www. di semua halaman.
- **Kandidat wholesale-replacement:** gate tidak pernah dilewati + semua sub-halaman 404.
