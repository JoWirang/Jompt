# Spesifikasi Replika 1:1 — Loom & Field One — https://loomfieldone.example

Gabungan No. 500 (DPS batch 60, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:35 Makkah). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (/Loom & Field One/pages/manifeste). Tidak ada form yang diisi, tidak ada login, tidak ada kontrol cookie yang diklik. Pada halaman kedua, dialog cookie menutupi sebagian halaman dan observasi halaman itu dihentikan di sana.

## 1. Identitas

- Nama situs: Loom & Field One
- URL: https://loomfieldone.example
- Jenis: situs e-commerce perhiasan, satu homepage + halaman kedua Manifesto.
- Bahasa: Prancis dan Inggris (caption hero dan harga bergantian FR/EN).
- Tidak ada login gate atau age gate. Tidak ada modal cookie di homepage; dialog cookie muncul di halaman kedua (lihat §12).

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang putih; footer berlatar biru pucat.
- Teks gelap; caption produk huruf kecil.
- Foto model dan foto produk berlatar terang; tiga foto koleksi berupa tile kosong biru pucat pada pass pertama (lihat §12).
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Bar pengumuman: "Livraison en point relais offerte en France métropolitaine".
- Header: "Bijoux", "La Marque", "Gravure", "Gift Guide" di kiri; logo loop di tengah; "Français", "International (USD)", "Recherche", "Panier" di kanan.
- Hover "Bijoux": tidak ada perubahan dropdown yang terlihat di screenshot akhir. Hover "La Marque": dropdown terbuka menampilkan "LA MARQUE / Manifeste / Porter ce qui fait sens" dan "LE BIJOU / Entretien des bijoux / Revaloriser une pièce".

## 4. Hero

- Hero berupa grid empat kolom foto model dengan caption yang bergantian Prancis dan Inggris, terlihat di screenshot:
  - "Boucles Les Volutes / BLACK FRIDAY / -15% sur tout le site"
  - "Collier La Couture / BLACK FRIDAY / 15% off sitewide"
  - "Créoles La Craquelée / BLACK FRIDAY / -15% sur tout le site"
  - "Créoles La Courbe / BLACK FRIDAY / 15% off sitewide"
- Baris kedua:
  - "Boucles La Double"
  - "Collier Le Noyau"
  - "Créoles La Bicolore"
  - "Boucles La Perle"

## 5. Isi homepage

### 5.1 "NOS COLLECTIONS"

- "NOS COLLECTIONS" dengan produk:
  - "COLLIER LE NOYAU — $228 $194 -14%"
  - "BRACELET LE MARTELÉ — $216 $183 -15%"
  - "BAGUE L'IRRÉGULIÈRE — $165 $140 -15%"
  - "COLLIER LA COUTURE — $247 $209 -15%"
- Harga di atas dari load kedua, saat foto produk sudah tajam. Pada pass pertama, tiga foto koleksi berupa tile kosong biru pucat (lihat §12).

## 6. Footer

- Footer berlatar biru pucat: "MATÉRIAUX RECYCLÉS", "OR CERTIFIÉ RJC", "REDORURE".
- "NEWSLETTER — Recevez un accès privilégié aux collections de Loom & Field One, à ses inspirations et à d'autres actualités exclusives. Et bénéficiez de -10% sur votre première commande." dengan kolom email dan tombol "S'INSCRIRE" (tidak diisi).
- Kolom: "AIDE — FAQ, CONTACT, RETOUR, COMPTE", "LA MARQUE — MANIFESTO, PHILOSOPHIE", "NOUS SUIVRE — INSTAGRAM", "INFORMATIONS — CONDITIONS GÉNÉRALES, MENTIONS LÉGALES, COOKIES".

## 7. Halaman kedua — Manifesto (https://loomfieldone.example)

- Judul: "MANIFESTE".
- Teks yang terlihat di kiri halaman:
  - "C'est en 2012, en explorant la sculpture et les arts manuels, que Loom & Field One façonne ses premières pièces."
  - "Guidée par son goût de la matière et de la texture, le contact des techniques traditionnelles lui permet d'affiner sa soif de liberté créative et son goût de « l'accident heureux » que seul le modelage à la main fait naître sous ses doigts."
  - "Profondément ancrée dans une approche intuitive et sensible du bijou, Loom & Field One se forge un style singulier, révélant rapidement un attrait marqué pour la beauté brute et organique, la sensualité et l'irrégularité des courbes et des lignes."
  - "Le bijou est appréhendé comme une présence discrète mais vibrante, qui vit au rythme de celle qui le porte."
  - "Une signature à la fois intime et expressive, un lien particulier entre son détenteur et ce qui l'entoure, une évocation directe au vivant."
  - "Loom & Field One raconte une histoire : celle de l'ambivalence, célébrant aussi bien la pureté que l'aspérité."
- Gambar di sisi kanan halaman dan konten apa pun di balik dialog cookie tidak teramati (lihat §12).

## 8. Animasi

- Saat load: foto grid hero muncul; tanpa fade yang teramati.
- Saat scroll: kartu koleksi dan footer muncul ketika masuk viewport.
- Hover navigasi: "Bijoux" tanpa perubahan dropdown yang terlihat; "La Marque" membuka dropdown (lihat §3).
- Pop-up email muncul saat scroll ke atas (lihat §12).

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Scroll reveal (kartu koleksi dan footer muncul saat masuk viewport) | Scroll, homepage | Terverifikasi | tidak tercatat |
| 2 | Hero grid muncul saat load (foto model muncul tanpa fade teramati) | Page load — hero | BELUM TERAMATI (muncul tanpa fade teramati) | tidak tercatat |
| 3 | Dropdown navigasi — "Bijoux" (tidak ada perubahan terlihat); "La Marque" (dropdown terbuka: LA MARQUE / Manifeste / Porter ce qui fait sens; LE BIJOU / Entretien des bijoux / Revaloriser une pièce) | Hover, header nav | BELUM TERAMATI (dropdown terbuka tanpa slide/fade teramati) | tidak tercatat |
| 4 | Pop-up email muncul saat scroll ke atas | Scroll ke atas, homepage | BELUM TERAMATI (pop-up overlay; §12 saja) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: bar pengumuman "Livraison en point relais offerte en France métropolitaine" — header — hero grid 4 kolom — "NOS COLLECTIONS" — footer biru pucat dengan newsletter. Halaman kedua /Loom & Field One/pages/manifeste: "MANIFESTE" — paragraf manifesto (dialog cookie menutupi sebagian halaman).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto model hero dan foto produk koleksi diganti placeholder berlabel (bukan foto asli).
- Scroll reveal di build memakai durasi stand-in (durasi asli "tidak tercatat"); nilai stand-in diungkap di laporan-beda, dan §8A tetap "tidak tercatat".
- Dropdown navigasi tampil statis di build karena statusnya BELUM TERAMATI; tautan "La Marque" membuka tampilan Manifesto sebagai navigasi halaman, tanpa gerakan dropdown.
- Tiga foto koleksi yang kosong pada pass pertama tidak direplika sebagai tile kosong; semua produk ditampilkan langsung sebagai placeholder berlabel.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Pop-up email (muncul saat scroll ke atas, ditutup dengan X tanpa mengisi) TIDAK direplika di build. Teksnya (verbatim): "-10% SUR VOTRE PREMIÈRE COMMANDE" dengan kolom email dan tombol "S'INSCRIRE".
- Teaser kuning kecil di kanan bawah ("-10% sur votre première commande") TIDAK direplika di build dan tidak diklik.
- Dialog cookie di halaman Manifesto TIDAK direplika di build dan TIDAK diklik. Dialog itu meredupkan seluruh halaman menjadi abu-abu dan menutupi kanan bawah. Teksnya (verbatim): "Your cookies, your choice — Like each of our pieces, this site is made with care. Cookies help us improve it, understand how you browse it and show you our creations in a more personal way, here and elsewhere" dengan tombol "Tout accepter", "Refuser les cookies non essentiels", dan "Gérer mes choix".
- Tiga foto koleksi berupa tile kosong biru pucat pada pass pertama; foto-fotonya tajam pada load kedua. Deskripsi lengkap produk "NOS COLLECTIONS" tidak teramati.
- Gambar di sisi kanan halaman Manifesto dan konten apa pun di balik dialog cookie tidak teramati.
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - "-15% sur tout le site" (caption Prancis) vs "15% off sitewide" (caption Inggris, tanpa tanda minus) — keduanya seperti yang teramati.
  - "MANIFESTO" (kolom footer LA MARQUE) vs "MANIFESTE" (judul halaman kedua) — keduanya seperti yang teramati.
- Durasi pop-up email tidak ada di CSS yang dibedah pada inspeksi terminal → tidak tercatat. Nilai `--slideshow-progress-duration` tidak ditemukan di file yang diunduh → tidak tercatat.
