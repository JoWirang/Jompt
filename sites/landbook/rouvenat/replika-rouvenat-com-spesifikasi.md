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
