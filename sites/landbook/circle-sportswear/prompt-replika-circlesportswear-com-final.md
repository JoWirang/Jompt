# Prompt Replika 1:1 — CIRCLE Kopi Senja Craft — https://kopisenjacraft.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — CIRCLE Kopi Senja Craft — https://kopisenjacraft.example

Gabungan No. 323 (DPS batch 25, Landbook). Diobservasi live 27 Nov 2026 (15:48–16:00 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Collection Homme). Tidak ada form yang diisi, tidak ada login, tidak ada teks cookie banner yang teramati (hanya tombol kecil alat cookie, lihat bagian 12).

## 1. Identitas

- Nama situs: Kopi Senja Craft
- URL: https://kopisenjacraft.example
- Jenis: situs e-commerce pakaian lari (running), satu homepage + halaman kedua Collection Homme.
- Bahasa: Prancis (sebagian Inggris).
- Tidak ada login gate atau age gate; tidak ada teks cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang hitam, putih, dan abu-abu; wordmark "CIRCLE" tebal, membulat, dan besar.
- Teks sans polos, sebagian besar huruf kapital; heading hero putih kapital besar di atas foto lari gelap.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Bar pengumuman (marquee berulang, 15 wilayah berulang): "LIVRAISON OFFERTE EN FRANCE DÈS 85€ D'ACHAT*" / "CHAUSSETTES OFFERTES DÈS 150€, CASQUETTE DÈS 250€" / "JUSQU'AU 30/11".
- Header: "HOMME" "FEMME" "COMMUNAUTÉ" "IMPACT" (kiri); logo "CIRCLE" di tengah; "FR" "EN" "EUR €", ikon pencarian, akun, dan keranjang (kanan).
- Hover "HOMME" 2×: kedua hover membuka mega-menu putih selebar penuh: "VÊTEMENTS" "Packs Noël" "Manches Longues" "T-Shirts" "Shorts" "Sweats" "Vestes" "Pantalons" "Tout voir"; "ACCESSOIRES" "Casquettes Running" "Chaussettes" "Cartes Cadeaux"; "OUTLET"; "COLLECTIONS" "Nouvelle Collection" "CIRCLE x OCTOBRE ÉDITIONS" "CIRCLE x BUFF" "Race" "Essentiels" "Everyday". Tidak ada gerakan geser/fade yang teramati saat menu terbuka.
- Hover "DÉCOUVRIR" (tombol hero) 2×: kedua percobaan dilaporkan "covered" — mega-menu HOMME yang terbuka menutupi tombol hero, jadi hover tidak dapat diselesaikan.

## 4. Hero

- Carousel hero, "1 de 4": slide 1 "PACKS DE NOËL" / "JUSQU'À -30% - CHAUSSETTES OFFERTES DÈS 150€, CASQUETTE DÈS 250€ - JUSQU'AU 30/11" dengan tombol "DÉCOUVRIR".
- Slide tetap di "1 de 4" pada load pertama, scroll penuh ke bawah dan kembali, dan reload — tidak ada pergantian otomatis yang teramati pada periode itu.
- Kontrol carousel: "Diapositive précédente/suivante", "Charger la diapositive 1 de 4"–"4 de 4" (ada; tidak diklik).

## 5. Isi homepage

### 5.1 Pernyataan dan kategori

- "VÊTEMENTS DE RUNNING TECHNIQUES, FABRIQUÉS EN EUROPE."
- Ubin kategori: "COLLECTION HOMME" "T-SHIRT MANCHES LONGUES HOMME" "SHORTS HOMME" "T-SHIRT HOMME" "ACCESSOIRES HOMME" "COLLECTION FEMME" "MANCHES LONGUES FEMME" "SHORTS FEMME" "BRASSIÈRES FEMME" "ACCESSOIRES FEMME".

### 5.2 Koleksi dan layanan

- "POUR CHAQUE INSTANT DE L'EFFORT" dengan "RACE™" "L'ÉCO-INNOVATION EN QUÊTE DE PERFORMANCE", "ESSENTIELS" "TECHNIQUE, LÉGER, DURABLE, INDISPENSABLE", "EVERYDAY" "LE CONFORT AU QUOTIDIEN. TOUJOURS BIOSOURCÉ.", "PROGRAMME DE RÉPARATION" "OUTLET".
- Ikon pengiriman/pengembalian/pembayaran (hanya ikon, tanpa teks yang dicatat).

### 5.3 Footer

- "ABOUT" "AIDE" "SHOP" "SUIVEZ NOS AVENTURES" / "Restez informé de nos prochains événements, nouveaux produits et actualités sur notre modèle circula" (terpotong, tidak dilengkapi), "© 2020" "CIRCLE Kopi Senja Craft" ". TOUS DROITS RÉSERVÉS."

## 6. Footer

- Sama seperti 5.3: "ABOUT" "AIDE" "SHOP" "SUIVEZ NOS AVENTURES" / "Restez informé de nos prochains événements, nouveaux produits et actualités sur notre modèle circula" (terpotong) / "© 2020" "CIRCLE Kopi Senja Craft" ". TOUS DROITS RÉSERVÉS."

## 7. Halaman kedua — Collection Homme (https://kopisenjacraft.example)

- Judul halaman: "Vêtements de running homme | Matières recyclées, fabriqués au Portugal".
- Heading putih besar "COLLECTION HOMME" di atas foto lima pria berkit lari; breadcrumb "TOUS / HOMME"; filter "COULEUR" "TYPE DE PRODUIT" "TAILLE".
- Produk pertama: "MANCHES LONGUES FEEL GOOD OCTOBRE X CIRCLE" "90€", "LEGGING HOMME - OCTOBRE X CIRCLE" "95€", "T-SHIRT MANCHES LONGUES FEEL GOOD CAF 2.0" "89€" (satu varian ditandai "ÉPUISÉ"), "T-SHIRT MANCHES LONGUES HOMME AEROWOOL" "110€".
- Foto produk masih memuat di beberapa tempat (placeholder kosong tercatat pada tangkapan).
- Teks bawah: "La collection homme Circle Kopi Senja Craft regroupe l'ensemble des pièces techniques pour courir, s'entra" (terpotong, tidak dilengkapi), "Fabriqués au Portugal", "Certification B-Corp" / "Circle Kopi Senja Craft est certifié B-Corp avec un score de 95,3 en 2024 (moyenne : 50,9), évalué sur l'e" (terpotong, tidak dilengkapi), "Conçus pour durer — et réparables", tombol "LIRE PLUS".

## 8. Animasi

- Marquee pengumuman bergerak ke samping: posisi teks bergeser antar tampilan (wilayah berulang).
- Carousel hero: tetap di slide 1 pada load, scroll, dan reload; pergantian otomatis TIDAK teramati.
- Mega-menu HOMME terbuka pada kedua hover, tanpa gerakan geser/fade yang teramati.
- Flyout "-10% SUR VOTRE PREMIÈRE COMMANDE" muncul setelah load/scroll; tidak ada gerakan geser/fade yang teramati.
- Hover "DÉCOUVRIR": tidak teramati (terhalang mega-menu yang terbuka).
- Carousel gambar kartu produk di halaman koleksi: ada, tidak diklik, pergantian tidak teramati.
- Tidak ada fade-in saat scroll yang terlihat (konten muncul saat di-scroll ke sana; tidak ada fade atau gerakan yang teramati).
- Satu durasi dapat dipetakan pasti ke baris §8A dari inspeksi terminal: marquee pengumuman 12s linear infinite (moveSlideshow, sumber: INSPEKSI TERMINAL). Durasi baris lain "tidak tercatat". Nilai CSS terukur lainnya ada di section INSPEKSI TERMINAL pada prompt.md.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Announcement marquee scrolls sideways | Automatic, top bar | Terverifikasi | 12s linear infinite (moveSlideshow, sumber: INSPEKSI TERMINAL) |
| 2 | Hero carousel, 4 slides ("Diapositive précédente/suivante", "Charger la diapositive 1 de 4"–"4 de 4") | Click on arrows/dots, hero | BELUM TERAMATI (stayed on slide 1 across load, scroll and reload; automatic advance not observed) | tidak tercatat |
| 3 | HOMME mega-menu opens | Hover, "HOMME" | BELUM TERAMATI (full-width menu opened on both hovers; no sliding/fading motion observed) | tidak tercatat |
| 4 | "-10% SUR VOTRE PREMIÈRE COMMANDE" flyout appears | Automatic after load/scroll, bottom right | BELUM TERAMATI (flyout appeared; no sliding/fading motion observed) | tidak tercatat |
| 5 | "DÉCOUVRIR" hover effect | Hover, hero button | BELUM TERAMATI (both attempts blocked by the open mega-menu overlay) | tidak tercatat |
| 6 | Product card image carousel ("Diapositive précédente/suivante") | Click, collection page product cards | BELUM TERAMATI (present; change not observed, not clicked) | tidak tercatat |
| 7 | Scroll reveal of category tiles and sections | Scroll, whole homepage | BELUM TERAMATI (content appeared as scrolled into view; no fade or motion observed) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 6 animasi.

## 9. Alur

Homepage: marquee pengumuman — header "CIRCLE" — carousel hero "PACKS DE NOËL" — "VÊTEMENTS DE RUNNING TECHNIQUES, FABRIQUÉS EN EUROPE." — ubin kategori — "POUR CHAQUE INSTANT DE L'EFFORT" — ikon layanan — footer. Halaman kedua Collection Homme: "COLLECTION HOMME" — filter — produk — teks bawah ("Fabriqués au Portugal", "Certification B-Corp", "Conçus pour durer — et réparables") — "LIRE PLUS".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto hero dan foto produk diganti placeholder berlabel (bukan foto asli).
- Foto produk di halaman kedua masih memuat di beberapa tempat pada tangkapan; di build ditampilkan sebagai placeholder berlabel.
- Kecepatan marquee pengumuman di build adalah 12s linear infinite (moveSlideshow, terukur dari CSS situs via inspeksi terminal).
- Teks yang terpotong dalam ekstraksi teks browser tetap terpotong; tidak dilengkapi.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada teks cookie banner yang teramati; hanya tombol kecil alat cookie ("Ekookie Main Button") di kiri bawah, tanpa teks banner yang terlihat.
- Flyout "-10% SUR VOTRE PREMIÈRE COMMANDE" / "Profitez de notre offre de bienvenue dès maintenant." dengan kolom "Email" dan tombol "J'EN PROFITE" serta "En vous inscrivant, vous acceptez de recevoir des e-mails de la part de Kopi Senja Craft" — hanya §12, tidak direplika di build.
- Flyout muncul kembali setelah reload.
- Semua teks yang ditandai terpotong berasal dari ekstraksi teks browser yang terpotong, bukan dari kelengkapan situs.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://kopisenjacraft.example — dicek terminal 27 Nov 2026, homepage 309.223 byte, CSS 29 file, total 428.851 karakter.
- Font: PublicSans (body, 34× `PublicSans,Helvetica,sans-serif`) + Carbon (5×) dan CarbonBold (21×, display). @font-face di circle.css: `PublicSans-Variable.ttf` (variable font, file TTF), `CARBONRegular.woff`, `CARBONBold.woff`. Font woff2 di HTML (CDN Shopify, fallback tema Dawn): halant_n4, worksans_n4, poppins_n4 — bukan font utama Circle. Tidak ada file `*_Variable*.woff2`.
- Warna token: tidak ada token `--ds-...` / `--v0-...`; tidak ada `--default-transition-duration`. Token durasi tema di base.css `:root`: `--duration-short: .1s; --duration-default: .2s; --duration-long: .5s`. Hex tersering (data terukur, hanya untuk teks prompt — jangan dipakai di build): `#010f16` 143× (navy hampir-hitam — warna utama brand), `#fff` 108×, `#000` 25×, `#2e9f00` 16×, `#319e01` 9×, `#e9e9eb` 9×, `#004c3f` 5×, `#c4c4c4` 4×, `#77c1e0` 4×, `#f9f7f2` 3×.
- Elemen utama: inline `style="...transition..."` = 0 di homepage. H1: class `banner__heading h1` (beberapa banner), `banner__heading h0`, dan `header__heading` (logo header memakai h1). Tidak ada class Tailwind (`max-w-[...]`, `grid-cols-*` = tidak tercatat — tema Shopify Dawn + custom).
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| Token durasi tema | short .1s / default .2s / long .5s | — | `:root` — base.css |
| Transisi umum | `.2s ease` (25× `all .2s ease`) | ease | base.css + circle.css |
| Box-shadow | `var(--duration-short)` = `.1s ease` (8×) | ease | base.css |
| Menu open | `var(--duration-default)` = `.2s ease` | ease | `animateMenuOpen var(--duration-default) ease` — base.css |
| Opacity fade | `.4s` (1×) | `cubic-bezier(.25,.46,.45,.94)` | circle.css |
| Transform kecil | `.15s ease-out` / `.15s ease` (1× tiap) | ease-out / ease | circle.css |
| Opacity + transform | `var(--duration-default)` = `.2s ease` | ease | circle.css |
| **Marquee pengumuman (`moveSlideshow`)** | **`12s linear infinite`** | linear | `#shopify-section-announcement-bar .announcement-bar__container-group.animated { animation: moveSlideshow 12s linear infinite }` — circle.css (dicek ulang dari CSS, 27 Nov 2026) |
| Loop teks rich-text (`loop-anim`) | `10s linear infinite` | linear | `.rich-text__richtext.animation-moving #loop { animation: loop-anim 10s linear infinite }` — circle.css |
| Fade-in-up | `1.5s forwards` | (tanpa easing) | `fadeInUp 1.5s forwards` — circle.css |
| Isi/progress | `2s forwards` | — | `fill`, `fill_range`, `fill_temperature` — circle.css |
| Ping | `2s infinite` | — | `ping 2s infinite` — circle.css |
| Animasi masuk | `0.75s forwards` | — | `ani 0.75s forwards` — circle.css |
| Progress bar | `1s forwards` | — | `progressWidth 1s forwards` — circle.css |
| Kleep spinner/loadbar | `1s` / `2s linear infinite` | linear | kleep-app.css |

- Layout & mobile: Breakpoint @media: 749px 78×, 750px 53× (batas HP/tablet tema Dawn), 990px 21×, 989px 11×, 600px 4×, 1520px 2×. Border-radius tersering: 50% 19×, 0 12×, 6px 12×, `var(--inputs-radius)` 9×, 20px 9×, 10px 8×, 8px 6×, 100px 6×. Font-size tersering: 15px 43×, 13px 39×, 16px 27×, 14px 23×, 20px 16×, 11.5px 15×, 12px 14×, 18px 14×, 35px 11×, 25px 9×. Mobile/tablet/desktop: batas HP 749/750px dan tablet 989/990px jelas (pola tema Dawn); nilai per elemen HP vs desktop tidak dipetakan dari class (bukan Tailwind).
- Yang BELUM TERAMATI: durasi animasi yang hanya ada di JS; nilai `var(--inputs-radius)` dan radius token lain (tidak terpetik dari :root yang dibaca); grid/container (bukan Tailwind); pemetaan pasti `animateMenuOpen` .2s ke mega-menu HOMME (nama keyframe generik — durasi baris §8A No. 3 tetap "tidak tercatat"); durasi carousel hero dan carousel kartu produk (tidak ada nilainya di CSS yang diunduh).
