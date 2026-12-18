# Prompt Replika 1:1 — Aurelia Lab Collective (aurelialabcollective.example)

Replika situs Aurelia Lab Collective (gabungan No. 375) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Aurelia Lab Collective (aurelialabcollective.example)

- Nomor gabungan: 375 (DPS-500 #175)
- Sumber: Godly
- Jenis: Musik (komposer / direktur artistik). Portofolio musik, satu halaman panjang.
- URL: https://aurelialabcollective.example
- Diobservasi live: 27 November 2026 (Environment 1, batch 35). Homepage dimuat 2× (load awal + navigasi ulang ke URL yang sama), di-scroll penuh atas-bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (INFOS — anchor ke bagian bawah halaman yang sama).
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Aurelia Lab Collective
- Deskripsi: portofolio musik satu halaman scroll yang sangat panjang, tanpa header atau footer terpisah.
- Bahasa tampilan: Prancis / Inggris.

## 2. Peta Situs

- Homepage: https://aurelialabcollective.example
- Halaman kedua yang dibuka: INFOS — https://aurelialabcollective.example (URL yang sama; "INFOS" adalah anchor ke bagian bawah halaman yang sama, bukan URL terpisah).
- Navigasi sticky: "B.O." / "HABILLAGES" / "DISQUES" / "PUBS" / "CONCERTS" / "INFOS" (tautan anchor ke bagian-bagian halaman panjang yang sama).

## 3. Header & Navigasi

- Atas halaman: "Aurelia Lab Collective" raksasa (huruf terakhirnya keluar dari tepi kanan), lalu baris navigasi sticky "B.O. HABILLAGES DISQUES PUBS CONCERTS INFOS".
- Judul, verbatim: "Aurelia Lab Collective Compositeur / Directeur artistique".
- Nav sticky tetap menempel di atas saat scrolling.
- Hover (B.O. dan INFOS, masing-masing 2x): tidak ada gerakan; INFOS berubah menjadi abu-abu muda saat hover — hanya perubahan warna instan, yang tidak dihitung sebagai animasi.
- Mengklik INFOS melompat seketika ke bagian INFOS bawah — lompatan anchor, bukan slide.

## 4. Hero

- Tidak ada hero terpisah; bagian atas adalah judul raksasa "Aurelia Lab Collective" + nav sticky, lalu lima baris teks berulang yang sangat besar (lihat §5).

## 5. Bagian Homepage

- Lima baris teks berulang yang sangat besar, diulang sampai ke tepi layar, verbatim:
  - "B.O. BARDOT B.O. BARDOT B.O. BARDOT B.O. BARDOT B.O. BARDOT B.O. BARDOT B.O. BARDOT B.O. BARDOT"
  - "PLAY PLAYLIST PLAY PLAYLIST PLAY PLAYLIST PLAY PLAYLIST PLAY PLAYLIST PLAY PLAYLIST PLAY PLAYLIST PL" [huruf "PL" terakhir terpotong di tepi kanan, sesuai yang tampil]
  - "B.O. PORTRAIT DE LA JEUNE FILLE EN FEU B.O. PORTRAIT DE LA JEUNE FILLE EN FEU B.O. PORTRAIT DE LA JEUNE FILLE EN FEU B.O. PORTRAIT DE LA JEUNE FILLE EN FEU B.O. PORTRAIT DE LA JEUNE FILLE EN FE" [terpotong, sesuai yang tampil]
  - "HABILLAGES AFFAIRES SENSIBLES HABILLAGES AFFAIRES SENSIBLES HABILLAGES AFFAIRES SENSIBLES HABILLAGES" [terpotong, sesuai yang tampil]
  - "DISQUES SHIN SEKAI DISQUES SHIN SEKAI DISQUES SHIN SEKAI DISQUES SHIN SEKAI DISQUES SHIN SEKAI DISQU" [terpotong, sesuai yang tampil]
- Kelima baris teks berulang TIDAK bergerak: ditunggu 5 detik dan tangkapan layar sebelum dan sesudahnya identik (teks terpotong yang sama di tepi kanan: "B.O. BARD", "PLAYI", "PORTRAIT I", "HABILI", "SH"). Baris-baris itu adalah teks berulang yang statis, bukan marquee yang otomatis bergeser di browser ini — dibangun sebagai teks berulang STATIS, JANGAN sebagai marquee berjalan.
- Daftar track (dengan durasi), verbatim:
  - "PANDA (HIBOU OST) 0:38"
  - "DOINA (VAMPIRES OST) 1:42"
  - "PARA ONE: SHIN SEKAI 5:16"
  - "M.E.P. 2:02"
  - "LIENA 0:56"
  - "PORTRAIT DE LA JEUNE FILLE EN FEU 3:03"
  - "FIRE 3:25"
  - "PAK 2:10"
  - "DÉFERLANTE (BOMBING WAR OST) 2:09"
  - "CAL ARTS (ONE ANOTHER OST) 0:51"
- Grid poster besar (Habillages) — caption poster (terlihat dalam tampilan yang tertangkap): "VAMPIRES (BARDOT)", "LE MONDE SOUS LES BOMBES (BOMBING WAR)", "PÉPÉ LE MORSE", "LE RIRE DE MA MÈRE", "LES FÊTARDS", "LA TRAHISON", "RÉPARER LES VIVANTS", "LA VIE DEVANT ELLES", "LA FINE ÉQUIPE", "L'ÉCUME DES JOURS", "BARDOT" — dengan entri "2024 INFINITE", "2021 AFFAIRES SENSIBLES 2021", "2021 PUNCHLINE", "2019 ON VA DÉGUSTER", "2016 COUPE DU MONDE DE RUGBY", "2016 ETAT D'ESPRITS", "2016 INFOSPORT+", "2016 LE JOURNAL DE LA CULTURE", "2014 AFFAIRES SENSIBLES", "2014 DES OREILLES PLEIN LES YEUX", "2012 LE GRAND LARGE", "2011 NOËL 2011", "2009 L'INSTANT T", "2008 ARTS ET CULTURES", "2008 HISTOIRE", "2006 TV5 MONDE".
- Daftar tahun: "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015", "2014", "2012", "2011", "2010", "2009", "2008", "2007".
- Daftar Disques (lihat §6).
- Daftar Concerts berdasarkan tahun (lihat §6).
- Di bawah bagian INFOS: "BIOGRAPHIE", "CONTACT", "RÉSEAUX SOCIAUX", "CRÉDITS", masing-masing dengan "+" di kanan (lihat §10).

## 6. Disques & Concerts

- Daftar Disques, verbatim:
  - "2025 FOCAL"
  - "2022 LE GÉANT"
  - "2018 CANTATRICE"
  - "2018 SOUL BOSSA NOVA"
  - "2018 THE QUEST"
  - "2017 L'ENNUI"
  - "2016 BOXE"
  - "2016 THE CHASE"
  - "2014 LUMIÈRES D'EAU"
  - "2013 BLOSSOM"
  - "2013 ERIC-EMMANUEL SCHMITT"
  - "2013 LA VOIX EST LIBRE"
  - "2010 DÉCLARATION"
  - "2009 YUNNAN"
  - "2008 GAME"
  - "2005 GLOBE"

- Daftar Concerts, berdasarkan tahun (verbatim, ejaan dipertahankan):

**2023**

- "04/02: Bibi Tanga & the Selenites: Le Rack'Am - Bretigny sur orge"
- "09/02: Bibi Tanga & the Selenites: Makeda - Marseille"
- "09/02: Bibi Tanga & the Selenites: Run Ar Puns - Chateaulun"
- "15/04: Bibi Tanga & the Selenites: Sub - Vitry"
- "20/05: Bibi Tanga & the Selenites: Pelpass festival - Strasbourg"
- "28/05: Bibi Tanga & the Selenites: Pink Paradise - Toulouse"
- "16/06: Bibi Tanga & the Selenites: Inglorious Festival - Verdun"
- "19/07: Bibi Tanga & the Selenites: Trefpunt - Ghent"
- "05/08: Bibi Tanga & the Selenites: Inglorious Festival - Verdun"
- "10/08: Bibi Tanga & the Selenites: La Tempora - Sainte Valière"
- "19/10: Malik Djoudi Ensemble: Théâtre National Chaillot - Paris"
- "20/10: Malik Djoudi Ensemble: Théâtre National Chaillot - Paris"
- "21/10: Malik Djoudi Ensemble: Théâtre National Chaillot - Paris"
- "16/11: Malik Djoudi Ensemble: La bouche d'air - Nantes"
- "17/11: Bibi Tanga & the Selenites: La Presqu'ile - Annonay"
- "25/11: Bibi Tanga & the Selenites: Le Sonambule - Gignac"
- "Malik Djoudi Ensemble"

**2022**

- "18/02: “Oiseaux de nuit” Aurelia Lab Collective Simonini- Orchestre Euphonia: St Christophe de Javel - Paris"
- "19/02: “Oiseaux de nuit” Aurelia Lab Collective Simonini- Orchestre Euphonia: Auditorium J-P Miquel – Vincennes"
- "20/02: “Oiseaux de nuit” Aurelia Lab Collective Simonini- Orchestre Euphonia: Auditorium J-P Miquel – Vincennes"
- "02/03: Léonie Pernet / Le cirque de Consolation: Culturebox - Saint Denis"
- "18/03: Bibi Tanga & the Selenites: La petite halle - Paris"
- "25/03: Léonie Pernet: Le Trianon - Paris"
- "07/04: UNIK - Live à FIP w/ Emel Mathlouthi, Léonie Pernet & Alain Chamfort: Radio France - Paris"
- "10/04: Erol Josué: Radio Nova - Paris"
- "22/04: Les clés d'Euphonia Sibelius / Brahms: Auditorium J-P Miquel – Vincennes"
- "23/04: Les clés d'Euphonia Sibelius / Brahms: Auditorium J-P Miquel – Vincennes"
- "24/04: Les clés d'Euphonia Sibelius / Brahms: St Christophe de Javel - Paris"
- "01/06: Léonie Pernet - Live France Inter: Le Bataclan - Paris"
- "17/09: Bibi Tanga & the Selenites: L'Usine à Chapeaux - Rambouillet"
- "22/09: Bibi Tanga & the Selenites: La petite halle - Paris"
- "23/09: Bibi Tanga & the Selenites: La petite halle - Paris"
- "29/09: Bibi Tanga & the Selenites: Tribu festival - Dijon"
- "21/10: Bibi Tanga & the Selenites: Théâtre du Sillon - Lannion"
- "05/11: Bibi Tanga & the Selenites: Le Jam - Montpellier"
- "05/11: Bibi Tanga & the Selenites: Le Pédiluve - Chatenay Malabry"
- "26/11: Bibi Tanga & the Selenites: Opéra Underground - Lyon"
- "“Oiseaux de nuit” @ Auditorium J-P Miquel – Vincennes"

**2021**

- "26/01 UssaR: KMA Sessions - Paris"
- "04/03Léonie Pernet: Echoes - Saint Denis" [tanpa spasi setelah tanggal, sesuai yang tampil]
- "18/08: Bibi Tanga & the Selenites: Festival Antirouille - Creteil"
- "24/09: Bibi Tanga & the Selenites: Festival Le bruit du papier - Salat"
- "27/11 Les clés d'Euphonia: Centre culturel Georges Pompidou – Vincennes"
- "28/11 Les clés d'Euphonia: Centre culturel Georges Pompidou – Vincennes"
- "Léonie Pernet @ Echoes"

**2019**

- "15/01 Bibi Tanga & the Selenites: Nublu - New York"
- "17/01 Bibi Tanga & the Selenites: L'astral - Montreal"
- "31/01 Bibi Tanga & the Selenites:: Festival Tropical LAB @ La cigale - Paris" [titik dua ganda, sesuai yang tampil]
- "01/02 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "02/02 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "03/02 Les clés d'Euphonia: Eglise Saint Justin - Levallois Perret"
- "09/02 Bibi Tanga & the Selenites: La petite halle - Paris"
- "25/02 Le Professeur Inlassable: Maison de la radio - Paris"
- "09/03 Bibi Tanga & the Selenites: La petite halle - Paris"
- "20/04 Bibi Tanga & the Selenites: La petite halle - Paris"
- "20/06Léonie Pernet: 36H Saint Eustache - Paris" [tanpa spasi, sesuai yang tampil]
- "29/06 Bibi Tanga & the Selenites: La petite halle - Paris"
- "06/07 Bibi Tanga & the Selenites: Crussol festival - Crussol"
- "20/07 Bibi Tanga & the Selenites: Festival “Terre de couleur” - Pailhes"
- "Bibi Tanga & the Selenites @ La Cigale"

**2018**

- "02/02 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "03/02 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "23/03 Les clés d'Euphonia: Eglise Saint Christophe de Javel - Paris"
- "24/03 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "25/03 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "30/05 La poesie B: La Marbrerie - Montreuil"
- "09/06 Bibi Tanga & the Selenites: Les pieds dans la vase - Kervignac"
- "29/06 Bibi Tanga & the Selenites: Canal + Fete de la Zik - Boulogne"
- "07/07 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "08/07 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "30/08 Bibi Tanga & the Selenites: After Jazz à la Villette - Paris"
- "02/11 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "03/11 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "04/11 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "17/12 Bibi Tanga & the Selenites: Gala Maisha Africa @ Pavillon Gabriel - Paris"
- "La Poésie B @ La Marbrerie"

**2017**

- "03/11 Erol Josué Quintet: Théâtre Senghor – Bruxelles"
- "02/09 Adrien Soleiman: Ouvre la Voix – Saint Brice"
- "25/06 Adrien Soleiman: Vie Sauvage – Bourg"
- "03/06 Fred Maurin / Euphonia: Auditorium J-P Miquel – Vincennes"
- "02/06 Fred Maurin / Euphonia: Auditorium J-P Miquel – Vincennes"
- "02/04 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "01/04 Les clés d'Euphonia: Auditorium J-P Miquel – Vincennes"
- "31/03 Les clés d'Euphonia: Visages du Monde – Cergy"
- "18/03 Adrien Soleiman: Petit Palais – Paris"
- "Erol Josué Quintet @ Bruxelles"

**2016**

- "11/12 Oya Kephale: Eglise Saint Michel -Paris"
- "10/12 Oya Kephale: Eglise Saint Michel -Paris"
- "09/12 Oya Kephale: Eglise Saint Michel -Paris"
- "22/10 Cuarteto Escotilla: Médiathèque – Montrouge"
- "24/04 Cuarteto Escotilla: Théâtre Imperial – Compiegne"
- "21/04 Cuarteto Escotilla: Maison de l'Argentine – Paris"
- "24/03 Stéphane Tsapis: Studio de l'ermitage – Paris"
- "10/01 Djurdjura: Scène du mail – Soissons"
- "Cuarteto Escotilla @ Médiathèque – Montrouge"

**2015**

- "10/12 Ces années la: La Gaité Montparnasse – Paris"
- "20/09 Erol Josué Quintet: La belleviloise – Paris"
- "19/09 Erol Josué Quintet: Nuit de la poésie – Utrecht"
- "17/08 Houria Aïchi: Casif – Alger"
- "16/08 Houria Aïchi: Zenith – Constantine"
- "15/08 Houria Aïchi: Festival Djemila – Setif"
- "04/08 Djurdjura: Chenoua – Tipaza"
- "03/08 Djurdjura: Festival – Tizi Ouzou"
- "02/08 Djurdjura: Casif – Alger"
- "01/08 Djurdjura: Zenith – Constantine"
- "31/08 Djurdjura: Festival de Timgad – Batna"
- "30/06 Aurelia Lab Collective S & le Professeur Inlassable: FGO – Paris"
- "10/06 Erol Josué Quintet: Zephyr – Cayenne"
- "10/05 Aurelia Lab Collective S & le Professeur Inlassable: Scène Nationale – Dieppe"
- "05/04 Pierre Kwenders: Chorus – La defense"
- "14/02 LD & TS: Théâtre – Denain"
- "31/01 Erol Josué Quintet: L'arhipel – Point-à-pitre"
- "30/01 Erol Josué Quintet: Parc de la canne à sucre – Port au prince"
- "17/01 Le Professeur Inlassable: Auditorium du Louvre – Paris"
- "Pierre Kwenders @ Chorus"

**2014**

- "28/11 LD & TS: L'Ancienne Belgique – Bruxelles"
- "27/11 Ces années la: La Gaité Montparnasse – Paris"
- "26/11 Hocketting: Auditorium CRR 93 – Aubervilliers"
- "21/11 LD & TS: Megacité – Amiens"
- "03/11 Aurelia Lab Collective S & le Professeur Inlassable: La Boule Noire – Paris"
- "23/10 Aurelia Lab Collective S & le Professeur Inlassable: L'International – Paris"
- "27/09 La Poesie B: La Dynamo – Pantin"
- "21/08 Aurelia Lab Collective S & le Professeur Inlassable: Maison de la Radio"
- "27/06 LD & TS: La cigale – Paris"
- "23/05 Emel Mathlouthi: La Baleine – Onet le chateau"
- "15/05 LD&TS: Le Splendid – Lilles"
- "12/05 Ces années la: rueil malmaison"
- "11/05 Erol Josué Quintet: Musée du quai branly – Paris"
- "10/05 Erol Josué Quintet: Printemps des nefs – Nantes"
- "02/05 Emel Mathlouthi: Show – Shangai"
- "01/05 Emel Mathlouthi: Show – Shangai"
- "18/04 Emel Mathlouthi: Théâtre – Bourg en bresse"
- "08/04 Emel Mathlouthi: Is Sanaat – Istanbul"
- "04/04 Emel Mathlouthi: Espace – Chanac"
- "30/03 Emel Mathlouthi: Chorus des Hauts de Seine – Nanterre"
- "16/03 Emel Mathlouthi: Womad – New Plymouth"
- "15/03 Emel Mathlouthi: Womad – New Plymouth"
- "09/03 Emel Mathlouthi: Womad – Adelaïde"
- "08/03 Emel Mathlouthi: Womad – Adelaïde"
- "31/01 Ces années la: Théâtre – Le Puy-en-Velai"
- "La Poesie B @ La Dynamo"

**2013**

- "16/12 Ces années la: La Gaité Montparnasse – Paris"
- "14/12 Emel Mathlouthi: The Garden Mehboob Studio – Mumbai"
- "21/11 Emel Mathlouthi invite Bachar Mar Khalife: Bouffes du nord – Paris"
- "15/11 Emel Mathlouthi: Cabaret Sauvage – Paris"
- "09/08 Emel Mathlouthi: Festival du chant marin – Paimpol"
- "03/08 Emel Mathlouthi: Festival – Munich"
- "18/06 Emel Mathlouthi: Theâtre – Quito"
- "14/06 Emel Mathlouthi: Francofolies – Montreal"
- "08/06 Bibi Tanga & the Selenites: Le Sub – Vitry"
- "01/06 Ces années la: La Gaité Montparnasse – Paris"
- "25/05 Ces années la: La Gaité Montparnasse – Paris"
- "18/05 Ces années la: La Gaité Montparnasse – Paris"
- "13/04 Erol Josué «Le bal des esprits»: Détour de Babel – Grenoble"
- "10/04 Erol Josué Quintet: Maison de la Radio – Paris"
- "30/03 Ces années la: La Gaité Montparnasse – Paris"
- "29/03 Bibi Tanga & the Selenites: Meuh Festival – La Clusaz"
- "23/02 Bibi Tanga & the Selenites: FGO – Paris"
- "19/01 Bibi Tanga & the Selenites: Espace Felix Martin – Saint Raphael"
- "12/01 Ces années la: Hotel Opera – Paris"
- "Emel Mathlouthi @ Festival des chants marins"

**2012**

- "30/12 Ces années la: La Gaité Montparnasse – Paris"
- "15/12 Erol Josué Quintet: Scène National le Quartz – Brest"
- "08/12 Erol Josué Quintet: Africolor@MC93 – Bobigny"
- "25/11 Aurelia Lab Collective S: Divan du Monde – Paris"
- "23/11 Bibi Tanga & the Selenites: Nomad – Marseille"
- "16/11 Erol Josué Quintet: Les arcades – Fache-Thumesnil"
- "10/11 Erol Josué Quintet: Royaume – Fonds Saint Jacques"
- "08/11 Erol Josué Quintet: Centre Sonis – Pointe-à-Pitre"
- "17/10 Bibi Tanga & the Selenites: Villes des Musiques du monde"
- "11/10 Bibi Tanga & the Selenites: Nuit Européenne – Oberhausbergen"
- "06/10 Bibi Tanga & the Selenites: Deux pieces cuisine – Blanc Mesnil"
- "29/09 Bibi Tanga & the Selenites: Tribu Festival – Dijon"
- "28/09 Bibi Tanga & the Selenites: Salle Daniel Fery – Nanterre"
- "01/09 Bibi Tanga & the Selenites: Plein les feuilles – Auch"
- "25/08 Bibi Tanga & the Selenites: Puget Live Festival – Puget"
- "10/08 Bibi Tanga & the Selenites: A voix haute – Bagneres de Bigore"
- "28/07 Bibi Tanga & the Selenites: Grand performances – LA"
- "23/07 Bibi Tanga & the Selenites: Shrine – NY"
- "22/07 Bibi Tanga & the Selenites: Central park summer stage – NY"
- "06/07 Bibi Tanga & the Selenites: Festival Café Terrasse – Bagneux"
- "30/06 Aurelia Lab Collective S: Concours National de Jazz - La Défense"
- "26/06 Marc-Michel Le Bévillon: Festival Touches de Jazz – Beynes"
- "13/06 Bibi Tanga & the Selenites: La Bellevilloise – Paris"
- "08/06 Bibi Tanga & the Selenites: Boat de funk- Marseille"
- "01/06 Bibi Tanga & the Selenites: Festival des 4 vents – Puplinge"
- "26/05 Bibi Tanga & the Selenites: Festival Madisound – Sainte Marie"
- "12/05 Bibi Tanga & the Selenites: Angelo Mai – Rome"
- "11/05 Bibi Tanga & the Selenites: Club Biko – Milan"
- "02/05 Bibi Tanga & the Selenites: Maison de la Radio – Paris"
- "17/03 Bibi Tanga & the Selenites: Le jam – Montpellier"
- "07/03 Aurelia Lab Collective S: L'alimentation générale – Paris"
- "02/03 Bibi Tanga & the Selenites: Paul B – Massy"
- "11/02 Bibi Tanga & the Selenites: Saklikent – Ankara"
- "10/02 Bibi Tanga & the Selenites: Ghetto – Istanbul"
- "Bibi Tanga & the Selenites @ Los Angeles"

**2011**

- "28/10 Bibi Tanga & the Selenites: Jornadas Africa – Pamplona"
- "25/09 Bibi Tanga & the Selenites: La Rotonde – Paris"
- "17/08 Bibi Tanga & the Selenites: Scène Ella Fitzgerald – Genève"
- "16/07 Bibi Tanga & the Selenites: Mas des Escaravatiers – Puget"
- "21/05 Bibi Tanga & the Selenites: EMB – Sannois"
- "18/05 Bibi Tanga & the Selenites: Alliance Française – Pointe Noire"
- "14/05 Bibi Tanga & the Selenites: Alliance Française – Libreville"
- "11/05 Bibi Tanga & the Selenites: Alliance Française – Njamena"
- "07/05 Bibi Tanga & the Selenites: Alliance Française – Dakar"
- "03/05 Bibi Tanga & the Selenites: Alliance Française – Tanannarive"
- "29/04 Bibi Tanga & the Selenites: Hifa Festival – Harare"
- "27/04 Bibi Tanga & the Selenites: Alliance Française – Bulawayo"
- "23/04 Bibi Tanga & the Selenites: Alliance Française – Djibouti"
- "20/04 Bibi Tanga & the Selenites: Alliance Française – Malabo"
- "16/04 Bibi Tanga & the Selenites: Alliance Française – Accra"
- "13/04 Bibi Tanga & the Selenites: Alliance Française – Yaoundé"
- "09/04 Bibi Tanga & the Selenites: Alliance Française – Douala"
- "07/04 Bibi Tanga & the Selenites: Alliance Française – Bangui"
- "05/04 Bibi Tanga & the Selenites: Alliance Française – Bangui"
- "02/04 Bibi Tanga & the Selenites: Alliance Française – Blantyre"
- "26/03 Bibi Tanga & the Selenites: New Morning – Paris"
- "05/03 Bibi Tanga & the Selenites: File 7 – Magny le hongre"
- "04/03 Bibi Tanga & the Selenites: Sodrä Teatern- Stockholm"
- "18/02 Bibi Tanga & the Selenites: Opus – Bangalore"
- "17/02 Bibi Tanga & the Selenites: Blue frog – Bombay"
- "16/02 Bibi Tanga & the Selenites: Blue frog – Bombay"
- "22/01 Bibi Tanga & the Selenites: Sceaux What – Sceaux"
- "21/01 Bibi Tanga & the Selenites: Paul B – Massy"
- "Bibi Tanga & The Selenites @ La Belleviloise"

**2010**

- "03/12 Bibi Tanga & the Selenites: Canal 93 – Bobigny"
- "30/11 Bibi Tanga & the Selenites: Salle Grappelli – Nice"
- "15/11 Bibi Tanga & the Selenites: Florida – Agen"
- "31/10 Bibi Tanga & the Selenites: Enjoy Jazz – Ludwigshafen"
- "30/10 Bibi Tanga & the Selenites: Uber Jazz – Hamburg"
- "23/10 Bibi Tanga & the Selenites: Scene Nationale – Chateauvallon"
- "20/10 Bibi Tanga & the Selenites: Ghetto – Istanbul"
- "16/10 Bibi Tanga & the Selenites: Lendemains qui chantent – Tulle"
- "09/10 Bibi Tanga & the Selenites: Nuit Européenne -Oberhausbergen"
- "22/08 Bibi Tanga & the Selenites: L'été à la vilette – Paris"
- "20/08 Bibi Tanga & the Selenites: Joe's Pub – New York"
- "18/08 Bibi Tanga & the Selenites: Lincoln Center – New York"
- "12/08 Bibi Tanga & the Selenites: Tempo Rives – Angers"
- "06/08 Bibi Tanga & the Selenites: Les escales – Saint Nazaire"
- "05/08 Bibi Tanga & the Selenites: Théâtre de la mer – Fiesta Sète"
- "01/08 Bibi Tanga & the Selenites: Tolhuisthuin – Amsterdam"
- "25/07 Bibi Tanga & the Selenites: Abracadagrasses – Lagrasse"
- "23/07 Bibi Tanga & the Selenites: Nuit du Sud – Vence"
- "22/07 Bibi Tanga & the Selenites: Womad – Charlton Park"
- "11/07 Bibi Tanga & the Selenites: Musiques et terrasses – Verdun"
- "21/06 Bibi Tanga & the Selenites: Fête de la Musique – Limoge"
- "12/06 Bibi Tanga & the Selenites: Festival – Eysines"
- "10/06 Bibi Tanga & the Selenites: Cabaret Sauvage – Paris"
- "30/05 Bibi Tanga & the Selenites: Elbjazz Festival – Hamburg"
- "03/06 Bibi Tanga & the Selenites: Fest Territorios – Sevilla"
- "23/05 Bibi Tanga & the Selenites: Festival Artrock – Saint Brieuc"
- "22/05 Bibi Tanga & the Selenites: Conservatoire – Clamart"
- "19/05 Bibi Tanga & the Selenites: Dock 40 – Lyon"
- "04/05 Bibi Tanga & the Selenites: New Morning – Paris"
- "30/04 Bibi Tanga & the Selenites: Le Kerveguen – Saint Pierre"
- "23/04 Bibi Tanga & the Selenites: L'ouvre boite – Beauvais"
- "13/04 Bibi Tanga & the Selenites: Le Botanique – Bruxelles"
- "11/04 Bibi Tanga & the Selenites: Zandolive – Paris"
- "09/04 Bibi Tanga & the Selenites: L'ubu – Rennes"
- "01/04 Bibi Tanga & the Selenites: Chorus -La Defense"
- "13/03 Bibi Tanga & the Selenites: Cosmic Groove – Montpellier"
- "12/03 Bibi Tanga & the Selenites: Nuit Zébrées@L'olympic – Nantes"
- "06/03 Bibi Tanga & the Selenites: Le Cylindre – Larnod"
- "13/02 Bibi Tanga & the Selenites: Sons d'hiver – Fontenay sous bois"
- "19/02 Bibi Tanga & the Selenites: Cabaret Aléatoire – Marseille"
- "05/02 Bibi Tanga & the Selenites: Moods – Zurich"
- "Bibi Tanga & the Selenites @ La Belleviloise"

**2009**

- "12/11 Bibi Tanga & the Selenites: Womad – Las palmas"
- "02/11 Bibi Tanga & the Selenites: La Luciole – Alençon"
- "03/11 Bibi Tanga & the Selenites: La Belleviloise – Paris"
- "30/10 Bibi Tanga & the Selenites: Jazz 11+ – Lausanne"
- "11/09 Bibi Tanga & the Selenites: Jazz à la vilette – Paris"
- "25/07 Bibi Tanga & the Selenites: FMM – Sines"
- "27/06 Bibi Tanga & the Selenites: Couleur Café – Bruxelles"
- "12/06 Bibi Tanga & the Selenites: Nattjazz – Bergen"
- "12/06 Bibi Tanga & the Selenites: Ancienne Belgique – Bruxelles"
- "31/05 Bibi Tanga & the Selenites: Dunya Festival – Rotterdam"
- "27/05 Bibi Tanga & the Selenites: Théâtre – Blanc Mesnil"
- "08/05 Bibi Tanga & the Selenites: Womad – Caceres"
- "22/04 Bibi Tanga & the Selenites: Earth Day – Roma"
- "13/03 Bibi Tanga & the Selenites: Nomad – Marseille"
- "Bibi Tanga & the Selenites @ Earth Day – Roma"

**2008**

- "13/12 Bibi Tanga & le Professeur Inlassable: Hangar – Ivry"
- "18/10 John Greaves «Verlaine»: Théâtre – Charlevilles Mézières"
- "14/10 Bibi Tanga & le Professeur Inlassable: Jazz Pulsation – Nancy"
- "10/10 Bibi Tanga & le Professeur Inlassable: Festival Poulpaphone – Boulogne s/ Mer"
- "03/10 Bibi Tanga & le Professeur Inlassable: The Assembly – Cape Town"
- "01/10 Bibi Tanga & le Professeur Inlassable: The Assembly – Cape Town"
- "12/09 Bibi Tanga & le Professeur Inlassable: Fête de l'huma – La Courneuve"
- "26/08 Bibi Tanga & le Professeur Inlassable: Contre Plongées – Clermont-Ferrand"
- "08/08 Bibi Tanga & le Professeur Inlassable: Sakifo – Saint-Pierre (La Reunion)"
- "28/07 Bibi Tanga & le Professeur Inlassable: Cabaret Frappé – Grenoble"
- "25/07 Bibi Tanga & le Professeur Inlassable: Festival Pleine Lune – Payzac"
- "17/07 Bibi Tanga & le Professeur Inlassable: Théâtre de la Sucrière – Marseille"
- "16/07 Bibi Tanga & le Professeur Inlassable: L'Impromptu fest – Montpellier"
- "13/07 Bibi Tanga & le Professeur Inlassable: Noumatrouff – Mulhouse"
- "04/07 Bibi Tanga & le Professeur Inlassable: New Morning – Paris"
- "28/06 Bibi Tanga & le Professeur Inlassable: Aux arts etc – Ecouflant"
- "27/06 Bibi Tanga & le Professeur Inlassable: Jazz à Vienne"
- "21/06 Bibi Tanga & le Professeur Inlassable: Institut Français – Londres"
- "20/06 Bibi Tanga & le Professeur Inlassable: West Rock – Cognac"
- "14/06 Bibi Tanga & le Professeur Inlassable: Onze Bouge – Paris"
- "07/06 Bibi Tanga & le Professeur Inlassable: Cultures Equitables – Lilles"
- "06/06 Bibi Tanga & le Professeur Inlassable: Cavazik – Macon"
- "10/05 Bibi Tanga & le Professeur Inlassable: Le Cabaret Sauvage – Paris"
- "11/04 Bibi Tanga & le Professeur Inlassable: Chorus – Nanterre"
- "15/03 Bibi Tanga & le Professeur Inlassable: Canal 93 – Bobigny"
- "14/03 Bibi Tanga & le Professeur Inlassable: Rackam – Bretigny sur orge"
- "08/03 Bibi Tanga & le Professeur Inlassable: La Vapeur – Dijon"
- "07/03 Bibi Tanga & le Professeur Inlassable: Blues – Beauvais"
- "05/03 Bibi Tanga & le Professeur Inlassable: Confort Moderne – Poitier"
- "01/03 Bibi Tanga & le Professeur Inlassable: La Poudrière – Belfort"
- "29/02 Bibi Tanga & le Professeur Inlassable: Le Cylindre – Besançon"
- "23/02 Bibi Tanga & le Professeur Inlassable: Le Brise Glace – Annecy"
- "16/02 Bibi Tanga & le Professeur Inlassable: Le Jam – Nantes"
- "09/02 Bibi Tanga & le Professeur Inlassable: Run ar puns – Chateaulin"
- "Bibi Tanga & le Professeur Inlassable @ Nancy Jazz Pulsation"

## 7. Footer

- Tidak ada footer terpisah. Bagian bawah halaman adalah bagian INFOS (lihat §10), dengan ruang putih kosong di bawahnya.

## 8. Animasi & Interaksi

- Tidak ada animasi yang terverifikasi di situs ini — situs jujur statis.
- Load 1: halaman pertama kali tampil dalam serif fallback yang lebih kecil dengan celah kosong di bawah nav, lalu huruf display dimuat lebih besar dan baris-baris marquee duduk tepat di bawah nav; load 2 (navigasi ulang ke URL yang sama): huruf display yang sama yang lebih besar tampil sejak awal, tanpa loader, tanpa pop-up, tanpa banner cookie. Pertukaran font sekali jalan ini adalah perubahan ukuran instan antar pengamatan, bukan gerakan terukur waktu; durasi tidak tercatat.
- Scroll: tidak ada fade atau slide yang teramati; teks besar begitu saja bergerak bersama halaman, dan nav sticky tetap di atas. Saat scrolling, teks besar yang lewat di bawah nav sticky yang transparan secara visual menyatu dengan huruf nav (huruf nav berubah menjadi abu-abu/bergaris tepi dan lingkaran kecil muncul di dalam C/O/E) — ini efek tumpang tindih yang digerakkan scroll, bukan animasi terukur waktu; durasi tidak tercatat.
- Hover (B.O. dan INFOS, masing-masing 2x): tidak ada gerakan; INFOS berubah menjadi abu-abu muda saat hover — hanya perubahan warna instan, yang tidak dihitung sebagai animasi.
- Mengklik INFOS melompat seketika ke bagian INFOS bawah — lompatan anchor, bukan slide; durasi tidak tercatat.
- Akordeon "+" tidak dibuka, sehingga tidak ada gerakan membuka yang diuji.
- Tidak ada yang terlihat fade, slide, berputar, atau berulang di halaman ini. Durasi: tidak tercatat di seluruhnya.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Lima baris teks berulang besar (gaya marquee) | Homepage, atas halaman | BELUM TERAMATI (statis; dicek 5 detik, tangkapan layar sebelum dan sesudah identik) | tidak tercatat |
| 2 | Pertukaran font load: serif fallback kecil menjadi huruf display lebih besar | Load, homepage | BELUM TERAMATI (perubahan ukuran instan antar pengamatan, bukan gerakan terukur waktu) | tidak tercatat |
| 3 | Teks besar lewat di bawah nav sticky transparan dan menyatu dengan huruf nav (overlap) | Scroll, homepage | BELUM TERAMATI (efek tumpang tindih yang digerakkan scroll, bukan animasi terukur waktu) | tidak tercatat |
| 4 | Hover tautan nav (INFOS berubah abu-abu muda) | Hover 2×, nav sticky | BELUM TERAMATI (perubahan warna instan, tidak dihitung sebagai animasi) | tidak tercatat |
| 5 | Lompat ke bagian INFOS bawah saat INFOS diklik | Klik INFOS, nav sticky | BELUM TERAMATI (lompatan anchor instan, bukan slide) | tidak tercatat |

Terdokumentasi: 0. Belum teramati: 5.

## 9. Warna & Tipografi

- Latar putih; teks hitam di seluruh halaman, dengan abu-abu muda untuk item yang di-hover dan untuk beberapa huruf.
- Hurufnya serif besar kontras tinggi dengan bentuk huruf yang saling bertumpuk dan saling mengunci (lingkaran kecil muncul di dalam beberapa huruf C, O, dan E; beberapa huruf membawa garis miring) — ini adalah gaya display yang terlihat di tangkapan layar, dan sifatnya statis, bukan gerakan. Teks polos yang lebih kecil dipakai untuk daftar konser.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — INFOS

- URL: https://aurelialabcollective.example (URL yang sama).
- Mengklik "INFOS" di nav melompat ke bagian bawah halaman yang sama, menampilkan baris nav sticky di atas lalu empat baris "BIOGRAPHIE +", "CONTACT +" (abu-abu saat di-hover), "RÉSEAUX SOCIAUX +", "CRÉDITS +", dengan ruang putih kosong di bawahnya.
- Tidak ada teks lebih lanjut yang terlihat di sana — baris-baris itu adalah akordeon tertutup dan tidak dibuka.
- Animasi di sana: tidak ada yang teramati; lompatan instan, tanpa slide atau fade.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Banyak gambar poster di grid tetap kosong/tertunda di browser ini (11–12 gambar tertunda pada tampilan bawah; hanya 1–2 ter-decode di tengah halaman), sehingga sebagian besar thumbnail poster tidak pernah render — pemuatan gambar yang lambat/gagal, bukan animasi. Di build, poster dibangun sebagai kotak placeholder netral + caption yang tercatat, tanpa gambar.
- Kelima baris teks berulang, setiap track, entri Habillages, entri Disques, dan entri konser bisa diklik di situs asli — di build tidak berfungsi (data-dead); track tidak memutar audio (tanpa elemen audio di build).
- Akordeon INFOS (BIOGRAPHIE, CONTACT, RÉSEAUX SOCIAUX, CRÉDITS) dibangun TERTUTUP — isinya tidak teramati, jangan dibuka/dikarang.
- Tidak ada konten bagian PUBS yang tertangkap di laporan — tidak dikarang di sini; "PUBS" hanya muncul sebagai item nav.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Satu transisi global .3s dan NOL keyframes dari CSS hanya tercatat di section INSPEKSI TERMINAL pada prompt final — tidak ada yang jelas milik animasi §8A, sehingga semua durasi §8A tetap "tidak tercatat".
- Tidak ada banner cookie yang muncul di situs ini selama observasi.
- Daftar tahun (§5) mencakup "2007", tetapi laporan tidak mencatat entri konser di bawah tahun 2007 — tidak dikarang di sini.
- Isi akordeon INFOS tidak teramati karena akordeon tidak dibuka — tidak dikarang di sini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://aurelialabcollective.example — dicek terminal 27 Nov 2026 ~20:20 Makkah, homepage 283.616 byte, CSS 1 file, 88.794 karakter (`/assets/css/bundle.css`).
- Font: **LifeLTStd-Roman** (LifeLTStd-Roman, Times New Roman, Times, serif) dan **RomieLigatures-Regular** (RomieLigatures-Regular, Times New Roman, Times, serif; file `RomieLigatures-Regular.woff2` + `.woff`).
- Warna token: `--color-bg:#000` / `#fff` (dua tema), `--color-text:#000` / `#fff`, `--color-link:#000` / `#fff`, `--color-grey:grey`; hex di CSS hanya #000 (4×) dan #fff (3×).
- Durasi & easing (terukur dari CSS):
  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | SATU transisi global untuk semua elemen interaktif (`.b-o__item`, `.b-o__plus`, `.b-o__poster img`, `.concerts__body`, `.concerts__image`, `.concerts__plus`, `.disques__item`, `.disques__plus`, `.disques__poster img`, `.info__plus`, `.line__plus`, `.menu__inner__container`, `.menu__item`, `.playlist__item`, `.transition`) | **300ms** (`.3s`), delay 0s, property `all` | **cubic-bezier(.7,0,.3,1)** | bundle.css |
  | Transisi properti lain (height/transform/opacity/filter/color) | durasi tidak tertulis terpisah — hanya `transition-property` (mengikuti durasi global .3s di atas) | — | bundle.css |
  | Keyframes / `animation` | **tidak ada** (0 kemunculan `animation`, 0 `@keyframes`) | — | bundle.css |
- Layout & mobile: breakpoint hanya **min-width 576px (57×)** dan **min-width 900px (44×)**; grid **12 kolom** (`--columns:12`), `grid-template-columns:repeat(1,minmax(0,1fr))` / `repeat(2,minmax(0,1fr))`, juga `auto 7.83vw` dan `auto 3.2625vw`; skala margin `--margin:5px` (xs 2.5px, sm 5px, md 10px, lg 15px, xl 40px, xxl 50px); radius hanya `50%` (1×); skala ukuran teks (variabel, mobile `-m` / desktop `-d`): xxs `.5rem`, xs `.75rem`, sm `1rem`, md `1.5rem`, lg `2rem`, xl `4.5vw` (d) / `10.8vw` (m), xxl `11.6vw` (d) / `10.8vw` (m); base `--font-m/--font-d:18px`; H1 `<h1><span>Aurelia Lab Collective</span><span>Aurelia Lab Collective</span></h1>` dengan `font-size:var(--font-xxl-m)` mobile / `var(--font-xxl-d)` desktop = **10.8vw HP / 11.6vw desktop**; inline `style="...transition..."` tidak ada; `prefers-reduced-motion` tidak ada.
- Yang BELUM TERAMATI: tidak ada animasi keyframes sama sekali di situs ini (hanya transisi .3s); nilai padding container tidak tercatat terpisah.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Aurelia Lab Collective sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan satu halaman scroll yang sangat panjang (judul raksasa "Aurelia Lab Collective", nav sticky "B.O. HABILLAGES DISQUES PUBS CONCERTS INFOS" sebagai anchor ke section halaman yang sama, lima baris teks berulang besar sebagai teks STATIS — JANGAN marquee berjalan, daftar 10 track + durasi, grid poster Habillages sebagai kotak placeholder netral + caption yang tercatat, daftar tahun, daftar 16 Disques, daftar Concerts 2023–2008 lengkap verbatim, dan bagian INFOS dengan empat baris akordeon "BIOGRAPHIE +", "CONTACT +", "RÉSEAUX SOCIAUX +", "CRÉDITS +" yang dibangun TERTUTUP). Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Situs ini jujur statis — tidak ada animasi gerak di build (nav sticky tetap di atas saat scroll; klik INFOS melompat instan ke bagian INFOS). Track tidak memutar audio. Jangan tambah elemen yang tidak ada di spesifikasi dan jangan karang isi akordeon INFOS. Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik serif untuk judul display dan sans-serif untuk daftar.
