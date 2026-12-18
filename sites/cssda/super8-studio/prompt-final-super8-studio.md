# Prompt Final — Super 8 Studio (batch 229, #1144)

Situs: https://axiscollectivesystems.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: latar krem muda; logo "SUPER 8" + ikon lingkaran oranye/teal; nav Work/Studio/Services/Journal/"Start a project ↗" + EN/ES; lencana vertikal "W. Nominee"/"Awwwards nominee"; H1 "BRANDS DESIGNED TO TELL A STORY"; sub-copy; tombol "START A PROJECT" + "SEE THE WORK"; lingkaran oranye + "Sun over Jávea · sets at 17:40" + jam live (07:15); "LAST LISTENED TO" / "Santa Lucia · Miguel Ríos" / "Rocanrol Bumerang (Remastered)".
- H2 "Selected work" + 6 H3 proyek listing-only; H2 "In your Slack, not just your inbox" + H2 "HOW WE WORK" + 4 H3 langkah listing-only; H2 "CLIENT LOVE" + 3 nama; H2 "Seventeen years. Still on speed dial." + statistik 12+/150+; H2 "Journal notes" + 2 H3 artikel SEEN; H2 "GOT A PROJECT? LET’S ROLL." + H2 "New work and journal posts, straight to your inbox." + form newsletter; H2 "SUPER 8 STUDIO" listing-only; 7 layanan; 20 nama klien; footer lengkap.
- /about REAL (H1 "SMALL BY DESIGN"); /blog REAL (H1 "JOURNAL NOTES"); /contact REAL (H1 "LET'S TALK"); /pricing + /careers 404 (H1 "404 LOST THE PLOT"). Video 0, iframe 0. TANPA gerakan jelas; jam live.

## Struktur halaman
- `index.html` — homepage (krem; logo SUPER 8 + nav + H1 + lingkaran oranye + jam live + proyek + cara kerja + testimoni + jurnal + newsletter + footer).
- `about.html` — REAL top (H1 "SMALL BY DESIGN" + EST 2009 / OFFICES / CLIENTS + ringkasan + foto panel).
- `blog.html` — REAL top (H1 "JOURNAL NOTES" + intro + filter + artikel terbaru).
- `pricing.html` — 404 (H1 "404 LOST THE PLOT" + copy + tautan).
- `contact.html` — REAL top (H1 "LET'S TALK" + copy + 4 langkah + form).
- `careers.html` — 404 yang sama dengan /pricing.
- `style.css` — gaya (krem, aksen oranye/teal).
- `script.js` — jam live hero + tombol zona waktu footer.

## Homepage
- Header: logo "SUPER 8" + ikon lingkaran oranye/teal kiri; nav "Work", "Studio", "Services", "Journal", "Start a project ↗"; "EN"/"ES"; lencana vertikal "W. Nominee"/"Awwwards nominee".
- Hero: H1 "BRANDS DESIGNED TO TELL A STORY"; sub-copy; tombol "START A PROJECT" + "SEE THE WORK"; lingkaran oranye (panel) + "Sun over Jávea · sets at 17:40" + jam live; "LAST LISTENED TO" / "Santa Lucia · Miguel Ríos" / "Rocanrol Bumerang (Remastered)".
- H2 "Selected work" + 6 H3 + tag; H2 "In your Slack, not just your inbox" + ringkasan; H2 "HOW WE WORK" + 4 H3 langkah; H2 "CLIENT LOVE" + 3 nama; H2 "Seventeen years. Still on speed dial." + statistik; H2 "Journal notes" + 2 H3 artikel; H2 "GOT A PROJECT? LET’S ROLL." + H2 "New work and journal posts, straight to your inbox." + form newsletter; H2 "SUPER 8 STUDIO" listing-only.
- Footer: hello@axiscollectivesystems.example + "Oxfordshire · Valencia" + detail perusahaan + "© 2009-2026 Super 8 Studio. All rights reserved." + tombol waktu lokal VLC/LDN/CHI/SF/ATL + "UTC+1".
- Gambar: tidak ada area kosong atau galat loading di tampilan yang diamati.

## Sub-halaman
- /pricing, /careers: 404 — H1 "404 LOST THE PLOT" + "That page doesn’t exist, or it’s moved. Try the work instead." + "SEE THE WORK" / "Back to home →". Tab title "Page not found · Super 8 Studio".
- /about: REAL — H1 "SMALL BY DESIGN" + "EST 2009" / "OFFICES Oxfordshire · Valencia" / "CLIENTS 56+ worldwide" + ringkasan + foto studio Valencia (panel). Tab title "Independent design studio, UK & Spain · Super 8 Studio".
- /blog: REAL — H1 "JOURNAL NOTES" + intro + filter + artikel terbaru Radiohead (17 Nov 2026 · 6 min read). Tab title "Journal · Super 8 Studio".
- /contact: REAL — H1 "LET’S TALK" + copy + 4 langkah + form "Tell us about your project". Tab title "Start a project · Super 8 Studio".

## Media dan animasi — ringkasan
- Video: 0. Iframe: 0. Gambar mentah: 5 `<img>`.
- Animasi terukur (terminal): 27 @axiscollectivesystems; logo-in 1.1s cubic-bezier(.22,1,.36,1); bg-in 1.5s; draw 1.6s; spin .9s linear; drift 14s; pan 28s; sf-crawl 34s; blink 4.2s step-end; ghost/hub/needle-show 4.6s; sweep 2.6s; transisi opacity .2s–1.4s, transform 6s ease-out; loader TIDAK ADA; nav position:sticky top:0; TANPA gerakan jelas di browser (hero statis; jam live).

## Warna dan tipografi (terukur dari terminal)
- Font: "filson-pro", "Big Shoulders Display", "Instrument Sans".
- Warna: latar krem #f6f5f1; teks #131313; oranye #f1501b / #da4818; teal #07bcb4 / #06a9a0.
- `prefers-reduced-motion` ADA di CSS (8 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi logo-in | 1,1 detik | cubic-bezier(.22, 1, .36, 1) | Terverifikasi |
| 2 | Animasi bg-in | 1,5 detik | cubic-bezier(.25, .46, .45, .94) | Terverifikasi |
| 3 | Animasi draw | 1,6 detik | cubic-bezier(.65, 0, .35, 1) | Terverifikasi |
| 4 | Animasi spin | 0,9 detik | linear | Terverifikasi |
| 5 | Animasi drift | 14 detik | ease-in-out | Terverifikasi |
| 6 | Animasi pan | 28 detik | ease-in-out | Terverifikasi |
| 7 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 10 | Nav .nav position:sticky top:0 (terverifikasi di CSS) | position:sticky | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://axiscollectivesystems.example — dicek terminal 29 Nov 2026, homepage 258.502 byte, CSS: 5 file (4 Astro + Typekit), total 68.699 karakter.
- Font: "filson-pro", "Big Shoulders Display", "Instrument Sans".
- Warna token: latar krem #f6f5f1; teks #131313; oranye #f1501b / #da4818; teal #07bcb4 / #06a9a0.
- Durasi & easing: logo-in 1.1s cubic-bezier(.22,1,.36,1) .5s both; bg-in 1.5s cubic-bezier(.25,.46,.45,.94) .25s both; draw 1.6s cubic-bezier(.65,0,.35,1) both; spin .9s linear infinite; drift 14s ease-in-out infinite alternate; pan 28s ease-in-out 1s infinite alternate; sf-crawl 34s linear infinite; blink 4.2s step-end 1.1s infinite paused; ghost/hub/needle-show 4.6s both; sweep 2.6s cubic-bezier(.3,.1,.25,1) .4s both; transisi opacity .2s–1.4s, transform 6s ease-out; 27 @axiscollectivesystems.
- Layout & mobile: nav .nav position:sticky top:0; position:fixed ×15 di CSS (lapisan dekoratif/easter-egg, tombol "to top", lencana Awwwards, kontrol .sf-controls); `prefers-reduced-motion` ADA (8 aturan).
- Raw: H1 ×1; H2 ×6; H3 ×8; 0 `<video>`; 0 `<iframe>`; 5 `<img>`; title mentah "Super 8 Studio · Independent branding studio for fintech and B2B tech" (cocok).
- Yang BELUM TERAMATI: durasi animasi tidak diukur di browser — hero tampak statis antar tangkapan; jam live berubah 07:15→07:17 (jam, bukan animasi berdurasi).

## Catatan dan perbedaan
- **Tab title:** homepage "Super 8 Studio · Independent branding studio for fintech and B2B tech"; /pricing, /careers "Page not found · Super 8 Studio"; /about "Independent design studio, UK & Spain · Super 8 Studio"; /blog "Journal · Super 8 Studio"; /contact "Start a project · Super 8 Studio".
- **Redirect:** /about → /studio; /blog → /journal; /contact → /start-a-project.
