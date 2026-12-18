# Spesifikasi Replika 1:1 — Ridgeline

- **URL:** https://ridgeline.example
- **JENIS SITUS:** Produk / brand (minuman energi)
- **Tanggal observasi:** 27 Nov 2026, 07:50–08:12 +03 (live browser Env 1, load 2×)
- **Sumber:** laporan inspeksi DPS batch-05-dps-awwwards (laporan-inspeksi-batch-05-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Ridgeline
- URL: https://ridgeline.example
- Jenis situs: Produk / brand (minuman energi)
- Tanggal observasi: 27 Nov 2026
- Page title homepage: "Ridgeline - L’Ridgeline drink parfaite"
- Page title halaman kedua: "Mentions légales"

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://ridgeline.example)
- Halaman kedua: Mentions légales (https://ridgeline.example) — dibuka langsung di tab baru dari alamat tautan footer (/mentions-legales) karena loader homepage menutupi tautan saat reload.
- Tujuan tautan header "MENU", "CONTACT": BELUM TERAMATI (tidak diklik).
- Tujuan tombol "DÉCOUVRIR LA BOISSON": BELUM TERAMATI (tidak diklik).
- Tujuan tautan footer "CGU", "POLITIQUE DE CONFIDENTIALITÉ": BELUM TERAMATI (tidak dibuka).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar homepage: hitam.
- Teks: putih.
- Ilustrasi kaleng di hero: warna cerah (kuning, oranye, pink).
- Preloader: hitam dengan logo outline abu-abu tipis.
- Nama flavour: huruf besar berwarna (warna per rasa tidak dirinci di laporan).

## 4. TIPOGRAFI

(described, no font names published)

- Heading: huruf kapital besar, tebal, italic, condensed.
- Teks body: sans-serif polos.
- Logo preloader: outline abu-abu tipis, vertikal.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Preloader hitam full-screen: logo vertikal "Ridgeline" outline abu-abu tipis di tengah dan counter persentase di tengah bawah mulai dari "0 %".
- Header: logo "Ridgeline", "MENU", "CONTACT".
- Hero: "L’ÉNERGIE QUI TE RESSEMBLE.", "L’Ridgeline drink parfaite", paragraf pengantar, "DÉCOUVRIR LA BOISSON".
- Section "La boisson" (narasi asal-usul), "NOS BÉNÉFICES" (blok angka manfaat), "NOS SAVEURS" (daftar rasa), "Rejoins la communauté" (newsletter), "Questions ?" (FAQ accordion).
- Footer: "REJOINS LA COMMUNAUTÉ", field email "TON EMAIL", "S’INSCRIRE", pesan terima kasih, "© 2025 Ridgeline.", "MENTIONS LÉGALES", "CGU", "POLITIQUE DE CONFIDENTIALITÉ", "CONTACT".
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://ridgeline.example)
1. Preloader hitam — logo vertikal outline + counter "0 %" naik
2. Header — "Ridgeline", "MENU", "CONTACT"
3. Hero — "L’ÉNERGIE QUI TE RESSEMBLE.", "L’Ridgeline drink parfaite", paragraf, "DÉCOUVRIR LA BOISSON"
4. "La boisson" — narasi asal-usul (2 paragraf, terpotong di ekstraksi)
5. "NOS BÉNÉFICES" — blok angka manfaat
6. "NOS SAVEURS" — 6 rasa (masing-masing tampil dua kali)
7. "Rejoins la communauté" — "Sois le premier informé de nos nouveautés et de nos offres.", field "TON EMAIL", "S’INSCRIRE", pesan terima kasih
8. "Questions ?" — 8 pertanyaan FAQ + jawaban
9. Footer — "REJOINS LA COMMUNAUTÉ", "TON EMAIL", "S’INSCRIRE", pesan terima kasih, "© 2025 Ridgeline.", "MENTIONS LÉGALES", "CGU", "POLITIQUE DE CONFIDENTIALITÉ", "CONTACT"

### Halaman Mentions légales (https://ridgeline.example)
1. Header — logo "Ridgeline - Logo", tombol "CONTACT"
2. "MENTIONS LÉGALES", "Mise à jour : 22 Mai, 2026"
3. Tautan: "Mentions légales", "CGU", "Politique de confidentialité"
4. "1. ÉDITEUR DU SITE" — data SVR
5. "2. HÉBERGEMENT" — Hostwell, Inc.
6. "3. PROPRIÉTÉ INTELLECTUELLE"
7. "4. RESPONSABILITÉ"
8. "5. DONNÉES PERSONNELLES" [terpotong di ekstraksi]
9. "6. COOKIES" [terpotong di ekstraksi]

## 7. PER SECTION

### 7.1 Preloader (load 2×)
- Load pertama: preloader hitam dengan logo vertikal "Ridgeline" outline abu-abu tipis di tengah dan counter persentase di tengah bawah mulai dari "0 %"; counter naik dan hero akhirnya termuat.
- Reload: preloader yang sama muncul lagi, counter naik "0 %" → 24% → 27% → 86% → 90%, lalu mentok di "90 %" selama lebih dari 30 detik menunggu, menutupi seluruh halaman sehingga scroll, menu, dan tautan footer tidak bisa dipakai pada load itu.
- Semua teks homepage di bawah ini diambil dari load pertama (yang selesai) dan dari teks halaman itu sendiri yang sudah ada di balik loader.

### 7.2 Header + hero
- Header verbatim: logo "Ridgeline", "MENU", "CONTACT".
- Hero verbatim:
  - "L’ÉNERGIE QUI TE RESSEMBLE."
  - "L’Ridgeline drink parfaite"
  - "La boisson énergisante qui te donne un vrai coup de boost, sans les ingrédients douteux, sans la culpabilité. Juste de l’énergie pure, un goût frais, et une transparence totale."
  - "DÉCOUVRIR LA BOISSON"

### 7.3 La boisson
- "La boisson"
- "L’ÉNERGIE QUI TE RESSEMBLE." (diulang)
- "Ridgeline est née d’une frustration simple : pourquoi les Ridgeline drinks doivent-elles être pleines de sucre, de caféine et d’ingrédients incompréhensibles ?" [terpotong di ekstraksi — disalin sampai titik potongnya]
- "Nous avons voulu une boisson propre, efficace, qui se boit aussi bien au sport, au travail, en soirée ou entre amis." [terpotong di ekstraksi — disalin sampai titik potongnya]

### 7.4 NOS BÉNÉFICES
- "NOS BÉNÉFICES" (muncul tiga kali sebagai heading blok)
- "98% des " [terpotong di ekstraksi — disalin sampai titik potongnya]
- Blok angka manfaat verbatim:
  - "11G de sucres"
  - "0% SUCRE AJOUTÉ"
  - "0G de sucres ajoutés"
  - "200 MG de caféine"
  - "0% DE CAFÉINE AJOUTÉE"
  - "0 MG de caféine ajoutée"
  - "100% ARÔMES NATURELS"
  - "0% d’arômes artificiels"
  - "100 MG DE MAGNÉSIUM"
  - "0% DE COLORANTS ARTIFICIELS"
  - "0% DE CONSERVATEURS"
  - "0% D’ÉDULCORANTS"

### 7.5 NOS SAVEURS
- "La boisson", "NOS SAVEURS" (diulang beberapa kali sebagai label section).
- Rasa verbatim (masing-masing tampil dua kali di halaman): "ORIGINAL", "ORIGINAL", "PAMPLEMOUSSE", "PAMPLEMOUSSE", "CITRON", "CITRON", "POMME", "POMME", "ORANGE SANGUINE", "ORANGE SANGUINE", "FRUIT DU DRAGON", "FRUIT DU DRAGON".

### 7.6 Rejoins la communauté + footer
- "Rejoins la communauté"
- "Sois le premier informé de nos nouveautés et de nos offres."
- Field email placeholder: "TON EMAIL"
- "S’INSCRIRE"
- Pesan terima kasih verbatim: "Merci ! Vous êtes bien inscrit(e) à la newsletter. Nous reviendrons vers vous très vite avec les premières actualités de Ridgeline."
- Footer verbatim: "REJOINS LA COMMUNAUTÉ", "TON EMAIL", "S’INSCRIRE", pesan terima kasih yang sama, "© 2025 Ridgeline.", "MENTIONS LÉGALES", "CGU", "POLITIQUE DE CONFIDENTIALITÉ", "CONTACT".

### 7.7 Questions ? (FAQ)
- "Questions ?"
- "Tout ce que tu dois savoir sur la boisson et ses bienfaits."
- Pertanyaan dan jawaban verbatim:
  1. "C’est quoi Ridgeline ?" — "Ridgeline est une boisson énergisante formulée pour t’apporter un vrai coup de boost, sans sucre ajouté ni caféine ajoutée. Elle se compose de caféine naturelle (issue du thé vert), de magnésium, de zinc, de vitamines B3, B6, B12 et C, et d’arômes 100% naturels."
  2. "Quels sont les ingrédients ?" — "Tous nos ingrédients sont d’origine naturelle : caféine naturelle du thé vert, magnésium, zinc, vitamines B3, B6, B12 et C, arômes naturels. Aucun sucre ajouté, aucune caféine ajoutée, aucun colorant artificiel, aucun conservateur et aucun édulcorant. La liste complète est disponible sur chaque étiquette."
  3. "Est-ce que Ridgeline est adaptée aux sportifs ?" — "Oui, Ridgeline est formulée pour accompagner tes performances sportives. La caféine naturelle du thé vert aide à la concentration et à l’endurance, tandis que le magnésium contribue au fonctionnement musculaire normal et à la récupération. Associée à une hydratation adaptée, elle peut t’accompagner avant ou pendant l’effort."
  4. "Combien de sucre contient Ridgeline ?" — "Ridgeline contient 4 g de sucre naturel pour 100 mL, sans sucre ajouté. C’est environ 3 fois moins que la plupart des boissons énergisantes classiques."
  5. "Est-ce que Ridgeline contient de la caféine ?" — "Oui, Ridgeline contient 200 mg de caféine naturelle par canette, issue du thé vert. Aucune caféine ajoutée."
  6. "Est-ce que Ridgeline est vegan ?" — "Oui, Ridgeline est 100% vegan : aucun ingrédient d’origine animale."
  7. "Est-ce que Ridgeline contient des colorants ?" — "Non, Ridgeline ne contient aucun colorant artificiel. Sa couleur vient uniquement de ses ingrédients naturels."
  8. "Où puis-je acheter Ridgeline ?" — "Ridgeline sera disponible très prochainement dans une sélection de points de vente en France et en ligne sur notre site."
- Tidak ada accordion FAQ yang diklik saat observasi.

### 7.8 Halaman Mentions légales
- Termuat sekaligus tanpa preloader.
- Header: logo "Ridgeline - Logo" dan tombol "CONTACT".
- Verbatim:
  - "MENTIONS LÉGALES"
  - "Mise à jour : 22 Mai, 2026"
  - Tautan: "Mentions légales", "CGU", "Politique de confidentialité"
  - "1. ÉDITEUR DU SITE"
  - "Ce site est édité par :"
  - "Nom ou raison sociale : SVR, détenteur de la marque de boissons Ridgeline"
  - "Forme juridique : SAS, société par actions simplifiée"
  - "Siège social : 12 rue des Tilleuls, 99000 Valmont"
  - "Immatriculation : immatriculée au registre du commerce et des sociétés de Valmont sous le numéro 000 000 000"
  - "Numéro de TVA : FR00000000000"
  - "Responsable de la publication : Camille Moreau"
  - "Email de contact : hello@ridgeline.example"
  - "2. HÉBERGEMENT"
  - "Ce site est hébergé par : Hostwell, Inc. 100 Example Street, Springfield, USA"
  - "https://ridgeline.example"
  - "3. PROPRIÉTÉ INTELLECTUELLE"
  - "L’ensemble des contenus présents sur le site (textes, images, design, code, etc.) sont la propriété exclusive de Ridgeline, ou font l’objet d’autorisations spécifiques. Toute reproduction totale ou partielle est interdite sans accord préalable écrit."
  - "4. RESPONSABILITÉ"
  - "Les informations présentes sur le site sont fournies à titre indicatif. Ridgeline ne saurait être tenu responsable des dommages liés à l’utilisation du site ou à des erreurs de contenu."
  - "5. DONNÉES PERSONNELLES"
  - "Le site collecte une adresse e-mail dans le cadre de l’inscription à la newsletter. Les modalités de" [terpotong di ekstraksi — disalin sampai titik potongnya]
  - "6. COOKIES"
  - "Le site utilise Mesura Cloud pour la mesure de fréquentation, sans dépôt de cookie. Un cookie de sécu" [terpotong di ekstraksi — disalin sampai titik potongnya]

### 7.9 Kontradiksi di situs ini (dicatat apa adanya, kedua sisi)
- (a) Blok Benefits berkata "11G de sucres" (tanpa volume dinyatakan di sana) sementara FAQ berkata "4 g de sucre naturel pour 100 mL" — keduanya tidak bisa didamaikan dari homepage saja karena tidak ada volume kaleng yang dinyatakan di sana, jadi ini dicatat sebagai ketidakcocokan yang tampak, bukan kesalahan yang terbukti.
- (b) Blok yang sama berkata "11G de sucres" sekaligus "0% SUCRE AJOUTÉ" / "0G de sucres ajoutés", dan "200 MG de caféine" bersama "0% DE CAFÉINE AJOUTÉE" — konsisten hanya bila gula dan kafeinnya alami, seperti yang diklaim FAQ.
- (c) Tahun tidak cocok: footer homepage berkata "© 2025 Ridgeline." sementara halaman legal berkata "Mise à jour : 22 Mai, 2026".

## 8. KOMPONEN & INTERAKSI

- Preloader: counter persentase naik dari "0 %"; pada reload mentok di "90 %" lebih dari 30 detik dan menutupi seluruh halaman.
- Scroll (hanya dari load pertama yang selesai): kaleng/ilustrasi hero dan heading raksasa reveal saat scroll dimulai; nama flavour dan blok benefit tersusun sebagai urutan scroll.
- Scroll, hover kartu flavour, dan accordion FAQ TIDAK terverifikasi gerakannya karena loader reload mentok di 90% — tidak ada yang diulang/dites pada reload.
- FAQ: tidak ada accordion yang diklik.
- Menu "MENU": tidak dibuka.
- Form newsletter: field "TON EMAIL" + "S’INSCRIRE" — tidak diisi (tidak ada form yang diisi saat observasi); pesan terima kasih adalah teks halaman.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Counter persentase preloader naik dari "0 %" | Load — preloader | Terverifikasi | tidak tercatat |
| 2 | Kaleng/ilustrasi hero + heading raksasa reveal saat scroll dimulai | Scroll — hero | Terverifikasi | tidak tercatat |
| 3 | Nama flavour dan blok benefit reveal saat scroll | Scroll — homepage | BELUM TERAMATI | tidak tercatat |
| 4 | Hover kartu flavour | Hover — section NOS SAVEURS | BELUM TERAMATI | tidak tercatat |
| 5 | Accordion FAQ membuka | Klik — FAQ | BELUM TERAMATI | tidak tercatat |
| 6 | Transisi menu | Klik "MENU" — header | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Load halaman → preloader hitam, counter "0 %" naik → hero termuat (load pertama).
2. Reload → counter naik sampai "90 %" lalu mentok >30 detik; scroll, menu, dan tautan footer tidak bisa dipakai pada load itu.
3. Scroll (load pertama) → kaleng/ilustrasi hero dan heading raksasa reveal.
4. Klik "S’INSCRIRE" / tautan footer: BELUM TERAMATI (tidak diklik/diisi).
5. Halaman Mentions légales dibuka langsung di tab baru dari alamat /mentions-legales → termuat sekaligus tanpa preloader.
6. Alur "MENU", "CONTACT", "DÉCOUVRIR LA BOISSON", "CGU", "POLITIQUE DE CONFIDENTIALITÉ": BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie (tidak ada tombol Accept/Allow yang diklik).
- Tidak ada animasi hover kartu flavour yang terverifikasi.
- Tidak ada accordion FAQ yang terbuka saat observasi.

## 12. YANG BELUM PASTI

- Gerakan scroll nama flavour dan blok benefit: BELUM TERAMATI (tidak bisa diverifikasi pada reload karena loader mentok 90%).
- Efek hover kartu flavour: BELUM TERAMATI.
- Gerakan buka accordion FAQ: BELUM TERAMATI (tidak ada yang diklik).
- Transisi menu: BELUM TERAMATI.
- Paragraf "La boisson" lengkap, "98% des …", §5 dan §6 halaman legal: terpotong di ekstraksi — disalin sampai titik potongnya, jangan dilengkapi.
- Tujuan tautan "MENU", "CONTACT", "DÉCOUVRIR LA BOISSON", "CGU", "POLITIQUE DE CONFIDENTIALITÉ": BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
