# Prompt Replika Final — Framehouse 72 (MONOM / Funkhaus)

- **URL:** https://framehouse72.example (tidak ada redirect)
- **JENIS SITUS:** Landing event Framehouse 72 musik (satu halaman + anchor #tickets)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.
- **Bahasa situs:** Inggris. Semua teks situs verbatim Inggris, tidak diterjemahkan.

## Ringkasan audit / observasi

Framehouse 72 (framehouse72.example) adalah landing Framehouse 72 musik satu halaman dengan latar putih, header hitam sticky ("Framehouse 72" + ABOUT, PROGRAM, TICKETS, ARTISTS, PPP, PASSAGE, FUNKHAUS, INFO, MONOM), hero kata "Framehouse 72" huruf tipis raksasa yang miring/berputar 3D saat load (kata diulang 5× dalam state putar berbeda), strip gambar lebar penuh (kolase foto gelap), tanggal raksasa "12, 13, 14" / "September" + label kecil "TICKETS", daftar 50 nama artis + 5 kartu lab riset, teks About 4 paragraf (semua terpotong), program lengkap Jumat 22 item / Sabtu 22 item / Late Night Sabtu 6 item / Minggu 22 item, instalasi 3 item, detail kartu artis (waktu versi kartu — berbeda dari program untuk beberapa artis, dicatat kedua sisi), seksi PASSAGE (VIDEO BARNUM + "›Polyphonic Views‹ curated by PASSAGE" + 40 artis, masing-masing link "Tickets"), seksi venue (Funkhaus, MONOM Studio, Shedhalle/"shedhalle", Sound Chamber, Saal 1, Saal 2 + teks Funkhaus terpotong), accordion INFO 10 tombol (tidak ada yang dibuka, isinya tidak ada), footer (hello@framehouse72.example, Funkhaus Berlin / Nalepastraße 18 / 12459 Berlin – Germany, +49 30 12085416, Credits — SMLXL / WorksWith / Program). Load pertama sempat terhalang pemeriksaan browser otomatis ("One moment, please..." + pil hijau + spinner) yang lolos sendiri — bukan bagian situs, tidak dirender. Tidak ada harga tiket yang terlihat di mana pun; tidak ada halaman tiket terpisah; link header "TICKETS" hanya anchor #tickets. Tidak ada banner cookie di homepage. Kontradiksi 6 poin (waktu program vs kartu, jam hari vs item pertama, ejaan nama "Bobby Bethoven" / "Roman Azzaro" / "Richie Culvier" / "Croatian Amor iis") dicatat kedua sisi, tidak direkonsiliasi. Animasi Terverifikasi 2 (huruf "Framehouse 72" 3D saat load + strip gambar hero berubah); §8A 2 Terverifikasi / 14 BELUM TERAMATI. Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.

## Peta situs

- **Satu halaman.** Semua link header ("ABOUT", "PROGRAM", "TICKETS", "ARTISTS", "PPP", "PASSAGE", "FUNKHAUS", "INFO", "MONOM") adalah anchor di halaman yang sama.
- **Tampilan kedua bukan halaman terpisah:** klik link header "TICKETS" adalah anchor ke https://framehouse72.example — halaman melompat ke area program/artis (hero "12, 13, 14 September" dengan daftar artis dan label kecil "TICKETS"). Judul tab tidak berubah ("Framehouse 72"). Tidak ada halaman tiket terpisah dan tidak ada harga tiket yang ditampilkan oleh lompatan itu.
- Accordion INFO "Tickets" tidak dibuka saat observasi.
- Tidak ada halaman di balik login / paywall.

## Spesifikasi lengkap

## 1. IDENTITAS

- **Nama situs:** Framehouse 72
- **URL:** https://framehouse72.example (tidak ada redirect)
- **JENIS SITUS:** Landing event Framehouse 72 musik
- **Tanggal observasi:** Kamis 26 Nov 2026

## 2. PETA SITUS

- **Satu halaman.** Semua link header ("ABOUT", "PROGRAM", "TICKETS", "ARTISTS", "PPP", "PASSAGE", "FUNKHAUS", "INFO", "MONOM") adalah anchor di halaman yang sama.
- **Tampilan kedua bukan halaman terpisah:** klik link header "TICKETS" adalah anchor ke https://framehouse72.example — halaman melompat ke area program/artis (hero "12, 13, 14 September" dengan daftar artis dan label kecil "TICKETS"). Judul tab tidak berubah ("Framehouse 72"). Tidak ada halaman tiket terpisah dan tidak ada harga tiket yang ditampilkan oleh lompatan itu.
- Accordion INFO "Tickets" tidak dibuka saat observasi.
- Tidak ada halaman di balik login / paywall.

## 3. PALET WARNA

- Latar putih; header hitam dan teks hitam; body kecil abu (described, no hex published).
- Strip gambar hero adalah kolase foto gelap.
- Header: bar hitam dengan teks putih.
- Tidak ada warna aksen lain yang tercatat.

## 4. TIPOGRAFI

- Kata "Framehouse 72" dan tanggal: huruf kapital tipis sangat besar.
- Nama artis: besar, sans polos.
- Body teks: kecil, abu, sans polos.
- Berat font: yang teramati — tipis untuk "Framehouse 72" dan tanggal, biasa untuk body. Tidak ada nama font yang dicatat.

## 5. LAYOUT UMUM

- Header hitam sticky di atas (kiri "Framehouse 72", kanan 9 link nav).
- Hero: kata "Framehouse 72" raksasa → strip gambar lebar penuh → tanggal "12, 13, 14" / "September" raksasa + label kecil "TICKETS" → daftar nama artis terpusat dalam tipe besar.
- Di bawah hero: teks About, program per hari (Jumat / Sabtu / Late Night Sabtu / Minggu), catatan kaki, instalasi, detail kartu artis, seksi PASSAGE, seksi venue, accordion INFO, footer.
- Di satu posisi scroll, header hitam sticky "Framehouse 72" menutupi heading "FAQs" (tumpang tindih layout yang terlihat).

## 6. URUTAN SECTION PER HALAMAN

1. Header (sticky, hitam: "Framehouse 72" kiri; "ABOUT", "PROGRAM", "TICKETS", "ARTISTS", "PPP", "PASSAGE", "FUNKHAUS", "INFO", "MONOM" kanan)
2. Hero ("Framehouse 72" raksasa → strip gambar lebar penuh → "12, 13, 14" / "September" + label "TICKETS" → daftar nama artis + kartu lab riset)
3. About (4 paragraf, semua terpotong)
4. Program — Friday 12.09 (22 item)
5. Program — Saturday 13.09 (22 item)
6. Program — Saturday 13.09, Richie Culver's Late Night Sessions (6 item)
7. Program — Sunday 14.09 (22 item)
8. Catatan kaki Listening Sessions
9. Instalasi (3 item, ketiga hari)
10. Detail kartu artis (waktu versi kartu)
11. Seksi PASSAGE ("Framehouse 72 presents VIDEO BARNUM" + "›Polyphonic Views‹ curated by PASSAGE" + 40 artis)
12. Seksi venue ("Funkhaus", "MONOM Studio", "Shedhalle", "Sound Chamber", "Saal 1", "Saal 2" + teks Funkhaus terpotong)
13. Accordion INFO (10 tombol, tidak ada yang dibuka)
14. Footer

## 7. PER SECTION

### 7.1 Header

- Bar hitam sticky, teks putih.
- Kiri: "Framehouse 72".
- Kanan: "ABOUT", "PROGRAM", "TICKETS", "ARTISTS", "PPP", "PASSAGE", "FUNKHAUS", "INFO", "MONOM".
- Semua link header adalah anchor di halaman yang sama; efek klik masing-masing BELUM TERAMATI, kecuali "TICKETS" yang diamati melompat ke anchor #tickets (lihat §2 dan §9).

### 7.2 Hero

- Kata "Framehouse 72" dalam huruf tipis raksasa yang miring/berputar 3D saat load; kata yang sama diulang lima kali di halaman, dalam state putar yang berbeda.
- Strip gambar lebar penuh (kolase foto gelap) — placeholder deskriptif berlabel di build; strip gambar berubah antar load.
- Tanggal dalam tipe hitam sangat besar: "12, 13, 14" / "September", dengan label kecil "TICKETS" di sampingnya.
- Daftar nama artis terpusat dalam tipe besar, berurutan, verbatim (50 nama):
  - "3Ω", "Abyss X", "Aïsha Devi", "ALAKARI", "Ale Hop", "Ale Rios", "Aleksi Perälä", "Alex Groves", "Andrea Belfi", "Ange Halliwell", "Bobby Beethoven", "Bonamasa", "Casimir Geelhoed", "Christina Vantzou & John Also Bennett", "Croatian Amor", "DJ DEATHDEFY", "EMS Synthi 100", "Evita Manji", "Gaika", "Genesis P-Orridge", "Grand River", "HEMS", "Hesaitix", "Ilhem", "IOANN", "James Allister Sprang", "Jan Jelinek", "Loraine James", "Marijn Cinjee & Julia Sinclair", "Mastery presents Quantum Sound", "MONOM + Eve Matin", "MONOM LIMINAL", "MONOM", "NikNak", "Origin Te Yon'ton x MONOM", "Perfect Pitch: Nika Kim, Clarissa Lucattini & Alexey Orlov", "Richie Culver", "Robert Curgenven", "Romain Azzaro & Jeanne Briand", "Rrose", "Ruby Singh", "Suricata", "Suzanne Ciani", "Tati au Miel", "The Rainbow Machine", "Walter Sallinen with NEKO3 and Marta Soggetti", "Wilding AI", "William Russell", "Yen Chun Lin and Gediminas Žygus", "Yu Lin Humm".
- Kartu lab riset (5): "4DSOUND", "Arch by Urbiks Music", "Catalyst", "Omni Soundlab", "spæs Lab".

### 7.3 About

- Teks About, verbatim, terpotong di titik yang dikutip — tidak dilengkapi:
  - "Framehouse 72 returns this September, expanding across the rooms of the iconic Funkhaus to presen" [terpotong]
  - "Originally conceived as the most sophisticated radio broadcasting center of its time, Funkhaus house" [terpotong]
  - "For Framehouse 72, MONOM reimagines these architectural landmarks for a new era, merging their acoustic de" [terpotong]
  - "The listening sessions and live performances are created bespoke using 4DSOUND, a holographic sound" [terpotong]

### 7.4 Program — Friday 12.09

- Heading: "Friday 12.09 - from 13:00 to 23:00" (22 item, verbatim):
  - "AMP: Kateryna Ziabliuk, Andy Aquarius, Hoarfrost Live MONOM Studio 12:30 - 13:15"
  - "Omni Soundlab Listening Session Saal 4 13:00 - 14:00"
  - "AMP: Julia Just, Henry Weekes, Ana Rosa, Alireza Toghiyani Live MONOM Studio 13:55 - 14:40"
  - "spæs Lab Listening Session Saal 4 14:00 - 15:00"
  - "Origin Te Yon'ton x MONOM Live (Opening Ceremony) Saal 2 15:00 - 15:50"
  - "Aleksi Perälä Listening Session MONOM Studio 15:35 - 16:05"
  - "Catalyst Listening Session Saal 4 16:00 - 17:00"
  - "Wilding AI Listening Session Saal 2 16:10 - 16:55"
  - "Casimir Geelhoed Listening Session MONOM Studio 16:10 - 16:40"
  - "Romain Azzaro & Jeanne Briand Listening Session MONOM Studio 16:45 - 17:10"
  - "NikNak Listening Session Saal 2 17:00 - 17:20"
  - "HEMS Listening Session Saal 2 17:25 - 18:05"
  - "Rrose Listening Session MONOM Studio 17:15 - 18:00"
  - "4DSOUND Demo Saal 4 18:00 - 20:00"
  - "Loraine James Listening Session Saal 2 18:10 - 19:00"
  - "Croatian Amor Listening Session MONOM Studio 18:05 - 18:45"
  - "CHANGEOVER FROM DAY TO NIGHT TICKET"
  - "MONOM Listening Session MONOM Studio 18:50 - 19:50"
  - "Walter Sallinen with NEKO3 and Marta Soggetti Live Saal 2 19:30 - 20:40"
  - "MONOM LIMINAL Hybrid MONOM Studio 20:30 - 21:00"
  - "MONOM Listening Session MONOM Studio 21:00 - 22:00"
  - "Perfect Pitch: Nika Kim, Clarissa Lucattini & Alexey Orlov Live (Butoh Performance) Saal 2 21:10 - 21:55"

### 7.5 Program — Saturday 13.09

- Heading: "Saturday 13.09 - from 13:00 to 21:00" (22 item, verbatim):
  - "4DSOUND Demo Saal 4 12:00 - 14:00"
  - "Bonamasa Listening Session MONOM Studio 13:00 - 13:25"
  - "Suricata Listening Session MONOM Studio 13:30 - 14:05"
  - "Omni Soundlab Listening Session Saal 4 14:00 - 15:00"
  - "Ruby Singh Listening Session MONOM Studio 14:10 - 15:00"
  - "ALAKARI Listening Session Saal 2 15:00 - 15:30"
  - "Arch by Urbiks Music Listening Session Saal 4 15:00 - 16:00"
  - "Yen Chun Lin and Gediminas Žygus Listening Session MONOM Studio 15:05 - 15:50"
  - "Tati au Miel Listening Session Saal 2 15:35 - 16:00"
  - "Suzanne Ciani Listening Session MONOM Studio 15:55 - 16:25"
  - "Catalyst Listening Session Saal 4 16:00 - 17:00"
  - "Aïsha Devi Listening Session Saal 2 16:05 - 16:25"
  - "CHANGEOVER FROM DAY TO NIGHT TICKET"
  - "Jan Jelinek Listening Session MONOM Studio 16:30 - 16:45"
  - "IOANN Listening Session MONOM Studio 16:50 - 17:20"
  - "Abyss X Listening Session MONOM Studio 17:25 - 18:15"
  - "Evita Manji Live Saal 2 17:30 - 18:15"
  - "Ale Hop Listening Session MONOM Studio 18:20 - 19:00"
  - "Hesaitix Live Saal 2 18:20 - 19:05"
  - "EMS Synthi 100 Listening Session MONOM Studio 19:05 - 19:40"
  - "Bobby Beethoven Live Saal 2 19:10 - 19:55"
  - "Gaika Live Saal 2 20:00 - 20:45"

### 7.6 Program — Saturday 13.09, Richie Culver's Late Night Sessions

- Heading: "Saturday 13.09 - Richie Culver's Late Night Sessions (special ticket required)" (6 item, verbatim):
  - "Genesis P-Orridge Listening Session MONOM Studio 21:00 - 21:25"
  - "DJ DEATHDEFY Live MONOM Studio 21:30 - 22:00"
  - "Richie Culver Live MONOM Studio 22:05 - 22:35"
  - "Buttechno DJ Set MONOM Studio" (tanpa waktu)
  - "Richie Culver DJ Set MONOM Studio" (tanpa waktu)
  - "Surprise Guests DJ Set MONOM Studio" (tanpa waktu)

### 7.7 Program — Sunday 14.09

- Heading: "Sunday 14.09 - from 13:00 to 23:00" (22 item, verbatim):
  - "spæs Lab Listening Session Saal 4 12:00 - 13:00"
  - "4DSOUND Demo Saal 4 13:00 - 15:00"
  - "Ale Rios Listening Session MONOM Studio 13:00 - 13:15"
  - "The Rainbow Machine Listening Session MONOM Studio 13:20 - 13:50"
  - "MONOM + Eve Matin Listening Session MONOM Studio 13:55 - 14:25"
  - "MONOM Listening Session Saal 2 14:00 - 14:50"
  - "Marijn Cinjee & Julia Sinclair Listening Session MONOM Studio 14:30 - 15:20"
  - "Arch by Urbiks Music Listening Session Saal 4 15:00 - 16:00"
  - "Yu Lin Humm Listening Session MONOM Studio 15:25 - 15:55"
  - "Ilhem Hybrid Saal 2 14:55 - 15:40"
  - "Genelec Listening Session Saal 4 16:00 - 17:00"
  - "Robert Curgenven Listening Session MONOM Studio 16:00 - 16:30"
  - "Mastery presents Quantum Sound Listening Session Saal 2 15:45 - 16:30"
  - "CHANGEOVER FROM DAY TO NIGHT TICKET"
  - "Andrea Belfi Listening Session MONOM Studio 16:35 - 17:00"
  - "Grand River Listening Session MONOM Studio 17:05 - 17:45"
  - "William Russell Sound Installation Saal 2 17:30 - 17:50"
  - "James Allister Sprang Listening Session MONOM Studio 17:55 - 18:40" (di ekstraksi tampil "18:40" dengan awal "17:55"; ditampilkan "17:55 - 18:40")
  - "Ange Halliwell Live Saal 2 18:00 - 18:45"
  - "Alex Groves Listening Session MONOM Studio 18:45 - 19:30"
  - "Christina Vantzou & John Also Bennett Live Saal 2 18:55 - 19:40"
  - "3Ω Live (Collective Breath Ceremony) Saal 2 20:05 - 21:05"

### 7.8 Catatan kaki program

- "*Listening Sessions are a playback of a pre-recorded work in 4DSOUND for focused, Framehouse 72 listening."

### 7.9 Instalasi

- Berlaku ketiga hari ("Friday 12.09, Saturday 13.09, Sunday 14.09"), verbatim:
  - "Paulin Paulin Paulin with MONOM Installation Saal 1 14:00 - 22:00"
  - "MONOM ft Quantum Gong Installation Sound Chamber 14:00 - 22:00"
  - "Edouard Burgeat Installation Exterior Ongoing"

### 7.10 Detail kartu artis (waktu versi kartu)

- Waktu mulai seperti di kartu; beberapa berbeda dari program — kedua versi dicatat, tidak direkonsiliasi (lihat §12):
  - "3Ω — Sunday 14.09 - 20:05 — Live - Saal 2"
  - "Aïsha Devi — Saturday 13.09 - 19:15 — Listening Session - MONOM Studio"
  - "Aleksi Perälä — Friday 12.09 - 15:35"
  - "Bobby Beethoven — Saturday 13.09 - 19:10 — Live - Saal 2" (body kartu mengeja nama "Bobby Bethoven is a multidisciplinary artist…" — sic, tanpa 'e')
  - "Croatian Amor — Friday 12.09 - 18:05" (body kartu: "Croatian Amor iis the solo alias of Loke Rahbek." — sic, 'i' ganda)
  - "IOANN — Friday 12.09 - 16:50"
  - "Loraine James — Friday 12.09 - 18:10" (body kartu: "Loraine James (not Lorraine or Loraine Jones) grew up on Enfield's Alma Estate in North London…")
  - "Origin Te Yon'ton x MONOM — Saturday 13.09 - 15:00 — Live (Opening Ceremony) - Saal 2"
  - "Richie Culver — Saturday 13.09 - 22:05 — Live - MONOM Studio" (baris kredit kartu: "Composition: Richie Culvier" — sic)
  - "Romain Azzaro & Jeanne Briand — Friday 12.09 - 16:45" (baris kredit kartu: "Composition: Roman Azzaro & Jeanne Briand" — sic, 'Roman' untuk 'Romain')
  - "Rrose — Saturday 19:30h - 17:15 — Listening Session - MONOM Studio" (sic, tanggal/waktu kacau seperti ditampilkan)
- Kartu "3Ω" juga memuat: "Note on Contraindications: This session is not suitable for individuals with cardiovascular conditio" [terpotong]

### 7.11 Seksi PASSAGE

- "Framehouse 72 presents VIDEO BARNUM — Paulin, Paulin, Paulin with MONOM in 4DSOUND"
- "›Polyphonic Views‹ curated by PASSAGE" — "each of the over 30 artists is presented through a stand" [terpotong]
- Artis PASSAGE (40, berurutan), masing-masing dengan link "Tickets":
  - "Alexei Cerrone", "Allen Golder Carpenter", "Amrita Dhillon", "Anastasia Shivrina", "Anide", "Anna Uddenberg", "Anne de Vries", "Christian Jankowski", "Cornel Brudascu", "Emmanuel Massillon", "Felix Kiessling", "Genesis P-Orridge", "Gozié Ojini", "Hannah Rose Stewart", "Hermann Nitsch", "Irving Ramó", "Ivan Seal", "James Leyland Kirby", "Jean-Baptiste Durand", "Johannes Seluga", "Joshua Tarelle Reid", "Ju Young Kim", "Julian Charrière", "Julius von Bismarck", "Kieran Leach", "Léa Bouton", "Liang Fu", "Lukas Heerich", "Marcus Nelson", "Mathis Altmann", "Mauricio Alejo", "Nik Nowak", "Olaf Metzel", "Philip McHugh", "Rafa Silvares", "Richie Culver", "Rob Blake", "Roberto Rivadeneira", "Ross Alexander Payne", "Tobias Spichtig".

### 7.12 Seksi venue

- Heading: "Funkhaus", "MONOM Studio", "Shedhalle" (ditampilkan "shedhalle" di satu tempat), "Sound Chamber", "Saal 1", "Saal 2".
- Teks, verbatim, terpotong: "Funkhaus, the ex GDR broadcasting centre, now, a massive recording studio facility, and event hall in Berlin by the river spree. Home to the larges" [terpotong]

### 7.13 Accordion INFO

- Tombol (10), tidak ada yang dibuka — hanya tombolnya yang dirender, isinya TIDAK ADA:
  - "What are Listening Sessions?", "MONOM", "Framehouse 72 Information", "FAQs", "Technology", "Tickets", "Directions", "Media Partners", "Team", "Cookies and Privacy Policy".
- Tidak ada harga tiket yang terlihat di homepage; link "TICKETS" (90 buah, satu per artis plus header/hero) adalah satu-satunya referensi tiket yang terlihat.

### 7.14 Footer

- "For all enquiries please contact hello@framehouse72.example"
- "Introduced by" / "Technology" / "In collaboration with" (logo)
- "Funkhaus Berlin / Nalepastraße 18 / 12459 Berlin – Germany"
- "+49 30 12085416"
- "MONOM", "Instagram", "Credits — SMLXL / WorksWith / Program"

## 8. ANIMASI

- Yang benar-benar terlihat bergerak: huruf "Framehouse 72" raksasa miring/berputar 3D saat load (kata yang sama diulang lima kali di halaman, dalam state putar yang berbeda) dan strip gambar hero berubah antar load.
- Tidak ada gerakan lain yang terverifikasi saat scroll.
- Pil verifikasi browser otomatis di load pertama ("Please wait while your request is being verified..." + spinner) BUKAN animasi situs — pemeriksaan itu lolos dengan sendirinya, dan reload menampilkan homepage langsung tanpa pemeriksaan. Tidak dirender di build; dicatat di laporan beda.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Huruf "Framehouse 72" raksasa miring/berputar 3D saat load; kata yang sama diulang lima kali di halaman, dalam state putar yang berbeda | Load — hero | Terverifikasi | tidak tercatat |
| 2 | Strip gambar hero berubah (kolase foto gelap, berbeda antar load) | Load — hero | Terverifikasi | tidak tercatat |
| 3 | Header hitam sticky tetap di atas saat scroll | Scroll — header | BELUM TERAMATI | tidak tercatat |
| 4 | Header hitam sticky menutupi heading "FAQs" di satu posisi scroll | Scroll — seksi INFO | BELUM TERAMATI | tidak tercatat |
| 5 | Lompat anchor #tickets saat klik link header "TICKETS" (lompatan teramati; gerakan/animasi lompatan tidak terverifikasi) | Klik — header | BELUM TERAMATI | tidak tercatat |
| 6 | Klik nav "ABOUT" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 7 | Klik nav "PROGRAM" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 8 | Klik nav "ARTISTS" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 9 | Klik nav "PPP" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 10 | Klik nav "PASSAGE" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 11 | Klik nav "FUNKHAUS" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 12 | Klik nav "INFO" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 13 | Klik nav "MONOM" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 14 | Klik link "Tickets" per artis (90 link: daftar artis + PASSAGE + header/hero) | Klik — daftar artis / PASSAGE | BELUM TERAMATI | tidak tercatat |
| 15 | Accordion INFO — 10 tombol ("What are Listening Sessions?", "MONOM", "Framehouse 72 Information", "FAQs", "Technology", "Tickets", "Directions", "Media Partners", "Team", "Cookies and Privacy Policy") | Klik — seksi INFO | BELUM TERAMATI | tidak tercatat |
| 16 | Gerakan lain saat scroll (selain header sticky) | Scroll — halaman | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2 Terverifikasi, 14 Belum teramati. Semua durasi "tidak tercatat".

## 9. ALUR (jika ada)

- Klik link header "TICKETS" → anchor #tickets: halaman melompat ke area program/artis (hero "12, 13, 14 September" dengan daftar artis dan label kecil "TICKETS"). Bukan halaman terpisah; tidak ada harga tiket yang ditampilkan.
- Link "TICKETS" (90 buah, satu per artis plus header/hero) adalah satu-satunya referensi tiket; efek klik masing-masing BELUM TERAMATI.
- Accordion INFO "Tickets" tidak dibuka; tidak ada alur pembelian tiket yang teramati.
- Tidak ada alur form / keranjang / checkout / pencarian lain di situs ini.

## 10. RESPONSIF

- Observasi hanya di satu ukuran desktop (browser cloud Environment 1).
- Perilaku tablet/mobile: BELUM TERAMATI (tidak terverifikasi).

## 11. YANG TIDAK ADA

- Tidak ada banner/popup cookie di homepage (kedua load).
- Tidak ada harga tiket yang terlihat di mana pun di homepage.
- Tidak ada halaman tiket terpisah.
- Tidak ada isi accordion INFO (10 tombol tidak dibuka).
- Tidak ada form, keranjang, atau checkout.
- Tidak ada login.
- Tidak ada video yang teramati bermain.

## 12. YANG BELUM PASTI

- Pemeriksaan browser otomatis di load pertama: judul tab "One moment, please...", pil hijau "Please wait while your request is being verified..." dengan spinner, di halaman putih kosong. Pemeriksaan lolos dengan sendirinya tanpa tindakan; reload menampilkan homepage langsung tanpa pemeriksaan. Ini pemeriksaan browser, bukan bagian situs — tidak dirender di build.
- Kontradiksi program vs kartu artis (kedua sisi dicatat, tidak direkonsiliasi):
  - (1) Aïsha Devi — program "Saturday 13.09, Saal 2, 16:05 - 16:25" versus kartu artis "Saturday 13.09 - 19:15, MONOM Studio".
  - (2) Rrose — program "Friday, MONOM Studio, 17:15 - 18:00" versus kartu "Saturday 19:30h - 17:15".
  - (3) Origin Te Yon'ton — program "Friday 15:00 - 15:50, Saal 2 (Opening Ceremony)" versus kartu "Saturday 13.09 - 15:00".
  - (4) IOANN — program "Saturday 16:50 - 17:20, MONOM Studio" versus kartu "Friday 12.09 - 16:50".
  - (5) Heading hari bilang Jumat "from 13:00 to 23:00" tapi item Jumat pertama mulai 12:30, Sabtu "from 13:00 to 21:00" tapi item mulai 12:00 dan sesi late-night melewati 21:00, Minggu "from 13:00 to 23:00" tapi item pertama mulai 12:00.
  - (6) Ejaan nama berbeda antara heading kartu dan body kartu: "Bobby Beethoven" vs "Bobby Bethoven", "Romain Azzaro" vs "Roman Azzaro", "Richie Culver" vs "Richie Culvier", dan "Croatian Amor iis" (sic).
- Teks About (4 paragraf) dan teks Funkhaus terpotong di titik yang dikutip — lanjutannya tidak terbaca, tidak dilengkapi.
- Bio artis terpotong di ekstraksi (mis. kartu "3Ω": "Note on Contraindications: This session is not suitable for individuals with cardiovascular conditio" [terpotong]); bio lengkap tidak direproduksi kata-per-kata.
- "James Allister Sprang Listening Session MONOM Studio 18:40" — di ekstraksi awal "17:55" tercatat terpisah; ditampilkan "17:55 - 18:40".
- "Shedhalle" ditulis "shedhalle" (huruf kecil) di satu tempat di halaman.
- Efek klik: nav "ABOUT", "PROGRAM", "ARTISTS", "PPP", "PASSAGE", "FUNKHAUS", "INFO", "MONOM"; link "Tickets" per artis; 10 tombol accordion INFO; link footer "MONOM", "Instagram" — semuanya BELUM TERAMATI.
- Foto asli (strip gambar hero, foto artis/venue) tidak tersedia sebagai aset; di build diganti panel placeholder deskriptif berlabel.
- Pemetaan warna per seksi tidak dicatat di laporan selain latar putih, header hitam, teks hitam, body abu kecil, dan strip gambar hero kolase foto gelap.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### #185 — Framehouse 72

Sumber: https://framehouse72.example — dicek terminal 27 Nov 2026, homepage 469348 byte (HTTP 200), CSS 3 file (3 berhasil), total 99915 karakter.

CSS:
- `https://framehouse72.example` — HTTP 200, 12222 byte (OK).
- `https://framehouse72.example` — HTTP 200, 12262 byte (OK).
- `https://framehouse72.example` — HTTP 200, 65963 byte (OK).
- Blok `<style>` inline di homepage: 4 (termasuk dalam total karakter di atas).

Font: var(--font-a) (14×); "Montserrat", sans-serif (2×); monospace,monospace (2×); inherit (2×)

Warna token: --color-white:#fff; --color-black:#000; --text-color:var(--color-white); --bg-color:var(--color-white); --text-color:var(--color-black)
Hex tersering: #467C45 (16×), #fff (8×), #000 (3×), #ffa07a (2×), #8fbc8f (2×), #f0f (2×)

Elemen utama / inline style: H1 class `a-text__text | js-anim-item`

Durasi & easing:
- Duration classes CSS: —; di HTML: —.
- Animation shorthand (nama + durasi): spin 1s; spin 1s; spin 1s; spin 1s.
- @keyframes: ps_rotate, rotate, spin.
- Easing tersering: ease-in-out (19×); ease-out (11×); cubic-bezier(.8,0,.2,1) (9×); cubic-bezier(.77,0,.175,1) (7×); cubic-bezier(.9,0,.6,1) (3×); cubic-bezier(.4,0,.1,1) (3×); cubic-bezier(0,.1,.5,1) (2×); cubic-bezier(0,0,.2,1) (2×).
- Durasi transition: 100ms (9×), 500ms (8×), 700ms (7×), 200ms (4×), 300ms (1×), 400ms (1×).

Layout & mobile: breakpoint min-width [611, 801, 1450] / max-width [610, 800]; border-radius tersering: 0 (4×), 51px (2×), 60px (1×), 9999px (1×); font-size tersering: 4vw (6×), .89vw (6×), 7vw (3×), 3rem (2×); prefix responsif di HTML: tidak ada (sm/md/lg/xl) — mobile "tidak tercatat".

Pemetaan ke §8A: Tidak ada durasi yang jelas milik baris §8A — semua durasi §8A tetap "tidak tercatat".

Yang BELUM TERAMATI: Huruf "Framehouse 72" 3D (§8A baris 1) — keyframe rotate (rotateY/rotateX) ada di CSS tapi pemakaian dan durasinya tidak ditemukan di CSS (kemungkinan digerakkan JS); logo loader memakai rotateY statis 80deg. Accordion INFO (baris 15) dan transisi generik 100/500/700ms tidak terpetakan.
