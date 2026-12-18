# Prompt Final — Ridgeline 532 Dembélé (batch 226, #1126)

Situs: https://ridgeline532.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: tribut satu halaman, latar krem #fffcf5, intro script emas "NÉ POUR BRILLER", hero bola confetti emas + "Ridgeline 532" raksasa (tanpa aksen, BUKAN heading); nav klub ÉVREUX / STADE RENNAIS / BORRUSSIA DORTMUND / FC BARCELONE / PARIS SAINT GERMAIN.
- TIDAK ADA H1 di listing maupun di HTML mentah. Semua heading H2 (32 listing, 37 mentah).
- Chapter per klub + statistik: Rennes 29/12/06, Dortmund 42/08/18, Barcelona 185/40/42, PSG 102/44/15 (label MATCHS JOUÉS / BUTS MARQUÉS / PASSES DÉCISIVES).
- 9 video di listing, SEMUA "Unable to play media." (panel); 14 mentah. Iframe 0.
- Scroll melompat kembali ke atas setelah ~58 PageDown — credits/footer tidak pernah terbaca; nama credits hanya dari listing.
- /pricing, /about, /blog, /contact, /careers: 404 gambar gawang yang sama, tanpa heading; tab title "Not Found".

## Struktur halaman
- `index.html` — homepage (intro + hero + 5 chapter klub + statistik + panel video + credits).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 gambar gawang + "Ridgeline 532 MEMEBELE" + "BACK IN THE GAME" + panel catatan.
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Intro splash H2 "NÉ", "POUR", "BRILLER" (pertama): "NÉ POUR BRILLER" script emas di latar krem.
- Header/nav fixed: ÉVREUX, STADE RENNAIS, BORRUSSIA DORTMUND, FC BARCELONE, PARIS SAINT GERMAIN.
- Hero: bola confetti emas (panel berlabel); teks raksasa "Ridgeline 532" (BUKAN heading). Tanpa logo lain, CTA, atau sub-copy.
- Chapter Évreux: judul kuas "FC EVREUX" (teks); H2 "L E S  R A C I N E S", "L E  J E U X", "C O M M E  L A N G A G E"; copy "Né le 15 mai 1997 à Vernon,", "Un jeune prodige qui joue avec l’audace d’un enfant et la vision d’un futur champion.", "À Évreux, il apprend à oser, à improviser, à créer."; ringkasan Vernon/Évreux.
- Chapter Rennes: judul kuas "STADE RENNAIS" (teks); H2 "2004", "2009", "L A  R É V É L A T I O N" (listing-only), "L ’ A U D A C E", "E N  H É R I T A G E"; statistik 29/12/06; ringkasan tiba 2010; copy "LES PREMIERS", "DRIBBLES", "DU DESTIN", "PREMIÈRES", "TRACES".
- Chapter Dortmund: judul kuas "BORRUSSIA DORTMUND" (teks); H2 "L ’ A S C E N S I O N", "L ’ A P P E L", "D U  G R A N D  J E U"; statistik 42/08/18; ringkasan bergabung 2016; copy "DANS L’ÉLITE", "SOUS", "LA LUMIÈRE".
- Chapter Barcelona: judul kuas "FC BARCELONE" (teks); H2 "L A  T R A N S F O R M A T I O N", "L E  R Ê V E", "C A T A L A N"; statistik 185/40/42; ringkasan bergabung 2017; copy "DU CAMP NOU", "LE PARC,", "SON TERRAIN", "D’EXPRESSION".
- Chapter Paris: judul kuas "PARIS SAINT-GERMAIN" (teks) + angka raksasa "11" (teks); H2 "D A N S  L A  L É G E N D E", "B R I L L E R" (kedua), "C H E Z  S O I" (listing-only); statistik 102/44/15 (dari listing); ringkasan kembali 2023.
- Video: 9 panel "Unable to play media." (disabled).
- Credits: label "CRÉDITS" (bukan heading) + "HOLD ME" + film-strip thumbnail (panel); nama listing-only: CLÉMENT MEROUANI, GUILLAUME COLOMBEL, THOMAS CARRÉ + panel catatan footer tidak pernah terbaca.
- Blok warna solid antar chapter (hitam, merah, kuning, biru) — blok transisi warna.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 gambar gawang, tanpa heading, tab title "Not Found"; teks "Ridgeline 532 MEMEBELE" + tautan "BACK IN THE GAME" + panel catatan tampilannya tidak konsisten.

## Media dan animasi — ringkasan
- Video: 9 di listing (semua "Unable to play media."); 14 mentah. Iframe: 0. Gambar mentah: 45 `<img>`.
- Animasi terukur (terminal): spin loader .8s linear infinite; transisi all .3s; background-color .1s / color .1s; loader ADA (.loader, .fake-load); nav fixed.
- Gerakan teramati (browser): intro ke hero; heading meluncur horizontal; blok warna solid antar chapter; judul klub teks kuas besar.

## Warna dan tipografi (terukur dari terminal)
- Font: "Doner" (body), "Being", "Networkfreeversion" (Webflow).
- Warna: latar #fffcf5; emas #c1b28b; hitam #0d0d0d; kuning #ffd400; merah #981616 / #610505; biru Barça #05192e / #590d20; biru PSG #091a34.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi spin loader (.8s linear infinite) | 0,8 detik | linear | Terverifikasi |
| 2 | Transisi all .3s | 0,3 detik | ease (default CSS) | Terverifikasi |
| 3 | Transisi background-color / color .1s | 0,1 detik | ease (default CSS) | Terverifikasi |
| 4 | 1 @ridgeline532 di CSS (spin) | 1 @ridgeline532 di CSS | 1 @ridgeline532 di CSS | Terverifikasi |
| 5 | Loader ADA di HTML mentah (.loader, .fake-load, spinner .8s linear infinite) | 0,8 detik | linear | Terverifikasi |
| 6 | 14 `<video>` di HTML mentah (autoplay/muted/loop) vs 9 di listing | 14 `<video>` di HTML mentah | 14 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | 45 `<img>` di HTML mentah | 45 `<img>` di HTML mentah | 45 `<img>` di HTML mentah | Terverifikasi |
| 9 | Header/nav position:fixed (terverifikasi di CSS) | header position:fixed (terverifikasi di CSS) | header position:fixed (terverifikasi di CSS) | Terverifikasi |
| 10 | Heading slide-in horizontal (teramati browser, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline532.example — dicek terminal 29 Nov 2026, homepage 3.512.230 byte, CSS: 2 file, total 53.977 karakter (+ 3.366 karakter inline).
- Font: "Doner" (body), "Being", "Networkfreeversion" (Webflow).
- Warna token: latar --offwhite #fffcf5; emas --gold #c1b28b; hitam --black #0d0d0d; kuning #ffd400; merah #981616 / #610505; biru Barça #05192e / #590d20; biru PSG #091a34.
- Durasi & easing: spin loader .8s linear infinite; transisi all .3s; background-color .1s / color .1s; easing cubic-bezier(0.65, 0.05, 0, 1) 1× di CSS.
- Layout & mobile: nav .nav-boiler position:fixed; loader .loader position:fixed 100vh; `prefers-reduced-motion: reduce` TIDAK ADA.
- Raw: H1 ×0; H2 ×37 (duplikat ×2 pada 5 judul); H3 ×0; 14 `<video>` (autoplay/muted/loop/playsinline, preload none); 0 `<iframe>`; 45 `<img>`; loader ADA (.loader, .fake-load, .loader-text).
- Yang BELUM TERAMATI: durasi slide-in heading horizontal (hanya teramati di browser); durasi loader .loader itu sendiri (hanya spinner .8s yang terukur).

## Catatan dan perbedaan
- **Raw vs browser — video:** 14 mentah vs 9 listing — build memakai 9 panel sesuai listing; menunggu Moy.
- **Raw vs browser — heading:** H2 mentah ×37 vs 32 listing; H1 ×0 di keduanya — TIDAK ADA H1; menunggu Moy.
- **Tab title:** lihat §12 spesifikasi.
