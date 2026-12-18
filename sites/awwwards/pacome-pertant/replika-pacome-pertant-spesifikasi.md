# Replika — Oakhaven Studio East — Spesifikasi

- URL: https://oakhavenstudioeast.example
- JENIS SITUS: Portofolio (motion & sound designer, Paris)
- Tanggal observasi: 26 Nov 2026
- hex adalah perkiraan visual

Sumber kebenaran satu-satunya: laporan inspeksi visual di `~/workspace/replika-website-270/inspeksi-visual-batch5-2026-11-26.md`, bagian "## 21. Oakhaven Studio East" dan "Catatan penutup". Text fetch hanya pelengkap; kalau bertentangan, laporan inspeksi menang. Yang tidak terverifikasi ditulis jujur sebagai tidak terverifikasi / tidak tercatat.

## 1. IDENTITAS

- Nama situs: Oakhaven Studio East
- URL: https://oakhavenstudioeast.example
- JENIS SITUS: Portofolio — motion & sound designer, Paris ("Oakhaven Studio East ✲ Portfolio")
- Tanggal observasi: 26 Nov 2026
- Bahasa: Inggris (teks utama)
- Tidak ada harga atau mata uang di mana pun di situs; bukan toko.

## 2. PETA SITUS

- Situs ini BANYAK HALAMAN (multi-page), tetapi halaman proyek tidak bisa dibuka selama observasi (semua mengembalikan 404 — lihat §12).
- Halaman utama untuk ditiru: entry screen + homepage (spiral / list) + About + player showreel + halaman error proyek.
- Halaman / URL:
  - `/` — homepage (entry screen dulu, lalu spiral project cards)
  - `/about` — About (dicapai lewat menu)
  - `/projects/paths-of-life` — halaman proyek "Paths of life" (404 selama observasi)
  - `/projects/thought` — halaman proyek "Thought" (404 selama observasi)
  - `/works` — membuka langsung juga mengembalikan 404 (host tanpa fallback deep link)
  - Tautan sosial X/Twitter: https://oakhavenstudioeast.example (tab baru)
  - Kontak: mailto:hello@oakhavenstudioeast.example (bukan halaman terpisah)
- Tidak ada halaman di balik login / paywall.

## 3. PALET WARNA

hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar entry screen, homepage, dan player showreel |
| Hitam / abu sangat gelap | #0A0A0A | Pola grid samar di latar homepage (perkiraan) |
| Hijau glossy | #2FD67A | Sphere smiley hijau/cyan (logo dan ikon inline About) |
| Cyan glossy | #37D9C8 | Sphere smiley (gradasi hijau–cyan, perkiraan) |
| Putih | #FFFFFF | Pill "enter with sound •", pill "menu •", panel menu, teks entry |
| Biru blur | #3B6FE0 | Orb biru blur saat player showreel loading (perkiraan) |
| Ungu | #8A5CFF | Asterisk ungu, ikon inline di paragraf About (perkiraan) |
| Biru swirl | #3B82F6 | Swirl biru, ikon inline di paragraf About (perkiraan) |
| Abu-abu teks | #9A9A9A | Teks sekunder (perkiraan) |

- Warna pasti dari stylesheet tidak terverifikasi; semua hex di atas perkiraan visual.

## 4. TIPOGRAFI

- Font display: sans-serif grotesque, huruf kecil (lowercase) untuk tagline entry ("motion & sound designer", "based in paris") — berat regular/medium (teramati), bukan extra-bold.
- Font isi: sans-serif, regular, untuk paragraf About.
- Font label: huruf kecil dengan pemisah "•" untuk toggle ("spiral • list"), pill ("menu •", "enter with sound •"), dan badge showreel ("showreel • 2025 •").
- Judul karya di list view: huruf kapital di awal kata ("Paths of life", "The disease spread on Clipfeed", "Ah, Psychedelics", "Thought", "Jupiter", "Chromatik", "Digital Travel", "Meridian GT", "The purity revealed") — disalin verbatim, termasuk "Clipfeed" (bukan "Clipfeed").
- Alignment: tagline dan tombol entry di tengah bawah; header kiri/kanan; badge showreel kiri bawah; tombol speaker kanan bawah.
- Ukuran relatif: tagline entry sedang; teks menu di panel putih sedang-besar; paragraf About sedang.
- Line-height dan ukuran piksel pasti tidak tercatat.

## 5. LAYOUT UMUM

- Satu layar penuh hitam dengan pola grid samar di homepage; entry screen layar hitam polos.
- Header homepage: sphere smiley hijau kiri atas (logo, tanpa teks), toggle tengah "spiral • list", pill putih kanan atas "menu •".
- Body homepage: spiral 3D project image cards di tengah; badge showreel kiri bawah; tombol speaker/mute melingkar kanan bawah.
- Tidak ada footer di homepage yang sudah dimasuki.
- Panel menu: panel putih slide masuk dari kanan (overlay).
- Player showreel: full-screen, hitam.
- Radius sudut: pill membulat penuh untuk tombol entry dan "menu •"; kartu spiral persegi dengan sudut kecil (perkiraan visual); bayangan: tidak tercatat.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Entry screen (/)

1. Layar hitam polos
2. Sphere smiley hijau/cyan glossy kecil di tengah
3. Tagline fade in di bawah sphere: "motion & sound designer" / "based in paris"
4. Tombol "enter with sound •" (pill putih) dan "enter without sound" (teks kecil, tengah bawah)

### 6.2 Homepage (setelah masuk)

1. Header: logo sphere kiri atas, toggle "spiral • list" tengah, pill "menu •" kanan atas
2. Spiral 3D project image cards (auto-rotate, tanpa judul di kartu)
3. Badge showreel kiri bawah (teks berputar "showreel • 2025 •" mengelilingi thumbnail)
4. Tombol speaker/mute melingkar kanan bawah
5. Tidak ada headline yang terlihat; tidak ada footer

### 6.3 List view (toggle "list")

1. Daftar 9 karya (lihat §7.3)

### 6.4 About (/about)

1. Paragraf About (di-pin saat scroll)
2. Baris horizontal kartu proyek (masing-masing berlabel "view project")
3. Footer tautan besar "instagram / x / twitter / behance / linkedin"
4. Kredit "design @lou_bq | development @col_dm"

### 6.5 Player showreel (overlay full-screen)

1. Layar hitam + orb biru blur (loading)
2. Scene animasi (bentuk geometris, bola smiley)
3. Kontrol: tombol pause, tombol speaker/volume, strip 4 thumbnail
4. Tidak ada tampilan waktu, progress bar, atau durasi

### 6.6 Halaman error proyek

1. "Server Error", "404", "Page Not Found", "This page either doesn't exist, or it moved somewhere else."
2. Tombol "Reload Page", "Back to Previous Page", "Home Page"

## 7. PER SECTION

### 7.1 Entry screen

- Latar: hitam polos, tanpa loader berpersen, progress bar, teks "loading", atau teks logo.
- Urutan teramati: layar hitam polos → sphere smiley hijau/cyan glossy kecil muncul di tengah → tagline fade in di bawahnya.
- Teks verbatim: "motion & sound designer" / "based in paris".
- Tombol verbatim: "enter with sound •" (pill putih) dan "enter without sound" (teks kecil, tengah bawah).
- ANOMALI JUJUR — keterlambatan entry: kedua tombol entry butuh sekitar 5 menit untuk menjadi terlihat dan bisa diklik setelah setiap full load di sesi observasi (load pertama ~06:14, tombol terlihat ~06:21; load penuh kedua ~06:23, terlihat ~06:28). Sampai saat itu setiap kontrol ada di struktur halaman tapi tidak terlihat, dan setiap klik dilaporkan tertutup overlay; scroll, keyboard Tab/Enter, dan klik koordinat di sphere tidak berpengaruh. Thumbnail showreel berulang kali bolak-balik antara loaded dan failed di berbagai view, jadi delay itu kemungkinan besar load aset yang lambat/berat di sesi ini, BUKAN jeda 5 menit yang didesain — perbedaan itu tidak terverifikasi. REPLIKA TIDAK BOLEH menunda entry 5 menit: entry dibangun langsung tampil, dengan anomali ini dicatat jujur di sini dan di laporan beda.
- Grup "hey !" dan "I'm Oak" ada di struktur halaman, tetapi kata-kata itu TIDAK PERNAH terlihat di screenshot mana pun — jadi TIDAK ADA headline homepage yang terverifikasi secara visual. Replika TIDAK menampilkan "hey !" / "I'm Oak" sebagai headline yang terverifikasi.

### 7.2 Homepage — header

- Logo: sphere smiley hijau kiri atas, tanpa teks.
- Toggle tengah: "spiral • list".
- Pill putih kanan atas: "menu •".
- Tidak ada headline yang terlihat di homepage yang sudah dimasuki.
- Tidak ada footer di homepage yang sudah dimasuki.

### 7.3 Homepage — spiral & list view

- Spiral 3D project image cards: auto-rotate, tanpa judul di kartu (judul hover tidak terverifikasi).
- Toggle ke "list" menampilkan 9 karya, verbatim:
  1. "Paths of life"
  2. "The disease spread on Clipfeed"
  3. "Ah, Psychedelics"
  4. "Thought"
  5. "Jupiter"
  6. "Chromatik"
  7. "Digital Travel"
  8. "Meridian GT"
  9. "The purity revealed"
- Klik "Paths of life" di list view (/projects/paths-of-life) dan klik kartu spiral ("Thought", /projects/thought) keduanya memicu full document load dan server mengembalikan halaman error polos (lihat §7.6). Isi halaman proyek mana pun TIDAK terverifikasi.

### 7.4 Homepage — badge showreel & tombol speaker

- Kiri bawah: badge showreel dengan teks berputar "showreel • 2025 •" mengelilingi thumbnail.
- Kanan bawah: tombol speaker/mute melingkar.
- TIDAK ada yang autoplay saat masuk — situs diam setelah masuk tanpa suara.

### 7.5 Player showreel

- Dibuka dengan klik thumbnail showreel; player full-screen.
- Mula-mula layar hitam dengan orb biru blur (loading), lalu scene animasi (bentuk geometris, bola smiley).
- Kontrol yang terlihat: tombol pause, tombol speaker/volume, dan strip 4 thumbnail.
- TIDAK ada tampilan waktu, progress bar, atau durasi yang terlihat.
- Dengaran 10 detik mengonfirmasi audio tanpa speech, walau masuk tanpa suara.
- Ditutup dengan tombol Escape; tombol close di layar tertutup canvas video.
- TIDAK ada file video asli di replika — showreel disimulasikan dengan canvas/CSS, dicatat jujur di sini dan di laporan beda. TIDAK ada file audio di replika.

### 7.6 Halaman error proyek (404)

- Teks halaman error polos, verbatim: "Server Error", "404", "Page Not Found", "This page either doesn't exist, or it moved somewhere else."
- Tombol: "Reload Page", "Back to Previous Page", "Home Page".
- Membuka /works langsung juga mengembalikan 404 itu, jadi host tidak punya fallback untuk deep link.
- Di replika, halaman proyek tampil sebagai catatan "Project page returned 404 during observation" beserta teks error di atas — isi proyek TIDAK dikarang.

### 7.7 Menu (panel putih)

- Panel putih slide masuk dari kanan.
- Isi verbatim: "works", "about", "contact", email "hello@oakhavenstudioeast.example", lingkaran ikon sosial (Instagram, X, Behance, LinkedIn), dan "close".
- Item menu "contact" adalah tautan mailto ke hello@oakhavenstudioeast.example (terverifikasi dari tautannya sendiri); klik tidak navigasi ke mana pun. Tidak ada halaman kontak atau form kontak.
- Tautan sosial X/Twitter membuka https://oakhavenstudioeast.example di tab baru.

### 7.8 About (/about)

- Paragraf verbatim: "I'm Oakhaven Studio East, motion and sound designer based in Paris. I move shapes and sound to create emotional content. Always playing with rhythm, sound and visual narrative on a 2D and/or 3D canvas. Clean at times, experimental at others."
- Paragraf di-pin saat scroll dan berisi ikon inline kecil (smiley hijau, hourglass, swirl biru, asterisk ungu).
- Di bawahnya baris horizontal kartu proyek (masing-masing berlabel "view project").
- Footer tautan besar verbatim: "instagram / x / twitter / behance / linkedin".
- Kredit verbatim: "design @lou_bq | development @col_dm".

## 8. KOMPONEN & INTERAKSI

- Entry: layar hitam → sphere muncul → tagline fade in → tombol entry (langsung tampil di replika; delay ~5 menit di sesi observasi dicatat sebagai anomali load aset, bukan jeda desain).
- Masuk: klik "enter with sound •" atau "enter without sound" → homepage; tidak ada audio autoplay setelah masuk tanpa suara.
- Spiral: auto-rotate terus-menerus; kartu berpindah antar screenshot yang berjarak detik.
- Toggle "spiral • list": beralih antara spiral 3D dan daftar 9 karya.
- Menu: panel putih slide masuk dari kanan; "close" menutupnya.
- Showreel: klik thumbnail badge → player full-screen (loading orb biru blur → scene animasi); pause, speaker/volume, strip 4 thumbnail; Escape menutup.
- Tombol speaker/mute melingkar kanan bawah homepage.
- About: paragraf di-pin saat scroll.
- Klik karya (list atau spiral) → halaman error 404 (host tanpa fallback deep link).
- Tautan sosial X membuka tab baru https://oakhavenstudioeast.example
- Tidak ada cookie banner, pop-up, modal, atau form di mana pun selama ~20 menit observasi (entry screen, homepage, About, showreel, halaman error). Satu-satunya overlay adalah panel menu dan player showreel.
- Efek hover: tidak dites selama observasi.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Sphere smiley muncul di tengah layar hitam | Load halaman | Layar hitam polos, lalu sphere smiley hijau/cyan glossy kecil muncul di tengah | tidak tercatat | V |
| 2 | Tagline fade in di bawah sphere | Setelah sphere muncul | Teks "motion & sound designer" / "based in paris" fade in di bawah sphere | tidak tercatat | V |
| 3 | Tombol entry menjadi terlihat dan bisa diklik | Setelah load (delay ~5 menit teramati di sesi ini) | Kedua tombol entry ada di struktur halaman tapi tidak terlihat sampai ~5 menit setelah full load; klik sebelum itu tertutup overlay. Kemungkinan load aset lambat, bukan jeda yang didesain — tidak terverifikasi. Replika menampilkan tombol langsung tanpa penundaan | tidak tercatat | V |
| 4 | Klik "enter with sound •" masuk homepage | Klik tombol "enter with sound •" | Masuk ke homepage (spiral); apakah suara main setelah masuk dengan suara tidak dites | tidak tercatat | V |
| 5 | Klik "enter without sound" masuk homepage | Klik tombol "enter without sound" | Masuk ke homepage; situs diam setelah masuk tanpa suara | tidak tercatat | V |
| 6 | Tidak ada audio autoplay setelah masuk | Masuk tanpa suara | Situs diam setelah masuk tanpa suara; tidak ada yang autoplay | tidak tercatat | V |
| 7 | Spiral 3D auto-rotate | Otomatis / terus-menerus | Kartu spiral berpindah antar screenshot yang berjarak detik; tanpa judul di kartu | tidak tercatat | V |
| 8 | Teks badge showreel berputar | Otomatis / terus-menerus | Teks "showreel • 2025 •" berputar mengelilingi thumbnail di kiri bawah | tidak tercatat | V |
| 9 | Toggle "spiral • list" beralih tampilan | Klik toggle | Beralih antara spiral 3D dan list view 9 karya | tidak tercatat | V |
| 10 | List view menampilkan 9 karya | Klik "list" pada toggle | Daftar 9 karya tampil: "Paths of life", "The disease spread on Clipfeed", "Ah, Psychedelics", "Thought", "Jupiter", "Chromatik", "Digital Travel", "Meridian GT", "The purity revealed" | tidak tercatat | V |
| 11 | Panel menu slide masuk dari kanan | Klik pill "menu •" | Panel putih slide masuk dari kanan dengan "works", "about", "contact", email, ikon sosial, dan "close" | tidak tercatat | V |
| 12 | Panel menu ditutup | Klik "close" | Panel menu tertutup, kembali ke homepage | tidak tercatat | V |
| 13 | Player showreel terbuka full-screen | Klik thumbnail showreel | Player full-screen terbuka | tidak tercatat | V |
| 14 | Player showreel: layar hitam + orb biru blur | Player showreel dibuka | Mula-mula layar hitam dengan orb biru blur (loading) | tidak tercatat | V |
| 15 | Player showreel: scene animasi | Setelah loading player | Scene animasi tampil (bentuk geometris, bola smiley) | tidak tercatat | V |
| 16 | Player showreel: tombol pause | Di dalam player | Tombol pause terlihat di kontrol player | tidak tercatat | V |
| 17 | Player showreel: tombol speaker/volume | Di dalam player | Tombol speaker/volume terlihat di kontrol player | tidak tercatat | V |
| 18 | Player showreel: strip 4 thumbnail | Di dalam player | Strip 4 thumbnail terlihat di player | tidak tercatat | V |
| 19 | Player showreel ditutup | Tekan Escape | Player tertutup dengan Escape; tombol close di layar tertutup canvas video | tidak tercatat | V |
| 20 | Tombol speaker/mute melingkar kanan bawah | Di homepage | Tombol speaker/mute melingkar di kanan bawah homepage | tidak tercatat | V |
| 21 | Paragraf About di-pin saat scroll | Scroll di halaman About | Paragraf About menempel (pinned) saat scroll | tidak tercatat | V |
| 22 | Klik karya → halaman error 404 | Klik karya di list view atau kartu spiral | Full document load, lalu halaman error polos: "Server Error", "404", "Page Not Found", "This page either doesn't exist, or it moved somewhere else.", dengan tombol "Reload Page", "Back to Previous Page", "Home Page" | tidak tercatat | V |
| 23 | Tautan sosial X membuka tab baru | Klik tautan X/Twitter | Membuka https://oakhavenstudioeast.example di tab baru | tidak tercatat | V |
| 24 | Item menu "contact" adalah mailto | Klik "contact" di menu | Tautan mailto ke hello@oakhavenstudioeast.example; klik tidak navigasi ke mana pun; tidak ada halaman kontak atau form | tidak tercatat | V |
| 25 | "hey !" / "I'm Oak" tampil sebagai headline | Load / masuk homepage | Grup "hey !" dan "I'm Oak" ada di struktur halaman tapi tidak pernah terlihat di screenshot mana pun — tidak terverifikasi apakah pernah tampil | tidak tercatat | B |
| 26 | Judul hover di kartu spiral | Hover kartu spiral | Judul hover tidak terverifikasi (kartu tampil tanpa judul) | tidak tercatat | B |
| 27 | Durasi total showreel dan suara setelah "enter with sound" | Memutar showreel | Durasi total showreel tidak tercatat; apakah showreel main dengan suara setelah "enter with sound" tidak dites | tidak tercatat | B |
| 28 | Durasi entry yang dimaksud (delay ~5 menit) | Load halaman | Hanya delay ~5 menit di sesi ini yang teramati; apakah itu jeda yang didesain atau load aset lambat tidak terverifikasi | tidak tercatat | B |
| 29 | Thumbnail showreel bolak-balik loaded/failed | Load / berbagai view | Thumbnail showreel berulang kali bolak-balik antara loaded dan failed di berbagai view | tidak tercatat | B |
| 30 | Efek hover (semua elemen) | Hover | Efek hover tidak dites selama observasi | tidak tercatat | B |
| 31 | Gerakan ikon inline di paragraf About | Scroll / tampil | Ikon inline kecil (smiley hijau, hourglass, swirl biru, asterisk ungu) ada di paragraf; gerakannya tidak tercatat | tidak tercatat | B |
| 32 | Layout / transisi mobile dan tablet | Ukuran layar kecil | Layout mobile/tablet tidak terverifikasi | tidak tercatat | B |
| 33 | Perilaku situs di koneksi normal yang cepat | Load di koneksi cepat | Apakah situs berperilaku sama (termasuk delay entry) di koneksi normal yang cepat tidak terverifikasi | tidak tercatat | B |
| 34 | Loader dengan persen / progress bar / teks "loading" / teks logo | — | TIDAK ada loader dengan persen, progress bar, teks "loading", atau teks logo di load pertama maupun kedua reload | tidak tercatat | X |
| 35 | Cookie banner / pop-up / modal / form | — | TIDAK ada cookie banner, pop-up, modal, atau form di mana pun selama ~20 menit observasi | tidak tercatat | X |
| 36 | Footer di homepage | — | TIDAK ada footer di homepage yang sudah dimasuki | tidak tercatat | X |
| 37 | Harga / mata uang | — | TIDAK ada harga atau mata uang di mana pun (portfolio, bukan toko) | tidak tercatat | X |
| 38 | Tampilan waktu / durasi / progress bar di player showreel | — | TIDAK ada tampilan waktu, progress bar, atau durasi yang terlihat di player showreel | tidak tercatat | X |
| 39 | Halaman kontak terpisah / form kontak | — | TIDAK ada halaman kontak atau form kontak; "contact" hanya mailto | tidak tercatat | X |

Terdokumentasi: 24 gerakan. Belum teramati: 9 gerakan/elemen. Tidak ada di situs: 6 elemen.

## 9. ALUR

- Masuk: load → layar hitam → sphere smiley muncul → tagline fade in → tombol entry (langsung tampil di replika; delay ~5 menit di sesi observasi adalah anomali, lihat §7.1) → klik "enter with sound •" atau "enter without sound" → homepage (spiral).
- Navigasi: klik pill "menu •" → panel putih slide dari kanan → klik "works" (daftar karya), "about" (/about), atau "contact" (mailto:hello@oakhavenstudioeast.example) → "close" menutup panel.
- Tampilan karya: toggle "spiral • list" → list view 9 karya; klik karya → halaman error 404.
- Showreel: klik thumbnail badge kiri bawah → player full-screen (orb biru blur → scene animasi) → pause / volume / strip 4 thumbnail → Escape menutup.
- About: menu → "about" → paragraf di-pin saat scroll → baris kartu proyek "view project" → footer tautan sosial + kredit.
- Tidak ada alur pembelian, form, checkout, atau pendaftaran.

## 10. RESPONSIF

- Observasi dilakukan di desktop (browser cloud).
- Layout mobile/tablet: tidak terverifikasi selama observasi — tidak ditebak.
- Perilaku responsive apa pun tidak tercatat.

## 11. YANG TIDAK ADA

- Tidak ada harga atau mata uang di mana pun; tidak ada toko.
- Tidak ada loader dengan persen, progress bar, teks "loading", atau teks logo.
- Tidak ada cookie banner, pop-up, modal, atau form di mana pun.
- Tidak ada halaman kontak atau form kontak.
- Tidak ada footer di homepage yang sudah dimasuki.
- Tidak ada headline homepage yang terverifikasi ("hey !" / "I'm Oak" tidak pernah terlihat).
- Tidak ada tampilan waktu, progress bar, atau durasi di player showreel.
- Tidak ada file video asli atau file audio di replika (showreel disimulasikan; audio tanpa speech hanya dicatat).
- Tidak ada tombol Add to Cart / Buy / checkout.

## 12. YANG BELUM PASTI

- Apakah "hey !" / "I'm Oak" pernah tampil; durasi loader/entry yang dimaksud (hanya delay ~5 menit di sesi ini yang teramati, kemungkinan load aset lambat).
- Isi halaman proyek mana pun (semua mengembalikan 404 di sesi ini); apakah host berperilaku sama di lain waktu.
- Durasi total showreel dan apakah ia main dengan suara setelah "enter with sound" (tidak dites — masuk tanpa suara kedua kali).
- Judul hover di kartu spiral.
- Apakah situs berperilaku sama di koneksi normal yang cepat.
- Efek hover — tidak dites.
- Layout mobile — tidak terverifikasi.
- Kecepatan putar spiral dan teks badge showreel — tidak tercatat (nilai di build adalah asumsi, diungkap di laporan beda).
- Warna hex pasti dari stylesheet — semua hex perkiraan visual.
- Tujuan tautan sosial selain X (Instagram, Behance, LinkedIn) — hanya X yang dibuka dan terverifikasi; tautan lain di replika memakai alamat profil yang tidak terverifikasi dan ditandai sebagai asumsi di laporan beda.
