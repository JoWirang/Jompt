# Prompt Replika 1:1 — Cairn Provisions Two — https://cairnprovisionstwo.example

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

# Spesifikasi Replika 1:1 — Cairn Provisions Two — https://cairnprovisionstwo.example

Gabungan No. 321 (DPS batch 25, Landbook). Diobservasi live 27 Nov 2026 (18:48–19:00 Riyadh). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Les Nouveautés). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diterima/ditutup. Cookie banner ADA di tengah halaman dan dibiarkan tanpa disentuh; banner itu menutupi navigasi sehingga hover di homepage tidak bisa diverifikasi. Diinspeksi terminal 27 Nov 2026 (homepage 1.855.845 byte, CSS 9 file, total 745.435 karakter) — nilai CSS terukur ada di section INSPEKSI TERMINAL pada prompt final.

## 1. Identitas

- Nama situs: Cairn Provisions Two
- URL: https://cairnprovisionstwo.example
- Jenis: situs e-commerce mode wanita (Prancis), satu homepage + halaman kedua Les Nouveautés.
- Bahasa: Prancis.
- Tidak ada login gate atau age gate.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar krem pucat, teks hitam, judul serif elegan besar, navigasi sans polos kecil huruf kapital.
- Fotografi bernuansa merah muda.
- Logo wordmark serif dekoratif besar "Cairn Provisions Two PARIS".
- Font yang terukur dari CSS (inspeksi terminal): Panama (display/serif) dan Diatype (sans). Tidak ada kode hex yang ditulis di bagian ini; token warna terukur ada di section INSPEKSI TERMINAL pada prompt final.

## 3. Header dan navigasi

- Bar pengumuman hitam (berputar, satu pesan sekali tampil): "Cairn Provisions Two FRIDAY" / ": -10 % SUPP AVEC LE CODE ROUJEFRIDAY10" / "RETOURS PROLONGÉS JUSQU'AU 15/01" / "LIVRAISON OFFERTE DÈS 250€".
- Navigasi: "NOUVEAUTÉS" "Cairn Provisions Two FRIDAY" "MODE" "ACCESSOIRES" "BEAUTÉ" "LA MARQUE", plus "RECHERCHE" "COMPTE" "FR | €" "WISHLIST (0)" "PANIER(0)".
- Hover "MODE" dan "NOUVEAUTÉS" 2× masing-masing: kedua percobaan dilaporkan "covered" — banner cookie di tengah halaman menutupi navigasi sehingga tidak ada efek hover yang bisa diverifikasi di homepage.

## 4. Hero

- Foto full-bleed seorang model; judul "Cairn Provisions Two Paris" dengan tombol "DÉCOUVRIR".
- Load pertama: foto hero lambat, halaman mula-mula tampil sebagai bidang kosong krem pucat dengan teks putih samar. Setelah di-scroll dan pada reload, gambar termuat.

## 5. Isi homepage

### 5.1 Carousel sale "Cairn Provisions Two FRIDAY"

- "Cairn Provisions Two FRIDAY".
- Produk (harga coret lalu harga sale): "CARDIGAN MAINA + 2" "215€151€", "PULL BRIGITTE" "150€120€", "MANTEAU FERNAND + 1" "395€316€", "BOTTES HELENA" "395€237€".
- Setiap kartu produk membawa panah "Précédent" / "Suivant" dan kontrol "PRODUIT AJOUTÉ" / "Ajouter à vos coups de coeur"; tidak ada pergantian gambar dari hover yang teramati karena overlay cookie yang sama.

### 5.2 Carousel "NOUVELLE COLLECTION"

- "NOUVELLE COLLECTION".
- Produk: "MANTEAU MARION" "345€", "ROBE ALVARO" "185€", "JUPE DELPHINA" "145€".

### 5.3 "REEBOK X Cairn Provisions Two" — "ÉDITION LIMITÉE"

- "REEBOK X Cairn Provisions Two" / "ÉDITION LIMITÉE".
- Produk: "PARKA JULES + 1" "140€", "BASKETS VERONIQUE" "110€".

### 5.4 Kategori dan alamat

- Tile kategori "MANTEAUX" "MAILLE" "SACS" "PANTALONS" "JUPES", masing-masing dengan "DÉCOUVRIR".
- "NOS ADRESSES": "PARIS II BACHAUMONT 11 BIS RUE BACHAUMONT 75002 PARIS", "PARIS IV TURENNE 16 RUE DE TURENNE 75004 PARIS", "PARIS XVI VICTOR HUGO 83 AVENUE VICTOR HUGO 75016 PARIS", "BORDEAUX 5 RUE JEAN JACQUES ROUSSEAU, 33000 BORDEAUX", "VOIR PLUS D'ADRESSES".

### 5.5 Instagram, layanan, newsletter

- "Rejoignez 1,1M de filles en Cairn Provisions Two" / "Inspirez-vous, partagez vos looks et rejoignez #lavieenrouje" / "VOIR NOTRE INSTAGRAM".
- Strip layanan: "LIVRAISON OFFERTE DÈS 250€" "PAIEMENT SÉCURISÉ ET PAIEMENTS EN 3X OU 4X DISPONIBLES" "RETOURS PROLONGÉS RETOURS JUSQU'AU 15 JANVIER".
- Newsletter: "PLUS DE Cairn Provisions Two ICI" "Venez vivre #LAVIEENROUJE" "Obtenez -10% sur votre première commande".

## 6. Footer

- "AIDE" "LA MARQUE" "LÉGAL" "ÉVALUATION Cairn Provisions Two" "4.6" "4.6 SUR 5 ÉTOILES BASÉ SUR + DE 1000 AVIS" "PAIEMENT EN LIGNE SÉCURISÉ" "TOUT DROIT RÉSERVÉ".

## 7. Halaman kedua — Les Nouveautés (https://cairnprovisionstwo.example)

- Judul halaman: "Les Nouveautés | Cairn Provisions Two".
- Judul serif hitam sangat besar "NOUVEAUTÉS", "294 PRODUITS".
- Sub-navigasi: "PRET-À-PORTER" "NOUVEAUTÉS" "ROBES" "HAUTS" "MAILLES" "JUPES" "PANTALONS" "JEANS" "MANTEAUX & VESTES" "SACS & PANIERS" "ACCESSOIRES".
- Kontrol tampilan: "Vue 2 4 6" "FILTRES".
- Produk pertama: "ROBE LISERON" "235€", "SOHO ESCARPINS" "270€", "ROBE ALEXINE" "195€"; "28 sur 294 articles" ditampilkan mula-mula.
- Gambar produk lambat: placeholder kosong krem pucat besar dengan tag kecil "NEW" terlihat sebelum foto muncul.
- Tidak ada cookie banner di tab halaman kedua ini.

## 8. Animasi

- Bar pengumuman berputar: pesan berbeda antar tangkapan ("Cairn Provisions Two FRIDAY" / ": -10 % SUPP AVEC LE CODE ROUJEFRIDAY10" / "RETOURS PROLONGÉS JUSQU'AU 15/01" / "LIVRAISON OFFERTE DÈS 250€").
- Foto hero muncul setelah bidang kosong krem pucat pada load pertama — muat lambat, bukan fade yang didokumentasikan.
- Carousel produk "Précédent"/"Suivant" dengan penghitung "1 / 6", "1 / 10" ada; pergantian slide tidak diklik sehingga tidak teramati.
- Hover kartu produk dan hover navigasi terblokir overlay cookie — tidak ada efek hover yang terverifikasi.
- Bagian-bagian muncul saat di-scroll ke dalam tampilan; tidak ada gerakan fade/slide yang teramati.
- Flyout "UN POCHON OFFERT DANS VOTRE COMMANDE" muncul di kanan bawah — kemunculan pop-up, bukan animasi yang didokumentasikan.
- Tidak ada durasi animasi yang terukur dari observasi visual maupun dari CSS yang diunduh untuk animasi-animasi di atas — semua durasi "tidak tercatat". (Nilai durasi umum tema dari CSS, mis. opacity .2s dan transform hero 2s, tidak bisa dikaitkan dengan jelas ke satu animasi teramati di atas, jadi tidak dipakai di §8A.)

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Announcement bar messages rotate (4 messages) | Automatic, top bar | Terverifikasi | tidak tercatat |
| 2 | Hero image appears after pale blank field (slow load) | Page load, hero | BELUM TERAMATI (muat lambat; bukan fade yang didokumentasikan) | tidak tercatat |
| 3 | Product carousel, "Précédent"/"Suivant" arrows, counters "1 / 6", "1 / 10" | Click on arrows, sale and new-collection carousels | BELUM TERAMATI (hadir; pergantian slide tidak diklik/diuji) | tidak tercatat |
| 4 | Product card image change on hover | Hover, product cards | BELUM TERAMATI (hover terblokir overlay cookie) | tidak tercatat |
| 5 | Navigation hover / mega-menu | Hover, top navigation | BELUM TERAMATI (hover terblokir overlay cookie) | tidak tercatat |
| 6 | Scroll reveal of sections | Scroll, whole homepage | BELUM TERAMATI (bagian muncul saat di-scroll; tidak ada gerakan fade/slide yang teramati) | tidak tercatat |
| 7 | Flyout "UN POCHON OFFERT…" appears bottom right | Automatic after load/scroll | BELUM TERAMATI (kemunculan pop-up; tidak ada gerakan slide/fade yang teramati; pop-up tidak pernah direplika di build) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 6 animasi.

## 9. Alur

Homepage: bar pengumuman — header "Cairn Provisions Two PARIS" — hero "Cairn Provisions Two Paris" — carousel sale "Cairn Provisions Two FRIDAY" — carousel "NOUVELLE COLLECTION" — "REEBOK X Cairn Provisions Two" — tile kategori — "NOS ADRESSES" — Instagram — strip layanan — newsletter "PLUS DE Cairn Provisions Two ICI" — footer. Halaman kedua Les Nouveautés: "NOUVEAUTÉS" — "294 PRODUITS" — sub-navigasi — "Vue 2 4 6" "FILTRES" — grid produk — "28 sur 294 articles".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified. (Breakpoint tema dari CSS: 768px / 1024px / 1280px / 1440px — lihat section INSPEKSI TERMINAL pada prompt final.)

## 11. Batasan yang jujur

- Foto hero dan foto produk diganti placeholder berlabel (bukan foto asli).
- Interval rotasi bar pengumuman di build adalah placeholder implementasi (durasi asli "tidak tercatat").
- Carousel produk ditampilkan statis; panah "Précédent"/"Suivant" hadir sebagai kontrol tanpa pergantian slide yang terverifikasi.
- Reload di situs asli kembali ke posisi scroll tengah halaman (tile kategori), bukan ke atas — build tidak meniru perilaku reload itu.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Banner cookie ADA di tengah halaman dan dibiarkan tanpa disentuh. Banner itu meredupkan seluruh halaman. Judul: "Bienvenue chez Cairn Provisions Two" dan "Plateforme de Gestion du Consentement : Personnalisez vos Options"; teks: "Nous utilisons des cookies personnalisables et des cookies de tiers pour assurer le bon fonctionnement du site et améliorer votre expérience. Ils nous aident à suivre vos tailles, vos envies et vos paniers oubliés, pour vous proposer des contenus et des offres adaptés à vos préférences." / "En les acceptant, vous profitez d'une expérience sur mesure." Tombol: "Refuser et continuer" "Paramétrer" "Accepter et continuer", plus "Consentements certifiés par Axeptio". Banner ini TIDAK direplika di build.
- Flyout terpisah di kanan bawah berbunyi "UN POCHON OFFERT DANS VOTRE COMMANDE". Flyout ini TIDAK direplika di build.
- Banner cookie muncul kembali pada reload; halaman kembali ke posisi scroll tengah (tile kategori), bukan ke atas.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://cairnprovisionstwo.example — dicek terminal 27 Nov 2026, homepage 1.855.845 byte, CSS 9 file, total 745.435 karakter.
- Font: Panama (display/serif, Regular + Bold — `Panama-Regular.woff2`, `Panama-Bold.woff2`, 56× `font-family: Panama` di CSS) dan Diatype (`ABCDiatype-Regular.woff2`, `ABCDiatype-Bold.woff2`, 21×) + fallback `-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif`. @font-face: Panama ×2, Diatype ×2, icomoon ×3, swiper-icons, JudgemeIcons. Tidak ada file `*_Variable*.woff2`.
- Warna token: tidak ada token `--ds-...` / `--v0-...`; tidak ada `--default-transition-duration`. Warna ditulis langsung sebagai hex di theme.min.css. Hex tersering: `#0f0f0f` 307× (hampir hitam — teks/aksen utama), `#fff` 178×, `#e7e7e7` 88×, `#a3a3a3` 87×, `#fbf7f3` 34× (krem latar), `#eee` 29×, `#c93636` 25× (merah), `#333` 24×, `#747474` 23×, `#f5f5f5` 17×, `#c60a17` 16× (merah gelap). Variabel warna di CSS hanya generik (`--background`, `--background-grey`, `--background-red`, `--primary`, `--secondary`) tanpa nilai hex yang terpetik dari `:root` (root hanya `font-size: 16px`).
- Elemen utama: inline `style="...transition..."` = 0 di homepage. H1: satu, class `visually-hidden` (H1 disembunyikan visual — judul halaman tidak tampil sebagai teks besar). Tidak ada class Tailwind (`max-w-[...]`, `grid-cols-*`, `px-*`, `text-*` = tidak tercatat — situs Shopify custom, bukan Tailwind).
- Durasi & easing:

| Elemen / pola | Durasi | Easing | Sumber (CSS/HTML) |
|---|---|---|---|
| Opacity (fade, paling sering — 58×) | .2s | (tanpa easing, default) | `transition: opacity .2s` — theme.min.css |
| Opacity varian | .3s (12×), .5s (2×), .6s (2×), .1s | — | theme.min.css |
| Transform hero/zoom | 2s | cubic-bezier(0.165,0.84,0.44,1) | `transform 2s cubic-bezier(0.165,0.84,0.44,1), opacity .3s` — theme.min.css |
| Transform umum | .2s (6×), .3s ease (3×), .6s cubic-bezier(0.77,0,0.175,1) (2×) | lihat kolom easing | theme.min.css |
| All (transisi menyeluruh) | .3s (5×) | cubic-bezier(0.645,0.045,0.355,1) | theme.min.css |
| Accordion/grid-rows | .35s ease + opacity .25s ease + padding-bottom .35s ease | ease | theme.min.css |
| Visibility | .1s (2×), .6s (2×) | — | theme.min.css |
| Box-shadow | .15s | — | theme.min.css |
| Fancybox (lightbox) | .15s / .1s / .2s | ease | hello@cairnprovisionstwo.example |
| Fancybox rotate/dash | 2s linear / 1.5s ease-in-out, infinite | linear / ease-in-out | hello@cairnprovisionstwo.example |
| Judge.me spin | 0.8s infinite | linear | shopify_v2.css |
| Skeleton checkout | durasi dari var Shopify (tidak tercatat nilainya) | — | accelerated-checkout-backwards-compat.css |

Easing tersering di semua CSS: `ease` 48×, `linear` 35×; cubic-bezier tersering `cubic-bezier(0.165,0.84,0.44,1)` 21×, `cubic-bezier(0.645,0.045,0.355,1)` 12×, `cubic-bezier(0.77,0,0.175,1)` 2×. @keyframes (12): fancybox-fadeIn, fancybox-fadeOut, fancybox-rotate, fancybox-dash, fancybox-zoomInUp, fancybox-zoomOutDown, fancybox-throwOutUp, fancybox-throwOutDown, rotate, shopify-dash, shopify-rotator, acceleratedCheckoutLoadingSkeleton. `.duration-*` class dan `transition-duration` eksplisit: tidak tercatat.
- Layout & mobile: Breakpoint @media tersering: 48rem (768px) 587×, 64rem (1024px) 197×, 47.9375rem 134×, 80rem (1280px) 67×, 63.9375rem 54×, 90rem (1440px) 37×. Border-radius tersering: 50% 30×, 0 29×, 100% 20×, .625rem (10px) 14×, .1875rem (3px) 11×, 1.875rem (30px) 5×. Font-size tersering: .6875rem (11px) 193×, .75rem (12px) 89×, .625rem (10px) 78×, 1.875rem (30px) 40×, 2.8125rem (45px) 25×, .875rem (14px) 24×. Mobile/tablet/desktop: ada (breakpoint 768px/1024px/1280px/1440px jelas di CSS) — tapi nilai HP vs tablet vs desktop per elemen tidak dipetakan dari class (bukan Tailwind, tidak ada pola `md:`).
- Yang BELUM TERAMATI: durasi animasi hero/scroll yang hanya ada di JS (bukan CSS); nilai `:root` warna (tidak terdefinisi sebagai token di CSS yang diunduh); ukuran H1 visual (H1 `visually-hidden`); grid/container (bukan Tailwind — pola layout ada di CSS custom, tidak dipetakan per section).
