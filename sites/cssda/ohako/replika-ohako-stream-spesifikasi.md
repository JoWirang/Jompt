# Spesifikasi Replika 1:1 — Broadsheet Press — https://broadsheetpress.example

Gabungan No. 585 (DPS batch 77, CSSDA; DPS #385). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tombol "Start" dan kartu karakter, reload 1×, satu halaman kedua dibuka (/characters, internal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie notice yang terlihat.

## 1. Identitas

- Nama situs: Broadsheet Press (logo "NO18™", digambar sebagai "NO18").
- URL: https://broadsheetpress.example
- Jenis: situs profil musik — mengurutkan selera musik ke 16 tipe; homepage panjang + halaman kedua /characters internal.
- Bahasa: Inggris (nav bahasa: "JA", "EN", "KO", "ZH").
- Tidak ada login gate atau age gate; tidak ada cookie notice yang terlihat.

## 2. Struktur

- Halaman berlatar hitam dengan teks putih, warna cerah per karakter (ungu, biru, hijau, pink, kuning), tombol "Start" hijau terang.
- Urutan halaman: nav atas — hero karakter full-screen (auto-rotating) — grid karakter — "HOW TO PLAY" (carousel tiga langkah) — "HOW TO READ THE CODE" (kartu slider) — footer dengan jam live dan logo raksasa "NO18™".

## 3. Warna

- Latar hitam; teks putih.
- Warna cerah per karakter — ungu, biru, hijau, pink, kuning.
- Tombol "Start" hijau terang.
- H1 terlihat dalam blok highlight ungu dan biru di samping "Broadsheet Press".
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Nama karakter memakai huruf besar tebal.
- Isi memakai huruf kecil polos.
- Logo "NO18™" (digambar sebagai "NO18").
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero full-screen dengan karakter besar dan kode tipe.
- Grid karakter (kartu-kartu tipe).
- "HOW TO PLAY" sebagai carousel horizontal tiga langkah.
- "HOW TO READ THE CODE" sebagai kartu-kartu slider dengan bar segmen.
- Footer dengan jam live dan logo raksasa.

## 6. Komponen

- Nav atas: "JA", "EN", "KO", "ZH", "Start".
- Logo "NO18™" / "Broadsheet Press".
- Hero carousel karakter dengan progress bar "Time until the next type".
- Grid karakter: The Shimmer BCDT, The Observer MCST, The Socialite BEDA, The Night Owl MEDT, The Late-Nighter MCDT, The Introspective MCSA.
- "HOW TO PLAY" — tiga langkah bernomor 01/02/03.
- "HOW TO READ THE CODE" — kartu slider DANCEABILITY dan ACOUSTICNESS (masing-masing "40%").
- Tombol "Start" dan tautan "See all characters".
- Footer: "Music Profile by Broadsheet Press", jam live, "Home", "Characters", "Privacy Policy", "Terms", "Credits", "© 2026 Broadsheet Press", logo raksasa "NO18™".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "Your taste in music, sorted into 16 types" (terlihat dalam blok highlight ungu dan biru di samping "Broadsheet Press")
- Logo: "NO18™" / "Broadsheet Press" (logo digambar sebagai "NO18")
- "SATURDAY, NOVEMBER 28, 2026" / "The Observer" / "THE OBSERVER" / "TYPE / MCST" (load pertama); setelah reload hero menunjukkan "The Late–Nighter" / "TYPE / MCDT"
- Sub-copy: "We turn the songs and artists you love into one of 16 music types."
- Nav: "JA", "EN", "KO", "ZH", "Start"
- "The Shimmer BCDT" / "The Observer MCST" / "The Socialite BEDA" / "The Night Owl MEDT" / "The Late-Nighter MCDT" / "The Introspective MCSA"
- "HOW TO PLAY" / "Three steps to play"
- "01" / "Search for songs and artists you love" / "Press "Start" and type a name. Search by artist or by song."
- "02" / "Pick songs and run the analysis" / "Pick five or more songs or a playlist [terpotong]"
- "03" / "Meet your type, [terpotong] the card" [terpotong]
- "HOW TO READ THE CODE" / "Four axes, four letters"
- "Move the handle to see what kind of songs listeners at each end tend to play." [terpotong]
- "DANCEABILITY" — "You tend to play songs to sit with and listen closely." / "S" / "Still" / "40%"
- "ACOUSTICNESS" — "You tend to play acoustic songs that let live instruments ring." / "A" / "Acoustic" / "40%"
- "Start" / "See all characters"
- Footer: "Music Profile by Broadsheet Press" / "Nov.28,2026 06:04:55" dan kemudian "Nov.28,2026 06:06:30" / "Home", "Characters", "Privacy Policy", "Terms", "Credits" / "© 2026 Broadsheet Press" / logo raksasa footer "NO18™"

## 8. Animasi

- Waktu: carousel karakter hero berputar otomatis (The Observer → The Socialite → The Late-Nighter → The Neon Kid → The Concertgoer/The Storyteller) + progress bar "Time until the next type" terisi.
- Scroll: kartu grid karakter slide/fade in.
- Scroll: langkah "HOW TO PLAY" geser horizontal dalam carousel.
- Scroll: slider "HOW TO READ THE CODE" — bar segmen terisi + nilai muncul (DANCEABILITY 40%, ACOUSTICNESS 40%).
- Waktu: jam footer tick per detik ("06:04:55" → "06:06:30").
- Hover tombol "Start"/kartu karakter: tidak ada perubahan jelas.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris 1 di §8A.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Waktu — carousel karakter hero berputar otomatis + progress bar "Time until the next type" terisi | Terverifikasi | 650ms (0.65 detik), cubic-bezier(.65,.05,.2,1); fade 0.6 detik ease-out (interval rotasi tetap tidak tercatat) | Transisi pergantian karakter; interval rotasi tidak terpetakan |
| 2 | Scroll — kartu grid karakter slide/fade in | Terverifikasi | tidak tercatat | Kartu grid karakter |
| 3 | Scroll — langkah "HOW TO PLAY" geser horizontal dalam carousel | Terverifikasi | tidak tercatat | Carousel langkah |
| 4 | Scroll — slider "HOW TO READ THE CODE": bar segmen terisi + nilai muncul (DANCEABILITY 40%, ACOUSTICNESS 40%) | Terverifikasi | tidak tercatat | Nilai dibangun settled 40% |
| 5 | Waktu — jam footer tick per detik ("06:04:55" → "06:06:30") | Terverifikasi | tidak tercatat | Jam JS nyata, tick per detik; tanggal "SATURDAY, NOVEMBER 28, 2026" via JS |
| 6 | Hover — tombol "Start"/kartu karakter | BELUM | tidak tercatat | Tidak ada perubahan jelas |

Terverifikasi: 5 animasi. Belum teramati: 1 animasi.

## 9. Halaman kedua

- "See all characters" — https://broadsheetpress.example
- Intro: "The 16 types split into four groups by the first two letters of the code (MC / BC / ME / BE), then by the last two. Pick a type to see how its code reads and the songs it tends to play."
- Grid: "MC · The Whisper" — "The Observer" "MCST", "The Late–Nighter" "MCDT", "The Introspective" "MCSA", "The Grown-up" "MCDA"; "BC · The Hum" — "The Daydreamer" "BCST", "The Shimmer" "BCDT", "The Storyteller" "BCSA", "The Weekender" "BCDA"; "ME · The Growl" — "The Connoisseur", "The Night Owl", "The Sentimentalist", "The Passionate" (kode di bawah fold, [terpotong]).
- Halaman kedua ini dibangun di build sebagai view kedua (klik "See all characters" / "Characters"; tautan kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Logo "NO18™" (digambar sebagai "NO18") — di build logo dibangun sebagai teks "NO18™".
- Tanggal "SATURDAY, NOVEMBER 28, 2026" + footer "Nov.28,2026 06:04:55" — tanggal/jam live, dibangun JS nyata (tanggal live format "WEEKDAY, MONTH DD, YYYY" huruf besar; jam footer live format "Mon.D,YYYY HH:MM:SS" tick per detik).
- Carousel hero (§8A baris 1, Terverifikasi): transisi pergantian karakter 650ms (0.65 detik), cubic-bezier(.65,.05,.2,1) + fade 0.6 detik ease-out; interval rotasi otomatis TETAP tidak tercatat — di build rotasi memakai interval stand-in 8 detik yang tidak diklaim sebagai nilai terukur; progress bar "Time until the next type" terisi mengikuti interval stand-in itu; dicatat di laporan-beda.
- Slider "HOW TO READ THE CODE" (§8A baris 4, Terverifikasi, tidak tercatat): di build bar segmen dibangun terisi settled 40% untuk DANCEABILITY dan ACOUSTICNESS; nilai VALENCE dan ENERGY tidak dibangun (§12).
- "See The Observer" adalah tautan tersembunyi (slide carousel off-screen) — tidak dipakai; "See all characters" dipakai sebagai halaman kedua.
- Jam footer (§8A baris 5): dibangun JS nyata, tick per detik.
- Hover "Start"/kartu karakter (§8A baris 6, BELUM): tidak ada perubahan jelas — di build tidak ada hover state khusus.
- Tidak ada video yang main; tidak ada form yang diisi; tidak ada harga.

## 12. Yang TIDAK direplika / tidak teramati

- Kode grup ME (The Connoisseur, The Night Owl, The Sentimentalist, The Passionate) di bawah fold [terpotong] — tidak dibangun, tidak dilengkapi.
- Grup BE tidak terlihat — tidak dibangun.
- Langkah "HOW TO PLAY" 02 "Pick five or more songs or a playlist [terpotong]" + 03 "Meet your type, [terpotong] the card" — terpotong; bagian terpotong tidak dibangun dan tidak dilengkapi.
- "Move the handle to see what kind of songs listeners at each end tend to play." [terpotong] — bagian terpotong tidak dilengkapi.
- Nilai slider VALENCE dan ENERGY TIDAK tertangkap — tidak dibangun.
- Tidak ada cookie notice, pop-up newsletter, atau chat widget yang terlihat; tidak ada yang dibangun.
