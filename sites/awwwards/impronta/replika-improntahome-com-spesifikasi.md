# Spesifikasi Replika 1:1 — Freja Lind — https://frejalind.example

Gabungan No. 1024 (DPS batch 165, Gelombang 33; Awwwards 200-Tambahan-2 #24). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 1 saja — situs di-SKIP di bawah aturan cookie: modal "Notice" hitam menutupi tengah homepage dan kontrol modal TIDAK diklik. Tidak ada scroll, tidak ada hover, tidak ada halaman kedua, tidak ada load 2, tidak ada reload. Teks HANYA dari screenshot (bukan page data). PARTIAL cookie grup #39: header, proyek, dan hero tertangkap di sekitar modal, jadi didraft dengan konten yang tertangkap saja. Tidak ada form yang diisi, tidak ada login.

## 1. Identitas

- Nama situs: Freja Lind
- URL: https://frejalind.example
- Jenis: situs portofolio proyek hunian / interior — homepage proyek dengan foto besar + halaman proyek internal.
- Bahasa: Inggris (jalur /en).
- Tidak ada login gate; modal cookie menutupi tengah homepage.

## 2. Struktur

- Layar loading: "EST. 2002" / "Loading" / lalu kata besar "Space".
- Homepage di balik modal: panel kiri putih + panel samping hitam ("MENU", "WRITE") + foto besar rumah kaca modern saat senja di kanan.
- Urutan halaman: loading — homepage (proyek "Villa MR").

## 3. Warna

- Layar loading: latar biru gelap pekat dengan huruf putih kecil dan satu kata putih sangat besar.
- Homepage: panel kiri putih dengan huruf hitam besar tebal; panel samping hitam dengan huruf putih; foto besar rumah kaca modern saat senja dengan cahaya kuning hangat di dalam rumah.
- Modal cookie hitam dengan teks putih dan tombol biru terang — modal TIDAK dibangun (hanya teksnya di §12).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul dan kata besar memakai huruf tegak polos tebal.
- Label dan navigasi memakai huruf kecil tegak polos.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Layar loading fullscreen, teks kecil di atas dan kata besar di tengah.
- Homepage: panel kiri putih berisi identitas dan judul proyek; panel samping hitam vertikal di tepi untuk "MENU" dan "WRITE"; foto besar memenuhi sisi kanan.
- Tidak ada footer yang teramati (tidak ada scroll).

## 6. Komponen

- Layar loading: "EST. 2002", "Loading", kata besar "Space".
- Header: "Freja Lind", "MENU", "WRITE".
- Area proyek: "01.03", "Project", "ALL PROJECTS", "Living", "Space", "Future", "N°001", "Villa MR", "Italy", "DISCOVER MORE".
- Foto hero: foto warna rumah kaca modern saat senja, cahaya kuning hangat di dalam.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Layar loading: "EST. 2002" / "Loading" / "Space"
- Homepage: "Freja Lind" / "MENU" / "WRITE" / "01.03" / "Project" / "ALL PROJECTS" / "Living" / "Space" / "Future" / "N°001" / "Villa MR" / "Italy" / "DISCOVER MORE"

## 8. Animasi

- Layar loading: "Loading" di latar biru gelap, lalu kata besar "Space" — hanya dua status statis yang tertangkap, tidak ada gerak tertangkap di tengah transisi.
- Kemunculan modal cookie: modal hitam muncul menutupi tengah homepage — kemunculan saja, tidak ada gerak tertangkap.
- Tidak ada animasi lain yang teramati (tidak ada scroll, tidak ada hover).
- Tidak ada durasi animasi yang terukur dari observasi browser; tidak ada fill dari inspeksi terminal (§8A 0/2).

### 8A. Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Page load | Layar loading fullscreen | Kata "Loading" di latar biru gelap, lalu kata besar "Space" muncul/berubah | BELUM | tidak tercatat | Loading indicator; hanya dua status statis tertangkap, tidak ada gerak tertangkap di tengah transisi |
| 2 | Page load | Modal "Notice" hitam | Modal muncul menutupi tengah homepage | BELUM | tidak tercatat | Kemunculan saja, tidak ada gerak tertangkap; modal cookie TIDAK dibangun |

Terverifikasi: 0 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang dibuka — situs di-skip di bawah aturan cookie (modal TIDAK diklik), jadi tidak ada halaman kedua yang dibangun atau didokumentasikan isinya.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL cookie grup #39: modal "Notice" hitam menutupi tengah homepage; header, proyek, dan hero tertangkap di sekitar modal. Konten yang dibangun hanya yang tertangkap; modal cookie TIDAK dibangun (teksnya di §12).
- Stand-in build: layar loading di build tampil lalu beralih otomatis ke homepage setelah 2 detik. Angka 2 detik adalah stand-in build (bukan durasi terukur); §8A baris 1 tetap "tidak tercatat".
- Foto rumah kaca dibangun sebagai kotak berlabel (bukan foto asli); tidak ada aset foto yang diunduh.
- "Space" muncul dua kali di observasi (kata besar di layar loading dan kata "Space" di area proyek homepage) — keduanya dibangun apa adanya di tempatnya masing-masing.
- Tidak ada scroll, hover, atau halaman kedua yang teramati; tidak ada yang dibangun untuk itu.
- Tidak ada form yang diisi; kontrol modal cookie TIDAK diklik.

## 12. Yang TIDAK direplika / tidak teramati

- Teks modal cookie (hitam, "Notice", tengah halaman) — dicatat di sini saja, TIDAK dibangun: "We (frejalind.example) and selected third parties (6) use cookies or similar technologies for technical purposes and, with your consent, for experience, measurement and "marketing (personalised ads)" as specified in the cookie policy. You can freely give, deny, or withdraw your consent at any time by accessing the preferences panel. Denying consent may make related features unavailable. Use the "Accept all" button to consent. Use the "Reject all" button or close this notice to continue without accepting. Necessary Experience Measurement Marketing Learn more Reject all Accept all"
- Isi halaman di bawah hero — tidak teramati (tidak ada scroll) → tidak dibangun.
- Efek hover apa pun — tidak teramati (tidak ada hover) → tidak dibangun.
- Halaman kedua — tidak dibuka → tidak dibangun.
- Footer — tidak teramati → tidak dibangun.
