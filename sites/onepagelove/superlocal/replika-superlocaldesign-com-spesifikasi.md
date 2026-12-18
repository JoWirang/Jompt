# Spesifikasi Replika 1:1 — Chronicle Nine Lab — https://chronicleninelab.example

Gabungan No. 524 (DPS batch 65, OnePageLove). Diobservasi live 28 Nov 2026 (~03:07–03:19 Makkah). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka ("Mint your coin", /en/acunar). Tidak ada form yang diisi, tidak ada login, tidak ada kontrol cookie yang diklik. Headline huruf titik-titik adalah tipografi grafis (bukan teks HTML — headline + "circulate" 0× di HTML mentah dan di semua 18 chunk JS); drafting memakai teks yang terlihat di screenshot.

## 1. Identitas

- Nama situs: Chronicle Nine Lab
- URL: https://chronicleninelab.example (redirect dari chronicleninelab.example)
- Jenis: situs Chronicle Nine Lab desain, satu homepage + halaman kedua "Mint your coin".
- Bahasa: Inggris (halaman kedua memakai sebagian kata Spanyol: "Setiembre", "MINT NO. ABIERTA").
- Tidak ada login gate atau age gate. Tidak ada banner cookie yang teramati di homepage.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Hero bergradien abu-abu ke oranye dengan tekstur halftone bertitik; teks putih/oranye/ungu; navigasi berupa pill.
- Headline besar bertitik; tanggal jadwal berhuruf outline bertitik; pita hari jadwal putih/oranye.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat di bagian ini (nilai terukur hanya di section INSPEKSI TERMINAL pada prompt final).

## 3. Header dan navigasi

- Nav berupa pill: "sprlcl" (pill hitam), "Lineup", "Schedule", "Packs" (pill putih), "Mint your coin" (pill lilac/pink).
- Hover pill "Mint your coin": tidak ada perubahan jelas yang tertangkap di screenshot.
- Hover pill "Lineup": pill berubah oranye dan membesar.

## 4. Hero

- "Chronicle Nine Lab 2026" bertitik di kiri bawah; "07-12 SEPTEMBER" di kanan bawah; gugus titik-titik hitam kecil membentuk satu bentuk di tengah.
- Headline besar bertitik: "THE BEST IDEAS ARE MADE TO CIRCULATE." — pada satu screenshot saat reveal tengah berjalan, headline terbaca sebagai "HE ES I EA AR" / "LA E" (artefak reveal, BUKAN teks berbeda); headline dibangun lengkap.
- Pada tampilan lain terbaca: "07-12 September 2026" dan "Third edition of Chronicle Nine Lab design Chronicle Nine Lab."

## 5. Isi homepage

### 5.1 Interlude foto

- Foto-foto bundar melayang (floating circular photographs), tidak ada teks yang terbaca di viewport itu.
- Foto-foto bundar melayang/bergerak pelan (drift) saat load/scroll.

### 5.2 "Schedule"

- "07.09 Monday" berhuruf outline bertitik, "16:00hs" / "Workshop: Light on what's on show" / "Tríos x TATú (UY)" / "Universal".
- "08.09 Tuesday" pada pita oranye.
- "10.09 Thursday", "09:00" / "Workshop Letras Ltda.", "10:00" / "The world cannot be understood…", "14:00" / "Creating small worlds…", "18:00" / "Open studio: FROM".
- "11.09 Friday".
- Pita hari jadwal berubah warna (putih/oranye) saat masuk pandangan.
- Daftar nama lineup tidak tertangkap secara terbaca di screenshot mana pun (lihat §12).

### 5.3 "Packs"

- Tiga kartu putih:
  - "Chronicle Nine Lab" / "$5.600" / "$7.000" / "save $1.400"
  - "Chronicle Nine Lab + Workshop" / "$8.400" / "$10.500" / "save $2.100"
  - "Chronicle Nine Lab + Workshop + Open studio" / "$8.600" / "$10.800" / "save $2.200"
- "Buy pack" (pada kartu tengah).
- Baris benefit tiap kartu tidak tertangkap secara terbaca di screenshot (lihat §12).

### 5.4 "Partners" / "Sponsors"

- "Partners", "Sponsors", dan logo/kata melingkar: "casiopea lab", "Montevideo Shopping", "Chronicle Nine Lab", "LA HOGUERA", "Espacio de Arte Contemporáneo", "/slantls", "FROM:".

## 6. Footer

- "The best ideas are made to circulate.", "Chronicle Nine Lab", "07-12 September 2026", "Montevideo, Uruguay".
- "Lineup", "Schedule", "Packs", "Mint your coin", "Instagram", "Behance", "LinkedIn", "Spotify", "Instagram (IG)".
- "© 2026 Chronicle Nine Lab", "Terms and conditions", "Privacy policy".
- Gambar koin emas di area ini bertuliskan "LA CONFERENCIA DE DISEÑO" / "INTERNACIONAL DE URUGUAY".

## 7. Halaman kedua — "Mint your coin" (https://chronicleninelab.example)

- Gradien abu-abu ke lilac, koin emas besar dengan potret, "URUGUAY · 2026", "07 - 12 SETIEMBRE".
- Bertitik: "07-12" / "Setiembre", "Chronicle Nine Lab" / "2026".
- Kolom "Your name" / "It goes with your coin", "Choose image".
- "A small copy of your photo is used once to carve the portrait and is not kept. The coin gets a public link."
- Bertitik: "MINT YOUR COIN" dan "MINT NO. ABIERTA".
- Form dibangun statis, tidak diisi; potret koin diganti placeholder.

## 8. Animasi

- Saat scroll: huruf headline bertitik dan koin emas assemble/reveal; koin membesar dan bergerak.
- Saat load/scroll: foto bundar melayang/drift di section interlude.
- Saat scroll: pita hari jadwal berubah warna (putih/oranye) saat masuk pandangan.
- Hover pill "Lineup": pill berubah oranye dan membesar.
- Hover pill "Mint your coin": tidak ada perubahan jelas yang tertangkap.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hover pill "Mint your coin" — tidak ada perubahan jelas | Hover, nav | BELUM TERAMATI (tidak ada perubahan jelas tertangkap) | tidak tercatat |
| 2 | Hover pill "Lineup" — pill berubah oranye dan membesar | Hover, nav | BELUM TERAMATI (dibangun sebagai hover state di build; nilai terminal tetap terminal-only) | tidak tercatat |
| 3 | Scroll/hero: huruf headline bertitik + koin emas assemble/reveal, koin membesar dan bergerak | Scroll, hero | Terverifikasi | load-rise 0,8 detik cubic-bezier(.22,.9,.28,1) + koin pop 0,4 detik / pill pop 0,26 detik cubic-bezier(.16,1.16,.3,1) (stagger 60/120 ms) |
| 4 | Foto bundar melayang/drift di interlude | Load/scroll, interlude foto | Terverifikasi | tidak tercatat |
| 5 | Pita hari jadwal berubah warna (putih/oranye) saat masuk pandangan | Scroll, Schedule | BELUM TERAMATI (nilai terminal tetap terminal-only) | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: nav pill — hero ("THE BEST IDEAS ARE MADE TO CIRCULATE." + "Chronicle Nine Lab 2026" + "07-12 SEPTEMBER") — interlude foto bundar — Schedule — Packs — Partners/Sponsors — footer (koin emas). Halaman kedua "Mint your coin" (/en/acunar): koin emas + form statis.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Headline dibangun LENGKAP "THE BEST IDEAS ARE MADE TO CIRCULATE."; tampilan reveal "HE ES I EA AR" / "LA E" adalah artefak reveal, bukan teks berbeda, dan tidak direplika sebagai teks.
- Hover pill "Lineup" dibangun sebagai hover state (oranye + membesar) memakai nilai CSS terukur dari inspeksi terminal; §8A baris 2 TETAP BELUM TERAMATI dan durasinya tidak masuk §8A — kontradiksi ini dicatat apa adanya: nilai hover pill ada di CSS situs (font-size 0.34s / background-color + color 0.22s, lihat section INSPEKSI TERMINAL pada prompt final), tetapi status §8A baris 2 tetap BELUM TERAMATI sesuai keputusan drafting.
- Reveal headline + koin di build memakai nilai terukur baris 3 (load-rise 0,8 detik + koin pop 0,4 detik / pill pop 0,26 detik, stagger 60/120 ms).
- Foto bundar melayang memakai durasi stand-in 3s yang diungkap di sini, di laporan-beda, dan di komentar CSS build; §8A tetap "tidak tercatat".
- Pita hari jadwal dibangun dengan warna yang teramati (pita "08.09 Tuesday" oranye, sisanya putih) tanpa animasi perubahan warna; §8A baris 5 tetap BELUM TERAMATI dan nilai terminal 0,45s tidak masuk §8A.
- Dua judul workshop dikutip dengan "…" persis seperti di laporan observasi ("The world cannot be understood…", "Creating small worlds…"); judul lengkapnya tidak terbaca (lihat §12).
- Potret pada koin (halaman Mint your coin dan koin emas footer) diganti placeholder berlabel; foto asli tidak tersedia.
- Form "Mint your coin" dibangun statis dan tidak diisi.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Nama-nama lineup TIDAK tertangkap secara terbaca di screenshot mana pun — tidak dikutip, tidak dikarang.
- Baris benefit kartu pack TIDAK tertangkap secara terbaca di screenshot — tidak dikutip, tidak dikarang.
- Judul lengkap "The world cannot be understood…" dan "Creating small worlds…" tidak terbaca di screenshot; hanya bentuk dengan "…" seperti di laporan yang dikutip.
- Tidak ada banner cookie, pop-up, atau chat widget yang teramati di situs ini.
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - "07-12 SEPTEMBER" (hero) vs "07-12 September 2026" (tampilan lain) vs "07 - 12 SETIEMBRE" (halaman Mint your coin) — ketiganya seperti yang teramati.
  - "HE ES I EA AR" / "LA E" (headline saat reveal) vs "THE BEST IDEAS ARE MADE TO CIRCULATE." (headline lengkap) — yang pertama adalah artefak reveal, bukan teks berbeda.
  - Nilai hover pill Lineup ada di CSS situs (0.34s/0.22s) vs status §8A baris 2 BELUM TERAMATI — keduanya dicatat apa adanya.
  - Nilai perubahan warna pita ada di CSS situs (0,45s ease-out) vs status §8A baris 5 BELUM TERAMATI — keduanya dicatat apa adanya.
- Nilai terminal lain yang tidak masuk §8A (hanya di section INSPEKSI TERMINAL pada prompt final): marquee 40s, nav-drop 0,7s, breathe-gold 26s / breathe-ice 22s, pase-latido 1,35s, pill-logo-loop 6s, arrow-draw 0,16s, loading-dot 1,1s.
