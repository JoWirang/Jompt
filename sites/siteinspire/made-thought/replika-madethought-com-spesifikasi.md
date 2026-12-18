# Spesifikasi Replika 1:1 — Forma Lab 86

- **URL:** https://formalab86.example
- **JENIS SITUS:** Company profile / agensi branding (Global Creative Office)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-11-siteinspire (laporan-inspeksi-batch-11.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Forma Lab 86
- URL: https://formalab86.example
- Jenis situs: Company profile / agensi branding (Global Creative Office, berbasis London dan New York)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://formalab86.example)
- Halaman kedua: About (https://formalab86.example) — dicapai dari tautan "Our Philosophy" di homepage; page title "About — Forma Lab 86 — Global Creative Office".
- Catatan penting: alamat tautan "Our Philosophy" yang terekspos browser adalah domain staging https://formalab86.example tetapi kliknya resolve ke alamat live https://formalab86.example — halaman yang diobservasi adalah alamat live. Domain staging BUKAN target replika.
- Halaman lain (People, Work, sektor) ada di tautan, tetapi TIDAK dibuka saat observasi — isinya BELUM TERAMATI.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Hero: halaman putih polos, wordmark hitam besar.
- Teks: hitam di atas putih; footer dan CTA teks sans-serif kecil.
- Showreel di halaman About: area abu-abu muda polos (gambar tidak termuat).
- Tidak ada warna lain yang teramati di hero.

## 4. TIPOGRAFI

(described, no font names published)

- Wordmark "Forma Lab 86": serif besar elegan kontras tinggi (goresan tipis dan tebal), ditumpuk dua baris "Forma Lab 86" di atas "Forma Lab 86", terpusat.
- Baris "A Global Creative Office": serif kecil terpusat.
- Footer dan teks call-to-action: sans-serif kecil.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Satu kolom terpusat, sangat minimal, latar putih, teks hitam, white space sangat besar.
- Hero: wordmark besar terpusat; kiri atas ikon pencarian, kanan atas ikon hamburger.
- Di bawah hero: seksi snap full-screen (gambar sektor) — TIDAK TERLIHAT di live view (lihat §7.3).
- Lalu seksi call-to-action dan footer.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://formalab86.example)
1. Header (ikon pencarian kiri atas, wordmark, ikon hamburger kanan atas)
2. Hero (wordmark "Forma Lab 86" + "A Global Creative Office")
3. Seksi snap full-screen — gambar sektor (label dari page data; TIDAK terlihat di live view)
4. Call-to-action — "Have an idea? Let's talk about it." + "Our Philosophy" + "People"
5. Footer

### Halaman About (https://formalab86.example)
1. Header (sama seperti homepage)
2. Heading besar serif terpusat
3. Area showreel (kotak abu-abu muda + tombol "Jump to" — gambar tidak termuat)
4. Rich text (2 paragraf; paragraf kedua terpotong)
5. Sectors
6. Services
7. Clients
8. Awards
9. Locations
10. Careers
11. Navigasi sektor Work
12. Footer (sama seperti homepage)

## 7. PER SECTION

### 7.1 Header (homepage)
- Kiri atas: ikon pencarian lingkaran kecil (kaca pembesar) — tombol "Search toggle".
- Kanan atas: ikon hamburger (tiga garis horizontal) — tombol "Navigation toggle".
- Tengah: wordmark "Forma Lab 86".
- Navigasi tersembunyi di balik hamburger dan pencarian di balik ikon search; keduanya TIDAK dibuka saat observasi, jadi label menu lengkap TIDAK dicantumkan di sini.
- Satu-satunya label navigasi yang terlihat di hero: ikon pencarian, wordmark, dan ikon hamburger.

### 7.2 Hero
- Halaman putih polos.
- Di atas wordmark, teks serif kecil terpusat: "A Global Creative Office".
- Wordmark sangat besar, serif hitam, ditumpuk dua baris: "Forma Lab 86" di atas "Forma Lab 86".
- TIDAK ADA teks atau gambar hero lain di bagian atas.
- Saat load pertama, screenshot pertama hampir seluruhnya putih kosong dengan gambar besar pending di tepi bawah; wordmark muncul setelah sesaat.
- Di load kedua, wordmark lagi-lagi muncul setelah jeda singkat dari capture putih kosong.

### 7.3 Seksi snap full-screen (TIDAK TERLIHAT di live view)
- Homepage dibangun sebagai rangkaian seksi snap full-screen.
- Di page data, setelah hero ada delapan gambar sektor full-screen, urutan labelnya:
  "BEAUTY", "TASTE", "INNOVATION", "HOSIPITALITY", "MT_ANNA&BENEDIKT", "PLACE", "DESIGN", "CULTURE".
- Label "HOSIPITALITY" [sic] — ejaan ini dengan huruf "I" ekstra, persis seperti label gambar yang diekspos browser; nama sektor yang terlihat di tempat lain di situs dieja "Hospitality".
- PENTING — scroll berulang di sesi live (aksi scroll, scroll di dalam area snap, tombol panah, tombol End) TIDAK berhasil memajukan tampilan melewati hero: screenshot tetap di hero wordmark putih, dan hanya strip gradien abu-abu tipis — tepi atas gambar snap berikutnya — yang muncul di bagian paling bawah viewport.
- Gambar sektor TIDAK menjadi terlihat secara terbaca di screenshot live, meskipun labelnya ada di page data. TIDAK ADA gambar sektor yang dideskripsikan seolah-olah terlihat.
- Di build, seksi ini direplika sebagai panel snap full-screen dengan label sektor sebagai teks placeholder (bukan gambar yang terlihat), dan dicatat sebagai BELUM TERAMATI di laporan beda.

### 7.4 Call-to-action (dari page data)
- "A Global Creative Office"
- "Have an idea? Let's talk about it."
- Tombol / tautan: "Our Philosophy"
- "We are looking for brilliant people to join us. Explore the People section to find out more about working at Forma Lab 86."
- Tombol / tautan: "People"

### 7.5 Footer (dari page data)
- Heading: "A Global Creative Office".
- Alamat: "1 Orchard Ln." dan "LONDON"; "18 Linden St." dan "NEW YORK" — masing-masing dengan jam live "00:00:00" saat capture.
- "Proudly part of" dengan tautan "Northwind Group Website".
- Tautan footer: "Ask a Question", "Share a Brief", "The New Standard", "Newsletter".
- Toggle "Social" dengan tautan "Instagram" dan "LinkedIn".
- Toggle "Legal" dengan tautan "Privacy & Data", "Cookies", "Responsible Disclosure".
- Toggle "Policies" dengan tautan "Client Privacy", "Supplier Privacy", "Recruitment Privacy".
- TIDAK ADA baris tahun copyright yang terbaca di ekstraksi teks footer.

### 7.6 Dialog cookie (muncul sekali, lalu hilang)
- Dialog muncul di kanan bawah, teks terpotong di live view: "We use cookies to offer you a better b..." — ujung kalimat TIDAK dilengkapi.
- Tombol: "Accept all", "Reject all", "Preferences".
- Saat observasi dipilih "Reject all"; dialog lalu hilang dan tidak muncul lagi di load kedua.
- Di build, dialog TIDAK ditampilkan (elemen sekali muncul, sudah ditolak).

### 7.7 Halaman About (https://formalab86.example)
- Capture pertama halaman putih kosong, lalu ter-render: atas, wordmark "Forma Lab 86" yang sama, ikon pencarian dan hamburger.
- Heading besar serif terpusat, verbatim:
  "Forma Lab 86 is a global creative office based in London and New York, driven by an obsession with intelligent creativity."
- Area showreel di bawah heading, label gambar: "FORMA_LAB_SHOWREEL_VIDEO-POSTER". Di screenshot area ini tetap kotak abu-abu muda polos dengan tombol pill terpusat "Jump to" dan chevron bawah kecil; gambar / video showreel masih pending saat capture dan tidak menjadi terlihat. Ini dicatat sebagai kegagalan load di live view, bukan sebagai gambar yang terlihat.
- Rich text di bawah showreel, verbatim penuh:
  "We see creativity and compassion as essential tools in building a world we want to be a part of, believing design has the power to change the way people think, feel, and behave."
- Paragraf kedua dimulai "As a collective of thinkers and makers, we use these tools to give intelligent ideas their most compe..." — sisanya terpotong di ekstraksi teks browser dan TIDAK dilengkapi di sini.

### 7.8 About — Sectors
- Heading: "Beauty", "Culture", "Design", "Fashion", "Innovation", "Hospitality", "Place", "Taste".
- Tautan: "View Beauty", "View Culture", "View Design", "View Fashion", "View Innovation", "View Hospitality", "View Place", "View Taste".
- Body copy beberapa seksi terpotong di ekstraksi dan TIDAK dilengkapi.

### 7.9 About — Services
- Heading: "Strategy", "Brand Creation", "Communications", "Production".
- Daftar layanan (termasuk):
  "Research & Insights", "Architecture", "Brand Platform", "Positioning & Narrative", "Verbal Identity & Copywriting", "Naming", "Sustainability Strategy", "Visual Identity", "Graphic Charter", "Packaging & Product", "Bespoke Typography", "Editorial & Print Design", "Digital Experience Design", "Global Toolkits & Governance", "Brand Planning", "Communication Platform & Strategy", "Experiential & Activations", "Image & Art Direction", "Campaign & Content Creation", "AI-Briefs & Agents", "AI-Powered Asset Creation", "Photo Production", "Print Production", "3D Visualisations", "Industrial Prototyping".

### 7.10 About — Clients
- Daftar klien, urutan persis:
  "Stridewell", "Harbourmore", "Runbrook", "Chanteval", "Maison Celeste", "Corvia", "Dalvora", "Rossi & Bellandi", "Design Coastline", "Elise Laurent", "Five Horizons", "Glenmora", "Hallmont", "Linden Gallery", "Lumeré", "MVLH Group", "Maison Moreau", "Marbury Hotel Group", "Lotus Meridian", "Coastline Design District", "MoCA North", "Copper Shoulder", "Blank Technologies", "Nordtimber", "Peter Smythe", "Pinboardly", "Velora", "Ashwood", "SKVA", "Stella Marlowe", "Sunweave", "The Media Desk", "Tom Dalton", "Regent Crest Hotel Group".

### 7.11 About — Awards
- Teks: "We don't chase awards, but we're always honoured when our work is recognised."
- Baris award:
  - "Design Futures Award" — "Best Design" — "Fieldly"
  - "PackWorks Awards" — "Best CBD Brand" — "Juniper"
  - "Craft&Ad Black Pencil" — "Best Identity" — "G.R Paperworks"
  - "Craft&Ad Pencil" — "Best Campaign" — "Fieldly"

### 7.12 About — Locations, Careers, navigasi Work
- Locations: "London" — "1 Orchard Lane, London, E0 0AA" dan "New York" — "18 Linden Street, New York, NY 00000", masing-masing dengan jam "00:00:00" saat capture.
- Careers: "We're looking for people who are naturally inquisitive, excel at collaboration, and can reduce compl..." (terpotong di ekstraksi; ujungnya TIDAK dilengkapi) dengan tautan "See People".
- Navigasi sektor Work: "View Beauty projects", "View Taste projects", "View Innovation projects", "View Hospitality projects", "View Fashion projects", "View Place projects", "View Design projects", "View Culture projects", "All Work".
- Halaman About memakai footer yang sama seperti homepage. Tidak ada form. Tidak ada login. Tidak ada harga.

## 8. KOMPONEN & INTERAKSI

- Header: tombol "Search toggle" (kaca pembesar, kiri atas) dan "Navigation toggle" (hamburger, kanan atas); keduanya TIDAK dibuka — isi di baliknya BELUM TERAMATI.
- Hero: wordmark muncul (fade / slide) setelah jeda dari capture putih kosong saat load.
- Seksi snap: scroll TIDAK memajukan tampilan melewati hero di sesi live — gambar sektor BELUM TERAMATI.
- Showreel About: tombol pill "Jump to" + chevron bawah terlihat di atas kotak abu-abu muda; gambar / video tidak termuat — TIDAK diklik, perilakunya BELUM TERAMATI.
- Tautan "Our Philosophy" → halaman About (alamat live https://formalab86.example).
- Tautan footer dan toggle "Social" / "Legal" / "Policies": terlihat di page data; TIDAK diklik — tujuannya BELUM TERAMATI.
- Dialog cookie: "Accept all", "Reject all", "Preferences"; "Reject all" dipilih.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Wordmark hero fade / slide masuk saat load (muncul setelah jeda dari capture putih kosong) | Load halaman — hero homepage | Terverifikasi | tidak tercatat |
| 2 | Gambar sektor snap fade in / naik ke tampilan saat scroll | Scroll — seksi snap full-screen | BELUM TERAMATI | tidak tercatat |
| 3 | Transisi snap scroll antar seksi full-screen | Scroll — homepage | BELUM TERAMATI | tidak tercatat |
| 4 | Showreel About memuat / memutar | Load halaman — area showreel About | BELUM TERAMATI | tidak tercatat |
| 5 | Jam live footer berdetak ("00:00:00") | Waktu berjalan — footer | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Buka homepage → capture putih kosong sesaat → wordmark "Forma Lab 86" muncul → scroll TIDAK memajukan tampilan melewati hero (hanya strip gradien abu-abu tipis di bawah viewport).
2. Klik "Our Philosophy" → halaman About → heading besar → area showreel (kotak abu-abu muda + "Jump to", gambar tidak termuat) → rich text → Sectors → Services → Clients → Awards → Locations → Careers → navigasi Work → footer.
3. Dialog cookie muncul di load pertama → klik "Reject all" → dialog hilang, tidak muncul lagi di load kedua.
4. Alur "Search toggle", "Navigation toggle", "People", "Jump to", dan tautan footer: BELUM TERAMATI (tidak dibuka / tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (viewport screenshot 1919 x 998 piksel sumber). Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada teks atau gambar hero lain selain wordmark dan "A Global Creative Office".
- Tidak ada baris tahun copyright yang terbaca di footer.
- Tidak ada harga di situs mana pun yang dikunjungi.
- Tidak ada form di halaman yang dikunjungi.
- Tidak ada sign-in / login.

## 12. YANG BELUM PASTI

- Gambar sektor snap full-screen (isi, warna, komposisi): BELUM TERAMATI — hanya label dari page data ("BEAUTY", "TASTE", "INNOVATION", "HOSIPITALITY" [sic], "MT_ANNA&BENEDIKT", "PLACE", "DESIGN", "CULTURE"); jangan dideskripsikan seolah terlihat.
- Isi di balik "Search toggle" dan "Navigation toggle": BELUM TERAMATI (tidak dibuka).
- Gambar / video showreel About: BELUM TERAMATI (kotak abu-abu muda, tidak termuat).
- Ujung paragraf kedua rich text About ("...their most compe...") dan ujung teks Careers ("...can reduce compl..."): BELUM TERAMATI (terpotong di ekstraksi).
- Ujung teks dialog cookie ("We use cookies to offer you a better b..."): BELUM TERAMATI (terpotong di live view).
- Body copy beberapa seksi About: BELUM TERAMATI (terpotong di ekstraksi).
- Apakah jam footer "00:00:00" berdetak: BELUM TERAMATI (hanya satu nilai capture).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
