# Spesifikasi Replika — Forma Studio House (#104)

- **URL:** https://formastudiohouse.example
- **JENIS SITUS:** Company profile / portofolio studio arsitektur — multi-halaman (bahasa Prancis)
- **Tanggal observasi:** Kamis 26 Nov 2026, sekitar 07:56–08:03 UTC (observasi visual live Agot; desktop, viewport 1919×998; tanpa sign-in, pembelian, pengisian/pengiriman form; tombol cookie/consent tidak diklik)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 21 (`inspeksi-visual-batch21-2026-11-26.md`), bagian Forma Studio House. Satu-satunya sumber fakta.

## 1. IDENTITAS

- **Nama situs:** Forma Studio House (Forma Studio House, Partners & Dalous Architecture)
- **URL:** https://formastudiohouse.example
- **Judul halaman utama:** "Agence d'architecture à Paris : rénovation, réhabilitation — Forma Studio House"
- **Jenis situs:** Company profile / portofolio studio arsitektur — multi-halaman, berbahasa Prancis
- **Tanggal observasi:** 26 Nov 2026
- **Tema:** Studio arsitektur Paris yang mengerjakan kantor, hotel, hunian, dan retail; fokus rénovation, réhabilitation, dan transformation d'immeubles. Tampilan terang (beige/krem dan putih) dengan panel gelap (hitam) untuk panel kontak dan halaman Digital Lab.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama adalah homepage (https://formastudiohouse.example).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Projets (listing) | /projets | Header "Projets", footer "NAVIGATION", link "Tous les projets" di homepage |
| Projet — 49 Champs-Élysées | /projet/49-champs-elysees | Kartu proyek di homepage dan di /projets |
| Studio (About) | /studio | Header "Studio", footer "NAVIGATION", link "Découvrir le studio" di homepage |
| Expertises | /expertises | Header "Expertises", footer "NAVIGATION", link "Découvrez nos expertises" di homepage |
| Équipe | /equipe | Header "Équipe", footer "NAVIGATION", link "Découvrir notre équipe" di /studio |
| Digital Lab | /digital-lab | Header "Digital Lab", footer "NAVIGATION" |
| Blog / News | /blog | Header "News", footer "NAVIGATION", link "Découvrez tous nos articles" di homepage |
| Page introuvable (404) | /pricing, /about, /careers (semuanya 404) | — (tidak ada link ke URL ini di header/menu/footer) |
| Contact | /contact redirect ke homepage | Tombol header "Nous contacter" dan link "Contact" di footer membuka panel slide-in #contact |

- /about adalah 404; padanan benar = /studio. /careers adalah 404; padanan terdekat = section "Travailler avec nous" di /equipe. /contact redirect ke homepage (https://formastudiohouse.example). /pricing adalah 404 — tidak ada halaman pricing.
- 31 halaman proyek tunggal lain selain 49 Champs-Élysées tidak dibuka — isinya tidak tercatat.
- Halaman "Politique de confidentialité" dan "Mentions légales" ter-link di footer tapi tidak dibuka.

## 3. PALET WARNA

- Latar utama: beige/krem terang (perkiraan visual #EDE8DD) — terlihat pada loader dan latar halaman.
- Latar kartu/panel terang: putih/off-white (perkiraan visual #F7F5F0).
- Teks utama: hitam/abu-abu sangat gelap (perkiraan visual #1A1A1A).
- Teks sekunder: abu-abu (perkiraan visual #6B6B6B).
- Panel gelap: hitam (perkiraan visual #111111) — panel kontak slide-in di kanan dan halaman /digital-lab.
- Aksen: tombol pil hitam "Nous contacter" (latar hitam, teks putih).
- Semua hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 4. TIPOGRAFI

- Font display/judul: sans-serif grotesque, ukuran besar; H1 homepage rata kiri, kalimat panjang.
- Font isi: sans-serif, regular, ukuran sedang.
- Label/eyebrow: huruf kapital semua, ukuran kecil, mis. "CONTACT", "NAVIGATION", "RÉSEAUX SOCIAUX", "NEWSLETTER", "À PROPOS", "NOTRE VISION", "NOS BUREAUX".
- Berat font: regular untuk isi, medium/bold untuk judul — jangan dibuat extra-bold.
- Alignment: rata kiri untuk sebagian besar teks; heading footer "CONTACT" besar rata kiri.

## 5. LAYOUT UMUM

- Hero homepage full-bleed (gambar proyek memenuhi lebar layar).
- Container tengah untuk section isi dengan padding sisi.
- Header satu baris (logo kiri, menu tengah/kanan, tombol pil "Nous contacter" kanan) plus tombol hamburger "Ouvrir le menu".
- Section dipisah dengan jarak vertikal besar; garis pemisah tipis antar beberapa section.
- Radius sudut kecil pada tombol pil dan kartu; bayangan lembut minimal.
- Halaman /digital-lab bertema gelap; halaman lain bertema terang.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)

1. Header/nav (logo "P:DA", "Projets", "Expertises", "Studio", "Équipe", "Digital Lab", "News", tombol pil hitam "Nous contacter", tombol hamburger "Ouvrir le menu")
2. Hero: carousel tiga gambar proyek full-bleed, masing-masing sebuah tombol ("Transformer les usages, garder l'identité.", "Réhabiliter plutôt que démolir.", "Construire là où la ville est déjà bâtie."), link "Découvrir", elemen video (tidak diputar)
3. H1: "Forma Studio House, Partners & Dalous Architecture, agence d'architecture et d'architecture d'intérieur à Paris, spécialisée en rénovation, réhabilitation et transformation d'immeubles."
4. Intro: "Re-Architecture", "5 avenue de l'Opéra / 75001 Paris", link "Découvrir le studio" (teks intro diringkas di §7.2)
5. Projects — heading "Réhabilitation, transformation, surélévation, changement de destination : nos projets.", 5 kartu ("49 Champs-Élysées", "68 Faubourg Saint-Honoré", "118 Champs-Élysées", "Virtuose", "Volney"), link "Tous les projets"
6. Expertises — heading "Conception bioclimatique, sobriété carbone, réemploi : découvrez les expertises que nous mettons au service d'une réhabilitation durable.", link "Réhabilitation", "Architecture", "Architecture d'intérieur & Design", "MOEX", "Engagements RSE", link "Découvrez nos expertises"
7. Carousel testimonial — heading "Foncières, gestionnaires d'actifs, investisseurs et utilisateurs nous confient la rénovation et la transformation de leurs immeubles.", counter "01 — 03", tombol "Prec." / "Suiv.", 3 kutipan
8. News — heading "Notre actualité", 5 artikel, link "Découvrez tous nos articles"
9. Footer (lihat §7.9) + panel kontak slide-in #contact + cookie banner
10. Loader: logo pucat "P:DA" di tengah latar beige/krem layar penuh saat halaman dimuat

### 6.2 Projets (/projets)

1. Header/nav
2. H1 "Réhabiliter et transformer des immeubles à Paris", intro "Chaque projet traduit une réponse spécifique à un usage, un contexte et une manière d'habiter les espaces."
3. Switch "Grille / Liste" + tombol "Filtres" (tidak diklik)
4. 32 kartu proyek (urutan persis di §7.4)
5. Footer + cookie banner

### 6.3 Projet — 49 Champs-Élysées (/projet/49-champs-elysees)

1. Header/nav
2. H1 "49 Champs-Élysées", "Réhabilitation d'un immeuble de bureaux prime.", "QCA, Paris 8"
3. Fakta kunci: "CONSOMMATION − 50 %", "SURFACE 4 645 m²", "TYPE Bureaux", "STATUT DU PROJET En cours"
4. "FICHE TECHNIQUE — ADRESSE 49 avenue des Champs-Élysées 75008 Paris", "DATE 2027"
5. "ÉCO-CONCEPTION — NF HQE Très performant, BREEAM Excellent, WiredScore Silver, BBCA Standard, DEET 2040"
6. Section "Réhabiliter un immeuble de bureaux prime sur les Champs-Élysées"
7. Section "Rooftop, jardin suspendu, belvédère : révéler les potentiels cachés", pasangan gambar fasad "Jour / Nuit"
8. "Nos engagements environnementaux"
9. "PROJETS SIMILAIRES" (118 Champs-Élysées, Valmy, Virtuose)
10. Footer + cookie banner

### 6.4 Studio (/studio)

1. Header/nav
2. H1 "Forma Studio House Architecture est une agence d'architecture et d'architecture d'intérieur à Paris, spécialisée dans…" (terpotong — tidak tercatat lengkap)
3. Section "À PROPOS"
4. Section "NOTRE VISION" (8 item bernomor 01–08)
5. Galeri foto kantor Opéra
6. "Une équipe de 33 personnes, réunie avenue de l'Opéra autour de trois pôles complémentaires." + link "Découvrir notre équipe"
7. "Nos pôles d'expertise" (Architecture, Architecture d'intérieur, Suivi de chantier)
8. "Ils nous confient leurs immeubles" + daftar "Clients" + "Récompenses"
9. "NOS BUREAUX — 5 avenue de l'Opéra, 75001 Paris", "Du lundi au vendredi, 9 h – 18 h"
10. Footer + cookie banner

### 6.5 Expertises (/expertises)

1. Header/nav
2. H1 "Architectes et ingénieurs, nous transformons les immeubles tertiaires et hôteliers de Paris.", "2002 / 2026"
3. Metode 6 langkah "Analyser", "Explorer", "Collaborer", "Concevoir", "Construire", "Partager" — semua accordion tertutup, tidak diklik (isi accordion tidak tercatat)
4. 8 expertise "01 Réhabilitation", "02 Architecture", "03 Architecture d'intérieur & Design", "04 MOEX", "05 Approche durable", "06 BIM", "07 Architecture numérique", "08 Engagements RSE"
5. Footer + cookie banner

### 6.6 Équipe (/equipe)

1. Header/nav
2. "L'équipe (32)" + founder Donatien Dalous = 33 orang
3. Section "Travailler avec nous" + link "Envoyez-nous votre portfolio (10 Mo max)" (mailto hello@formastudiohouse.example)
4. Footer + cookie banner

### 6.7 Digital Lab (/digital-lab)

1. Header/nav
2. Halaman gelap scroll-driven dengan section bernomor "(03) Architecture paramétrique" dan gambar gaya polaroid yang ter-pin (Sketchpad d'Ivan Sutherland, 1963; maquette menara 3D-printed; maquette 3D parametrik; axonometri BIM) yang bergeser saat scrolling
3. Ujung bawah halaman di luar section "(03)" tidak tercatat (tidak ada footer standar dengan newsletter yang terlihat — apakah ada lebih jauh ke bawah tidak tercatat)

### 6.8 Blog (/blog)

1. Header/nav
2. H1 "Actualités de l'agence", tombol filter "Tous les posts", "Articles", "Chantier", "Interviews", "Projets", "Récompenses", "Équipe"
3. Intro "Une sélection d'articles, réflexions et sujets qui nourrissent notre approche de l'architecture…"
4. Artikel unggulan (2 artikel) + "Lectures recommandées" (3 artikel) + "Toutes nos publications (12)" dengan 5 entri terlihat + tombol "Voir plus"
5. Footer + cookie banner

### 6.9 Page introuvable (not-found.html; URL asli /pricing, /about, /careers = 404)

1. Header yang disederhanakan (tanpa cookie banner)
2. H1 "Page introuvable !", "Nous sommes désolés mais il semble que la page que vous cherchez soit introuvable !", link "Revenir à l'accueil"
3. TIDAK ada cookie banner di halaman 404

## 7. PER SECTION

### 7.1 Header / navigasi (semua halaman standar)

- Logo: "P:DA" (link Accueil / homepage).
- Menu: "Projets", "Expertises", "Studio", "Équipe", "Digital Lab", "News" (urutan persis).
- Tombol pil hitam: "Nous contacter" — membuka panel slide-in hitam di kanan (URL menjadi /#contact).
- Tombol hamburger: "Ouvrir le menu" — lapisan menu di halaman mencantumkan "Agence / hello@formastudiohouse.example", "Recrutement / hello@formastudiohouse.example", "Téléphone / +33 1 59 04 10 98", "NAVIGATION", "Instagram", "Linkedin", "Français", "English". Tombol tidak diklik saat observasi; lapisan menu direplikasi sebagai panel yang dibuka tombol hamburger.
- Bahasa: "Français" / "English" (versi Inggris tidak dibuka — tidak tercatat).

### 7.2 Hero + intro homepage

- Hero: carousel berputar berisi tiga gambar proyek full-bleed, masing-masing sebuah tombol: "Transformer les usages, garder l'identité.", "Réhabiliter plutôt que démolir.", "Construire là où la ville est déjà bâtie." Plus link "Découvrir" dan elemen video yang terbaca "Unable to play media." di browser observasi.
- H1: "Forma Studio House, Partners & Dalous Architecture, agence d'architecture et d'architecture d'intérieur à Paris, spécialisée en rénovation, réhabilitation et transformation d'immeubles."
- Intro (diringkas dari observasi): studio mengerjakan kantor, hotel, hunian, retail di Paris dan pinggiran dalam untuk pemilik properti, asset manager, investor; bangunan membawa sejarah dan bahasa; arsitek, arsitek interior, insinyur, manajer lapangan membawa setiap proyek bersama.
- Label intro: "Re-Architecture", alamat "5 avenue de l'Opéra / 75001 Paris", link "Découvrir le studio".

### 7.3 Projects homepage

- Heading: "Réhabilitation, transformation, surélévation, changement de destination : nos projets."
- Kartu: "49 Champs-Élysées", "68 Faubourg Saint-Honoré", "118 Champs-Élysées", "Virtuose", "Volney".
- Link: "Tous les projets" (→ /projets).
- Kartu "68 Faubourg Saint-Honoré" berisi elemen video ("Unable to play media." di browser observasi).

### 7.4 Projets (/projets) — 32 kartu (urutan persis)

1. 49 Champs-Élysées, 2. 68 Faubourg Saint-Honoré, 3. 118 Champs-Élysées, 4. Virtuose, 5. Cardinet, 6. Marceau, 7. Valmy, 8. Saussure, 9. RaiseLab, 10. Lincoln, 11. Baume, 12. 50 Haussmann, 13. Volney, 14. Auber, 15. Saint-Germain, 16. Clavel, 17. Tribunes, 18. Biopark, 19. Chaussée-d'Antin, 20. Drouot, 21. OCDE, 22. Fontenay, 23. Conservatoire, 24. Gourgaud, 25. 183 Neuilly, 26. Mölkky, 27. Studio cinéma, 28. Pesaro, 29. Verde, 30. Holiday Inn, 31. Rotonde, 32. Vendôme.

- H1: "Réhabiliter et transformer des immeubles à Paris".
- Intro: "Chaque projet traduit une réponse spécifique à un usage, un contexte et une manière d'habiter les espaces."
- Switch "Grille / Liste" + tombol "Filtres" (tidak diklik).
- Video di kartu Cardinet dan Baume ("Unable to play media." di browser observasi).
- Hanya kartu "49 Champs-Élysées" yang dibuka sebagai halaman proyek; 31 halaman proyek lain tidak dibuka — jangan karang isinya.

### 7.5 Projet — 49 Champs-Élysées

- H1: "49 Champs-Élysées".
- "Réhabilitation d'un immeuble de bureaux prime."
- "QCA, Paris 8".
- Fakta kunci: "CONSOMMATION − 50 %", "SURFACE 4 645 m²", "TYPE Bureaux", "STATUT DU PROJET En cours".
- "FICHE TECHNIQUE — ADRESSE 49 avenue des Champs-Élysées 75008 Paris", "DATE 2027".
- "ÉCO-CONCEPTION — NF HQE Très performant, BREEAM Excellent, WiredScore Silver, BBCA Standard, DEET 2040".
- Section: "Réhabiliter un immeuble de bureaux prime sur les Champs-Élysées" dan "Rooftop, jardin suspendu, belvédère : révéler les potentiels cachés".
- Pasangan gambar fasad "Jour / Nuit".
- "Nos engagements environnementaux".
- "PROJETS SIMILAIRES": 118 Champs-Élysées, Valmy, Virtuose.

### 7.6 Expertises homepage + /expertises

- Homepage heading: "Conception bioclimatique, sobriété carbone, réemploi : découvrez les expertises que nous mettons au service d'une réhabilitation durable."
- Link homepage: "Réhabilitation", "Architecture", "Architecture d'intérieur & Design", "MOEX", "Engagements RSE", link "Découvrez nos expertises".
- /expertises H1: "Architectes et ingénieurs, nous transformons les immeubles tertiaires et hôteliers de Paris."
- "2002 / 2026".
- Metode 6 langkah: "Analyser", "Explorer", "Collaborer", "Concevoir", "Construire", "Partager" — semua accordion tertutup, tidak diklik (isi accordion tidak tercatat).
- 8 expertise: "01 Réhabilitation", "02 Architecture", "03 Architecture d'intérieur & Design", "04 MOEX", "05 Approche durable", "06 BIM", "07 Architecture numérique", "08 Engagements RSE".

### 7.7 Carousel testimonial homepage

- Heading: "Foncières, gestionnaires d'actifs, investisseurs et utilisateurs nous confient la rénovation et la transformation de leurs immeubles."
- Counter: "01 — 03" (kemudian terlihat sebagai "02 — 03").
- Tombol: "Prec." / "Suiv." ("Témoignage précédent" / "Témoignage suivant") — tidak diklik.
- Kutipan:
  1. "Nos collaborations avec l'agence Forma Studio House ont toujours été d'une grande qualité…" — Waiseng Ma, "Swiss Life Asset Managers".
  2. "Un cabinet d'architectes jeune et dynamique : une de nos belles découvertes de 2023 !" — Rouzbeh Badi Arez, "Black Swan Real Estate".
  3. "Je suis très satisfait du travail effectué par l'agence Forma Studio House sur nos différents immeubles." — Anthony Godat, "BNP Paribas Real Estate Investment Management".

### 7.8 News homepage + /blog

- Homepage heading: "Notre actualité". Link: "Découvrez tous nos articles".
- 5 artikel homepage:
  1. "Forma Studio House Run Club aux Foulées de l'Immobilier" (ÉQUIPE, SEPTEMBRE 2026, ~ 1 MIN.)
  2. "Elevator Race by Theop Group" (SEPTEMBRE 2026, ~ 1 MIN.)
  3. "115 Cardinet : un projet de bureaux dans le quartier des Batignolles" (FÉVRIER 2026, ~ 2 MIN.)
  4. "187 Valmy : un projet de réhabilitation tertiaire au bord du canal Saint-Martin" (AVRIL 2026, ~ 2 MIN.)
  5. "Livraison du rooftop du 50 Haussmann à Paris" (MAI 2026, ~ 1 MIN., "1 500 m² (rooftop) & 2 700 m² (bureaux), avec vue à 360°.")
- /blog judul: "Actualités de l'agence : chantiers, livraisons, prix — Forma Studio House". H1: "Actualités de l'agence".
- Tombol filter: "Tous les posts", "Articles", "Chantier", "Interviews", "Projets", "Récompenses", "Équipe".
- Intro: "Une sélection d'articles, réflexions et sujets qui nourrissent notre approche de l'architecture…"
- Artikel unggulan: "115 Cardinet : un projet de bureaux dans le quartier des Batignolles" (FÉVRIER 2026, ~ 2 MIN.) dan "187 Valmy : un projet de réhabilitation tertiaire au bord du canal Saint-Martin" (AVRIL 2026, ~ 2 MIN.).
- "Lectures recommandées": "Classement du magazine d'a" (JANVIER 2026); "Donatien Dalous s'exprime dans Architecture Lab" (JUIN 2026); "Une canopée bioclimatique pour rafraîchir le projet Virtuose" (JUIN 2026, ~ 5 MIN.).
- "Toutes nos publications (12)" dengan 5 entri terlihat + tombol "Voir plus".
- Halaman artikel blog individual tidak dibuka — isinya tidak tercatat. Angka "3 900 m²" tercatat untuk 187 Valmy di observasi.

### 7.9 Footer (semua halaman standar)

- Heading: "CONTACT".
- Link: "Une idée, un projet ? Discutons-en ensemble !"
- "5 avenue de l'Opéra 75001 Paris", "hello@formastudiohouse.example", "+33 1 59 04 10 98".
- "NAVIGATION": Projets, Expertises, Studio, Équipe, Digital Lab, News, Contact.
- "RÉSEAUX SOCIAUX": Instagram, Linkedin.
- "NEWSLETTER": "Suivez les dernières actualités de l'agence en vous inscrivant à notre newsletter !" + textbox "E-mail" + tombol "S'inscrire" (tidak diisi). Pesan: "Merci pour votre inscription !" / "L'adresse e-mail n'est pas valide".
- "© 2026 Forma Studio House Architecture", link "Politique de confidentialité", "Mentions légales", "Français" / "English".

### 7.10 Studio (/studio)

- Judul: "Le studio : architectes et ingénieurs à Paris — Forma Studio House".
- H1: "Forma Studio House Architecture est une agence d'architecture et d'architecture d'intérieur à Paris, spécialisée dans…" (terpotong di tampilan aksesibilitas — tidak tercatat lengkap).
- Section: "À PROPOS".
- "NOTRE VISION" (8 item bernomor 01–08): "Respect de l'existant", "Sens du détail", "Approche sur mesure", "Valorisation du patrimoine", "Dialogue esthétique & technique", "Durabilité", "Approche collaborative", "Réemploi".
- Galeri foto kantor Opéra.
- "Une équipe de 33 personnes, réunie avenue de l'Opéra autour de trois pôles complémentaires." + link "Découvrir notre équipe".
- "Nos pôles d'expertise": Architecture, Architecture d'intérieur, Suivi de chantier.
- "Ils nous confient leurs immeubles" + daftar "Clients" diawali "AG2R La Mondiale, Alamo, Allianz, Asgard, Assembly, Atland, Black Swan, BNP, Colliers, DWS, Eiffage,…" (daftar lengkap tidak tercatat).
- "Récompenses": 2025 Virtuose — "Geste & Care d'Argent (Architecture et urbanisme)", "La Nuit de l'Immo : médaille d'argent (Meilleure opération immobilière)"; 2023 Saussure — "Geste d'Argent (Architecture, Urbanisme et Métier)", "S.ARCH Award (Best completed project - Commercial/public building)".
- "NOS BUREAUX — 5 avenue de l'Opéra, 75001 Paris", "Du lundi au vendredi, 9 h – 18 h".
- Dua elemen video di /studio ("Unable to play media." di browser observasi).

### 7.11 Équipe (/equipe)

- "L'équipe (32)" + founder Donatien Dalous = 33 orang.
- Nama anggota tim lain tidak tercatat (tidak dibuka/dibaca saat observasi).
- Section "Travailler avec nous": "Toujours à l'écoute de nouveaux talents, nous lisons chaque candidature avec attention, qu'un poste…" (terpotong — tidak tercatat lengkap) + link "Envoyez-nous votre portfolio (10 Mo max)" (mailto hello@formastudiohouse.example).
- Tidak ada daftar lowongan, judul pekerjaan, atau gaji.

### 7.12 Digital Lab (/digital-lab)

- Halaman gelap scroll-driven dengan section bernomor "(03) Architecture paramétrique" dan gambar gaya polaroid yang ter-pin (Sketchpad d'Ivan Sutherland, 1963; maquette menara 3D-printed; maquette 3D parametrik; axonometri BIM) yang bergeser saat scrolling.
- Ujung bawah /digital-lab di luar section "(03)" tidak tercatat (tidak ada footer standar dengan newsletter yang terlihat — apakah ada lebih jauh ke bawah tidak tercatat).
- Section bernomor (01) dan (02), jika ada, tidak tercatat.

### 7.13 Panel kontak slide-in (#contact)

- Dibuka lewat tombol header "Nous contacter" dan link "Contact" di footer; URL menjadi https://formastudiohouse.example
- Panel hitam di kanan, judul: "Une idée, un projet, une question ? Discutons-en ensemble !"
- "CONTACT — Agence hello@formastudiohouse.example", "Recrutement hello@formastudiohouse.example", "Téléphone +33 1 59 04 10 98".
- "ADRESSE — 5 avenue de l'Opéra, 75001 Paris", "Du lundi au vendredi, 9 h – 18 h".
- Peta gelap.
- TIDAK ada form kontak di panel ini — tidak ada field nama/email/pesan/kirim (hanya tombol tutup "×").

### 7.14 Cookie banner

- Muncul di homepage, /projets, /blog, /equipe, /digital-lab, /projet/49-champs-elysees, kiri bawah, sebagai dialog.
- Heading: "Ce site utilise des cookies."
- Teks: "Nous utilisons des cookies pour améliorer votre expérience et analyser notre trafic. Vous pouvez choisir d'accepter ou de refuser les cookies non essentiels."
- Tombol: "Tout accepter", "Refuser", "Préférences" — tidak diklik.
- TIDAK muncul di halaman 404 (/pricing, /about, /careers) yang memakai header disederhanakan.

### 7.15 Harga / mata uang

- TIDAK ADA harga, biaya, tarif, gaji, atau mata uang di halaman mana pun yang dibuka. Tidak ada simbol €, $, £, atau mata uang lain.
- TIDAK ada halaman pricing dan tidak ada matriks harga. /pricing = 404.
- Tidak ada nama plan, toggle bulanan/tahunan, free plan, atau trial.
- Tidak ada link "Pricing" di header/menu/footer.
- Angka non-uang yang tercatat: luas ("4 645 m²", "1 500 m² (rooftop) & 2 700 m² (bureaux)", "3 900 m²" untuk 187 Valmy), persentase ("− 50 %", "vue à 360°"), hitungan ("Une équipe de 33 personnes", "Toutes nos publications (12)", counter "01 — 03", "10 Mo max"), tahun ("2002 / 2026", "DATE 2027", award 2025/2023), jam ("9 h – 18 h"), waktu baca ("~ 1 MIN.", "~ 2 MIN.", "~ 5 MIN.").

## 8. KOMPONEN & INTERAKSI

- Loader: logo pucat "P:DA" di tengah latar beige/krem layar penuh saat memuat /studio, /expertises, /equipe (dan halaman lain); konten kemudian muncul. Durasi tidak tercatat.
- Hero carousel berputar otomatis (gambar + headline berubah tanpa klik).
- Carousel testimonial maju otomatis (counter "01 — 03" → "02 — 03" tanpa klik); tombol "Prec." / "Suiv." tidak diklik.
- Digital Lab scroll-driven: gambar polaroid ter-pin bergeser saat scroll.
- Panel kontak slide-in hitam di kanan (dibuka tombol "Nous contacter" / link "Contact"; ditutup tombol "×").
- Lapisan menu hamburger "Ouvrir le menu" (tombol tidak diklik; isi lapisan ada di markup halaman).
- Accordion metode 6 langkah di /expertises — semua tertutup, tidak diklik.
- Switch "Grille / Liste" + tombol "Filtres" di /projets (tidak diklik).
- Tombol filter blog + "Voir plus" (tidak diklik).
- Form newsletter footer: textbox "E-mail" + tombol "S'inscrire" (tidak diisi/dikirim); pesan "Merci pour votre inscription !" / "L'adresse e-mail n'est pas valide" tercatat sebagai teks.
- Cookie banner dengan tombol "Tout accepter", "Refuser", "Préférences" (tidak diklik).
- Elemen video ada tapi tidak diputar ("Unable to play media." [disabled], tanpa tombol play, kontrol, atau durasi).
- TIDAK ada marquee, counter animasi, kata berputar, atau efek kursor kustom.
- Efek scroll/hover, parallax, dan durasi persis tidak tercatat.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero carousel berputar otomatis (3 gambar proyek full-bleed + headline) | Otomatis saat load | Gambar hero dan headline berubah tanpa klik: "Construire là où la ville est déjà bâtie." → "Transformer les usages, garder l'identité." → "Réhabiliter plutôt que démolir." | tidak tercatat | V |
| 2 | Carousel testimonial maju otomatis (counter "01 — 03" → "02 — 03") | Otomatis saat load | Kutipan testimonial berganti tanpa klik; counter berubah dari "01 — 03" menjadi "02 — 03" | tidak tercatat | V |
| 3 | Digital Lab scroll-driven: gambar polaroid ter-pin bergeser saat scroll | Scroll | Gambar gaya polaroid (Sketchpad d'Ivan Sutherland, 1963; maquette menara 3D-printed; maquette 3D parametrik; axonometri BIM) bergeser saat halaman di-scroll, section "(03) Architecture paramétrique" | tidak tercatat | V |
| 4 | Loader / preloader: logo pucat "P:DA" di tengah latar beige/krem layar penuh | Load halaman | Screenshot pertama hanya menampilkan logo pucat "P:DA" di tengah latar beige/krem, tanpa konten lain; konten kemudian muncul (teramati di /studio, /expertises, /equipe) | 700ms var(--ease-out) cubic-bezier(.23,1,.32,1) (transition-duration-smooth, transisi opacity/visibility/transform overlay; durasi tampil logo tidak tercatat) | V |
| 5 | Elemen video ada tapi tidak diputar ("Unable to play media.") | Load halaman | Elemen video di hero homepage, kartu "68 Faubourg Saint-Honoré", kartu Cardinet dan Baume di /projets, dan dua elemen di /studio — semuanya "Unable to play media." [disabled], tanpa tombol play, kontrol, atau durasi | tidak tercatat | V |
| 6 | Cookie banner muncul kiri bawah | Load halaman | Dialog "Ce site utilise des cookies." dengan tombol "Tout accepter", "Refuser", "Préférences"; muncul di homepage, /projets, /blog, /equipe, /digital-lab, /projet/49-champs-elysees; tidak diklik | 250/350/500ms ease (--cc-modal-transition-duration .25s/.35s/.5s, cookie-consent) | V |
| 7 | Panel kontak slide-in hitam di kanan terbuka | Klik "Nous contacter" / link "Contact" | Panel hitam slide-in di kanan (URL menjadi /#contact) berjudul "Une idée, un projet, une question ? Discutons-en ensemble !"; ditutup tombol "×" | tidak tercatat | V |
| 8 | Lapisan menu fullscreen via tombol hamburger "Ouvrir le menu" | Klik "Ouvrir le menu" | Isi lapisan tercatat di markup halaman ("Agence / hello@formastudiohouse.example", "Recrutement / hello@formastudiohouse.example", "Téléphone / +33 1 59 04 10 98", "NAVIGATION", "Instagram", "Linkedin", "Français", "English"); tombol tidak diklik saat observasi | tidak tercatat | B |
| 9 | Tombol testimonial "Prec." / "Suiv." ("Témoignage précédent" / "Témoignage suivant") | Klik tombol | Tombol terlihat; tidak diklik saat observasi, perilaku pergantian manual tidak terverifikasi | tidak tercatat | B |
| 10 | Accordion metode 6 langkah di /expertises ("Analyser", "Explorer", "Collaborer", "Concevoir", "Construire", "Partager") | Klik accordion | Semua accordion tertutup; tidak diklik saat observasi, isi accordion tidak tercatat | tidak tercatat | B |
| 11 | Switch "Grille / Liste" dan tombol "Filtres" di /projets | Klik switch / tombol | Kontrol terlihat; tidak diklik saat observasi, perilaku pergantian tampilan dan filter tidak terverifikasi | tidak tercatat | B |
| 12 | Tombol filter blog ("Tous les posts", "Articles", "Chantier", "Interviews", "Projets", "Récompenses", "Équipe") dan "Voir plus" | Klik tombol | Tombol terlihat; tidak diklik saat observasi, hasil filter dan 7 publikasi sisanya tidak tercatat | tidak tercatat | B |
| 13 | Form newsletter footer (textbox "E-mail" + tombol "S'inscrire") | Isi dan kirim form | Form terlihat; tidak diisi/dikirim saat observasi, pesan "Merci pour votre inscription !" / "L'adresse e-mail n'est pas valide" hanya tercatat sebagai teks | tidak tercatat | B |
| 14 | Pemutaran video: autoplay, suara, durasi | Load halaman / klik play | Video tidak terlihat diputar; autoplay, suara, dan durasi tidak tercatat (tidak bisa diverifikasi dari tampilan live) | tidak tercatat | B |
| 15 | Efek hover dan scroll-reveal / parallax | Hover / scroll | Tidak diuji secara sistematis saat observasi | 150-350ms ease / cubic-bezier(.23,1,.32,1) (transition background-color/border-color/color .15s/.25s/.35s) | B |
| 16 | Interval rotasi hero/testimonial dan durasi loader | Otomatis / load halaman | Interval persis rotasi hero dan testimonial serta durasi loader tidak diukur saat observasi | tidak tercatat | B |
| 17 | Marquee / ticker | Otomatis / scroll | Tidak ada marquee atau ticker yang teramati | tidak tercatat | X |
| 18 | Counter animasi (angka menghitung naik / odometer) | Scroll / load halaman | Tidak ada counter animasi yang teramati (counter "01 — 03" adalah teks statis yang berganti lewat carousel) | tidak tercatat | X |
| 19 | Kata berputar di headline | Otomatis | Tidak ada kata berputar di headline yang teramati | tidak tercatat | X |
| 20 | Efek kursor kustom | Gerakan kursor | Tidak ada efek kursor kustom yang teramati | tidak tercatat | X |
| 21 | Toggle pricing / plan harga | Klik toggle | Tidak ada halaman pricing, matriks harga, nama plan, atau toggle di situs ini | tidak tercatat | X |
| 22 | Form kontak (field nama / email / pesan / kirim) | Buka panel kontak | Tidak ada form kontak di panel #contact — hanya tombol tutup "×"; tidak ada field nama, email, pesan, atau kirim | tidak tercatat | X |

Ringkasan §8A: Total: 22 gerakan. Terverifikasi (V): 7 gerakan. Belum teramati (B): 9 gerakan/elemen. Tidak ada di situs (X): 6 elemen.

## 9. ALUR

- **Jelajah situs:** header/footer → Homepage / Projets / Projet 49 Champs-Élysées / Studio / Expertises / Équipe / Digital Lab / Blog / 404.
- **Kontak:** klik "Nous contacter" (header) atau "Contact" (footer) → panel slide-in hitam di kanan terbuka (URL /#contact) → klik "×" menutup panel. TIDAK ada form yang diisi/dikirim.
- **Newsletter:** textbox "E-mail" + tombol "S'inscrire" di footer (tidak diisi/dikirim saat observasi; replika tidak mengirim ke mana pun).
- **Hero/testimonial:** carousel berputar otomatis tanpa klik; tombol "Prec." / "Suiv." tidak diklik.
- **404:** /pricing, /about, /careers → halaman "Page introuvable !" → link "Revenir à l'accueil" kembali ke homepage. /contact redirect ke homepage.

## 10. RESPONSIF

- Hanya desktop yang teramati (viewport 1919×998).
- Layout mobile/tablet tidak terverifikasi — tulis "tidak tercatat", jangan ditebak.
- Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build.

## 11. YANG TIDAK ADA

- TIDAK ada halaman pricing, matriks harga, nama plan, harga, mata uang, toggle bulanan/tahunan, free plan, atau trial.
- TIDAK ada halaman /about sendiri (404) dan TIDAK ada halaman /careers sendiri (404).
- TIDAK ada halaman /contact sendiri (redirect ke homepage).
- TIDAK ada form kontak (panel #contact tanpa field apa pun).
- TIDAK ada daftar lowongan, judul pekerjaan, atau gaji di /equipe.
- TIDAK ada cookie banner di halaman 404.
- TIDAK ada marquee, counter animasi, kata berputar, atau efek kursor kustom.
- TIDAK ada elemen video yang diputar (video ada tapi "Unable to play media.").
- TIDAK ada sign-in di situs ini.
- TIDAK ada halaman artikel blog individual yang dibuka; TIDAK ada 31 halaman proyek lain yang dibuka.

## 12. YANG BELUM PASTI

- Layout mobile/responsif (hanya desktop yang diamati).
- Versi Inggris (EN) dari halaman mana pun (tidak dibuka).
- Lapisan menu fullscreen yang dibuka lewat "Ouvrir le menu" (isinya ada di markup halaman tapi tombol tidak diklik).
- Isi accordion tertutup di /expertises ("Analyser", "Explorer", "Collaborer", "Concevoir", "Construire", "Partager").
- Perilaku kontrol "Filtres" dan "Grille / Liste" di /projets.
- Tombol "Voir plus" di /blog (hanya 5 dari 12 publikasi yang terlihat); halaman artikel blog individual.
- 31 halaman proyek tunggal lainnya selain 49 Champs-Élysées.
- Sign-up newsletter (form ada, tidak pernah dikirim) dan panel cookie "Préférences".
- Halaman apa pun di balik sign-in (tidak ditemukan — situs tidak punya sign-in yang terlihat).
- Pemutaran video, perilaku autoplay, dan durasi video; durasi preloader; interval rotasi hero/testimonial.
- Ujung bawah /digital-lab di luar section "(03) Architecture paramétrique" (tidak ada footer standar dengan newsletter yang terlihat di section yang dibaca — apakah ada lebih jauh ke bawah tidak tercatat).
- Halaman "Politique de confidentialité" / "Mentions légales" (tidak dibuka).
- H1 /studio terpotong di tampilan aksesibilitas ("…spécialisée dans…") — kalimat lengkap tidak tercatat.
- Daftar "Clients" lengkap di /studio (hanya awal daftar yang tercatat: "AG2R La Mondiale, Alamo, Allianz, Asgard, Assembly, Atland, Black Swan, BNP, Colliers, DWS, Eiffage,…").
- Nama anggota tim di /equipe selain founder Donatien Dalous (tidak tercatat).
- Teks lengkap section "Travailler avec nous" di /equipe (terpotong: "…qu'un poste…").
- Section bernomor (01) dan (02) di /digital-lab, jika ada (tidak tercatat).
- Durasi animasi apa pun (tidak ada yang diukur saat observasi).
