# Replika — Klara Holm House — Spesifikasi

- URL: https://klaraholmhouse.example
- JENIS SITUS: Portofolio (web/interactive designer, satu halaman + dialog case-study + situs live eksternal tertaut)
- Tanggal observasi: 26 Nov 2026
- hex adalah perkiraan visual

Sumber kebenaran satu-satunya: laporan inspeksi visual di `~/workspace/replika-website-270/inspeksi-visual-batch4-2026-11-26.md`, bagian "## 20. Klara Holm House" dan "Catatan penutup". Text fetch hanya pelengkap; kalau bertentangan, laporan inspeksi menang. Yang tidak terverifikasi ditulis jujur sebagai tidak terverifikasi / tidak tercatat.

## 1. IDENTITAS

- Nama situs: Klara Holm House
- URL: https://klaraholmhouse.example
- JENIS SITUS: Portofolio — web/interactive designer, Tokyo
- Tanggal observasi: 26 Nov 2026
- Bahasa: Inggris (teks utama) + Jepang paralel di section About dan di aturan mode Dream
- Tidak ada harga atau mata uang di mana pun di situs; tidak ada toko.

## 2. PETA SITUS

- Situs ini SATU HALAMAN (single-page, anchor) + dialog case-study (URL sama, overlay) + satu situs live eksternal tertaut.
- Semua tautan nav adalah anchor satu halaman — tidak ada halaman Work/About/Contact terpisah.
- Halaman utama untuk ditiru: homepage mode Wake (satu halaman panjang) + gerbang masuk + mode Dream + dialog case-study Portfolio v1.
- Halaman / URL:
  - `./#top` — atas halaman (tautan logo "Klara Holm House")
  - `./#work` — section (03) SELECTED WORKS
  - `./#about` — section (01) ABOUT (klik "ABOUT" terverifikasi scroll ke section About)
  - `./#contact` — section (06) CONTACT / footer
  - Dialog case-study (URL sama, dibuka dari tombol "Open …" di kartu Works)
  - Situs live eksternal: https://klaraholmhouse.example ("Klara Holm House - Portfolio", Portfolio v1) — halaman hitam dengan particle starburst, "INCEPTURE", "01", "1/3", nav "Klara Holm House" / "ABOUT", "X ©2025", proyek "01 INCEPTURE", "02 Klara Holm House", "03 RIHRIN JAPAN". Situs eksternal ini hanya dicatat, bukan dibangun sebagai halaman replika.
- Tidak ada halaman di balik login / paywall.

## 3. PALET WARNA

hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Layar loader, gerbang masuk, overlay Dream, dunia game Dream (ungu gelap), situs live eksternal |
| Krem pucat | #F2EFE9 | Latar homepage mode Wake |
| Putih / putih pucat | #FFFFFF | Teks di atas latar gelap, shard kaca |
| Navy gelap | #0E1B33 | Section (05) AWARDS |
| Ungu gelap | #2A1A4A | Dunia 3D mode Dream (game) |
| Abu-abu teks | #6B6B6B | Teks sekunder / label (perkiraan) |
| Hitam teks | #111111 | Teks utama di latar krem |

- Tidak ada warna aksen cerah yang terverifikasi sebagai aksen dominan; visual utama adalah shard kaca/es 3D (transparan, memantulkan cahaya).
- Warna pasti dari stylesheet tidak terverifikasi; semua hex di atas perkiraan visual.

## 4. TIPOGRAFI

- Font display: sans-serif grotesque, huruf besar (uppercase) untuk headline besar — berat medium (teramati), bukan extra-bold.
- Font isi: sans-serif, regular, untuk paragraf Inggris dan Jepang.
- Font label/mono: huruf kecil kapital / tracking lebar untuk label seperti "WEB & INTERACTIVE DESIGNER — TOKYO" dan penomoran "(01)".
- H1 hero: "Sites for waking. Worlds for dreaming. Klara Holm House, web and interactive designer, Tokyo." — campuran kalimat biasa (bukan semua kapital).
- Headline About: semua huruf kapital kecuali kata "memory" yang huruf kecil persis seperti aslinya: "I DESIGN AND BUILD WEBSITES THAT STAY WITH YOU LIKE A memory — WHERE WEB, 3D, MOTION AND INTERACTION BECOME ONE EXPERIENCE."
- Alignment: rata kiri untuk sebagian besar teks; "SAY HELLO." raksasa di Contact; tombol "[ ENTER ]" di tengah gerbang.
- Ukuran relatif: H1 hero besar; "SAY HELLO." sangat besar; label kecil; teks isi sedang.
- Line-height dan ukuran piksel pasti tidak tercatat.

## 5. LAYOUT UMUM

- Satu halaman panjang, full-bleed dengan padding sisi (perkiraan visual, tidak tercatat angkanya).
- Nav tetap di atas; toggle "WAKE / DREAM" tetap di tengah bawah.
- Section diberi penomoran "(01)" sampai "(06)" (About, Disciplines, Selected Works, Dream, Awards, Contact — lihat §6; penomoran mengikuti urutan laporan).
- Section Works adalah carousel horizontal yang di-pin (scroll-pinned), bukan carousel yang diklik.
- Radius sudut: kecil / nyaris 0 (perkiraan visual); bayangan: tidak tercatat.
- Shard kaca/es 3D besar mengambang di kanan hero dan muncul lagi di About, Works, Awards, dan Contact.

## 6. URUTAN SECTION PER HALAMAN

Urutan dari atas ke bawah (mode Wake):

1. Loader (layar hitam + counter tiga digit)
2. Gerbang masuk (layar hitam + tombol "[ ENTER ]")
3. Nav tetap + hero (H1, label, tombol "SCROLL TO EXPLORE", tautan "X ↗", shard kaca 3D besar di kanan)
4. (01) ABOUT
5. (02) DISCIPLINES (enam baris)
6. (03) SELECTED WORKS (carousel horizontal yang di-pin, counter "01 / 03")
7. (04) Mode Dream (overlay gelap "LIBER SOMNII" — dibuka dari toggle "DREAM")
8. (05) AWARDS (section navy gelap, "15 awards", shard kaca besar menampilkan "15")
9. (06) CONTACT / footer ("SAY HELLO.", email, tautan X, "STILL AWAKE? — ENTER THE DREAM →", copyright, "BACK TO TOP ↑")
10. Dialog case-study (overlay, URL sama — dibuka dari kartu Works)

## 7. PER SECTION

### 7.1 Loader

- ADA loader. Setiap load dimulai di layar hitam polos dengan counter tiga digit di kanan bawah TANPA tanda %, logo, atau teks lain yang terlihat.
- Snapshot counter yang teramati: "089" (load pertama), "090" (reload 1), "088" lalu "090" (reload 2).
- Durasi bervariasi, hanya kira-kira: ~10 detik load pertama, ~8 detik reload 1, ~18 detik reload 2 (tampak stall di "090").
- Nilai awal/akhir counter tidak terlihat.
- TIDAK ada: tanda %, logo, teks loading, progress bar, spinner.

### 7.2 Gerbang masuk

- Setelah loader muncul gerbang masuk hitam, bukan homepage.
- Tombol "[ ENTER ]" di tengah — satu-satunya elemen yang menonjol di screenshot.
- Teks halaman juga berisi (tidak menonjol):
  - "Klara Holm House — Web & Interactive Designer"
  - "BGM “Nocturne in E-flat major, Op. 9, No. 2” — Frédéric Chopin"
  - "Sound on — turn it off"
  - "WAKING THE WORLD"
  - "©2026"
- Klik "[ ENTER ]" membukanya, dengan suara on secara default.

### 7.3 Nav (tetap)

- "Klara Holm House" (tautan ./#top)
- "WORK" (./#work)
- "ABOUT" (./#about)
- "SOUND ON" (kontrol suara; on secara default setelah masuk)
- "CONTACT" (./#contact)
- Toggle "WAKE / DREAM" tetap di tengah bawah.
- Semua tautan nav adalah anchor satu halaman.

### 7.4 Hero

- Latar krem pucat (mode Wake).
- Label: "WEB & INTERACTIVE DESIGNER — TOKYO"
- H1: "Sites for waking. Worlds for dreaming. Klara Holm House, web and interactive designer, Tokyo."
- Label: "WEB · MOTION", "INTERACTION · 3D · UI/UX"
- Tombol: "SCROLL TO EXPLORE"
- Tautan: "X ↗"
- Shard kaca/es 3D besar mengambang di kanan.

### 7.5 (01) ABOUT

- Headline verbatim (perhatikan "memory" huruf kecil): "I DESIGN AND BUILD WEBSITES THAT STAY WITH YOU LIKE A memory — WHERE WEB, 3D, MOTION AND INTERACTION BECOME ONE EXPERIENCE."
- Paragraf Inggris (awal verbatim): "I work across the digital fields of web design, UI/UX, 3D, interaction, and motion…" (isi lengkap paragraf tidak tercatat kata per kata di laporan — hanya awalannya; replika memakai awal yang terverifikasi dan menandai sisanya tidak tercatat).
- Paragraf Jepang paralel (isi persis tidak tercatat kata per kata di laporan).
- Shard kaca 3D bergerak mengikuti scroll di section ini.

### 7.6 (02) DISCIPLINES

Enam baris, tampil sekaligus:

- "(01) WEB DESIGN — SITES PEOPLE REMEMBER"
- "(02) UI/UX — CLARITY YOU CAN FEEL"
- "(03) 3D — SPACE, LIGHT AND MATERIAL"
- "(04) INTERACTION — THINGS THAT ANSWER BACK"
- "(05) MOTION — TIME AS A DESIGN TOOL"
- "(06) LOGO & GRAPHIC — MARKS THAT HOLD A WORLD"

### 7.7 (03) SELECTED WORKS

- Carousel horizontal yang di-pin dengan counter "01 / 03".
- Tiga kartu:
  1. "PORTFOLIO V2" — 2026 — "Web Design / 3D / Motion / Interaction / Game Design / Development"
  2. "INCEPTURE" — 2025 — "Web Design / 3D / Motion / Interaction / Development"
  3. "PORTFOLIO V1" — 2025 — "Web Design / Logo Design / Graphic Design / Development"
- Setiap kartu punya teks "OPEN THE MEMORY" dan tombol "Open …" (mis. "Open Portfolio v1").
- Tombol shard pixelated mengambang: "Play Retro, an 8-bit version of the dream" — tampak disabled di view Wake yang dicek (lihat §12).

### 7.8 (04) Mode Dream

- Toggle ke "DREAM" membuka overlay gelap.
- Judul: "LIBER SOMNII"
- Buku 3D dengan teks: "How to play", "Move", "Use WASD or the mouse. Nightmares cost life; at zero, you wake.", "TURN THE PAGE →", "START [ESC]".
- Tujuh aturan (masing-masing dengan bahasa Jepang — teks Jepang persis tidak tercatat):
  - "Move"
  - "Attack"
  - "Gather"
  - "Grow"
  - "Fuse"
  - "Overdrive"
  - "Reclaim"
- Menekan Esc justru memulai game, bukan keluar: dunia 3D ungu gelap dengan figur bercahaya dan HUD:
  - "LEVEL · 1"
  - "100"
  - "00:00"
  - "Memories 0 of 3"
  - "Pause"
  - "Sound off"
  - "MOVE / CLICK / SPACE OVERDRIVE"
- Klik "WAKE" kembali ke situs terang.
- Gameplay penuh tidak terverifikasi (hanya detik pertama yang teramati).

### 7.9 (05) AWARDS

- Section navy gelap.
- "15 awards"
- 2026 Portfolio v2:
  - "FWA of the Day" (The FWA)
  - "Site of the Month" (CSS Winner)
  - "Site of the Day" (CSS Winner)
  - "Muzli Picks Honor" (Muzli)
- 2025 INCEPTURE:
  - "FWA of the Day" (The FWA)
  - "Special Kudos" (CSS Design Awards)
  - "Best UI Design" (CSS Design Awards)
  - "Best UX Design" (CSS Design Awards)
  - "Best Innovation" (CSS Design Awards)
  - "Site of the Day" (CSS Winner)
- 2025 Portfolio v1:
  - Set CSS Design Awards yang sama ("Special Kudos", "Best UI Design", "Best UX Design", "Best Innovation") plus CSS Winner "Site of the Day".
- Shard kaca besar menampilkan "15" dengan teks mengorbit: "THE FWA · CSS WINNER · MUZLI · CSS DESIGN AWARDS".

### 7.10 (06) CONTACT / footer

- "SAY HELLO." (raksasa)
- "Send an email ↗" (mailto:hello@klaraholmhouse.example)
- "ELSEWHERE — X ↗" (https://klaraholmhouse.example)
- "STILL AWAKE? — ENTER THE DREAM →"
- "© 2026 Klara Holm House"
- "BACK TO TOP ↑"

### 7.11 Dialog case-study (Portfolio v1 — satu-satunya yang dibuka)

- Dibuka dari "Open Portfolio v1"; URL sama.
- "(CASE STUDY) 03/03"
- "PORTFOLIO V1"
- "BUILT WITH Framer · React"
- "YEAR 2025"
- "ROLE Web Design / Logo Design / Graphic Design / Development"
- Tautan live: "klaraholmhouse.example ↗" (https://klaraholmhouse.example)
- "NEXT PROJECT 01/03 Portfolio V2"
- Ditutup dengan Escape (klik kontrol close-nya ditolak karena covered — kontrol close visual tidak terverifikasi posisinya).
- Gambar besarnya secara visual menampilkan wordmark "INCEPTURE" — situs live v1 membuka di proyek itu.
- Dialog case-study Portfolio v2 dan Incepture TIDAK dibuka selama observasi — isinya tidak terverifikasi.

### 7.12 Situs live eksternal (https://klaraholmhouse.example) — dicatat saja

- Halaman hitam dengan particle starburst.
- "INCEPTURE", "01", "1/3"
- Nav "Klara Holm House" / "ABOUT", "X ©2025"
- Proyek: "01 INCEPTURE", "02 Klara Holm House", "03 RIHRIN JAPAN"

## 8. KOMPONEN & INTERAKSI

- Loader counter tiga digit tanpa % → gerbang "[ ENTER ]" → klik membuka homepage, suara on default.
- Nav anchor satu halaman (scroll ke section).
- Toggle "WAKE / DREAM" di tengah bawah (tetap).
- Works: carousel horizontal yang di-pin; counter maju 01/03 → 02/03 → 03/03 saat scroll.
- Shard kaca 3D besar mengambang/berputar dan bergerak mengikuti scroll di hero, About, Works, Awards, Contact.
- Teks melingkar mengorbit shard.
- Shard pixelated kecil mengikuti kursor.
- Tombol "Play Retro, an 8-bit version of the dream" tampak disabled di view Wake yang dicek.
- Mode Dream: overlay gelap "LIBER SOMNII" + buku 3D; Esc memulai game (bukan keluar); HUD game; "WAKE" kembali ke situs terang.
- Dialog case-study: dibuka dari tombol "Open …"; ditutup dengan Escape.
- BGM: main setelah masuk; dengar 5 detik mengonfirmasi audio tanpa speech; dikreditkan ke Chopin "Nocturne in E-flat major, Op. 9, No. 2"; kontrol "SOUND ON" on secara default setelah masuk. TIDAK ada file audio di replika — kredit hanya dicatat sebagai teks gerbang seperti aslinya.
- Scroll-reveal section.
- Efek hover: tidak dites selama observasi.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Counter loader tiga digit | Load halaman | Counter tiga digit di kanan bawah layar hitam naik tanpa tanda % (snapshot "088", "089", "090") | tidak tercatat | V |
| 2 | Gerbang "[ ENTER ]" muncul | Setelah loader selesai | Layar hitam berganti ke gerbang masuk dengan tombol "[ ENTER ]" di tengah | tidak tercatat | V |
| 3 | Klik "[ ENTER ]" membuka homepage | Klik "[ ENTER ]" | Gerbang terbuka ke homepage mode Wake, suara on secara default | tidak tercatat | V |
| 4 | BGM mulai setelah masuk | Klik "[ ENTER ]" | Musik latar main (terdengar 5 detik, tanpa speech), dikreditkan ke Chopin "Nocturne in E-flat major, Op. 9, No. 2" | tidak tercatat | V |
| 5 | Scroll-reveal section | Scroll, saat masuk viewport | Section muncul saat di-scroll ke viewport | tidak tercatat | V |
| 6 | Works carousel horizontal yang di-pin | Scroll | Section Works menempel sementara kartu bergeser horizontal; counter maju 01/03 → 02/03 → 03/03 | tidak tercatat | V |
| 7 | Shard kaca 3D hero mengambang/berputar | Otomatis / terus-menerus | Shard kaca/es 3D besar di kanan hero mengambang dan berputar | tidak tercatat | V |
| 8 | Shard bergerak mengikuti scroll | Scroll | Shard kaca besar bergerak mengikuti scroll di hero, About, Works, Awards, dan Contact | tidak tercatat | V |
| 9 | Teks melingkar mengorbit shard | Otomatis / terus-menerus | Teks melingkar mengorbit shard (di Awards: "THE FWA · CSS WINNER · MUZLI · CSS DESIGN AWARDS" mengorbit angka "15") | tidak tercatat | V |
| 10 | Shard pixelated kecil mengikuti kursor | Gerakan kursor | Shard pixelated kecil mengikuti posisi kursor | tidak tercatat | V |
| 11 | Toggle DREAM membuka overlay | Klik toggle "DREAM" | Overlay gelap "LIBER SOMNII" dengan buku 3D terbuka | tidak tercatat | V |
| 12 | Esc memulai game Dream | Tekan Esc di overlay Dream | Esc justru memulai game, bukan keluar: dunia 3D ungu gelap dengan figur bercahaya dan HUD muncul | tidak tercatat | V |
| 13 | Klik "WAKE" kembali ke situs terang | Klik "WAKE" | Game/overlay Dream tertutup, kembali ke homepage mode Wake | tidak tercatat | V |
| 14 | Dialog case-study Portfolio v1 terbuka | Klik "Open Portfolio v1" | Dialog "(CASE STUDY) 03/03 — PORTFOLIO V1" terbuka di URL yang sama | tidak tercatat | V |
| 15 | Dialog case-study ditutup | Tekan Escape | Dialog tertutup dengan Escape | tidak tercatat | V |
| 16 | Nav anchor scroll ke section | Klik tautan nav | Halaman scroll ke section tujuan (klik "ABOUT" terverifikasi scroll ke section About) | tidak tercatat | V |
| 17 | Hover state (semua elemen) | Hover | Efek hover tidak dites selama observasi | tidak tercatat | B |
| 18 | Fungsi "PLAY RETRO" | Klik tombol "Play Retro, an 8-bit version of the dream" | Tombol tampak disabled di view Wake yang dicek; fungsinya tidak terverifikasi | tidak tercatat | B |
| 19 | Gameplay Dream di luar detik pertama | Di dalam game Dream | Gameplay di luar detik pertama tidak teramati | tidak tercatat | B |
| 20 | Dialog case-study Portfolio v2 | Klik "Open Portfolio v2" | Dialog tidak dibuka selama observasi; isinya tidak terverifikasi | tidak tercatat | B |
| 21 | Dialog case-study INCEPTURE | Klik "Open Incepture" | Dialog tidak dibuka selama observasi; isinya tidak terverifikasi | tidak tercatat | B |
| 22 | "TURN THE PAGE →" di buku Dream | Klik "TURN THE PAGE →" | Halaman buku tidak dibalik/dites selama observasi | tidak tercatat | B |
| 23 | BGM loop / durasi BGM | Setelah masuk | Apakah BGM loop atau berapa durasinya tidak terverifikasi | tidak tercatat | B |
| 24 | Layout / transisi mobile | Ukuran layar kecil | Layout mobile/responsive tidak terverifikasi | tidak tercatat | B |
| 25 | Pemutaran video | — | Tidak ada video di situs: tidak ada elemen video, player, kontrol, atau durasi di view mana pun | tidak tercatat | X |
| 26 | Cookie banner / pop-up newsletter / form | — | Tidak ada cookie banner, pop-up newsletter, atau form di mana pun | tidak tercatat | X |
| 27 | Loader bermerek / dengan % | — | Tidak ada loader dengan logo, teks loading, atau tanda % — hanya counter tiga digit polos | tidak tercatat | X |

Terdokumentasi: 16 gerakan. Belum teramati: 11 gerakan/elemen.

## 9. ALUR

- Masuk: load → loader counter hitam → gerbang "[ ENTER ]" → klik → homepage mode Wake (suara on default, BGM main).
- Navigasi: klik nav anchor → scroll ke section (WORK / ABOUT / CONTACT); klik logo → atas halaman.
- Works: scroll di section Works → kartu bergeser horizontal, counter 01/03 → 02/03 → 03/03; klik "Open …" → dialog case-study; Escape → dialog tertutup.
- Dream: klik toggle "DREAM" → overlay "LIBER SOMNII" → tekan Esc (atau START) → game dimulai (dunia ungu + HUD) → klik "WAKE" → kembali ke situs terang.
- Contact: klik "Send an email ↗" → mailto:hello@klaraholmhouse.example; klik "X ↗" → https://klaraholmhouse.example klik "STILL AWAKE? — ENTER THE DREAM →" → mode Dream; klik "BACK TO TOP ↑" → atas halaman.
- Tidak ada alur pembelian, form, checkout, atau pendaftaran.

## 10. RESPONSIF

- Observasi dilakukan di desktop (browser cloud).
- Layout mobile/tablet: tidak terverifikasi selama observasi — tidak ditebak.
- Perilaku responsive apa pun tidak tercatat.

## 11. YANG TIDAK ADA

- Tidak ada harga atau mata uang di mana pun; tidak ada toko.
- Tidak ada video (tidak ada elemen video, player, kontrol, atau durasi di view mana pun).
- Tidak ada cookie banner, pop-up newsletter, atau form di mana pun.
- Tidak ada halaman Work/About/Contact terpisah (semua anchor satu halaman).
- Tidak ada loader bermerek / tanda % / progress bar / spinner.
- Tidak ada file audio yang disertakan di replika (BGM hanya kredit teks).
- Tidak ada tombol Add to Cart / Buy / checkout.

## 12. YANG BELUM PASTI

- Timing loader yang pasti dan rentang penuh counter (nilai awal/akhir tidak terlihat; durasi hanya kira-kira ~8–18 detik).
- Loader stall di "090" (~18 detik) di reload ke-2 — anomali teramati, penyebabnya tidak terverifikasi.
- Esc justru memulai game Dream, bukan keluar — perilaku teramati yang berlawanan dengan intuisi; replika meniru sebisa mungkin (tombol START memulai game; Esc di dalam game membuka pause — lihat laporan beda).
- Tombol "PLAY RETRO" tampak disabled di view Wake yang dicek; fungsinya tidak terverifikasi.
- Dialog case-study Portfolio v2 dan Incepture tidak dibuka (hanya Portfolio v1) — isinya tidak terverifikasi.
- Apakah BGM loop atau berapa durasinya — tidak terverifikasi.
- Efek hover — tidak dites.
- Layout mobile — tidak terverifikasi.
- Isi lengkap paragraf Inggris About (hanya awalnya tercatat) dan paragraf Jepang paralel — tidak tercatat kata per kata.
- Teks Jepang di tujuh aturan Dream — tidak tercatat kata per kata.
- Gameplay Dream di luar detik pertama — tidak terverifikasi.
- "TURN THE PAGE →" — tidak dites.
- Di beberapa view, pengecekan gambar browser menandai 1–2 gambar gagal decode sementara screenshot masih menampilkan artwork — tidak ada kesimpulan gambar rusak yang ditarik.
