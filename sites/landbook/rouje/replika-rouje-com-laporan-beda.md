# Laporan Beda — Cairn Provisions Two — https://cairnprovisionstwo.example

Gabungan No. 321 (DPS batch 25, Landbook). Perbandingan build index.html terhadap spesifikasi.

## Yang sama persis

- Bar pengumuman berputar dengan 4 pesan verbatim ("Cairn Provisions Two FRIDAY" / ": -10 % SUPP AVEC LE CODE ROUJEFRIDAY10" / "RETOURS PROLONGÉS JUSQU'AU 15/01" / "LIVRAISON OFFERTE DÈS 250€").
- Navigasi lengkap ("NOUVEAUTÉS" "Cairn Provisions Two FRIDAY" "MODE" "ACCESSOIRES" "BEAUTÉ" "LA MARQUE", "RECHERCHE" "COMPTE" "FR | €" "WISHLIST (0)" "PANIER(0)").
- Judul hero "Cairn Provisions Two Paris" dan tombol "DÉCOUVRIR".
- Semua produk carousel sale, koleksi baru, dan REEBOK X Cairn Provisions Two dengan nama dan harga verbatim.
- Tile kategori, "NOS ADRESSES" lengkap, bagian Instagram, strip layanan, newsletter "PLUS DE Cairn Provisions Two ICI", dan footer lengkap.
- Halaman kedua Les Nouveautés ("NOUVEAUTÉS", "294 PRODUITS", sub-navigasi, "Vue 2 4 6" "FILTRES", 3 produk pertama, "28 sur 294 articles") sebagai tampilan kedua dalam file yang sama, dibuka lewat tautan "NOUVEAUTÉS".

## Yang berbeda (alasan)

1. Foto hero dan foto produk diganti placeholder berlabel — foto asli tidak dipakai ulang.
2. Carousel produk ditampilkan statis; panah "Précédent"/"Suivant" hadir sebagai kontrol tetapi pergantian slide tidak terverifikasi di observasi, jadi tidak diimplementasikan.
3. Interval rotasi bar pengumuman di build adalah placeholder implementasi — durasi asli "tidak tercatat" (rotasi bar di situs asli digerakkan JS; tidak ada nilai marquee di CSS yang diunduh).
4. Banner cookie ("Bienvenue chez Cairn Provisions Two") dan flyout "UN POCHON OFFERT DANS VOTRE COMMANDE" TIDAK direplika di build — hanya dicatat di §12 spesifikasi, sesuai aturan.
5. Hover navigasi dan hover kartu produk tidak menunjukkan efek di build — hover di situs asli terblokir overlay cookie sehingga tidak ada efek yang terverifikasi.
6. Reload situs asli kembali ke posisi scroll tengah halaman (tile kategori), bukan ke atas — build tidak meniru perilaku reload itu.
7. Warna memakai nama warna CSS generik (bukan kode hex) dan font memakai keluarga generik (serif/sans-serif) — nama font Panama/Diatype dan token hex terukur hanya ada di section INSPEKSI TERMINAL pada prompt, bukan di build.
