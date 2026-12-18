# Laporan Beda — Morrow Objects Lab — https://morrowobjectslab.example

Gabungan No. 322 (DPS batch 25, Landbook). Perbandingan build index.html terhadap spesifikasi.

## Yang sama persis

- Navigasi lengkap ("CONTACT" "FR" "SHOP" "HIGH JEWELLERY" "GIFT EDIT" "MAISON" "STORIES" "LE 416", keranjang "(0)").
- Judul hero "COLLECTION UNLOCK" dan tautan "DÉCOUVRIR LA COLLECTION".
- Marquee "UNLOCK ( ) NOUVELLE COLLECTION" bergerak — durasi 10s linear infinite terukur dari CSS (`rollingBandAnimation 10s linear infinite` — rouvenat-styles.css).
- Semua produk grid Unlock (7 produk) dan grid kedua (3 produk) dengan nama dan harga verbatim.
- "L'ÂME CRÉE LE BEAU" / "JOAILLERIE (RE)INCARNÉE", bagian sejarah, "UNE JOAILLERIE NOUVELLE", "DES CRÉATIONS À VOTRE IMAGE", "PRESSE", "LE SHOWROOM" / "416 RUE SAINT HONORÉ PARIS 8" / "PRENDRE RENDEZ-VOUS", dan footer lengkap.
- Halaman kedua Maison ("LE RÉVEIL D'UNE MAISON DE") sebagai tampilan kedua dalam file yang sama, dibuka lewat tautan "MAISON".

## Yang berbeda (alasan)

1. Video hero diganti placeholder berlabel — video asli tidak dipakai ulang dan tidak ada pemutaran di build.
2. Marquee kedua "RIEN NE SE PERD" / "RIEN NE SE CRÉE" / "TOUT SE TRANSFORME" ditampilkan sebagai teks berulang statis — gerakannya tidak teramati di observasi.
3. Panel mega-menu SHOP dibangun sebagai keadaan hover (konten panel teramati pada kedua hover), tanpa gerakan buka yang terverifikasi.
4. Elemen "Lottie animation" (8 di struktur halaman) TIDAK direplika di build — gerakannya tidak teramati; hanya dicatat di §12 spesifikasi.
5. Teks panel keranjang ("VOTRE PANIER EST VIDE" dan seterusnya) dan wishlist TIDAK direplika di build — panelnya tidak terverifikasi tampil di layar; hanya penghitung keranjang "(0)" di navigasi yang tampil.
6. Warna memakai nama warna CSS generik (bukan kode hex) dan font memakai keluarga generik (serif/sans-serif) — nama font Nuckle/Pinyon Script/Jost dan token hex terukur hanya ada di section INSPEKSI TERMINAL pada prompt, bukan di build.
