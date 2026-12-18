# Prompt Replika 1:1 — Ridgeline 262 — https://ridgeline262.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi. Nilai terminal di section INSPEKSI TERMINAL TIDAK BOLEH dipindahkan ke tabel §8A dan TIDAK BOLEH dipakai sebagai durasi di build.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis — kecuali pop-up, yang tidak pernah direplika meski berstatus Terverifikasi.

# Spesifikasi Replika 1:1 — Ridgeline 262 — https://ridgeline262.example

Gabungan No. 501 (DPS batch 61, SiteInspire). Diobservasi live 28 Nov 2026 ~03:07–03:17 Makkah, cloud Env 1, viewport 1919×998, brief screenshot-only (kutip HANYA teks terlihat di screenshot desktop). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas–bawah, hover 2× pada "RÉSERVER". Tidak ada form yang diisi, tidak ada login. Modal promo krem muncul saat load dan ditutup via ×; bukan modal cookie.

## 1. Identitas

- Nama situs: Ridgeline 262
- URL: https://ridgeline262.example
- Jenis: situs restoran/rooftop latino (bar, restoran, dancefloor, privatisasi), satu homepage + link LA CARTE ke PDF eksternal.
- Bahasa: Prancis (dengan sisipan Spanyol/Inggris).
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat. (Batasan usia +25 ans hanya teks di halaman.)

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Hero: foto rooftop gelap, wordmark serif pucat sangat besar warna pink pucat.
- Intro: latar peach/salmon.
- Marquee jam: strip krem.
- Jam buka: latar krem.
- "SE COME": latar hijau zaitun gelap, judul serif putih raksasa, kartu peach.
- "LA CARTE": kartu krem, marquee peach.
- "SE BEBE": latar teal gelap, judul serif putih raksasa.
- "SE BAILA": latar merah.
- Privatisasi: latar krem, judul serif teal gelap raksasa.
- Footer: latar teal gelap, wordmark raksasa peach terpotong di tepi bawah.
- Navigasi: huruf kapital kecil sans-serif polos; catatan pinggir tulisan tangan peach.
- Tidak ada nama font yang dicatat dari observasi browser; tidak ada kode hex yang dicatat dari observasi browser.

## 3. Header dan navigasi

- Kiri: "LA CARTE", "PRIVATISATION", "BONS CADEAUX".
- Tengah: logo kecil "Ridgeline 262".
- Kanan: "RÉSERVER".
- Hover pada "RÉSERVER" (2×) memunculkan underline.

## 4. Hero

- Foto rooftop full-bleed gelap.
- Wordmark serif pucat raksasa "Ridgeline 262" di tengah.
- Di bawahnya: "MONTPELLIER · MARCHÉ DU LEZ".
- Filmstrip 7 thumbnail kecil di tepi bawah, thumbnail tengah highlighted.
- Saat load muncul layar loading peach dengan logo bibir, lalu fade ke hero.
- Modal promo krem muncul di atas hero (lihat bagian 12); wordmark di belakangnya sempat tertutup sebagian ("mu" … "cha" terlihat).

## 5. Isi homepage

### 5.1 Intro (latar peach)

- "Ridgeline 262, c'est le rooftop latino du Marché du Lez. Piña coladas bien glacées, cuisine du monde à partager, dancefloor dès le premier disque du DJ. Se bebe, se come, se baila : une même soirée, de l'apéro à une heure du matin." ("se baila" di-highlight peach, "Se bebe," dan "se come," digarisbawahi.)
- Tombol: "RÉSERVER" (pil teal gelap) dan "PRIVATISER" (serif bergaris bawah).
- Waktu vertikal samar di sisi: "18h, 19h, 20h, 21h, 22h, 23h, 0h, 1h".

### 5.2 Marquee jam (strip krem)

- "DU LUNDI AU SAMEDI, DE 18H A 1H" berulang; tepi kiri terpotong.

### 5.3 Jam buka (latar krem)

- "LUNDI – SAMEDI" / "BAR & DANCEFLOOR : 18H — 1H" / "CUISINE : 18H — 23H30" / "LE SOIR" / "RÉSERVÉ AUX +25 ANS"
- Tulisan tangan: "you make me un poco loco !" dan "pon me el fuego" dengan gambar api.
- Tombol outline: "RÉSERVER".

### 5.4 "SE / COME" (latar hijau zaitun gelap)

- Judul serif putih raksasa "SE COME", foto taco, kartu peach: "Ridgeline 262, c'est aussi une cuisine du monde à partager, où le son des groupes et des DJ se distille pour chiller et danser jusque tard dans la nuit."
- Dua kolom di bawah: "Tacos, empanadas, ceviche, churros : la carte se lit à plusieurs et se pose au milieu de la table. Rien ne se mange seul. On commande large, on repasse les plats, on recommande. La cuisine sert jusqu'à 23h30 — assez tard pour que le dîner glisse tout seul vers la suite de la soirée, assez tôt pour laisser la place au dancefloor." / "Entre amis, en couple, pour un événement d'entreprise ou un anniversaire, tout est pensé pour donner vie, et envie d'y vivre. Découvrez la carte de nos spécialités à déguster avec un cocktail et au son de nos DJ sets. Sur le rooftop du Marché du Lez, la table est la première piste de danse."

### 5.5 "LA CARTE"

- Kartu berkepala "Ridgeline 262", "CARTA", "1348 AVENUE RAYMOND DUGRAND, MONTPELLIER", tombol "VOIR TOUTE LA CARTE".
- Marquee peach: "Ridgeline 262 en couleurs" berulang.
- Di bawahnya strip foto polaroid makanan/minuman/dansa.

### 5.6 "SE / BEBE" (latar teal gelap)

- Judul serif putih raksasa "SE / BEBE".
- "Articulée autour d'un bar central au large panel de vins, bières et cocktails, Ridgeline 262 vous fera à coup sûr voyager dans un cadre enchanteur."
- "Piña coladas bien glacées, mojitos on fire : on vous propose les meilleurs des cocktails dans la meilleure des ambiances. Le bar central tient toute la salle — on s'y accoude, on y commande, on y reste. Pisco sour, sangria, Aperol spritz, cocktails création : la carte des drinks se lit comme un carnet de voyage, et se boit comme une invitation."
- "Autour, le rooftop respire : palmiers, guirlandes, mur de pochettes de disques et grandes tables de bois clair. À l'heure où le jour tombe sur le Marché du Lez, les néons prennent le relais et la lumière passe du doré au rouge. C'est le moment où le bar cesse d'être un comptoir pour devenir le centre de la fête."
- Medali: "¡Holà! Ridgeline 262".

### 5.7 "SE / BAILA" (latar merah)

- "Ridgeline 262 c'est aussi la fête. Laissez-vous envoûter par les vibrations de la culture latino-américaine sur notre dancefloor, au son des DJ sets les plus chauds. ¡Vamos!"
- "Sous l'arche de néon, les DJ sets donnent le tempo : la piste s'allume dès le premier disque, les bras se lèvent et la soirée bascule — jusqu'à une heure du matin."
- "Le soir, la maison est réservée aux plus de 25 ans : une piste d'adultes qui savent pourquoi ils sont venus. Devant le mur d'affiches, on se prend en photo ; sur le dancefloor, on oublie de se faire. Pon me el fuego : c'est écrit sur les murs, et c'est à peu [terpotong di tepi bawah screenshot]"

### 5.8 "PRIVATISATION & GROUPES" (latar krem)

- Judul serif teal gelap raksasa: "Ridgeline 262 ouvre son rooftop, son bar et sa piste à la privatisation, en partie ou en entier. Anniversaire, soirée d'entreprise, lancement ou grande tablée entre amis : on compose le lieu, la carte et la musique autour de votre soirée."
- Tombol "EN SAVOIR PLUS".

## 6. Footer

- CTA footer: "Ridgeline 262 · MONTPELLIER" / "¿Vamos? Votre table vous attend." / "RÉSERVER".
- Footer teal gelap: logo bibir dan "Ridgeline 262", "1348 avenue Raymond Dugrand, Montpellier Marché du Lez", "BONNE COMPAGNIE UN ÉTABLISSEMENT BONNE COMPAGNIE", "/ HORAIRES — Lundi 18H — 1H, Mardi 18H — 1H, Mercredi 18H — 1H, Jeudi 18H — 1H, Vendredi 18H — 1H, Samedi 18H — 1H, Dimanche FERMÉ", "/ MENU — LA CARTE, PRIVATISATION, BONS CADEAUX", "INSTAGRAM", "MENTIONS LÉGALES", "CONFIDENTIALITÉ", "MÉDIATEUR MTV TRAVEL", "©2026 All rights reserved.", dan wordmark raksasa peach "Ridgeline 262" terpotong di tepi bawah.

## 7. Halaman kedua — LA CARTE (PDF eksternal)

- Link "LA CARTE" membuka PDF di tab baru di cdn.qr-code-generator.com (file "59428773_1.pdf").
- Setelah sekitar 10 detik viewer PDF tetap kosong/gelap di screenshot; satu-satunya teks yang terlihat adalah nama file "59428773_1.pdf". Tidak ada harga menu yang terlihat.
- Halaman ini TIDAK dibangun (PDF eksternal, konten tidak teramati).

## 8. Animasi

- Saat load: layar loading peach dengan logo bibir fade ke hero.
- Saat load/reload: modal promo krem muncul di atas halaman yang redup.
- Saat scroll: judul "SE COME" / "SE BEBE" / "SE BAILA" dan kartu peach reveal dan overlap saat halaman di-scroll; kartu-kartu bertumpuk (stacked cards).
- Saat scroll: strip marquee "DU LUNDI AU SAMEDI, DE 18H A 1H" dan "Ridgeline 262 en couleurs" — gerakan tidak terkonfirmasi dari screenshot diam.
- Hover "RÉSERVER" (2×): underline muncul.
- Hover/scroll: thumbnail tengah filmstrip hero tampak highlighted/lebih besar.
- Reload kedua mengembalikan posisi scroll tengah halaman dan modal promo muncul lagi.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load: layar loading peach + logo bibir fade ke hero | Load, hero | Terverifikasi | tidak tercatat |
| 2 | Load/reload: modal promo krem muncul di atas halaman redup | Load, hero | Terverifikasi | tidak tercatat |
| 3 | Scroll: judul SE COME / SE BEBE / SE BAILA + kartu peach reveal/overlap | Scroll, homepage | BELUM TERAMATI (gerakan reveal tidak terkonfirmasi terpisah dari scroll normal di screenshot diam) | tidak tercatat |
| 4 | Scroll: strip marquee "DU LUNDI AU SAMEDI, DE 18H A 1H" + "Ridgeline 262 en couleurs" | Scroll, marquee | BELUM TERAMATI (gerakan tidak terkonfirmasi dari screenshot diam) | tidak tercatat |
| 5 | Hover RÉSERVER: underline muncul | Hover, navigasi | BELUM TERAMATI (perubahan tampilan saat hover; tanpa gerakan teramati) | tidak tercatat |
| 6 | Hover/scroll: thumbnail tengah filmstrip hero highlighted/lebih besar | Hover/scroll, hero filmstrip | BELUM TERAMATI (keadaan highlighted tampak statis; tanpa gerakan teramati) | tidak tercatat |

Terverifikasi: 2 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: header ("LA CARTE", "PRIVATISATION", "BONS CADEAUX", logo "Ridgeline 262", "RÉSERVER") — hero ("Ridgeline 262", "MONTPELLIER · MARCHÉ DU LEZ", filmstrip) — intro peach — marquee jam — jam buka — "SE COME" — "LA CARTE" — "SE BEBE" — "SE BAILA" — "PRIVATISATION & GROUPES" — CTA footer — footer teal gelap. Halaman kedua LA CARTE: PDF eksternal, tidak dibangun.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto hero rooftop, foto taco, dan foto-foto polaroid diganti placeholder berlabel (bukan aset asli).
- Wordmark hero "Ridgeline 262" dibangun penuh; modal promo hanya menutupinya sementara saat load (lihat bagian 12).
- Marquee dibangun statis (teks berulang tanpa gerakan) karena gerakannya tidak terkonfirmasi (§8A BELUM).
- Reveal scroll dibangun statis (tanpa animasi reveal) karena gerakannya tidak terkonfirmasi terpisah dari scroll (§8A BELUM).
- Durasi fade layar loading di build adalah nilai stand-in implementasi (1s); durasi asli "tidak tercatat" dan tidak diklaim sebagai nilai situs.
- Nilai terminal (modal 350/450 ms, marquee 39s/28s, underline hover 350 ms, filmstrip 450 ms) adalah nilai CSS dari inspeksi terminal dan HANYA tercatat di section INSPEKSI TERMINAL pada prompt; nilai-nilai itu milik baris §8A yang berstatus BELUM dan TIDAK dipakai sebagai durasi §8A maupun di build. Jangan force-match.
- Modal promo berstatus Terverifikasi di §8A sebagai pengamatan, tetapi TIDAK direplika di build (aturan: pop-up hanya §12).
- Paragraf ketiga "SE BAILA" terpotong di tepi bawah screenshot ("...et c'est à peu"); di build klausa yang tidak lengkap itu dihilangkan, bukan dilengkapi.
- Tombol "VOIR TOUTE LA CARTE" di build tidak membuka PDF (PDF eksternal, konten tidak teramati).
- Logo bibir digambar sebagai bentuk dekoratif (bukan aset asli).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Modal promo krem (muncul saat load dan lagi setelah reload, ditutup via ×): "MORE GIFTS POR FAVOR" / "Offrez une soirée aux couleurs latines ! Tapas à partager, cocktails, musique live et ambiance caliente... Se baila, se bebe, se come !" / tombol "BON CADEAU", dengan × di kanan atas.
- Link LA CARTE = PDF eksternal (cdn.qr-code-generator.com, file "59428773_1.pdf"); viewer kosong/gelap setelah ~10 detik; tanpa harga.
- Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://ridgeline262.example — dicek terminal 28 Nov 2026 ~03:25 Makkah, homepage HTTP 200, 9.073 byte, waktu unduh ~0,52 dtk.
- CSS: 1 file — `/assets/index-fZt2STbI.css`, 99.071 byte. JS: 1 bundle utama — `/assets/index-HbeSMxYF.js`, 458.318 byte (React SPA; framer-motion terdeteksi lewat preset generik, bukan sumber pemetaan). Inline style di HTML: 0 atribut `style=`.
- Durasi (transition/animation, dengan satuan): `.1s` (×3, transition-duration), `.15s` (default-transition-duration), `.25s` (warna/opacity/transform, ×8), `.3s` (warna, ×5+1), `.35s` (opacity/transform/visibility + animasi popup fond), `.45s` (opacity/filter/outline/width/height + animasi popup cadre), `.5s` (×1), `28s` (marquee default), `39s` (marquee band horaires, via `--horaires-band-duration`). Variabel: `--choix-duree:.42s`, `--choix-wash-duree:.35s`, `--menus-bouton-duration` (dipakai transisi tombol menu), `--horaires-cta-duration:.3s`, `--menu-item-duration:.5s`, `--menu-panel-duration:.62s`.
- Easing: `--ease: cubic-bezier(.22,1,.36,1)` (easing utama situs, dipakai hampir semua transisi); `ease` ×51, `linear` ×19, `ease-out` ×5, `ease-in` ×4, `ease-in-out` ×4; `cubic-bezier(.4,0,.2,1)` ×2, `cubic-bezier(.4,0,1,1)` ×1, `cubic-bezier(0,0,.2,1)` ×1.
- Keyframes (3): `v-marquee-scroll` (`translate(0)` → `translate(-50%)`), `v-popup-apparition` (`opacity:0` → 1), `v-popup-montee` (`opacity:0; translateY(16px) scale(.98)` → akhir).
- Font: display/serif = `Cako` (+ fallback `Cako Fallback`/Georgia, serif); sans = `Beatrice` (+ fallback `Beatrice Fallback`/`Helvetica Neue`, sans-serif). `@font-face`: Cako 400 (woff2 `/fonts/cako-400.woff2`), Beatrice 400/500/600/700 (woff2 beatrice-400/600). Variabel: `--font-display`/`--font-serif` = Cako; `--font-sans`/`--font-geist` = Beatrice; `--font-mono` = ui-monospace stack.
- Warna token (hex terbanyak): `#00232E` ×11 (teal gelap — `--s-bg`, `--button-bg`), `#E29473` ×8 (peach/salmon — `--c-accent`), `#FBEFE8` ×5 (krem — `--s-paper`), `#E7BEAF` ×3 (peach muda — `--loader-bg`, `--hero-reel-border-color`), `#000` ×13, `#fff` ×7, `#F6E3D8`, `#EFD3C4`, `#241C16`, `#2A1410`, `#25D366` (WhatsApp). Token `:root`: `--s-bg:#00232E`, `--s-ink:#FFFFFF`, `--s-display:#ffffff`, `--s-paper:#FBEFE8`, `--s-paper-ink:#241C16`, `--c-accent:#E29473`, `--c-accent-ink:#2A1410`.
- Breakpoint: 640px / 639.98px, 767px, 809.98px, 879.98px, 899.98px, 1000px, 1024px, 1199.98px / 1200px, 1279px, 1920px; `40rem`, `48rem`, `64rem`, `80rem`, `96rem`.
- Radius: `0` ×10, `999px` ×3 (pill/button), `50%` ×3, `100px` ×1; variabel `--box-radius:6px`, `--card-radius:14px`, `--button-radius:999px`, `--hero-radius:16px`, `--hero-reel-radius:8px`.
- Ukuran teks: body `--body-size:14.5px` (leading 1.62); judul `--title-size:clamp(3rem, 8.7vw, 125px)`; wordmark hero `min(var(--title-size),8.6vw)`; nav `--nav-size:11px`; label `--label-size:9px`; intro `--intro-size:clamp(1.65rem, 2.7vw, 38px)`; marquee `--marquee-size:clamp(1.1rem, 2vw, 30px)`; band horaires `--horaires-band-size:clamp(1.5rem, 2.6vw, 34px)`; popup judul `clamp(26px,6vw,34px)`; tombol `16px`.
- H1: ada di HTML — "Ridgeline 262, rooftop latino : bar et restaurant au Marché du Lez à Montpellier" (H1 SEO; wordmark visual "Ridgeline 262" memakai `--title-size`, font Cako, `--wordmark-max-width:1400px`).
- Container/grid: container Tailwind `max-width:40/48/64/80rem` (width 100%); grid `display:grid`, `grid-cols-1`, `grid-cols-3`; header `height:68px`, frame `width:1440px`.
- Lainnya: `.v-loader` `position:fixed; inset:0; z-index:500; background:var(--loader-bg)` (#E7BEAF peach), mark `height:80px`, ink `#00232E` — TANPA transition/animation di CSS. `.v-popup-fond` fixed inset 0; `.v-popup-cadre` `border-radius:var(--popup-rayon)`. Filmstrip: item 100×100px desktop (60×60 mobile), aktif 120×120px (60px mobile), radius 8px, gap 10px, border 2px `#E7BEAF`.
- Pemetaan terminal ke baris §8A (TERMINAL-ONLY — TIDAK masuk kolom Durasi/Easing §8A, yang semuanya "tidak tercatat"):
  - (1) Loader peach — TIDAK TERCATAT di terminal: `.v-loader` ada tetapi tanpa `transition`/`animation` di CSS; nilai `duration` di JS adalah preset generik framer-motion, tidak dipakai.
  - (2) Modal promo — fond 350 ms ease-out (`v-popup-apparition`); kartu 450 ms cubic-bezier(.22,1,.36,1) (`v-popup-montee`, translateY 16px + scale .98).
  - (3) Reveal SE COME/SE BEBE/SE BAILA — TIDAK TERCATAT di terminal: tidak ada kelas `reveal`/`in-view` atau transisi yang terikat ke section ini di CSS.
  - (4) Marquee — "DU LUNDI AU SAMEDI…" 39 detik linear infinite (`--horaires-band-duration`); "Ridgeline 262 en couleurs" 28 detik linear infinite (default `--marquee-duration`); keyframes `v-marquee-scroll` translate −50%.
  - (5) Hover underline RÉSERVER — 350 ms cubic-bezier(.22,1,.36,1) (`.v-underline:after`, scaleX 0→1).
  - (6) Filmstrip — sebagian: opacity/filter/outline 450 ms cubic-bezier(.22,1,.36,1); perubahan ukuran aktif (100→120px) instan, tanpa transisi.
- PERINGATAN: nilai-nilai terminal di atas TIDAK BOLEH dipindahkan ke kolom Durasi/Easing §8A dan TIDAK BOLEH dipakai sebagai durasi di build. §8A tetap "tidak tercatat" untuk semua baris.
