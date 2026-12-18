# Spesifikasi — Super 8 Studio (batch 229, #1144)

Situs: https://axiscollectivesystems.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: latar krem muda; logo "SUPER 8" + ikon lingkaran oranye/teal; nav "Work", "Studio", "Services", "Journal", "Start a project ↗" + "EN"/"ES"; lencana vertikal "W. Nominee"/"Awwwards nominee"; H1 "BRANDS DESIGNED TO TELL A STORY"; sub-copy "We’re an independent design studio that builds brands with big ideas and even bigger energy."; tombol "START A PROJECT" + "SEE THE WORK"; lingkaran oranye besar + "Sun over Jávea · sets at 17:40" + jam live (berubah 07:15→07:17 — jam, bukan animasi berdurasi); "LAST LISTENED TO" / "Santa Lucia · Miguel Ríos" / "Rocanrol Bumerang (Remastered)".
- Listing homepage: H1 ×1, H2 ×8, H3 ×8 (sebagian SEEN, sebagian listing-only). H2: "Selected work" (listing-only), "In your Slack, not just your inbox" (listing-only), "HOW WE WORK" (listing-only), "CLIENT LOVE" (listing-only), "Seventeen years. Still on speed dial." (SEEN), "Journal notes" (SEEN), "GOT A PROJECT? LET’S ROLL." (SEEN), "New work and journal posts, straight to your inbox." (SEEN), "SUPER 8 STUDIO" (listing-only).
- Scroll: ~10 kali PageDown sampai footer; Home kembali ke atas; reload tanpa varian.
- Statistik: "12+ Years with our longest-standing client, Logikcull." / "150+ projects for 56+ clients worldwide since 2009." Layanan: 7 (BRAND STRATEGY, BRAND IDENTITY, WEBSITES, WEB DEVELOPMENT, MARKETING ASSETS, EXHIBITIONS & EVENTS, RETAINER SUPPORT). Proyek: 6 (Ripple, Logikcull, Apptega, Onna, Vonigo, GTreasury). Klien: 20 nama. Testimoni: 3 nama saja. Jurnal: 2 artikel (Matt Hamm, 13 Nov 2026 + 10 Nov 2026).
- /about → /studio REAL (H1 "SMALL BY DESIGN", EST 2009 / OFFICES Oxfordshire · Valencia / CLIENTS 56+ worldwide). /blog → /journal REAL (H1 "JOURNAL NOTES", artikel terbaru Radiohead 17 Nov 2026). /contact → /start-a-project REAL (H1 "LET’S TALK", 4 langkah + form). /pricing + /careers 404 (H1 "404 LOST THE PLOT").
- Video 0, iframe 0 (listing dan mentah). TANPA gerakan jelas (hero statis); jam live berubah antar observasi.
- Footer: hello@axiscollectivesystems.example; TANPA telepon/alamat jalan (hanya "Oxfordshire · Valencia"); "Supereight Studio Ltd Registered in England and Wales Company number 06788663 VAT number GB 948 3105 17"; "© 2009-2026 Super 8 Studio. All rights reserved."; tombol waktu lokal VLC/LDN/CHI/SF/ATL + "UTC+1"; sosial LinkedIn/Bluesky/Instagram/Dribbble; form newsletter + checkbox "I’ve read and accept the privacy policy.".

## §2 Struktur halaman
- `index.html` — homepage (krem; logo SUPER 8 + nav + H1 + lingkaran oranye + jam live + proyek + cara kerja + testimoni + jurnal + newsletter + footer).
- `about.html` — REAL top (H1 "SMALL BY DESIGN" + EST 2009 / OFFICES / CLIENTS + ringkasan + foto panel).
- `blog.html` — REAL top (H1 "JOURNAL NOTES" + intro + filter + artikel terbaru).
- `pricing.html` — 404 (H1 "404 LOST THE PLOT" + copy + tautan).
- `contact.html` — REAL top (H1 "LET'S TALK" + copy + 4 langkah + form).
- `careers.html` — 404 yang sama dengan /pricing.
- `style.css` — gaya (krem, aksen oranye/teal).
- `script.js` — jam live hero + tombol zona waktu footer.

## §3 Homepage
- Header: logo "SUPER 8" + ikon lingkaran oranye/teal kiri; nav "Work", "Studio", "Services", "Journal", "Start a project ↗"; "EN"/"ES"; lencana vertikal kanan "W. Nominee"/"Awwwards nominee".
- Hero: H1 "BRANDS DESIGNED TO TELL A STORY"; sub-copy; tombol "START A PROJECT" + "SEE THE WORK"; lingkaran oranye besar (panel) + "Sun over Jávea · sets at 17:40" + jam live (07:15 saat observasi); "LAST LISTENED TO" / "Santa Lucia · Miguel Ríos" / "Rocanrol Bumerang (Remastered)"; ringkasan (studio independen untuk fintech dan teknologi B2B; brand berani, jelas, mudah diingat).
- H2 "Selected work" (listing-only) + 6 H3 proyek listing-only (Ripple, Logikcull, Apptega, Onna, Vonigo, GTreasury) + tag tiap proyek + "SEE MORE WORK".
- H2 "In your Slack, not just your inbox" (listing-only) + ringkasan (dukungan langsung desainer senior di Slack klien, tanpa perantara, tanpa menunggu lama).
- H2 "HOW WE WORK" (listing-only) + 4 H3 langkah listing-only (01 Say hello. / 02 We get stuck in. / 03 We create. / 04 We deliver.) + ringkasan (perkenalan dan onboarding, pendalaman dan riset, konsep dan desain, serah terima dan peluncuran).
- H2 "CLIENT LOVE" (listing-only) + 3 nama testimoni saja.
- H2 "Seventeen years. Still on speed dial." (SEEN) + statistik 12+ / 150+.
- H2 "Journal notes" (SEEN) + 2 H3 artikel SEEN (Matt Hamm; 13 Nov 2026 · 5 min read; 10 Nov 2026 · 7 min read).
- H2 "GOT A PROJECT? LET’S ROLL." (SEEN) + H2 "New work and journal posts, straight to your inbox." (SEEN) + form newsletter ("SUBSCRIBE"/"GET UPDATES"; "About once a month. No spam, unsubscribe anytime."; checkbox "I’ve read and accept the privacy policy.").
- H2 "SUPER 8 STUDIO" (listing-only).
- Layanan: 7 bidang. Klien: 20 nama.
- Gambar: tidak ada area kosong atau galat loading di tampilan yang diamati.

## §4 Sub-halaman
- /pricing: 404 — H1 "404 LOST THE PLOT"; "That page doesn’t exist, or it’s moved. Try the work instead."; "SEE THE WORK" + "Back to home →". Tab title "Page not found · Super 8 Studio".
- /about → /studio: REAL — H1 "SMALL BY DESIGN"; "EST 2009" / "OFFICES Oxfordshire · Valencia" / "CLIENTS 56+ worldwide"; ringkasan (studio kreatif di Inggris dan Spanyol, sejak 2009 membantu perusahaan membangun brand yang jelas, khas, dan tahan lama); foto studio Valencia (panel). Tab title "Independent design studio, UK & Spain · Super 8 Studio".
- /blog → /journal: REAL — H1 "JOURNAL NOTES"; intro "Ideas and practical advice on brands, websites, design systems and illustration, from the Super 8 studio."; filter All/Branding/Illustration/Websites/Design systems/Events & print/Side project/Design & code/Design; artikel terbaru "Radiohead: How Thom Yorke’s side projects help the band" (17 Nov 2026 · 6 min read). Tab title "Journal · Super 8 Studio".
- /contact → /start-a-project: REAL — H1 "LET’S TALK"; "Tell us a little about your project and we’ll get back to you within one working day to talk through the best way forward."; 4 langkah (01 Send us a brief / 02 We reply within a day / 03 A 30-minute intro call / 04 Fixed quote and timeline); form "Tell us about your project". Tab title "Start a project · Super 8 Studio".
- /careers: 404 yang sama dengan /pricing. Tab title "Page not found · Super 8 Studio".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah.
- Gambar mentah: 5 `<img>`.
- Animasi terukur (terminal): 27 @axiscollectivesystems; logo-in 1.1s cubic-bezier(.22,1,.36,1) .5s both; bg-in 1.5s cubic-bezier(.25,.46,.45,.94) .25s both; draw 1.6s cubic-bezier(.65,0,.35,1) both; spin .9s linear infinite; drift 14s ease-in-out infinite alternate; pan 28s ease-in-out 1s infinite alternate; sf-crawl 34s linear infinite; blink 4.2s step-end 1.1s infinite paused; ghost/hub/needle-show 4.6s both; sweep 2.6s cubic-bezier(.3,.1,.25,1) .4s both; transisi opacity .2s–1.4s, transform 6s ease-out.
- Tidak ada elemen loader di HTML mentah.
- Gerakan teramati (browser): TIDAK ADA gerakan jelas — hero, lingkaran, teks, dan lencana tampak statis antar tampilan; jam berubah 07:15→07:16→07:17 (jam live, bukan animasi berdurasi); durasi animasi tidak dilaporkan.
- Nav .nav position:sticky top:0 (terverifikasi di CSS).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "filson-pro", "Big Shoulders Display", "Instrument Sans".
- Warna: latar krem #f6f5f1; teks #131313; oranye #f1501b / #da4818; teal #07bcb4 / #06a9a0.
- `prefers-reduced-motion` ADA di CSS (8 aturan).

## §7 Animasi — ringkasan
- Keyframes: 27 — bar, bg-in, blink, bob, draw, drift, gap, ghost, glow, hex-float, hex-in, hub, hw-blink, hw-jaw, hw-lunge, hw-open, hw-pupil, logo-in, needle-show, pan, pulse, pump-l, pump-r, sf-crawl, shadow, spin, sweep.
- Durasi terukur: logo-in 1.1s; bg-in 1.5s; draw 1.6s; spin .9s; drift 14s; pan 28s; sf-crawl 34s; blink 4.2s; ghost/hub/needle-show 4.6s; sweep 2.6s; hw-blink .32s; hw-jaw .5s; gap .5s; pump-l/r .8s; pulse 1.15s; hw-pupil 1.4s; hw-lunge 1.6s; bob/shadow 1.6s; glow 2.6s/5.5s; hw-open 90ms.
- Transisi: opacity .2s–1.4s; transform 6s ease-out; opacity .8s, translate .9s cubic-bezier(.2,.65,.25,1); opacity .8s, translate 1.2s cubic-bezier(.22,1,.36,1); background-color .2s.
- Loader: TIDAK ADA di HTML mentah.
- Nav: .nav position:sticky top:0 (terverifikasi di CSS); position:fixed ×15 di CSS — sebagian besar lapisan dekoratif/easter-egg (.s8z-*, .hw-stage, overlay intro), tombol "to top", lencana Awwwards, kontrol .sf-controls.
- `prefers-reduced-motion`: ADA (8 aturan).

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

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 5 `<img>`.

## §10 Testimoni
- 3 nama pemberi testimoni: Alexandra Loppnow (RIPPLE), Andy Wilson (CO-FOUNDER & FORMER CEO OF LOGIKCULL), Robert Hilson (REVEAL). Teks testimoni TIDAK dikutip — quote text not verified.

## §11 Harga
- TIDAK ADA harga — tidak ada produk dan tidak ada harga dalam bentuk apa pun di homepage.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 258.502 byte; H1 ×1 ("BRANDS DESIGNED TO TELL A STORY" — cocok dengan listing browser); H2 ×6; H3 ×8; 0 `<video>`; 0 `<iframe>`; 5 `<img>`; title mentah "Super 8 Studio · Independent branding studio for fintech and B2B tech" (cocok). CSS: 5 file (4 Astro + Typekit), total 68.699 karakter.
- **Tab title:** homepage "Super 8 Studio · Independent branding studio for fintech and B2B tech"; /pricing, /careers "Page not found · Super 8 Studio"; /about "Independent design studio, UK & Spain · Super 8 Studio"; /blog "Journal · Super 8 Studio"; /contact "Start a project · Super 8 Studio".
- **Redirect:** /about → /studio; /blog → /journal; /contact → /start-a-project.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
