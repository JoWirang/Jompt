# SPESIFIKASI — REPLIKA 1:1 Kanso Objects 28

- **URL situs:** https://kansoobjects28.example
- **JENIS SITUS:** Marketplace / e-commerce (marketplace Prancis)
- **Tanggal observasi:** 26 Nov 2026 (observasi visual live oleh Agot, 05:48–06:07 +03, batch 4)
- **Sumber kebenaran:** `~/workspace/replika-website-270/inspeksi-visual-batch4-2026-11-26.md`, bagian "## 19. Kanso Objects 28" dan "Catatan penutup"
- **Catatan:** semua nilai hex di bawah ini adalah **perkiraan visual**, bukan nilai dari stylesheet.

---

## 1. IDENTITAS

- **Nama situs:** Kanso Objects 28
- **URL:** https://kansoobjects28.example
- **Jenis situs:** Marketplace / e-commerce Prancis.
- **Tanggal observasi:** 26 Nov 2026.
- **Mata uang:** euro (€) di seluruh situs.

## 2. PETA SITUS

Situs **BANYAK HALAMAN**. Halaman utama yang ditiru: homepage + Black Friday, Noël, Help/FAQ, dan halaman produk.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Black Friday | /corner/temps-forts/black-friday/v-1415201-1415201.html | Nav pill "Offres Black" |
| Noël | /cadeaux-noel/v-14123-14123.html | Nav pill "Noël" |
| Help/FAQ | kansoobjects28.example | "Besoin d’aide ?" / "Voir la FAQ" / drawer Menu "Foire aux questions" |
| Produk — Friteuse sans huile NINJA | /electromenager/petits-appareils-de-cuisson/friteuse-sans-huile-ninja-foodi-af200eu-capaci/f-1102002-aaapp19708.html | Kartu produk (Black Friday / "Inspiré de vos visites") |

Halaman di balik login / paywall: "Se connecter" / "Espace client" tidak dimasuki (tidak sign in) saat observasi.

## 3. PALET WARNA (perkiraan visual)

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Biru header | #1D4ED8 | Header utama (logo, pencarian, "Se connecter", "Mon panier") |
| Merah strip promo | #E2001A | Strip "-10€ dès 129€ d’achat avec le code 10DES129" di bawah header |
| Hitam | #111111 | Hero carousel (slide "BLACK FRIDAY WEEK"), teks utama |
| Biru gelap hero | #0A1E5E | Slide hero kedua / latar hero |
| Kuning | #FFD800 | Aksen slide hero hitam/kuning yang mengintip di tepi carousel |
| Abu-abu skeleton | #E5E7EB | Kartu placeholder skeleton di bawah "Inspiré de vos visites" di load pertama |
| Abu-abu muda latar | #F5F5F5 | Latar section / kartu produk |
| Putih | #FFFFFF | Latar halaman, teks di atas biru/merah/hitam |
| Hijau (label promo) | #0E7A3D | Label "Bon plan" / harga promo (perkiraan) |

## 4. TIPOGRAFI

- **Font display:** sans bold (berat bold, teramati) untuk headline hero "BLACK FRIDAY WEEK" dan judul section.
- **Font isi:** sans regular untuk nama produk, harga, dan paragraf.
- **Gaya khas:** headline hero huruf besar tebal; harga besar tebal ("99,99 €"); label diskon tebal ("-41%").
- **Alignment:** hero rata kiri (teramati); judul section rata kiri; harga rata kiri di kartu produk.
- **Berat font:** bold untuk headline, harga, dan label diskon; regular untuk isi. Jangan dibuat extra-bold.

## 5. LAYOUT UMUM

- Full-width dengan container isi; padding sisi standar.
- Section disusun vertikal dari atas ke bawah sesuai §6.
- Nav pill berupa baris tombol pill horizontal di bawah strip merah.
- Kartu produk dalam carousel horizontal dengan tombol "Précédent" / "Suivant".
- Radius sudut: kecil pada pill dan tombol; kartu produk nyaris 0 (teramati); bayangan tidak teramati.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)
1. Header biru: logo Kanso Objects 28, kotak pencarian "Qu’est-ce qui vous ferait plaisir ?", "Se connecter", "Mon panier"
2. Strip merah: "-10€ dès 129€ d’achat avec le code 10DES129"
3. Nav pill: "Menu", "Offres Black", "Noël", "Forfait Mobile", "Voyages", "Paiement 10x", "Reconditionné", "Kanso Objects 28 PLUS", "Kanso Objects 28 à volonté", "Assurance Zen"
4. Hero carousel (hitam/biru): "BLACK FRIDAY WEEK" — "-15€ dès 129€ d’achat avec le code BLACK15" — "sur une sélection de +10 000 produits"; slide lain "Jusqu’à -50% + -10€ dès 129€ d’achat avec le code 10DES129"
5. "Inspiré de vos visites" (carousel produk; skeleton dulu di load pertama)
6. "Les incontournables" (lingkaran kategori dengan diskon)
7. "2ème à -50% jouets"
8. "Nos meilleures offres" dengan tab "Offres Black 🤍", "TCL", "Jeux 🍀"
9. "Découvrez notre sélection" / "IMBATTABLES"
10. "Nouveautés" ("Nouveautés jeux vidéo", "Nouveautés jouets")
11. "Notre marque Kanso Objects 28"
12. "Pourquoi choisir Kanso Objects 28" — "Paiement sécurisé", "Prix bas toute l’année", "E-commerce engagé", "Livraison sur mesure"
13. "Besoin d’aide ?" (FAQ accordion) + "Voir la FAQ"
14. "Tous nos rayons" ("Top Tendances", "Electroménager", "Téléphonie", "Informatique", "Maison - Literie", "Voir plus")
15. Footer (lihat §7.9)
16. Dialog consent tetap "Bandeau de consentement" menutupi viewport bawah

### 6.2 Black Friday (/corner/temps-forts/black-friday/v-1415201-1415201.html)
1. Title "Black Friday 2026 - Promos immanquables !"
2. "BLACK FRIDAY", "Jusqu’à -50%*", "J’en profite"
3. Produk termasuk "Friteuse sans huile NINJA" "99,99 €" "-41%" dan "LENOVO Legion 5" "1399,99 €"
4. "Voir plus d’offres"

### 6.3 Noël (/cadeaux-noel/v-14123-14123.html)
1. "Idées cadeaux Noël - Prix givrés sur les tendances 2026"
2. "NOËL", "Jusqu’à -60%*", "LIVRAISON GRATUITE"
3. "Nos idées par univers", "Nos idées par profil", "Cadeaux par prix"

### 6.4 Help/FAQ (kansoobjects28.example)
1. "Espace Client Kanso Objects 28", "Comment pouvons-nous vous aider ?"
2. Topik: "Mon compte", "Ma commande", "Mon paiement", "Ma livraison", "Mes retours et remboursements", "Mes avantages et services"
3. Tombol: "Suivre ma commande", "Suivre mon retour", "Echanger avec un conseiller", "Nous contacter", "Se connecter"

### 6.5 Produk (friteuse NINJA)
1. "Friteuse sans huile NINJA - Foodi AF200EU - Capacité 7,6L - Double cuve - 4 programmes de cuisson - 2470W"
2. "4,8 / 5" "835 avis"
3. "99,99 €" (sebelumnya "169,99 €", "-41%"), "En 4 fois 25,68 €", "Ajouter au panier"
4. Varian "79,99 €"–"249,99 €"
5. "Kanso Objects 28 à volonté" — "6 jours d’essai gratuit" "puis 29€ par an"
6. Carousel gambar "1 sur 8"

## 7. PER SECTION

### 7.1 Header biru
- Logo "Kanso Objects 28" kiri atas.
- Kotak pencarian dengan placeholder "Qu’est-ce qui vous ferait plaisir ?".
- "Se connecter" dan "Mon panier" di kanan.
- Hasil pencarian **tidak terverifikasi** (tidak ada pencarian yang dilakukan).

### 7.2 Strip merah
- Teks: "-10€ dès 129€ d’achat avec le code 10DES129".

### 7.3 Nav pill
- Urutan persis: "Menu", "Offres Black", "Noël", "Forfait Mobile", "Voyages", "Paiement 10x", "Reconditionné", "Kanso Objects 28 PLUS", "Kanso Objects 28 à volonté", "Assurance Zen".
- "Menu" membuka drawer kiri (lihat §7.10).

### 7.4 Hero carousel
- Slide 1 (hitam/biru): "BLACK FRIDAY WEEK" — "-15€ dès 129€ d’achat avec le code BLACK15" — "sur une sélection de +10 000 produits".
- Slide lain yang terlihat: "Jusqu’à -50% + -10€ dès 129€ d’achat avec le code 10DES129".
- Klik panah kanan mengganti slide; slide hitam/kuning bersebelahan mengintip di tepi.
- Interval autoplay **tidak terverifikasi**.

### 7.5 "Inspiré de vos visites"
- Carousel produk. Di load pertama hanya kartu placeholder skeleton abu-abu; gambar produk lalu muncul progresif.
- Produk tampil hanya setelah halaman produk dibuka — contoh: "Grand Theft Auto VI - Jeu PS5" "160,00 €", "Manette sans fil DualSense®" "54,99 €".
- **Timing/kausalitas personalisasi itu tidak diverifikasi terpisah.**
- Tombol carousel: "Précédent" / "Suivant" dan "Scroll left" / "Scroll right".

### 7.6 "Les incontournables"
- Lingkaran kategori, contoh: "Téléphonie -25%", "Jeux vidéo -50%", "Jouets -35%", "Literie -53%", "Mode -49%".

### 7.7 "2ème à -50% jouets"
- Judul section persis seperti tertulis; isi detail kartu **tidak tercatat** di laporan.

### 7.8 "Nos meilleures offres"
- Tab: "Offres Black 🤍", "TCL", "Jeux 🍀". Konten berganti per tab.
- Isi tiap tab **tidak tercatat** rinci di laporan.

### 7.9 "Découvrez notre sélection" / "IMBATTABLES" dan "Nouveautés"
- "Découvrez notre sélection" dengan label "IMBATTABLES".
- "Nouveautés": "Nouveautés jeux vidéo", "Nouveautés jouets".
- Isi kartu produk tiap blok **tidak tercatat** rinci di laporan.

### 7.10 "Notre marque Kanso Objects 28" dan "Pourquoi choisir Kanso Objects 28"
- "Notre marque Kanso Objects 28" — isi **tidak tercatat** rinci di laporan.
- "Pourquoi choisir Kanso Objects 28": "Paiement sécurisé", "Prix bas toute l’année", "E-commerce engagé", "Livraison sur mesure".

### 7.11 "Besoin d’aide ?"
- Pertanyaan FAQ (accordion collapsed/expanded):
  - "Qu’est-ce qu’un petit colis ?"
  - "Après combien de jours mes euros cagnottés sont-ils disponibles ?"
  - "Combien ai-je de temps pour dépenser ma cagnotte ?"
- Tautan/tombol "Voir la FAQ".
- Jawaban tiap pertanyaan **tidak tercatat** di laporan.

### 7.12 "Tous nos rayons"
- "Top Tendances", "Electroménager", "Téléphonie", "Informatique", "Maison - Literie", "Voir plus".

### 7.13 Footer
- Baris kepercayaan: "Paiement sécurisé", "Entreprise Française", "14 jours pour changer d’avis".
- Kolom: "Espace client", "Nos services et engagements", "Aide et support", "Informations légales".
- "Téléchargez l’application Kanso Objects 28" (App Store / Play Store).
- "Profiter de nos actus, conseils et bons plans !" (Facebook, Instagram, TikTok, X, Youtube).
- "Le choix du e-commerce français".
- "Appeler le 3979 — Besoin d’aide ? Contactez un spécialiste".
- Isi tiap tautan kolom footer **tidak tercatat** rinci di laporan.

### 7.14 Dialog consent ("Bandeau de consentement")
- Dialog tetap, heading "Kanso Objects 28 utilise des cookies".
- Teks: "Kanso Objects 28 et ses 83 partenaires (voir nos partenaires) utilisent des traceurs…".
- Tombol: "Continuer sans accepter", "Paramétrer les cookies", "Accepter".
- Tetap terlihat saat scroll homepage dan menutupi viewport bawah. Tidak ada tombol yang diklik saat observasi.
- Tidak ada cookie banner yang terlihat di view Black Friday, Noël, FAQ, atau produk.

### 7.15 Drawer Menu (kiri)
- Dibuka dari nav pill "Menu", ditutup kembali saat observasi.
- Isi: "Espace client", "Suivi commande", "Bons d’achat", "Kanso Objects 28 à volonté", "Nos rayons", "Promos", "Téléphonie", "Electroménager", "Jeux vidéo", "Informatique", "Jeux - Jouets", "Bricolage", "Meubles - Déco", "Sport", "Voir tous les rayons", "Kanso Objects 28 Mobile", "Voyages", "Billetterie", "La Carte Kanso Objects 28", "Foire aux questions".

### 7.16 Halaman Black Friday
- Title: "Black Friday 2026 - Promos immanquables !".
- "BLACK FRIDAY", "Jusqu’à -50%*", "J’en profite".
- Produk: "Friteuse sans huile NINJA" "99,99 €" "-41%", "LENOVO Legion 5" "1399,99 €".
- "Voir plus d’offres".
- Tanggal berakhir Black Friday **tidak terverifikasi**.

### 7.17 Halaman Noël
- "Idées cadeaux Noël - Prix givrés sur les tendances 2026".
- "NOËL", "Jusqu’à -60%*", "LIVRAISON GRATUITE".
- Section: "Nos idées par univers", "Nos idées par profil", "Cadeaux par prix".
- Isi kartu tiap section **tidak tercatat** rinci di laporan.

### 7.18 Halaman Help/FAQ
- "Espace Client Kanso Objects 28", "Comment pouvons-nous vous aider ?".
- Topik: "Mon compte", "Ma commande", "Mon paiement", "Ma livraison", "Mes retours et remboursements", "Mes avantages et services".
- Tombol: "Suivre ma commande", "Suivre mon retour", "Echanger avec un conseiller", "Nous contacter", "Se connecter" (tidak sign in).

### 7.19 Halaman produk — Friteuse sans huile NINJA
- Judul: "Friteuse sans huile NINJA - Foodi AF200EU - Capacité 7,6L - Double cuve - 4 programmes de cuisson - 2470W".
- Rating: "4,8 / 5", "835 avis".
- Harga: "99,99 €" (sebelumnya "169,99 €", "-41%").
- "En 4 fois 25,68 €".
- Tombol "Ajouter au panier".
- Varian harga "79,99 €"–"249,99 €".
- "Kanso Objects 28 à volonté" — "6 jours d’essai gratuit" "puis 29€ par an".
- Carousel gambar "1 sur 8".
- Label harga yang teramati di situs: "Prix le + bas sur 30j", "Promo", "Bon plan", "-41%", "-15%", dan baris perbandingan "Prix sur Amazon.fr**".
- Contoh harga lain di situs: "99,99 €", "54,99 €", "160,00 €".

### 7.20 Loader
- **TIDAK ada loader yang teramati.** Di load pertama dan kedua reload tidak ada loader, preloader, layar logo, persen, atau spinner dengan teks.
- Sebagai gantinya halaman render langsung, dengan kartu placeholder skeleton abu-abu di bawah "Inspiré de vos visites" di load pertama; gambar produk lalu muncul progresif. Durasi tidak tercatat.

### 7.21 Video
- **TIDAK ada video yang teramati di homepage** — tidak ada player, kontrol, autoplay, atau durasi, dan pencarian teks "video" di homepage tidak ada hasil.
- Tidak ada video yang dikonfirmasi di halaman lain juga.

## 8. KOMPONEN & INTERAKSI

- **Loader:** tidak ada (lihat §7.20); skeleton placeholder abu-abu di bawah "Inspiré de vos visites".
- **Hero carousel:** klik panah mengganti slide; slide bersebelahan mengintip di tepi; autoplay tidak terverifikasi.
- **Carousel produk:** tombol "Précédent" / "Suivant" dan "Scroll left" / "Scroll right".
- **Tab "Nos meilleures offres":** konten berganti per tab ("Offres Black 🤍", "TCL", "Jeux 🍀").
- **Drawer Menu:** slide masuk dari kiri, dibuka dan ditutup.
- **FAQ accordion:** item collapsed/expanded ("Besoin d’aide ?").
- **Dialog consent:** tetap terlihat saat scroll, menutupi viewport bawah; tidak ada tombol yang diklik.
- **Video:** tidak ada yang teramati.
- **Scroll-reveal / hover:** tidak ada scroll-reveal fade, animasi hover, atau interval autoplay yang diukur.

### §8A — Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kartu placeholder skeleton abu-abu di bawah "Inspiré de vos visites", lalu gambar produk muncul progresif | Load pertama halaman | Kartu abu-abu tampil dulu, gambar produk muncul bertahap | tidak tercatat | V |
| 2 | Hero carousel berganti slide saat panah kanan diklik, slide hitam/kuning bersebelahan mengintip di tepi | Klik panah kanan hero | Slide bergeser, slide berikutnya tampil; slide tetangga mengintip di tepi | tidak tercatat | V |
| 3 | Carousel produk bergeser lewat tombol "Précédent" / "Suivant" | Klik "Précédent" / "Suivant" | Daftar produk bergeser ke produk sebelumnya / berikutnya | tidak tercatat | V |
| 4 | Carousel produk bergeser lewat kontrol "Scroll left" / "Scroll right" | Klik "Scroll left" / "Scroll right" | Daftar produk bergeser ke kiri / ke kanan | tidak tercatat | V |
| 5 | "Nos meilleures offres" berganti konten per tab | Klik tab "Offres Black 🤍", "TCL", atau "Jeux 🍀" | Konten penawaran berganti sesuai tab yang dipilih | tidak tercatat | V |
| 6 | Drawer Menu slide masuk dari kiri | Klik "Menu" di nav pill | Drawer meluncur masuk dari kiri; ditutup kembali saat observasi | tidak tercatat | V |
| 7 | Item FAQ "Besoin d’aide ?" accordion collapsed/expanded | Klik pertanyaan FAQ | Item membuka/menutup (collapsed/expanded) | tidak tercatat | V |
| 8 | Hero carousel berputar otomatis (autoplay) | Otomatis | Interval autoplay tidak diukur dan tidak terverifikasi | tidak tercatat | B |
| 9 | Scroll-reveal fade saat section masuk viewport | Scroll | Tidak ada scroll-reveal fade yang diukur saat observasi | tidak tercatat | B |
| 10 | Animasi hover pada kartu produk / tombol / tautan | Hover | Tidak dites saat observasi | tidak tercatat | B |
| 11 | "Inspiré de vos visites" menampilkan produk hanya setelah halaman produk dibuka (timing/kausalitas personalisasi) | Membuka halaman produk | Produk muncul setelah halaman produk dibuka; timing/kausalitas personalisasi tidak diverifikasi terpisah | tidak tercatat | B |
| 12 | Dialog consent muncul / muncul setelah delay di halaman non-homepage | Load halaman non-homepage | Tidak ada cookie banner yang terlihat di view Black Friday, Noël, FAQ, atau produk; apakah muncul setelah delay tidak terverifikasi | tidak tercatat | B |
| 13 | Loader / preloader dengan teks, logo, persen, atau spinner | — | Tidak ada loader yang teramati di load pertama maupun kedua reload | tidak tercatat | X |
| 14 | Pemutaran video (player, kontrol, autoplay, durasi) | — | Tidak ada video yang teramati di homepage; tidak ada video yang dikonfirmasi di halaman lain | tidak tercatat | X |

Terdokumentasi: 7 gerakan. Belum teramati: 7 gerakan/elemen.

## 9. ALUR

- **Belanja (produk):** buka halaman produk → pilih varian ("79,99 €"–"249,99 €") → "Ajouter au panier" (checkout tidak dimasuki saat observasi; perilaku keranjang dan checkout tidak terverifikasi).
- **Navigasi drawer:** klik "Menu" → drawer kiri terbuka → pilih rayon/tautan → drawer ditutup.
- **FAQ:** klik pertanyaan di "Besoin d’aide ?" → item accordion membuka/menutup → "Voir la FAQ" menuju halaman Help/FAQ.
- **Pencarian:** kotak pencarian "Qu’est-ce qui vous ferait plaisir ?" tampil di header; hasil pencarian tidak terverifikasi.
- **Consent:** dialog "Bandeau de consentement" tampil tetap; tidak ada tombol yang diklik saat observasi.
- **Login:** "Se connecter" tidak dimasuki (tidak sign in).

## 10. RESPONSIF

- **Belum terverifikasi:** layout mobile dan tablet tidak teramati.
- Desktop: seperti dideskripsikan di atas.

## 11. YANG TIDAK ADA

- Tidak ada loader / preloader dengan teks, logo, persen, atau spinner.
- Tidak ada video di homepage; tidak ada video yang dikonfirmasi di halaman lain.
- Tidak ada pop-up, modal newsletter, atau form lain yang teramati; satu-satunya overlay lain selain dialog consent adalah drawer "Menu" kiri.
- Tidak ada cookie banner yang terlihat di view Black Friday, Noël, FAQ, atau produk.
- Tidak ada tombol "Add to Cart" / "Ajouter au panier" di luar halaman produk yang tercatat.
- Tidak ada hasil pencarian yang teramati.

## 12. YANG BELUM PASTI

- Semua durasi animasi tidak tercatat (lihat §8A).
- Interval autoplay hero; animasi scroll-reveal atau hover apa pun.
- Tanggal berakhir Black Friday; waktu delivery.
- Layout mobile; hasil pencarian; checkout.
- Apakah cookie banner muncul di halaman non-homepage setelah delay.
- Apakah ada video di mana pun di situs di luar pencarian teks homepage.
- Harga/penawaran adalah snapshot saat observasi (26 Nov 2026) — contoh "99,99 €", "54,99 €", "160,00 €", "1399,99 €".
- Isi rinci kartu "2ème à -50% jouets", "Découvrez notre sélection" / "IMBATTABLES", "Nouveautés", "Notre marque Kanso Objects 28", tiap tab "Nos meilleures offres", jawaban FAQ "Besoin d’aide ?", dan isi tiap tautan kolom footer — tidak tercatat rinci di laporan.
- "Inspiré de vos visites" hanya menampilkan placeholder abu-abu di load pertama dan menampilkan produk hanya setelah halaman produk dibuka — timing/kausalitas personalisasi itu tidak diverifikasi terpisah.
- Dialog consent tetap menutupi viewport bawah (di build tampilkan dialognya; klik tombol boleh menutupnya, itu perilaku wajar).
- Foto produk diganti placeholder berwarna/descriptif (bukan foto sungguhan).
