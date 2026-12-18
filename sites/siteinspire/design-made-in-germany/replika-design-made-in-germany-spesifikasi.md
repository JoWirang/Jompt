# SPESIFIKASI REPLIKA — Maren Lind 86

- **URL:** https://marenlind86.example (https://marenlind86.example)
- **JENIS SITUS:** Platform desain — design prize (Deutscher Designpreis) + direktori desainer dan agensi + job board untuk desainer
- **Tanggal observasi:** Kamis, 26 November 2026, ~10:40–10:47 UTC (observasi visual live desktop oleh Agot)
- **Tanggal build:** 26 November 2026
- **Catatan:** hex adalah perkiraan visual (bukan nilai dari stylesheet situs asli).

## 1. IDENTITAS

- **Nama situs:** Maren Lind 86
- **URL:** https://marenlind86.example — alamat non-www mendarat di alamat www (https://marenlind86.example)
- **Judul halaman homepage:** "Maren Lind 86"
- **JENIS SITUS:** Platform desain — (a) design prize Jerman ("Deutscher Designpreis für Design aus Deutschland") dengan pendaftaran gratis, pemenang, ranking, dan juri; (b) direktori desainer dan agensi; (c) job board untuk desainer.
- **Tanggal observasi:** Kamis, 26 November 2026, ~10:40–10:47 UTC (observasi visual live desktop).
- **Bahasa situs:** Jerman.
- **Sign-in:** Tidak ada kontrol sign-in yang terlihat.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Hierarki dari navigasi header:

- Homepage: `/` (https://marenlind86.example)
- Bar hitam utama: "DESIGNER" → `/verzeichnis/designer/`; "AGENTUREN" → `/verzeichnis/agenturen/`; "DESIGNPREIS" (aktif) → halaman design prize; "JOBBÖRSE" (dengan badge merah "6") → `/jobs/`; "KONTAKT" → `/kontakt/`
- Bar kuning kedua: "JURYMITGLIEDER" → `/designpreis/jury/`; "GEWINNER" → `/designpreis/gewinner/`; "RANGLISTEN" → `/designpreis/ranglisten/`; "TEILNAHME" → `/einreichung/`; "BEDINGUNGEN" → `/designpreis/teilnahmebedingungen/`
- Halaman kunci yang diamati live: homepage `/`, `/designpreis/jury/`, `/designpreis/gewinner/`, `/designpreis/ranglisten/`, `/einreichung/` (form submission), `/designpreis/teilnahmebedingungen/`, `/verzeichnis/designer/`, `/verzeichnis/agenturen/` (ter-link, tidak dibuka detail), `/jobs/`, `/jobs/jobeintrag/`, `/kontakt/`, `/blog/` (kosong).
- URL yang REDIRECT ke homepage (bukan halaman sendiri, bukan 404): `/pricing`, `/about`, `/contact`, `/careers`.
- `/blog/` (https://marenlind86.example) tetap live tapi halamannya sepenuhnya kosong dan putih, dengan judul browser kosong, tanpa konten dan tanpa heading/teks 404 (diperiksa dua kali).

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Bar header utama, kotak hitam medali hero |
| Kuning | #FFD400 | Bar navigasi kedua, item nav aktif "DESIGNPREIS" |
| Putih | #FFFFFF | Latar halaman, latar kartu |
| Merah | #E30613 | Badge "6" pada "JOBBÖRSE" |
| Abu-abu gelap / hitam-putih | #333333 | Teks isi, potret juri hitam-putih |
| Abu-abu terang | #F2F2F2 | Latar panel / pemisah kartu |

## 4. TIPOGRAFI

- Font: sans-serif grotesque (teramati), tampilan bersih dan fungsional; nama font persis tidak terverifikasi dari stylesheet.
- Judul besar (H1 "Maren Lind 86"): bold, ukuran besar, rata kiri.
- Judul section ("Jurymitglieder", "Unterstützer"): bold, ukuran sedang, rata kiri.
- Teks isi: regular, ukuran sedang, rata kiri.
- Nav bar hitam: huruf kapital semua ("DESIGNER", "AGENTUREN", "DESIGNPREIS", "JOBBÖRSE", "KONTAKT"), regular/medium.
- Nav bar kuning: huruf kapital semua ("JURYMITGLIEDER", "GEWINNER", "RANGLISTEN", "TEILNAHME", "BEDINGUNGEN").
- Tidak ada font serif atau mono yang teramati sebagai font utama.

## 5. LAYOUT UMUM

- Layout container dengan lebar konten terbatas, rata kiri; halaman putih.
- Header dua bar (bar hitam di atas, bar kuning di bawah) yang sticky — tetap menempel di atas saat halaman di-scroll.
- Bar kuning tembus pandang, dengan konten buram terlihat di baliknya saat di-scroll.
- Section dipisahkan oleh jarak vertikal dan judul section rata kiri.
- Kartu juri dalam grid; kartu plan harga dalam baris tiga kolom.
- Radius sudut: kecil / mendekati 0 (teramati). Bayangan: minimal/tidak menonjol.
- TIDAK ADA footer di homepage — halaman berakhir dengan logo "Unterstützer".

## 6. URUTAN SECTION PER HALAMAN

### Homepage `/`
1. Header (bar hitam + bar kuning)
2. Hero — H1 "Maren Lind 86", subtext, baris pendukung, medali perak di kotak hitam, link "Teilnahmebedingungen" dan "Arbeit einreichen"
3. "Jurymitglieder" — 24 kartu potret hitam-putih
4. "Unterstützer" — logo pendukung
5. TIDAK ADA footer

### `/designpreis/jury/`
1. Header
2. Daftar jurymitglieder (24 kartu)

### `/designpreis/gewinner/`
1. Header
2. Daftar pemenang (isi tidak dibuka detail saat observasi)

### `/designpreis/ranglisten/`
1. Header
2. Ranglisten (isi tidak dibuka detail saat observasi)

### `/einreichung/`
1. Header
2. Form submission

### `/designpreis/teilnahmebedingungen/`
1. Header
2. Syarat prize (§1–§12, termasuk §12 "Veranstalter")

### `/verzeichnis/designer/`
1. Header
2. Judul "Deutsche Designer"
3. 14 filter spesialisasi
4. Daftar entri desainer (270+ entri)

### `/verzeichnis/agenturen/`
1. Header
2. Direktori agensi (pola direktori; isi tidak dibuka detail)

### `/jobs/`
1. Header
2. H1 "Maren Lind 86", H2 "Jobs für Designer"
3. Kontrol pencarian lowongan
4. Daftar lowongan (6 "Heute" + lowongan lama)

### `/jobs/jobeintrag/`
1. Header
2. Heading "Stellenanzeige schalten"
3. Tiga kartu plan ("Einzel", "Unlimited", "Paket")
4. Baris di bawah kartu: "Rechnungskauf", "14-Tage Rücktrittsrecht", "Veröffentlichung morgen um 9 Uhr"

### `/kontakt/`
1. Header
2. Form kontak
3. Link sosial (tombol ikon)
4. Detail kontak (nama kontak, alamat pos, "USt-IdNr. DE300792017")

### `/blog/`
1. Halaman PUTIH KOSONG — tanpa konten apa pun, judul browser kosong.

## 7. PER SECTION

### 7.1 Header (semua halaman)
- Bar hitam utama, berurutan: "DESIGNER", "AGENTUREN", "DESIGNPREIS" (aktif, kuning), "JOBBÖRSE" (dengan badge merah "6"), "KONTAKT".
- Bar kuning kedua, berurutan: "JURYMITGLIEDER", "GEWINNER", "RANGLISTEN", "TEILNAHME", "BEDINGUNGEN".
- Header sticky: nav utama hitam dan sub-nav kuning tetap menempel di atas saat konten halaman di-scroll di bawahnya; bar kuning tembus pandang, dengan konten buram terlihat di baliknya.

### 7.2 Hero homepage
- H1: "Maren Lind 86"
- Subtext: "Deutscher Designpreis für Design aus Deutschland"
- Baris pendukung: "Bundesweit verliehene Auszeichnungen zur Würdigung herausragender Designleistungen"
- Gambar utama: medali perak besar di kotak hitam.
- Link/tombol hero di bawahnya: "Teilnahmebedingungen", "Arbeit einreichen".

### 7.3 "Jurymitglieder" (homepage dan `/designpreis/jury/`)
- Judul section: "Jurymitglieder".
- 24 kartu potret hitam-putih. Nama verbatim, berurutan:
  1. "Konrad André"
  2. "Vallois Clovis"
  3. "Alessandri Cordula"
  4. "Prof. Hickmann Fons"
  5. "Dr. Walther Franziska"
  6. "Prof. Grosse Gisela"
  7. "Prof. Rädeker Jochen"
  8. "Gretzinger Katja"
  9. "Prof. Harmsen Lars"
  10. "Prof. Lacour Laurent"
  11. "Prof. de Groot Luc(as)"
  12. "Kerschbaumer Martin"
  13. "Hochleitner Michael"
  14. "Prof. Paulmann Robert"
  15. "Prof. Quass von Deyen Rüdiger"
  16. "Ritter-Höntzsch Serge"
  17. "Prof. Hagmann Sibylle"
  18. "Hartmann Susanne"
  19. "Prof. Schmitz Sybille"
  20. "Prof. Frank Tina"
  21. "Hönow Tobias"
  22. "Keller Tobias"
  23. "Prof. Brückner Ulrike"
  24. "Rausch Ulrike"

### 7.4 "Unterstützer" (homepage)
- Judul section: "Unterstützer".
- Tiga logo pendukung: "Berufsverband Kommunikationsdesign", "Deutscher Designtag", "Maren Lind 86" (logo).
- Halaman berakhir dengan logo "Unterstützer" dan link logo "Maren Lind 86". TIDAK ADA footer, tidak ada link footer, alamat email, nomor telepon, atau baris copyright.

### 7.5 Teilnahmebedingungen (`/designpreis/teilnahmebedingungen/`)
- §1 "Kosten" — "Die Teilnahme und alle damit verbundenen Leistungen sind für alle Teilnehmer dauerhaft kostenfrei." dan "Sämtliche Kosten übernehmen unabhängige Sponsoren."
- §2 "Teilnahme" — terbuka untuk karya yang didesain di Jerman, submission via "Formular".
- §3 "Fristen" — "Arbeiten können fortlaufend eingereicht werden." / "Es gibt keine Einreichungsfristen."
- §4 "Kategorien" — "Marken • Publikationen • Schriften • Verpackungen • Illustrationen", "Plakate • Werbung • Filme • Räume • Produkte".
- §6 "Bewertung" — lima juri kehormatan yang ditunjuk tahunan menilai anonim, sampai 20 poin.
- §8 "Auszeichnung" — medali di akhir tahun, "Ab 8 Punkten: Bronze", "Ab 12 Punkten: Silber", "Ab 16 Punkten: Gold".
- §10 "Siegel" — seal boleh dipakai gratis.
- §12 "Veranstalter", "Gemeinnütziger Verein", link "Impressum".

### 7.6 Form submission (`/einreichung/`)
- Field: "Titel der Arbeit"; upload "Bilder und Videos hochladen (jpg/png/mp4/webp/webm)"; "Agentur / Designer" + "Website" diulang tiga kali; "E-Mail-Adresse" [wajib]; checkbox "Mailbenachrichtigung bei neuen Kommentaren"; tombol "Speichern" dan "Einreichen".
- Kategori form submission: "Marke", "Publikation", "Schrift", "Verpackung", "Plakat", "Illustration", "Raum", "Film", "Werbung", "Produkt".
- Form tidak diisi atau dikirim saat observasi. Pencarian "€" di halaman submission tidak menghasilkan apa-apa.

### 7.7 Direktori desainer (`/verzeichnis/designer/`)
- Judul: "Deutsche Designer".
- 14 filter spesialisasi (lengkap): "Grafikdesigner", "Typedesigner", "Corporatedesigner", "Editorialdesigner", "Verpackungsdesigner", "Illustratoren", "Webdesigner", "Screendesigner", "Interfacedesigner", "Experiencedesigner", "Motiondesigner", "Ausstellungsdesigner", "Fotodesigner", "Produktdesigner".
- 270+ entri (270 link "Homepage" di halaman), masing-masing dengan nama, kota, telepon, email, dan link seperti "Homepage", "Projekte", "Kontakt", "Instagram", "Behance", "Linkedin".
- Tiga entri pertama yang teramati: "Adrian Bauer Berlin", "Simon Prades Offenburg", "Felix Braden Köln".
- Entri ke-4 dan seterusnya tidak dicatat satu per satu — replika menampilkan pola entri + 3 entri pertama + catatan jumlah "270+ entri".

### 7.8 Direktori agensi (`/verzeichnis/agenturen/`)
- Ter-link dari header ("AGENTUREN"), tidak dibuka detail saat observasi. Replika menampilkan halaman pola direktori agensi.

### 7.9 Job board (`/jobs/`)
- Judul halaman: "Designerjobs". H1: "Maren Lind 86". H2: "Jobs für Designer".
- Kontrol pencarian: "Suchbegriff", "Ort / PLZ", "50 km", tombol "Suchen"; tombol "Stellenanzeige schalten".
- Enam lowongan ditandai "Heute" (26 Nov 2026):
  1. "Senior Kommunikationsdesigner" — "Dart" — "Berlin / Neuss"
  2. "Senior Kommunikationsdesigner" — "Serviceplan" — "Hamburg"
  3. "Grafikdesigner" — "EHS" — "Schenefeld"
  4. "Verpackungsdesigner" — "Magellan" — "Düsseldorf"
  5. "Grafikdesigner" — "Fare" — "Remscheid"
  6. "Art Director" — "Storymachine" — "Berlin"
- Lowongan lama:
  1. "23.11. Digital Art Director" — "No Agency" — "Hamburg"
  2. "17.11. Freier Corporate Designer" — "Avenir Policy Agen…" — "Remote"
  3. "25.11. Senior Art Director" — "Serviceplan" — "Hamburg"
- Tidak ada gaji di daftar lowongan.

### 7.10 Iklan lowongan (`/jobs/jobeintrag/`)
- Judul halaman: "Stellenanzeige für Designer schalten – ab 150 €".
- Heading: "Stellenanzeige schalten".
- Teks: "Ohne Registrierung" dan "Refresh alle zwei Wochen".
- Tiga kartu plan:
  - "Einzel" — "150 €", "+19% USt", "1 Anzeige", "1 Monat Laufzeit"
  - "Unlimited" — "300 €", "+19% USt", "1 Anzeige", "Unbegrenzte Laufzeit"
  - "Paket" — "600 €", "+19% USt", "5 Anzeigen", "1 Monat Laufzeit"
- Di bawah kartu: "Rechnungskauf", "14-Tage Rücktrittsrecht", "Veröffentlichung morgen um 9 Uhr".
- Ketiga kartu plan bisa diklik; tidak diklik saat observasi dan tidak ada form yang ditampilkan pada tampilan awal.

### 7.11 Kontak (`/kontakt/`)
- Judul halaman: "Kontakt".
- Field form kontak verbatim, tidak diisi: "Mailadresse (Optional)", "Nachricht", tombol "Nachricht senden".
- DOM form juga mencantumkan field yang tidak terlihat ("website", "email_confirm", "phone"), yang tidak terlihat di halaman.
- Link sosial di bawah form (tombol ikon): "Facebook", "Threads", "Instagram", "Linkedin", "Twitter", "Feed".
- Detail kontak di halaman itu: "Designpreis & Galerie — Martin Rack"; "Verzeichnis & Jobbörse — Andrea Bertsche"; alamat pos "Maren Lind 86", "Im Untern Teich 21A", "76865 Rohrbach"; "USt-IdNr. DE300792017".
- Tidak ada alamat email atau nomor telepon di halaman kontak.
- Teks privasi di `/kontakt/` §3 menyatakan situs memakai cookie, tapi tidak ada banner cookie yang muncul selama sesi observasi. Newsletter disebut di privasi halaman kontak §2, tapi tidak ada form newsletter yang terlihat.

### 7.12 Blog (`/blog/`)
- URL tetap live di https://marenlind86.example tapi halamannya sepenuhnya kosong dan putih, dengan judul browser kosong, tanpa konten dan tanpa heading/teks 404 (diperiksa dua kali). Tidak ada padanan blog yang ditemukan atau ter-link dari halaman yang dikunjungi.

### 7.13 Gewinner & Ranglisten
- Halaman `/designpreis/gewinner/` dan `/designpreis/ranglisten/` ter-link dari bar kuning, tidak dibuka detail saat observasi. Replika menampilkan halaman pola dengan judul dan catatan bahwa isi detailnya tidak teramati.

## 8. KOMPONEN & INTERAKSI

- Header sticky dua bar (hitam + kuning tembus pandang) — menempel saat scroll (teramati bergerak).
- Lazy loading gambar — potret juri dan logo pendukung awalnya muncul sebagai kotak kosong saat scrolling lalu dimuat masuk (teramati bergerak); bukan preloader.
- Kartu plan iklan lowongan bisa diklik — perilaku setelah klik tidak teramati (form/pembayaran di baliknya tidak terlihat).
- Form kontak, form submission, dan pencarian lowongan tampil tapi tidak diisi/dikirim saat observasi — perilaku submit tidak teramati.
- Filter direktori desainer (14 spesialisasi) — perilaku klik tidak teramati.
- Badge merah "6" pada "JOBBÖRSE" — statis.
- Item nav aktif "DESIGNPREIS" ditandai kuning — statis.
- Hover tidak diuji.
- TIDAK ADA carousel, marquee, animated counter, animasi scroll-reveal, auto-advance, loader, cookie banner, pop-up, modal, atau autoplay video.

## §8A — Tabel Gerakan Animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Header sticky menempel saat scroll (bar hitam + bar kuning tetap di atas) | Scroll halaman | Nav utama hitam dan sub-nav kuning tetap menempel di atas saat konten halaman di-scroll di bawahnya; bar kuning tembus pandang, dengan konten buram terlihat di baliknya | 500ms (transition: transform 500ms — #flyingnavigationpaper, CSS) | V |
| 2 | Lazy loading gambar (kotak kosong → gambar muncul saat scroll) | Scroll ke tampilan | Potret juri dan logo pendukung awalnya muncul sebagai kotak kosong saat scrolling lalu dimuat masuk | 600ms (transition: opacity 600ms — .jury-item, CSS) | V |
| 3 | Klik kartu plan iklan lowongan | Klik kartu "Einzel" / "Unlimited" / "Paket" | Kartu bisa diklik; form/pembayaran apa pun di baliknya tidak terlihat karena tidak diklik | tidak tercatat | B |
| 4 | Submit form kontak | Klik tombol "Nachricht senden" | Form tidak diisi atau dikirim; perilaku setelah submit tidak teramati | tidak tercatat | B |
| 5 | Submit form submission | Klik tombol "Speichern" / "Einreichen" | Form tidak diisi atau dikirim; perilaku setelah submit tidak teramati | tidak tercatat | B |
| 6 | Pencarian lowongan | Klik tombol "Suchen" | Hasil pencarian tidak teramati; form tidak dikirim | tidak tercatat | B |
| 7 | Klik filter direktori desainer | Klik salah satu dari 14 filter spesialisasi | Perilaku filter (apakah daftar berubah) tidak teramati | tidak tercatat | B |
| 8 | Perilaku mobile / responsif | Buka di layar kecil | Layout/responsivitas mobile tidak terverifikasi | tidak tercatat | B |
| 9 | Hover pada nav, kartu, dan tombol | Arahkan kursor | Hover tidak diuji | 500ms (transition: all 500ms — link nav #flyingnavigationpaper a b; color 500ms saat hover menu mobile, CSS) | B |
| 10 | Carousel | — | Tidak ada carousel yang teramati di halaman mana pun | tidak tercatat | X |
| 11 | Marquee / ticker berjalan | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 12 | Animated counter (angka menghitung naik) | — | Tidak ada animated counter yang teramati | tidak tercatat | X |
| 13 | Animasi scroll-reveal | — | Tidak ada animasi scroll-reveal yang teramati | tidak tercatat | X |
| 14 | Auto-advance / slideshow otomatis | — | Tidak ada auto-advance yang teramati | tidak tercatat | X |
| 15 | Loader / preloader / spinner | Muat halaman | Tidak ada loading screen, spinner, atau indikator progress di halaman mana pun; halaman langsung ter-render | tidak tercatat | X |
| 16 | Cookie banner / pop-up / modal | Muat halaman | Tidak ada cookie banner, pop-up, atau modal di halaman mana pun yang dikunjungi | tidak tercatat | X |
| 17 | Autoplay video / video player | Muat halaman | Tidak ada elemen video, tombol play, autoplay, atau durasi video di halaman mana pun | tidak tercatat | X |

Terdokumentasi: 2 gerakan. Belum teramati: 15 gerakan/elemen.

## 9. ALUR

- **Prize (Teilnahme):** buka homepage → klik "Arbeit einreichen" / "TEILNAHME" → form submission (`/einreichung/`) → isi "Titel der Arbeit", upload "Bilder und Videos hochladen (jpg/png/mp4/webp/webm)", isi "Agentur / Designer" + "Website" (tiga kali), isi "E-Mail-Adresse" [wajib], opsional checkbox "Mailbenachrichtigung bei neuen Kommentaren" → tombol "Speichern" / "Einreichen". Perilaku setelah submit tidak teramati.
- **Iklan lowongan:** buka `/jobs/` → klik "Stellenanzeige schalten" → `/jobs/jobeintrag/` → pilih kartu plan ("Einzel" / "Unlimited" / "Paket"). Form/pembayaran di balik kartu tidak teramati.
- **Kontak:** buka `/kontakt/` → isi "Mailadresse (Optional)" dan "Nachricht" → klik "Nachricht senden". Perilaku setelah submit tidak teramati.
- **Cari lowongan:** buka `/jobs/` → isi "Suchbegriff" dan "Ort / PLZ", pilih "50 km" → klik "Suchen". Hasil pencarian tidak teramati.
- **Prize gratis:** partisipasi dinyatakan gratis (§1 "Kosten": "Die Teilnahme und alle damit verbundenen Leistungen sind für alle Teilnehmer dauerhaft kostenfrei."). Tidak ada subscription plan, harga, billing toggle, free plan, atau trial di mana pun untuk prize.
- **Redirect:** `/pricing`, `/about`, `/contact`, `/careers` semuanya redirect ke homepage (bukan 404).

## 10. RESPONSIF

- Observasi dilakukan di desktop live. Layout/responsivitas mobile TIDAK terverifikasi — tidak tercatat.
- Replika memakai layout yang menyusut secara wajar (grid kartu melipat, nav membungkus) tanpa mengarang perilaku mobile spesifik.

## 11. YANG TIDAK ADA

- TIDAK ADA footer di homepage (dan tidak ada link footer, alamat email, nomor telepon, atau baris copyright di homepage).
- TIDAK ADA halaman `/pricing`, `/about`, `/contact`, `/careers` — keempat URL itu redirect ke homepage.
- TIDAK ADA konten di `/blog/` — halaman putih kosong, judul browser kosong.
- TIDAK ADA subscription plan, harga, billing toggle, free plan, atau trial untuk prize (prize "kostenfrei"/gratis).
- TIDAK ADA loader, spinner, atau indikator progress.
- TIDAK ADA elemen video, tombol play, autoplay, atau durasi video.
- TIDAK ADA cookie banner, pop-up, atau modal.
- TIDAK ADA sign-in.
- TIDAK ADA gaji di daftar lowongan.
- TIDAK ADA alamat email atau nomor telepon di halaman kontak.
- TIDAK ADA carousel, marquee, animated counter, scroll-reveal, atau auto-advance.
- TIDAK ADA form newsletter yang terlihat (meskipun newsletter disebut di privasi §2).
- TIDAK ADA angka uang di homepage, halaman kontak, halaman syarat, halaman submission, atau daftar lowongan. Satu-satunya angka uang adalah harga iklan lowongan: "150 €", "300 €", "600 €", masing-masing "+19% USt".

## 12. YANG BELUM PASTI

- Layout/responsivitas mobile.
- Sign-in (tidak ada kontrol sign-in yang terlihat).
- Isi halaman Gewinner, Ranglisten, dan juri individual (tidak dibuka detail).
- Halaman profil desainer/agensi individual.
- Isi direktori Agenturen (tidak dibuka detail).
- Halaman detail lowongan individual (dan gaji di sana).
- Kartu plan iklan lowongan dan form/pembayaran apa pun di baliknya.
- Perilaku form submission, form kontak, dan hasil pencarian lowongan.
- Link media sosial (tidak diklik).
- Halaman `/blog/` kosong di luar rendering kosongnya (tidak ada konten yang ditemukan untuk diverifikasi).
- Cookie banner apa pun yang mungkin muncul setelah interaksi (tidak diklik, sesuai instruksi).
- Pemutaran video (tidak ada video player yang teramati).
- Newsletter yang disebut di privasi halaman kontak §2 (tidak ada form newsletter yang terlihat).
- Apa pun di bawah konten yang awalnya terlihat di halaman yang tidak di-scroll sampai akhir.
- Apakah halaman selain homepage punya footer — tidak teramati; replika tidak menambahkan footer di halaman mana pun.
- Nama font persis dan nilai hex persis (hex di §3 adalah perkiraan visual).
