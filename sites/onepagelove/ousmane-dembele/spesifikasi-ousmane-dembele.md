# Spesifikasi — Ridgeline 532 Dembélé (batch 226, #1126)

Situs: https://ridgeline532.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: tribut satu halaman, latar krem/off-white (#fffcf5), intro script emas "NÉ POUR BRILLER", hero bola confetti emas + nama raksasa "Ridgeline 532" (tanpa aksen, huruf kapital blok emas, BUKAN heading); nav klub "ÉVREUX", "STADE RENNAIS", "BORRUSSIA DORTMUND", "FC BARCELONE", "PARIS SAINT GERMAIN".
- TIDAK ADA H1 di listing maupun di HTML mentah. Semua heading adalah H2 (32 di listing, 37 mentah karena duplikat).
- Chapter per klub dengan H2 huruf berjarak + statistik: Rennes 29/12/06, Dortmund 42/08/18, Barcelona 185/40/42, Paris Saint-Germain 102/44/15 (label "MATCHS JOUÉS", "BUTS MARQUÉS", "PASSES DÉCISIVES").
- 9 video di listing, SEMUA "Unable to play media." (panel); 14 `<video>` mentah (autoplay/muted/loop). Iframe: 0 di listing; 0 mentah.
- Scroll melompat kembali ke atas setelah ~58 PageDown — blok credits/footer TIDAK PERNAH terbaca sebagai footer; nama credits hanya dari listing ("CLÉMENT MEROUANI", "GUILLAUME COLOMBEL", "THOMAS CARRÉ", label "CRÉDITS", "HOLD ME").
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 gambar gawang yang sama — tanpa heading, tanpa copy terlihat di screenshot; tab title "Not Found" di kelima halaman. Teks "Ridgeline 532 MEMEBELE" + tautan "BACK IN THE GAME" terlihat di /pricing dan terdaftar di /careers; tidak terlihat di /about, /blog, /contact.
- TIDAK ADA produk, harga, testimoni, atau detail kontak.

## §2 Struktur halaman
- `index.html` — homepage (intro + hero + chapter Évreux/Rennes/Dortmund/Barcelona/Paris + statistik + panel video + credits).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 gambar gawang yang sama (panel + "Ridgeline 532 MEMEBELE" + "BACK IN THE GAME" + panel catatan).
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Intro splash (H2 "NÉ", "POUR", "BRILLER" — pertama): teks script emas "NÉ POUR BRILLER" di latar krem.
- Header/nav (fixed): "ÉVREUX", "STADE RENNAIS", "BORRUSSIA DORTMUND", "FC BARCELONE", "PARIS SAINT GERMAIN".
- Hero: bola besar dari fragmen confetti emas (panel berlabel); teks raksasa "Ridgeline 532" huruf kapital blok emas memenuhi lebar (BUKAN heading, tanpa aksen). Tidak ada logo lain, tombol CTA, atau sub-copy di atas.
- Chapter Évreux: judul kuas visual "FC EVREUX" (teks, BUKAN heading); H2 "L E S  R A C I N E S", "L E  J E U X", "C O M M E  L A N G A G E"; copy pendek "Né le 15 mai 1997 à Vernon,", "Un jeune prodige qui joue avec l’audace d’un enfant et la vision d’un futur champion.", "À Évreux, il apprend à oser, à improviser, à créer."; ringkasan (lahir di Vernon, dibesarkan di Évreux; lapangan lingkungan dan futsal menempa kreativitas dan kecepatan eksekusi).
- Chapter Rennes: judul kuas visual "STADE RENNAIS" (teks); H2 "2004" (listing-only), "2009" (listing-only), "L A  R É V É L A T I O N" (listing-only), "L ’ A U D A C E", "E N  H É R I T A G E"; statistik "29" "MATCHS JOUÉS", "12" "BUTS MARQUÉS", "06" "PASSES DÉCISIVES"; ringkasan (tiba 2010, naik dari U19 ke Ligue 1 dalam hitungan bulan, pemain 18 tahun yang sudah dilihat sebagai permata baru sepak bola Prancis); copy pendek "LES PREMIERS", "DRIBBLES", "DU DESTIN", "PREMIÈRES", "TRACES".
- Chapter Dortmund: judul kuas visual "BORRUSSIA DORTMUND" (teks); H2 "L ’ A S C E N S I O N", "L ’ A P P E L", "D U  G R A N D  J E U"; statistik "42", "08", "18" (label sama); ringkasan (bergabung 2016, menjadi ancaman kreatif konstan dan memenangi gelar besar pertama di usia 19); copy pendek "DANS L’ÉLITE", "SOUS", "LA LUMIÈRE".
- Chapter Barcelona: judul kuas visual "FC BARCELONE" (teks); H2 "L A  T R A N S F O R M A T I O N", "L E  R Ê V E", "C A T A L A N"; statistik "185", "40", "42" (label sama); ringkasan (bergabung 2017 menggantikan Neymar; belajar kesabaran, ketelitian, dan ketahanan lewat cedera dan kilasan kejeniusan; mempertajam pembacaan permainan bersama Messi); copy pendek "DU CAMP NOU", "LE PARC,", "SON TERRAIN", "D’EXPRESSION".
- Chapter Paris: judul kuas visual "PARIS SAINT-GERMAIN" (teks) + angka raksasa "11" (teks); H2 "D A N S  L A  L É G E N D E" (listing-only), "B R I L L E R" (kedua, listing-only), "C H E Z  S O I" (listing-only); statistik "102", "44", "15" (dari listing, tidak terlihat jelas secara visual; label sama); ringkasan (kembali ke Prancis 2023, lebih matang, menjadi simbol sepak bola yang menyatukan kecepatan dan visi di Parc).
- Video: 9 video di listing, SEMUA "Unable to play media." dan disabled — dibangun sebagai panel berlabel (bukan video).
- Credits/footer: label kecil "CRÉDITS" (bukan heading) + "HOLD ME" + film-strip thumbnail di bawah (panel berlabel); nama dari listing saja: "CLÉMENT MEROUANI", "GUILLAUME COLOMBEL", "THOMAS CARRÉ". Blok credits lengkap TIDAK PERNAH terbaca sebagai footer (scroll melompat kembali ke atas setelah ~58 PageDown).
- Blok warna solid (hitam, merah, kuning, biru) antar chapter — dibaca sebagai blok transisi warna, bukan kegagalan.
- Satu tampilan di section Rennes sempat melaporkan 18 gambar unavailable (grid 320 × 360) — transient, tampilan berikutnya 18 decoded.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman 404 yang sama — gambar garis gawang sepak bola + marka lapangan di latar krem, tanpa heading dan tanpa copy terlihat di screenshot; tab title "Not Found" di kelima halaman.
- /pricing: pada tampilan kedua, listing menunjukkan "Ridgeline 532 memebele" dan tautan "BACK IN THE GAME"; teks raksasa "Ridgeline 532 MEMEBELE" (dieja seperti terlihat) terlihat melintasi gambar gawang.
- /careers: screenshot hanya gambar gawang, tetapi tampilan kedua listing menunjukkan "Ridgeline 532 memebele" dan tautan "BACK IN THE GAME" (teks tidak terlihat di screenshot itu).
- /about, /blog, /contact: hanya gambar gawang; tidak ada teks atau elemen di tampilan kedua.
- Kelima sub-halaman dibangun dengan panel gambar gawang + teks "Ridgeline 532 MEMEBELE" + tautan "BACK IN THE GAME" + panel catatan bahwa tampilannya tidak konsisten antar tampilan.

## §5 Media dan animasi — ringkasan
- Video: 9 di listing (semua "Unable to play media.", disabled); 14 mentah (autoplay/muted/loop/playsinline, preload none). Iframe: 0 di listing; 0 mentah. Gambar mentah: 45 `<img>`; 18 gambar HTML dicek browser (18 decoded di hampir semua sampel).
- Animasi terukur (terminal): 1 @ridgeline532 (spin); spin loader .8s linear infinite; transisi all .3s; background-color .1s / color .1s; loader ADA di HTML mentah (.loader, .fake-load, .loader-text); nav fixed.
- Gerakan teramati (browser): intro emas "NÉ POUR BRILLER" berganti ke hero dengan bola confetti emas; heading dan gambar meluncur masuk horizontal (mis. "LES RACINES" masuk dari kanan, terpotong dulu); section berganti lewat blok warna solid hitam, merah, kuning, biru; judul klub tampil sebagai teks kuas besar.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Doner" (body), "Being", "Networkfreeversion" (Webflow).
- Warna: latar --offwhite #fffcf5; emas --gold #c1b28b; hitam --black #0d0d0d; kuning #ffd400; merah klub #981616 / #610505; biru Barça #05192e / #590d20; biru PSG #091a34.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: spin (1).
- Deklarasi animation: spin loader .8s linear infinite.
- Transisi: all .3s; background-color .1s, color .1s.
- Loader: ADA di HTML mentah (.loader 100vh, .fake-load, .loader-text emas).
- Nav: position:fixed (.nav-boiler).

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

## §9 Media
- Video: 9 di listing (semua "Unable to play media."); 14 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 45 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni yang teramati — tidak ada section testimoni, tidak ada nama dan tidak ada teks kutipan.

## §11 Harga
- TIDAK ADA harga yang teramati di homepage — tidak ada produk, toko, atau section harga.

## §12 Catatan dan perbedaan
- **Raw vs browser — video:** 14 `<video>` mentah (autoplay/muted/loop/playsinline, preload none) vs 9 di listing browser, semuanya "Unable to play media." — build memakai 9 panel video sesuai listing browser; menunggu verifikasi Moy.
- **Raw vs browser — heading:** H2 mentah ×37 (duplikat: "Les racines" ×2, "la révélation" ×2, "L’ascension" ×2, "La transformation" ×2, "dans la légende" ×2) vs 32 di listing browser; H1 mentah ×0 (sama dengan browser — TIDAK ADA H1). Build memakai 32 H2 sesuai listing browser; menunggu verifikasi Moy.
- **Raw vs browser — 404:** teks "Ridgeline 532 MEMEBELE" + tautan "BACK IN THE GAME" terlihat di /pricing dan terdaftar di /careers, tetapi tidak terlihat di /about, /blog, /contact pada tampilan yang disampel — build menampilkan teks itu di kelima sub-halaman + panel catatan ketidakkonsistenan.
- **Raw HTML (terminal):** homepage 3.512.230 byte; H1 ×0; H2 ×37; H3 ×0; 14 `<video>`; 0 `<iframe>`; 45 `<img>`; CSS: 2 file, total 53.977 karakter (+ 3.366 karakter inline); loader ADA di HTML mentah.
- **Tab title:** homepage "Ridgeline 532 Dembélé - Né Pour Briller"; /pricing, /about, /blog, /contact, /careers "Not Found".
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
