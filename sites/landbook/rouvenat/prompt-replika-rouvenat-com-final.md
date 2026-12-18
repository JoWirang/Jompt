# Prompt Replika 1:1 — Morrow Objects Lab — https://morrowobjectslab.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di §8A hanya dari section INSPEKSI TERMINAL di bawah. Nilai CSS terukur di section itu (nama font, token warna, breakpoint) adalah nilai terukur untuk referensi — JANGAN dipakai sebagai kode hex atau nama font di build.

---

# Spesifikasi Replika 1:1 — Morrow Objects Lab — https://morrowobjectslab.example

Gabungan No. 322 (DPS batch 25, Landbook). Diobservasi live 27 Nov 2026 (18:48–19:00 Riyadh). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Maison). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner yang muncul sama sekali. Diinspeksi terminal 27 Nov 2026 (homepage 338.310 byte, CSS 3 file, total 335.475 karakter) — nilai CSS terukur ada di section INSPEKSI TERMINAL pada prompt final.

## 1. Identitas

- Nama situs: Morrow Objects Lab
- URL: https://morrowobjectslab.example
- Jenis: situs e-commerce perhiasan mewah (joaillerie), satu homepage + halaman kedua Maison.
- Bahasa: Prancis.
- Tidak ada login gate atau age gate.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih, teks hitam, judul serif elegan sangat besar dengan spasi huruf lebar, navigasi sans polos kecil.
- Perhiasan emas di atas latar produk krem pucat; batu merah dan keramik merah tua menonjol di koleksi Unlock.
- Font yang terukur dari CSS (inspeksi terminal): Nuckle (sans, font utama), Pinyon Script (aksen skrip), Jost. Tidak ada kode hex yang ditulis di bagian ini; token warna terukur ada di section INSPEKSI TERMINAL pada prompt final.

## 3. Header dan navigasi

- Navigasi: "CONTACT" "FR" "SHOP" "HIGH JEWELLERY" "GIFT EDIT" "MAISON" "STORIES" "LE 416", ikon pencarian, wishlist, dan akun, keranjang "(0)".
- Hover "SHOP" 2×: kedua hover diterapkan dan membuka/menahan panel menu besar: "CATEGORIES" "ALL" "RINGS" "BRACELETS" "NECKLACES" "EARRINGS", "COLLECTIONS" "UNLOCK" "TAG" "STAMP" "FRAME" "REFLECTION" "BOLT" "BABYBOLT" "PAMPILLE" "FLASH", "BESPOKE" "CREATE ONLINE" "CREATE AT 416" "BRING YOUR STONE", "HIGH BOLT" "HIGH FRAME" "HIGH REFLECTION", plus kolom pencarian "APPUYEZ SUR ENTRÉ".
- Hover tautan produk "Pendentif Unlock grand modèle, or jaune" 2×: kedua hover diterapkan; tidak ada pergantian gambar atau perubahan terlihat yang tercatat di tangkapan layar.

## 4. Hero

- Video full-bleed. Load pertama: area hero kosong putih dan pratinjau video belum ter-render. Setelah reload: close-up wajah dalam cahaya dan bayangan bergaris memakai anting emas, dengan judul "COLLECTION UNLOCK" dan tautan "DÉCOUVRIR LA COLLECTION". Video ada dan diputar, tapi render load pertamanya lambat/kosong.
- Marquee berulang di bawah hero: "UNLOCK ( ) NOUVELLE COLLECTION" diulang di seluruh lebar halaman; posisinya bergeser antar tangkapan layar, menunjukkan marquee itu bergerak.
- Marquee kedua lebih ke bawah: "RIEN NE SE PERD" "RIEN NE SE CRÉE" "TOUT SE TRANSFORME" diulang.

## 5. Isi homepage

### 5.1 Grid produk Unlock

- "Pendentif Unlock grand modèle, or jaune" "4.600€"
- "Pendentif Unlock petit modèle, or jaune" "2.700€"
- "Sautoir Unlock pavé grand modèle, or jaune, cornaline rouge, diamants" "33.000€"
- "Pendentif Unlock petit modèle, or jaune, diamant" "3.200€"
- "Bracelet Unlock petit modèle, or jaune, céramique rouge, diamants" "2.800€"
- "Pendentif Unlock pavé, or blanc, onyx, diamants" "7.200€"
- "Pendentif Unlock pavé grand modèle, or jaune, diamants" "12.000€"

### 5.2 Manifesto dan grid kedua

- "L'ÂME CRÉE LE BEAU" / "JOAILLERIE (RE)INCARNÉE" dengan tautan "DÉCOUVRIR LES COLLECTIONS".
- Grid produk kedua: "Bague Frame Multicolore, or jaune, béryls verts, émeraudes, diamants, péridot" "22.000€", "Bague Flash, or blanc, diamants" "20.000€", "BAGUE TAG, OR ROSE, RUBIS ET DIAMANTS" "44.000€".

### 5.3 Sejarah, kreasi, showroom

- "LE RÉVEIL D'UNE MAISON DE JOAILLERIE EMBLÉMATIQUE DU SECOND EMPIRE" / "En 1852, Léon Morrow Objects Lab révolutionne la joaillerie." / "En 2022, Morrow Objects Lab révolutionne l'eco-joaillerie." dengan "En savoir plus".
- "UNE JOAILLERIE NOUVELLE" / "Chez Morrow Objects Lab, chaque création est façonnée à partir de pierres anciennes et d'or recyclé. Un choix" [terpotong, tidak dilengkapi].
- "DES CRÉATIONS À VOTRE IMAGE" / "Morrow Objects Lab vous invite à créer un bijou qui vous ressemble." / "Choisissez le modèle, les matériaux, la pierre centrale, ou confiez-nous votre pierre de famille pou" [terpotong, tidak dilengkapi].
- "PRESSE".
- "LE SHOWROOM" / "416 RUE SAINT HONORÉ PARIS 8" / "PRENDRE RENDEZ-VOUS".

## 6. Footer

- "JOIN THE ( ) CIRCLE !" / "Morrow Objects Lab (RE)VALORISE LES RESSOURCES HUMAINES ET NATURELLES" / "© 2022 Morrow Objects Lab INC." / "CONDITIONS D'UTILISATION" "POLITIQUE DE REMBOURSEMENT".

## 7. Halaman kedua — Maison (https://morrowobjectslab.example)

- Judul halaman: "Maison – Morrow Objects Lab".
- Judul "LE RÉVEIL D'UNE MAISON DE" [terpotong, tidak dilengkapi — berlanjut di bawah lipatan] di atas ilustrasi gaya vintage berupa tokoh abad ke-19 bertopi tinggi di depan bangunan kaca besar melengkung.

## 8. Animasi

- Video hero diputar: kosong putih pada load pertama, cuplikan wajah/anting yang bergerak pada reload.
- Marquee "UNLOCK ( ) NOUVELLE COLLECTION" bergeser antar tangkapan layar — bergerak. Durasi terukur dari CSS: `rollingBandAnimation 10s linear infinite` (rouvenat-styles.css).
- Marquee kedua "RIEN NE SE PERD / RIEN NE SE CRÉE / TOUT SE TRANSFORME" hadir; gerakannya tidak teramati.
- Elemen "Lottie animation" (8 di struktur halaman) hadir; gerakannya tidak teramati di tangkapan layar.
- Panel mega-menu SHOP muncul dan bertahan pada kedua hover — kemunculan menu tanpa gerakan slide/fade yang teramati.
- Hover kartu produk Unlock: tidak ada perubahan yang tercatat.
- Grid produk dan judul muncul saat di-scroll ke dalam tampilan; tidak ada gerakan fade/slide yang teramati.
- Nilai CSS lain yang terukur (mis. opacity masuk gambar hero .6s, transform stagger 1s, animasi masuk gambar .8s) tidak bisa dikaitkan dengan jelas ke satu animasi teramati di atas, jadi tidak dipakai di §8A — semua durasi lain "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hero video plays | Automatic on load, hero | Terverifikasi | tidak tercatat |
| 2 | Marquee "UNLOCK ( ) NOUVELLE COLLECTION" scrolls sideways | Automatic, below hero | Terverifikasi | 10s, linear (rollingBandAnimation 10s linear infinite — rouvenat-styles.css) |
| 3 | Marquee "RIEN NE SE PERD / RIEN NE SE CRÉE / TOUT SE TRANSFORME" | Automatic, mid-page | BELUM TERAMATI (hadir; gerakan tidak teramati) | tidak tercatat |
| 4 | "Lottie animation" elements (8 in page structure) | Load/scroll, various positions | BELUM TERAMATI (hadir di struktur halaman; gerakan tidak teramati di tangkapan layar) | tidak tercatat |
| 5 | SHOP mega-menu opens | Hover, "SHOP" | BELUM TERAMATI (panel menu muncul dan bertahan pada kedua hover; tanpa gerakan slide/fade yang teramati) | tidak tercatat |
| 6 | Product image change on hover | Hover, Unlock product card | BELUM TERAMATI (tidak ada perubahan yang tercatat) | tidak tercatat |
| 7 | Scroll reveal of product grids and headings | Scroll, whole homepage | BELUM TERAMATI (konten muncul saat di-scroll; tidak ada gerakan fade/slide yang teramati) | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 5 animasi.

## 9. Alur

Homepage: navigasi — video hero "COLLECTION UNLOCK" — marquee "UNLOCK ( ) NOUVELLE COLLECTION" — grid produk Unlock — "L'ÂME CRÉE LE BEAU" — grid produk kedua — marquee "RIEN NE SE PERD" — "LE RÉVEIL D'UNE MAISON DE JOAILLERIE EMBLÉMATIQUE DU SECOND EMPIRE" — "UNE JOAILLERIE NOUVELLE" — "DES CRÉATIONS À VOTRE IMAGE" — "PRESSE" — "LE SHOWROOM" — footer "JOIN THE ( ) CIRCLE !". Halaman kedua Maison: "LE RÉVEIL D'UNE MAISON DE" di atas ilustrasi vintage.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified. (Breakpoint tema dari CSS didominasi 1024px; tipografi fluid berbasis vw — lihat section INSPEKSI TERMINAL pada prompt final.)

## 11. Batasan yang jujur

- Video hero diganti placeholder berlabel (bukan video asli; tidak ada pemutaran video di build).
- Marquee kedua "RIEN NE SE PERD" ditampilkan sebagai teks berulang statis karena gerakannya tidak teramati.
- Panel mega-menu SHOP dibangun sebagai keadaan hover (konten panel teramati), tanpa gerakan buka yang terverifikasi.
- Kalimat yang terpotong dalam ekstraksi teks browser tetap terpotong; tidak dilengkapi.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Halaman berisi beberapa elemen berlabel "Lottie animation" di struktur halaman. Gerakannya tidak teramati; elemen-elemen itu TIDAK direplika di build.
- Teks panel keranjang ("VOTRE PANIER (0)" "VOTRE PANIER EST VIDE" "Continuer les achats") dan wishlist ("WISHLIST" "See full Wishlist" "VOUS AIMEREZ PEUT-ÊTRE") tercatat dari halaman tetapi panelnya tidak terverifikasi tampil di layar; teks-teks itu TIDAK direplika di build. Hanya penghitung keranjang "(0)" di navigasi yang tampil di build.
- Semua teks yang ditandai [terpotong, tidak dilengkapi] berasal dari ekstraksi teks browser yang terpotong, bukan dari kelengkapan situs.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://morrowobjectslab.example — dicek terminal 27 Nov 2026, homepage 338.310 byte, CSS 3 file, total 335.475 karakter.
- Font: Nuckle (sans-serif, 93× `font-family: Nuckle,sans-serif` — font utama situs); Pinyon Script (cursive, 3× — aksen skrip); Jost (sans-serif, 3×). File font di HTML: `Nuckle-Regular.woff2`, `Nuckle-Medium.woff2`. @font-face di CSS: tidak tercatat (font di-load lewat link/preload di HTML, bukan @font-face di CSS yang diunduh). Tidak ada file `*_Variable*.woff2`.
- Warna token: tidak ada token `--ds-...` / `--v0-...`; tidak ada `--default-transition-duration`; tidak ada blok `:root` di rouvenat-styles.css. Hex tersering: `#2c2c2c` 136× (abu-hitam utama), `#fff` 64×, `#d55c30` 42× (oranye bata — aksen), `#e6e6e6` 25×, `#fbf6ea` 15× (krem), `#a6a29f` 12×, `#fbf6e8` / `#faf5ee` 4×, `#e2d5ca` 2×.
- Elemen utama: inline `style="...transition..."` = 0 di homepage. H1: `rouvenat-hero-video__title h1 h1Mobile rouvenat-hero-video__title--first` (hero video — ada varian class `h1Mobile` khusus HP); dua H1 lain class `rouvenat-hero-center__title h4 h4Mobile`. Tidak ada class Tailwind (`max-w-[...]`, `grid-cols-*` = tidak tercatat).
- Durasi & easing:

| Elemen / pola | Durasi | Easing | Sumber (CSS/HTML) |
|---|---|---|---|
| Opacity masuk gambar hero | .6s (20×) | cubic-bezier(.165,.84,.44,1) | `transition: opacity .6s cubic-bezier(.165,.84,.44,1)` — rouvenat-styles.css |
| Transform masuk gambar hero | .6s (17×) | cubic-bezier(.165,.84,.44,1) | rouvenat-styles.css |
| Opacity fade panjang | 1.2s ease 0s (13×) | ease | rouvenat-styles.css |
| Opacity 0s + delay .6s | 0s linear .6s (13×) | linear | rouvenat-styles.css |
| Transform elemen | .9s (12×) | cubic-bezier(.77,0,.175,1) | rouvenat-styles.css |
| Transform stagger (delay berurutan) | 1s, delay 0s → 2.8s (12× tiap langkah, langkah 0.2s) | cubic-bezier(.165,.84,.44,1) | rouvenat-styles.css |
| Color | .6s (12×) | cubic-bezier(.165,.84,.44,1) | rouvenat-styles.css |
| Animasi masuk gambar | .8s forwards | linear | `imageEnter .8s linear forwards`, `imageTexturesEnter .8s linear forwards` — rouvenat-styles.css |
| Panah (arrow) | .5s | cubic-bezier(.77,0,.175,1) | `arrowRightAndLeft`, `arrowDownAndUp` — rouvenat-styles.css |
| Rotasi kursor | 2s | cubic-bezier(.86,0,.12,1) | `rotateCursorArrows 2s` — rouvenat-styles.css |
| Marquee/rolling band | 10s linear infinite | linear | `rollingBandAnimation 10s linear infinite` — rouvenat-styles.css |
| Ticker lingkaran auto-rotate | 15s linear infinite | linear | `autoRotateCircleTicker 15s linear infinite` — rouvenat-styles.css |
| Flatpickr dropdown | 300ms | cubic-bezier(.23,1,.32,1) | `fpFadeInDown 300ms` — flatpickr.min.css |

Easing tersering: `linear` 62×, `ease` 60×; cubic-bezier tersering `cubic-bezier(.165,.84,.44,1)` 359×, `cubic-bezier(.77,0,.175,1)` 34×, `cubic-bezier(.86,0,.12,1)` 12×. @keyframes (14): imageEnter, imageTexturesEnter, dropdownImageEnter, dropdownImageTexturesEnter, arrowDownAndUp, arrowRightAndLeft, autoRotateCircleTicker, rollingBandAnimation, rotateCursorArrows, fpFadeInDown, shopify-dash, shopify-rotator, acceleratedCheckoutLoadingSkeleton. `.duration-*` class dan `transition-duration` eksplisit: tidak tercatat.
- Layout & mobile: Breakpoint @media: 1024px 603× (dominan mutlak — hampir semua responsive di 1024px), 768px 3×, 767px 2×, 1300px 2×, 1281px / 1500px / 1920px / 1023px / 915px masing-masing 1×. Font-size dalam vw (fluid): 3.2vw 26×, 2.6666666667vw 22×, .6944444444vw 20×, .8333333333vw 18×, 3.7333333334vw 13× — tipografi fluid berbasis viewport, bukan breakpoint. Border-radius tersering: 0 (5×), 100% (2×), lalu nilai vw (1.87vw, 7.2vw, 1.8vw). Mobile/tablet/desktop: ada — breakpoint utama 1024px + class `h1Mobile`/`h4Mobile` menandai varian HP; tapi nilai HP vs desktop per elemen tidak dipetakan dari class (bukan Tailwind).
- Yang BELUM TERAMATI: durasi animasi yang hanya ada di JS; nilai font-size H1 hero per breakpoint (font-size fluid vw, nilai rem/px H1 tidak terpetik); grid/container (bukan Tailwind).
