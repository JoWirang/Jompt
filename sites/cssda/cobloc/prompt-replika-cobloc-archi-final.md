# Prompt Final Replika 1:1 — Camille Laurent One

- **URL:** https://camillelaurentone.example → https://camillelaurentone.example
- **JENIS SITUS:** Studio arsitektur — company profile / portofolio (homepage satu viewport tetap, tanpa scroll)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-20-cssda (laporan-inspeksi-batch-20.md) + replika-cobloc-archi-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Camille Laurent One (https://camillelaurentone.example → https://camillelaurentone.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI. "Ingenieur" (tanpa aksen) dan "Assitante" disalin persis seperti di halaman tim.
3. JANGAN UBAH ANGKA. Angka dan jumlah disalin persis seperti di spesifikasi (21 proyek, tim 19 orang).
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie tambahan, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. TIDAK ADA hero headline — JANGAN tambahkan headline apa pun. TIDAK ADA menu atas konvensional — JANGAN tambahkan nav bar. TIDAK ADA seksi homepage lain di bawah hero — homepage adalah SATU viewport tetap yang tidak bisa di-scroll. JANGAN tambah halaman yang tujuannya tidak teramati (mis. Manifeste, ACCÈS CLIENT) — halaman kedua HANYA L'agence.
5. JANGAN TAMBAH HARGA ATAU TEKS. Semua teks halaman L'agence yang terpotong disalin persis sampai titik terpotongnya — JANGAN dilengkapi. Teks "Cha…" di heading tim dan fragmen-fragmen yang berakhir "…" disalin apa adanya.
6. JANGAN UBAH MODEL INTERAKSI. Homepage TIDAK BISA di-scroll — jangan jadikan halaman yang bisa di-scroll. Bentuk hero blur terdistorsi mengikuti gerakan mouse; pembacaan koordinat X/Y berubah mengikuti pointer. Intro blur tetap tampil (tidak hilang sendiri setelah 15 detik). Klik "PASSER L'INTRO" yang teramati membuka authwall LinkedIn — aksi skip intro yang dimaksud TIDAK teramati; jangan klaim tombol itu melewati intro. Filter kategori dan link "Manifeste", "ACCÈS CLIENT", "INSTAGRAM", "LINKEDIN" TIDAK diklik — perilakunya BELUM TERAMATI; jangan fungsikan seolah sudah teramati.
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini DUA halaman: homepage (satu viewport tetap) dan L'agence. Jangan jadikan satu halaman panjang; jangan tambah halaman lain.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer.
9. JANGAN UBAH BERAT FONT. Kalau aslinya kecil dan kapital, jangan dibuat besar dan tebal.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build.
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto asli sedetail mungkin (foto grup lebar ~20 orang berbaju gelap di luar ruangan; potret berdampingan kedua founder di depan rak buku kayu); kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang. JANGAN klaim teks tampil tajam — seluruh situs tampil dengan blur berat di screenshot; tidak ada teks tajam yang teramati pada titik mana pun.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Camille Laurent One

- **URL:** https://camillelaurentone.example → https://camillelaurentone.example
- **JENIS SITUS:** Studio arsitektur — company profile / portofolio (homepage satu viewport tetap, tanpa scroll)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-20-cssda (laporan-inspeksi-batch-20.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Camille Laurent One (Camille Laurent One Architecture — "Cabinet d'architecture")
- URL: https://camillelaurentone.example (redirect ke https://camillelaurentone.example)
- Judul tab: "Camille Laurent One | Cabinet d'architecture"
- Jenis situs: Studio arsitektur — company profile / portofolio
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Homepage: https://camillelaurentone.example — satu viewport tetap, tidak bisa di-scroll.
- Halaman kedua: L'agence — https://camillelaurentone.example (judul tab "L'agence - Camille Laurent One"), dibuka dari link "L'agence" di kanan atas homepage.
- Link "Manifeste" (kiri bawah homepage): tujuan tidak teramati — TIDAK diklik, jangan tebak URL-nya.
- "ACCÈS CLIENT" (strip bawah): tujuan tidak teramati — TIDAK diklik.
- Link "INSTAGRAM" dan "LINKEDIN" (strip bawah): URL tujuan tidak teramati — jangan tebak.
- Tidak ada halaman di balik login / paywall yang teramati.

## 3. PALET WARNA

- Latar: abu-abu hangat pucat (homepage dan halaman L'agence sama).
- Teks: hitam; teks kecil kapital untuk label dan filter.
- Fotografi proyek: blur lembut dalam hijau pucat, terakota, beige, dan biru (gambar hero kiri: gedung kampus modern pucat dengan pohon dan langit biru; gambar hero kanan: interior terakota dengan lengkung dan pintu).
- Intro: layar abu-abu pucat dengan bentuk abstrak blur besar di tengah (gumpalan hijau lembut, beige, terakota, dan abu-abu).
- Tidak ada kode warna yang dipublikasikan (described, no hex published).

## 4. TIPOGRAFI

- Huruf sans-serif polos bersih.
- Label dan filter: kecil dan kapital ("TOUT", "RÉSIDENCES", "CAMPUS", "SIÈGES SOCIAUX", "HÔTELLERIE", "COMMERCES", "ÉQUIPEMENTS", "RÉHABILITATION", "2018—2026 Camille Laurent One", "France — Bénin", "ACCÈS CLIENT", "INSTAGRAM", "LINKEDIN").
- Heading halaman agensi: lebih besar dari teks isi.
- Tidak ada nama font yang dipublikasikan.

## 5. LAYOUT UMUM

- Homepage adalah satu viewport tetap (tidak bisa di-scroll).
- Kiri atas: tanda Camille Laurent One melingkar kecil (link ke home).
- Tengah atas: filter kategori berbaris.
- Kanan atas: "L'agence".
- Kiri bawah: link "Manifeste".
- Tengah bawah: pembacaan koordinat mouse live ("X:960 / Y:499" saat pointer di tengah, "X:0 / Y:0" di kiri atas).
- Strip bawah: "2018—2026 Camille Laurent One", "France — Bénin", "ACCÈS CLIENT", "INSTAGRAM", "LINKEDIN".
- Hero: dua gambar proyek besar berdampingan dalam bentuk membulat lembut, sangat blur/terdistorsi.
- Panel cookie fixed kiri bawah di setiap halaman.
- Halaman L'agence: latar abu-abu pucat yang sama, teks hitam, satu kolom teks dengan foto grup lebar dan potret founder berdampingan.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://camillelaurentone.example)

1. Intro (layar abu-abu pucat + bentuk abstrak blur besar + tanda Camille Laurent One melingkar kecil + tombol "PASSER L'INTRO" kanan bawah)
2. Hero viewport (filter kategori tengah atas, "L'agence" kanan atas, dua gambar proyek blur berdampingan, pembacaan koordinat mouse tengah bawah, link "Manifeste" kiri bawah, strip bawah "2018—2026 Camille Laurent One" / "France — Bénin" / "ACCÈS CLIENT" / "INSTAGRAM" / "LINKEDIN")
3. Panel cookie (fixed kiri bawah, di setiap halaman)
4. TIDAK ADA seksi homepage lain di bawah — scroll ke bawah tidak berpengaruh, halaman tidak bisa di-scroll (temuan nyata, bukan scroll yang terlewat)

### L'agence (https://camillelaurentone.example)

1. Heading "L'agence" + link "FERMER"
2. Paragraf intro
3. Seksi "Notre histoire" ("2014 : création de l'agence", "2018 : ouverture des bureaux au Bénin")
4. Artikel "Équipe multidisciplinaire"
5. Artikel "Domaines d'intervention"
6. Artikel "Expertises"
7. Founders ("Clarisse Krause, cofondatrice de Camille Laurent One.", "Olayimika Faladé, cofondateur de Camille Laurent One.")
8. Heading tim ("l'agence réunit une équipe d'une vingtaine de collaborateurs, issus de six pays différents : France,", "Autant de regards croisés et partagés qui façonnent l'identité de Camille Laurent One.", "Agence à taille humaine, Camille Laurent One construit des relations fondées sur la confiance et l'échange. Chaqu…")
9. Daftar tim (19 orang)
10. Gambar (foto grup lebar + potret berdampingan kedua founder)
11. Panel cookie (fixed kiri bawah)

## 7. PER SECTION

### 7.1 Intro (load pertama dan load kedua — sama)

- Layar abu-abu pucat.
- Bentuk abstrak blur besar di tengah (gumpalan hijau lembut, beige, terakota, dan abu-abu).
- Tanda Camille Laurent One melingkar kecil.
- Tombol kanan bawah: "PASSER L'INTRO".
- Teks intro (dari teks halaman):
  - "Bonjour. Nous sommes Camille Laurent One Architecture. Nous façonnons une architecture qui puise dans l'existant pour inventer de nouveaux récits."
  - "Camille Laurent One Architecture. Cotonou Paris"
- Setelah 15 detik intro/blur MASIH ada (tidak hilang sendiri).
- Satu klik pada "PASSER L'INTRO" salah sasaran dan membuka authwall LinkedIn di tab baru (judul "Sign Up | LinkedIn"); tab itu ditutup tanpa sign-in. Aksi skip intro yang dimaksud TIDAK teramati.
- Pada load kedua (reload) intro blur yang sama kembali.

### 7.2 Header / nav (homepage)

- TIDAK ADA menu atas konvensional.
- Kiri atas: tanda Camille Laurent One melingkar kecil (link ke home).
- Tengah atas: filter kategori berbaris — "TOUT", "RÉSIDENCES", "CAMPUS", "SIÈGES SOCIAUX", "HÔTELLERIE", "COMMERCES", "ÉQUIPEMENTS", "RÉHABILITATION" (dengan kontrol filter).
- Kanan atas: "L'agence".
- Header bukan bar sticky biasa; seluruh homepage adalah satu viewport tetap.
- Kiri bawah: link "Manifeste".
- Perilaku klik filter kategori: BELUM TERAMATI (tidak diklik).
- Tujuan link "Manifeste": BELUM TERAMATI (tidak diklik).

### 7.3 Hero (homepage)

- TIDAK ADA hero headline.
- Seluruh viewport adalah hero: dua gambar proyek besar, sangat blur/terdistorsi, berdampingan dalam bentuk membulat lembut.
  - Kiri: gedung kampus modern pucat dengan pohon dan langit biru.
  - Kanan: interior terakota dengan lengkung dan pintu.
- Kedua gambar bergerak/terdistorsi mengikuti gerakan mouse.
- Pembacaan live di tengah bawah menampilkan koordinat mouse, mis. "X:960 / Y:499" saat pointer di tengah, "X:0 / Y:0" di kiri atas.
- Daftar proyek ada di halaman (21 proyek) tapi TIDAK ditampilkan sebagai daftar yang terbaca di layar; strip bawah yang terlihat menampilkan nama proyek dalam teks kecil yang blur. Daftar proyek (dari data halaman, berurutan):
  1. "01 — CAMPUS AGORA — Benin"
  2. "02 — VILLA SOLEIL — Cotonou, Bénin"
  3. "03 — VILLA ZOGBO — Cotonou, Bénin"
  4. "04 — RÉSIDENCE 02 — Cotonou, Bénin"
  5. "05 — RÉSIDENCE 03 — Cotonou, Bénin"
  6. "06 — RÉSIDENCE 04 — Cotonou, Bénin"
  7. "07 — VILLA HOUEYIHO — Cotonou, Bénin"
  8. "08 — RÉSIDENCE 05 — Cotonou, Bénin"
  9. "09 — RÉSIDENCE 06 — Cotonou, Bénin"
  10. "10 — LA MAISON D'ÉBÈNE — Bénin"
  11. "11 — LE PAVILLON — Cotonou, Bénin"
  12. "12 — SIÈGE SOCIAL CÔME — Cotonou, Bénin"
  13. "13 — L'ATELIER DES ARTISANS — Cotonou, Bénin"
  14. "14 — VILLA MARINA — Cotonou, Bénin"
  15. "15 — RÉSIDENCE 07 — Cotonou, Bénin"
  16. "16 — RÉSIDENCE 08 — Cotonou, Bénin"
  17. "17 — LE HANGAR — Cotonou, Bénin"
  18. "18 — SIÈGE SOCIAL NESS — Cotonou, Bénin"
  19. "19 — LE TERRIER — Cotonou, Bénin"
  20. "20 — RÉSIDENCE 09 — Cotonou, Bénin"
  21. "21 — RÉSIDENCE 10 — Cotonou, Bénin"
- Scroll ke bawah tidak berpengaruh — halaman tidak bisa di-scroll; tidak ada seksi homepage lain di bawah.
- Satu slot gambar homepage pada satu titik menampilkan garis luar kosong dengan X (gambar tidak ter-render di frame itu).

### 7.4 Footer / strip bawah (homepage)

- Strip bawah / area footer (kiri ke kanan): "2018—2026 Camille Laurent One", "France — Bénin", "ACCÈS CLIENT", "INSTAGRAM", "LINKEDIN".
- Kata "L'agence" dan "Manifeste" muncul di bawah pada tampilan pertama.
- Tujuan link "ACCÈS CLIENT", "INSTAGRAM", "LINKEDIN": BELUM TERAMATI (tidak diklik).

### 7.5 Panel cookie (semua halaman)

- Panel cookie fixed kiri bawah di setiap halaman, dibiarkan (tidak pernah diklik Accept/Refuse).
- Teks panel verbatim:
  > "CE SITE UTILISE DES COOKIES ET VOUS DONNE LE CONTRÔLE SUR CEUX QUE VOUS SOUHAITEZ ACTIVER"
- Tombol: "PARAMÈTRES", "TOUT REFUSER", "TOUT ACCEPTER", dan X penutup.
- Tidak ada popup atau age gate lain.

### 7.6 Halaman kedua — L'agence (https://camillelaurentone.example)

#### 7.6.1 Heading halaman

- Heading: "L'agence" dengan link "FERMER" (close) di sampingnya.
- Judul tab: "L'agence - Camille Laurent One".

#### 7.6.2 Paragraf intro

- Paragraf intro verbatim:
  > "Camille Laurent One façonne une architecture qui puise dans l'existant pour inventer de nouveaux récits. Ici, bâtir n'est pas simplement ériger, c'est composer avec ce qui est déjà là pour faire émerger l'inédit."

#### 7.6.3 "Notre histoire"

- Seksi: "Notre histoire".
- Sub-heading: "2014 : création de l'agence" — teks dimulai (terpotong di tampilan alat, jangan dilengkapi):
  > "Fondée en 2014 à Paris, Camille Laurent One est une agence d'architecture internationale et pluridisciplinaire né…"
- Sub-heading: "2018 : ouverture des bureaux au Bénin" — teks dimulai (terpotong di tampilan alat, jangan dilengkapi):
  > "En 2018, l'agence déménage ses bureaux à Cotonou, au Bénin, élargissant ainsi son terrain d'explorat…"

#### 7.6.4 Artikel "Équipe multidisciplinaire"

- Artikel "Équipe multidisciplinaire" — dimulai (terpotong di tampilan alat, jangan dilengkapi):
  - "Camille Laurent One s'entoure d'une équipe d'architectes, d'ingénieurs, de designers et de partenaires artisans e…"
  - "Chaque projet est un dialogue, un échange de regards et de techniques qui enrichissent le processus"
  - "En 2025, l'agence rassemble une vingtaine de collaborateurs, venus d'horizons culturels et géographi…"

#### 7.6.5 Artikel "Domaines d'intervention"

- Teks pembuka verbatim:
  > "Camille Laurent One intervient sur tous types de projets publics ou privés, de leur conception à leur exécution,"
- Daftar (8 item):
  - "résidentiels et quartiers mixtes"
  - "campus et sièges sociaux"
  - "commerces et loisirs"
  - "hôtellerie"
  - "grands équipements"
  - "maîtrise d'oeuvre d'exécution"
  - "bureaux"
  - "logements"

#### 7.6.6 Artikel "Expertises"

- Teks pembuka verbatim:
  > "Désireuse de garantir une approche globale et cohérente, Camille Laurent One réunit les compétences suivantes :"
- Daftar (8 item):
  - "Architecture"
  - "Programmation"
  - "Développement de projets"
  - "Recherche & Innovations"
  - "Création d'images et maquettes"
  - "BIM Management"
  - "Direction de travaux"
  - "Aménagement urbain"

#### 7.6.7 Founders

- Heading: "Clarisse Krause, cofondatrice de Camille Laurent One." — teks dimulai (semua terpotong di tampilan alat, jangan dilengkapi):
  - "Clarisse Krause façonne son parcours à travers une approche transversale, mêlant conception et exécu…"
  - "Diplômée de l'Ecole Nationale Supérieure d'Architecture Paris-Val de Seine et Habilitée à la Maîtris…"
  - "Son passage chez Giancarlo Mazzanti en Colombie est une étape clé : c'est là qu'émergent ses premièr…"
  - "De retour à Paris, elle intègre l'agence Hamonic+Masson & Associés, où elle affine son expertise dan…"
  - "En 2014, elle cofonde avec Olayimika Faladé l'agence Camille Laurent One, défendant une architecture contemporain…"
  - "Précise et engagée, Clarisse Krause aborde chaque projet comme une construction d'équilibres, où la…"
- Heading: "Olayimika Faladé, cofondateur de Camille Laurent One." — dimulai (terpotong di tampilan alat, jangan dilengkapi):
  - "Diplômé de l'École Nationale Supérieure d'Architecture Paris-Val de Seine, l'architecte franco-bénin…"
  - "En 2010, il fonde ZBIM Architecture à Paris, affirmant déjà une volonté de structurer une pratique q…"
  - "Convaincu que l'architecture est un levier d'innovation et de transformation sociale, il complète sa…"
  - "En 2014, il cofonde l'agence Camille Laurent One avec Clarisse Krause."
  - "Aujourd'hui, Olayimika Faladé insuffle à Camille Laurent One une dynamique tournée vers l'expérimentation et l'in…"
  - "Il conçoit chaque projet comme une équation à résoudre, où contraintes et intuitions se rencontrent"
  - "[PLURICULTURELLE]"

#### 7.6.8 Heading tim

- Heading (terpotong di tampilan alat, jangan dilengkapi):
  - "l'agence réunit une équipe d'une vingtaine de collaborateurs, issus de six pays différents : France,"
  - "Autant de regards croisés et partagés qui façonnent l'identité de Camille Laurent One."
  - "Agence à taille humaine, Camille Laurent One construit des relations fondées sur la confiance et l'échange. Chaqu…"

#### 7.6.9 Daftar tim (19 orang)

Daftar tim, nama — peran, verbatim termasuk typo seperti tampil:

1. "Regis Alèdji — Designer"
2. "Medoune Traoré — Architecte"
3. "Ginaud Chancoco — Architecte"
4. "Serge Oubda — Ingenieur direction des chantiers" (dieja "Ingenieur" tanpa aksen di halaman)
5. "Judicael Mounda — Architecte"
6. "Saad Gueye — Architecte"
7. "Lucia Inza — Architecte"
8. "All Glory Houenassou — Architecte"
9. "Davy Fregissekima — Architecte"
10. "Xavier Bikes — Architecte"
11. "Octavien Togbonou — Ingénieur génie civil"
12. "Darius Bome — Assistant architecte"
13. "Giscard Dosseh — Assistant architecte"
14. "Jean Ahoto — Ingénieur de suivi de chantier"
15. "Thierry Gnansounou — Ingénieur de suivi de chantier"
16. "Fidèle Johnson — Ingénieur de suivi de chantier"
17. "Jean-Mario Alafia Fanou — Comptable"
18. "Hardiesse Ahouangnivo — Assistance de direction"
19. "Océanie Houetohossou — Assitante" (dieja "Assitante" di halaman)

#### 7.6.10 Gambar halaman L'agence

- Foto grup lebar sekitar dua puluh orang berbaju gelap di luar ruangan.
- Potret berdampingan kedua founder di depan rak buku kayu (wanita berkacamata bergaun gelap di kiri; pria tersenyum berbaju gelap di kanan).
- CATATAN PENTING: seluruh situs tampil dengan blur berat di screenshot — semua teks dan foto di halaman agensi tampak blur/tidak fokus bahkan setelah menunggu 10+ detik, sementara teks halaman itu sendiri terbaca. TIDAK ADA teks tajam yang teramati di situs ini pada titik mana pun. Catat ini sebagai temuan observasi; jangan klaim teks tampil tajam.

## 8. KOMPONEN & INTERAKSI

- Bentuk hero blur terdistorsi dan bergeser mengikuti gerakan mouse — teramati.
- Pembacaan koordinat X/Y berubah mengikuti pointer — teramati.
- Intro blur tetap tampil setelah 15 detik (tidak hilang sendiri) — teramati sebagai keadaan.
- Blur berat di seluruh situs (teks + foto tampak tidak fokus di screenshot) — teramati sebagai keadaan render.
- Tombol "PASSER L'INTRO": klik yang dilakukan membuka authwall LinkedIn ("Sign Up | LinkedIn") — aksi skip intro yang dimaksud TIDAK teramati.
- Filter kategori (TOUT, RÉSIDENCES, CAMPUS, SIÈGES SOCIAUX, HÔTELLERIE, COMMERCES, ÉQUIPEMENTS, RÉHABILITATION): tidak diklik — perilakunya BELUM TERAMATI.
- Daftar 21 proyek: hanya ada di data halaman; tidak tampil sebagai daftar yang terbaca di layar — BELUM TERAMATI sebagai tampilan.
- Link "Manifeste", "ACCÈS CLIENT", "INSTAGRAM", "LINKEDIN": tidak diklik — tujuannya BELUM TERAMATI.
- Panel cookie: fixed kiri bawah, tidak pernah diklik Accept/Refuse.
- Satu slot gambar homepage pada satu titik menampilkan garis luar kosong dengan X (gambar tidak ter-render di frame itu).
- Tidak ada form, tidak ada login, tidak ada pembelian, tidak ada popup, tidak ada age gate.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Bentuk hero blur terdistorsi dan bergeser mengikuti gerakan mouse | Gerakan mouse — hero homepage | Terverifikasi | tidak tercatat |
| 2 | Pembacaan koordinat X/Y berubah mengikuti pointer ("X:960 / Y:499", "X:0 / Y:0") | Gerakan mouse — tengah bawah hero | Terverifikasi | tidak tercatat |
| 3 | Intro blur (bentuk abstrak blur besar) tetap tampil setelah 15 detik | Load — intro (keadaan teramati) | Terverifikasi | tidak tercatat |
| 4 | Blur berat di seluruh situs (teks + foto tampak tidak fokus di screenshot) | Render — seluruh situs (keadaan teramati) | Terverifikasi | tidak tercatat |
| 5 | Klik "PASSER L'INTRO" melewati intro | Klik — tombol intro (klik yang dilakukan membuka authwall LinkedIn; aksi skip intro tidak teramati) | BELUM TERAMATI | tidak tercatat |
| 6 | Filter kategori (TOUT, RÉSIDENCES, …) mengubah isi halaman | Klik — filter tengah atas (tidak diklik) | BELUM TERAMATI | tidak tercatat |
| 7 | Daftar 21 proyek tampil sebagai daftar yang terbaca di layar | Tampilan — hero (hanya di data halaman; tampil blur di layar) | BELUM TERAMATI | tidak tercatat |
| 8 | Link "Manifeste" membuka halaman Manifeste | Klik — kiri bawah homepage (tidak diklik) | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Buka https://camillelaurentone.example → redirect ke https://camillelaurentone.example → intro layar abu-abu pucat (bentuk abstrak blur besar + tanda Camille Laurent One melingkar kecil + tombol "PASSER L'INTRO" kanan bawah + teks "Bonjour. Nous sommes Camille Laurent One Architecture. Nous façonnons une architecture qui puise dans l'existant pour inventer de nouveaux récits." dan "Camille Laurent One Architecture. Cotonou Paris") → intro/blur MASIH ada setelah 15 detik → hero viewport tetap (filter kategori, "L'agence", dua gambar proyek blur berdampingan, pembacaan koordinat mouse, "Manifeste", strip bawah) → gerakan mouse mendistorsi bentuk hero + mengubah pembacaan X/Y.
2. Klik "PASSER L'INTRO" (seperti yang dilakukan saat observasi): membuka authwall LinkedIn di tab baru ("Sign Up | LinkedIn") — tab ditutup tanpa sign-in. Aksi skip intro yang dimaksud TIDAK teramati.
3. Klik "L'agence" → halaman L'agence ("L'agence" + "FERMER" → intro → "Notre histoire" → "Équipe multidisciplinaire" → "Domaines d'intervention" → "Expertises" → founders → heading tim → daftar tim 19 orang → gambar grup + potret founder).
4. Panel cookie fixed kiri bawah di setiap halaman — tidak pernah diklik.
5. Scroll ke bawah: tidak berpengaruh — halaman tidak bisa di-scroll.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA hero headline.
- TIDAK ADA menu atas konvensional.
- TIDAK ADA scroll — homepage satu viewport tetap, tidak ada seksi homepage lain di bawah.
- TIDAK ADA daftar proyek yang terbaca di layar (21 proyek hanya di data halaman).
- TIDAK ADA harga, tidak ada form, tidak ada login, tidak ada tombol beli.
- TIDAK ADA popup atau age gate.
- TIDAK ADA teks tajam yang teramati di situs ini pada titik mana pun (seluruh situs tampil blur berat di screenshot).

## 12. YANG BELUM PASTI

- Semua paragraf halaman L'agence terpotong di tampilan alat — jangan dilengkapi (awalannya disalin persis seperti di laporan).
- Semua nama proyek homepage blur di screenshot dan tidak terbaca secara visual (nama-nama di §7.3 berasal dari data halaman).
- Perilaku klik filter kategori: BELUM TERAMATI.
- Tujuan link "Manifeste", "ACCÈS CLIENT", "INSTAGRAM", "LINKEDIN": BELUM TERAMATI.
- Aksi skip intro tombol "PASSER L'INTRO": BELUM TERAMATI (klik yang dilakukan membuka authwall LinkedIn).
- Satu slot gambar homepage menampilkan garis luar kosong dengan X pada satu frame — penyebab tidak tercatat.
- Apakah blur berat di seluruh situs adalah efek desain atau artefak render: tidak dapat dipastikan dari laporan — teks halaman itu sendiri terbaca, sementara screenshot tampak blur.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://camillelaurentone.example — dicek terminal 27 Nov 2026, homepage 161.853 byte, CSS 2 file, total 157.513 karakter (WordPress: `themes/solanum/public/build/frontend/css/app.2287ff9cd7f87baced61.css` + `tarteaucitron.css` — tarteaucitron = banner cookie, teksnya hanya dicatat, tidak direplika).
- Font: "Funnel Sans", "DM Mono", "Ivory LL".
- Warna token: tidak ada token `--ds-...`; hex tersering: #fff (100×), #000 (82×), #a6a6a5, #333, #fbd600 (11×, kuning).
- Elemen utama: tidak ada inline `style="...transition..."`; H1 class `loader__message`; tidak ada `max-w-[...]` / grid-cols.
- Durasi & easing: `animation: project-tooltip-pop 280ms` (tooltip proyek — bukan baris §8A); `spin 1s`; @keyframes: checkmark, project-tooltip-pop, spin. Easing tersering `cubic-bezier(0.22, 0.61, 0.36, 1)` (11×), `cubic-bezier(0.19, 1, 0.22, 1)` (9×), `cubic-bezier(0.9, 0.08, 0.1, 0.89)` (6×). Nilai transition lain generik, tidak terpasang jelas pada bentuk hero blur, koordinat X/Y, atau intro blur.
- Layout & mobile: breakpoint min-width 768 px; radius 5px (7×), 4px (5×), 7px (3×); font-size tersering 12px/14px/1.5rem.
- Yang BELUM TERAMATI: durasi gerak bentuk hero mengikuti mouse, perubahan koordinat X/Y, dan intro blur (semuanya JS/WebGL tanpa durasi di CSS).
