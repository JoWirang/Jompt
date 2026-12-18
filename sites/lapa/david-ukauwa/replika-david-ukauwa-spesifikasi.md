# SPESIFIKASI REPLIKA — Monolith Atelier Two (monolithateliertwo.example)
# URL: https://monolithateliertwo.example
# JENIS SITUS: Portofolio — design engineer
# Tanggal observasi: 22 Nov 2026 (Fase 1 Tole: text/DOM fetch live site; Fase 0: 22 Nov 2026, 21:20–21:26 WIB, browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan oleh galeri maupun situs live — warna dan
# tipografi dideskripsikan, tidak dikarang. Tidak ada nilai "third-party reported" untuk situs ini:
# catatan Tole menyatakan eksplisit tidak ada hex/nama font yang dipublikasikan.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/18-david-ukauwa/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch2-2026-11-22.md §8 (Fase 0).
# PENTING: entri galeri Lapa Ninja mengkurasi situs ini dengan deskripsi era galeri
# ("Product designer. Film Maker. Photographer. Helping nice people build nice products. …",
# diterbitkan 2025-02-18), tapi live site saat ini (22 Nov 2026) menampilkan Monolith Atelier Two sebagai
# "Monolith Atelier Two · Design Engineer" tanpa film/fotografi. Spesifikasi ini mengikuti LIVE SITE
# SAAT INI (22 Nov 2026), bukan deskripsi galeri. Perbedaan era galeri vs saat ini dicatat di §12.

---

## 1. IDENTITAS
- Nama situs: Monolith Atelier Two (monolithateliertwo.example)
- URL: https://monolithateliertwo.example
- JENIS SITUS: Portofolio — design engineer (portfolio personal: galeri karya, studi kasus, tentang, bukti open-source, riwayat karier, penghargaan, layanan).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat §12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch, 151 baris teks live); Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser).
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site; Fase 0 dari pembukaan homepage di browser plus halaman /work dan /work/grip.
- Identitas yang tampil: "Monolith Atelier Two · Design Engineer" (live, 22 Nov 2026). Judul era galeri Lapa Ninja: "Product designer. Film Maker. Photographer." — sudah tidak dipakai di live site.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. KONFLIK SUMBER: catatan Tole (text fetch) menggambarkan halaman sebagai "single scrolling portfolio" karena fetch teks tidak mengembalikan label nav dan halaman anak tidak diverifikasi saat itu; Fase 0 (browser live) memverifikasi struktur multi-page. Build mengikuti Fase 0.
- Homepage: https://monolithateliertwo.example — section Work, About, Contact sebagai anchor in-page.
- Indeks work: https://monolithateliertwo.example — "All work / projects", 8 proyek: Grip, Genie Studio, Grain, SalonCentric, Inter V, California Pizza Kitchen, Albertsons, A11y.
- Halaman case study di bawah /work/<slug>; yang dikunjungi Fase 0: /work/grip (Grip). Case study lain (Genie Studio, Grain, SalonCentric, Inter V, California Pizza Kitchen, Albertsons, A11y) ada sebagai halaman anak tetapi isinya TIDAK tercatat — lihat §12.
- Tautan eksternal: "Read my book" → https://monolithateliertwo.example (eksternal).
- "Ask Jinx" — tombol asisten AI di situs; perilaku AI-nya TIDAK teramati — lihat §12.
- "See all work →" (di homepage) mengarah ke indeks /work — terverifikasi melalui Fase 0 (indeks /work ada dan dikunjungi).
- Tanpa login/paywall. Tidak ada halaman di balik login yang teramati.
- Urutan replikasi pada pass ini: homepage (/), indeks /work, satu case study (/work/grip). Halaman case study lain tidak dibangun pada pass ini (isi tidak tercatat).
- Sifat konten: sebagian besar konten STATIS, plus widget LIVE/dinamis: game Pong yang bisa dimainkan, widget kontribusi GitHub, widget Spotify "Last played", dan shot Dribbble. Nilai widget adalah snapshot observasi 22 Nov 2026, bukan data live — lihat §7 dan §12. Tidak ada video latar, peta, atau 3D yang teramati di homepage. Bahasa: Inggris saja — tidak ada pemilih bahasa. Tema: TERANG, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar utama: putih / netral sangat terang — perkiraan visual #ffffff.
- Teks utama: near-black ink — perkiraan visual #111111.
- Teks sekunder / label metadata: abu muted — perkiraan visual #6b6b6b.
- Garis pemisah: abu sangat terang — perkiraan visual #e5e5e5.
- Warna lain muncul hampir hanya di dalam gambar proyek (logo, app screen, video still, shot Dribbble) — tidak ada warna aksen merek yang tercatat.
- Tidak ada hex yang dipublikasikan di sumber mana pun; semua hex di atas adalah perkiraan visual dari deskripsi Tole ("predominantly white / very light neutral background, dark near-black ink text, muted grey for secondary labels").

## 4. TIPOGRAFI
- Satu keluarga modern sans-serif di seluruh situs; NAMA FONT TIDAK DIPUBLIKASIKAN di sumber mana pun — jangan karang nama font. Replika memakai system sans-serif stack.
- Hierarki: (a) judul besar yang percaya diri untuk nama/judul ("Monolith Atelier Two · Design Engineer", H1 hero); (b) heading section ukuran medium ("Latest work / projects", "Where I've been", "Awards I've picked up along the way", "I've got your back with…"); (c) label metadata kecil dan polos untuk role, tahun, dan disiplin ("Product Design · Mobile · Design Systems, 2023 to now").
- Berat font: tidak tercatat secara pasti di kedua sumber — jangan klaim berat tertentu; replika memakai berat normal/medium yang teramati secara umum (bukan extra-bold).
- Gambar tanda tangan tulisan tangan (handwritten signature) muncul di bawah teks About — counterpoint personal/informal terhadap tipografi yang presisi.
- Radius sudut: tidak tercatat; bayangan: tidak tercatat; garis pemisah: tipis.

## 5. LAYOUT UMUM
- Single column terpusat, ritme vertikal lega, gaya portfolio personal yang restrained dan presisi.
- Urutan persuasif: bukti dulu (latest work dengan video hero), lalu orangnya (about), lalu bukti craft di tempat terbuka (GitHub), lalu kredibilitas (riwayat karier, penghargaan), lalu tawaran ("I've got your back with…"), lalu kontak/footer.
- Kartu proyek: logo + pitch satu baris + metadata role/disiplin/tanggal + area video hero/still.
- Daftar riwayat karier dan penghargaan: list polos yang mudah dipindai (award + proyek + tanggal; role + perusahaan + tanggal).
- Tidak ada dekorasi berat; gambar proyek dan grid Dribbble yang membawa warna.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; posisi widget yang hanya ada di satu sumber dicatat di §12:
1. Header / nav ("Monolith Atelier Two · Design Engineer"; Work, About, Contact; "Read my book"; "Ask Jinx")
2. Hero — H1 typewriter + subhead
3. Game Pong (widget interaktif — posisi persis di halaman TIDAK tercatat; ditempatkan setelah hero sebagai pendekatan, lihat §12)
4. Latest work / projects — 5 kartu + "See all work →"
5. About
6. Building in the open — widget kontribusi GitHub
7. Where I've been — riwayat karier (6 baris)
8. Awards I've picked up along the way — 5 baris
9. I've got your back with… — layanan + grid eksplorasi Dribbble (9 gambar)
10. Spotify "Last played" (widget — posisi persis TIDAK tercatat; ditempatkan sebelum footer sebagai pendekatan, lihat §12)
11. Footer / contact — satu kolom
Indeks /work (atas ke bawah):
1. Header / nav (sama dengan homepage)
2. "All work / projects" — 8 proyek
3. Footer / contact (sama dengan homepage)
Case study /work/grip (atas ke bawah):
1. Header / nav (sama dengan homepage)
2. H1 + paragraf pertama + meta (Role / Company / Scope / Timeline) + tombol "Read aloud"
3. Section Overview / The Challenge / Approach / The Tools / Outcome (isi TIDAK tercatat — lihat §12)
4. Footer / contact (sama dengan homepage)

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: "Monolith Atelier Two · Design Engineer".
- Menu: Work, About, Contact (anchor in-page di homepage, menurut Fase 0). KONFLIK: catatan Tole menyatakan label nav "not fully verified" (text fetch tidak mengembalikan label nav) — label di atas berasal dari Fase 0 (browser live) dan dipakai di build.
- Elemen lain: "Read my book" (tautan eksternal ke monolithateliertwo.example) dan "Ask Jinx" (tombol asisten AI).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat §12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero
- H1 (animasi typewriter — teks mengetik huruf demi huruf lalu berakhir pada teks lengkap): "I design products you feel something about," — termasuk koma di akhir, verbatim.
- Subhead (verbatim): "I'm Monolith Atelier Two — a design engineer who thrives where design meets code. Currently designing at Grip and building Genie Studio, while making the web a more delightful place."
- Tombol di hero: TIDAK tercatat ada tombol CTA di hero — jangan tambah.
- Foto/gambar hero: tidak tercatat ada foto hero — jangan tambah.

### 7.3 Game Pong (widget interaktif)
- Game Pong yang bisa dimainkan, dengan tombol "PLAY" dan not musik 8-bit.
- Model interaksi asli: permainan Pong yang dimainkan pengguna (bukan animasi pasif). Di replika dibangun sebagai game canvas sederhana yang bisa dimainkan (paddle digerakkan pengguna, tombol PLAY memulai permainan).
- Perilaku not musik 8-bit TIDAK terverifikasi (apakah berbunyi saat bermain, apakah ada toggle) — lihat §12. Di replika hanya labelnya yang ditampilkan, tanpa perilaku audio yang dikarang.

### 7.4 Latest work / projects (homepage)
- Heading (verbatim): "Latest work / projects".
- Pola kartu: nama proyek + pitch satu baris + metadata (disiplin · tanggal) + detail isi (fitur/artefak) + area video hero/still.
- Kartu 1 — Grip: "Making business relationships happen at the world's biggest events." — "Product Design · Mobile · Design Systems, 2023 to now" — "Grip mobile app and organiser dashboard, Meeting scheduler, Native integrations wizard".
- Kartu 2 — Genie Studio: "Visuals true to your brand, without starting from scratch." — "Co-founder · Product · Design · Front-end, 2025 to now" — "Making a wish, Select an Area, Styles from a brand guideline".
- Kartu 3 — Grain: "Turning everyday conversations into insight teams can act on." — "Design Strategy · UX · Visual, 2023" — "Automated insights, Deal & coaching view".
- Kartu 4 — SalonCentric: "A digital home for the professionals behind the chair." — "UX · Research · Visual, 2021" — "L'Oréal · SalonCentric".
- Kartu 5 — California Pizza Kitchen: "Bottling California sunshine into a brand refresh." — "UX · Visual Design, 2020".
- Tautan keluar section (verbatim): "See all work →" — mengarah ke indeks /work.
- Video hero: Grain dan SalonCentric menautkan file hero.mp4 (autoplay, muted, loop — menurut catatan Tole; perilaku pause/fallback TIDAK terverifikasi). Grip dan Genie Studio memakai imagery app/dashboard. Di replika, video hero diganti stand-in gradien/SVG (video asli berhak cipta) — lihat laporan verifikasi.

### 7.5 About (homepage)
- Paragraf About menurut Fase 0 (browser live — dipakai di build): "A design engineer with a deep passion for blending design and code, I've spent 10 years across agencies, startups, and product teams — building web experiences, design systems, and products people love. Along the way, I've led design teams, engineered interfaces for major brands, and shipped products used by millions."
- KONFLIK TEKS ABOUT: catatan Tole (text fetch live, 151 baris) merekam blok About yang berbeda dan lebih panjang — "Hello, I'm Monolith Atelier Two. Thanks for stopping by." / "Designer working end to end across product, brand, and the front-end that ties it together. I care about the idea, the craft, and the story behind each thing I ship." / "I move comfortably between figuring out what to build, designing how it should feel, and building enough of it to know it actually works. That in-between space, where design meets engineering, is where I do my best work." / "I started out obsessed with the craft of interfaces and never really stopped. These days I partner with small teams on the things that matter most: the first impression, the core flow, the details people feel but rarely notice. My favourite projects are the ones with a story worth telling, and I like telling it well." / "If you're building something you care about, I'd love to hear about it." / "Cheers, Monolith Atelier Two" (dengan gambar tanda tangan) / "Design Engineer · Manchester, UK". Build mengikuti Fase 0; teks Tole dicatat di sini apa adanya dan perlu cek ulang live untuk menentukan apakah keduanya ada di halaman yang sama (mis. dua blok About berbeda) atau salah satunya sudah kedaluwarsa.
- Tanda tangan tulisan tangan (signature image) di bawah teks About — menurut Tole; posisinya relatif terhadap paragraf Fase 0 TIDAK tercatat.

### 7.6 Building in the open — widget kontribusi GitHub
- Heading (verbatim, menurut Tole): "…and I build in the open, too."
- Baris kontribusi (menurut Tole): "591 contributions in the last year · @monolithateliertwo".
- KONFLIK USERNAME: Fase 0 (browser live) merekam username GitHub "davee02". Build mengikuti Fase 0 untuk username ("davee02") dan memakai angka Tole ("591 contributions in the last year") yang tidak dibantah Fase 0. Konflik @monolithateliertwo vs davee02 perlu cek ulang live.
- Label bulan pada grafik (menurut Tole, verbatim): "Jul Aug Sep Oct Nov Dec Jan Feb Mar Apr May Jun".
- Grafik kontribusi adalah SNAPSHOT 22 Nov 2026 — commit BUKAN data live; jangan klaim live.
- Tautan handle mengarah ke profil GitHub (URL persis tidak tercatat — lihat §12).

### 7.7 Where I've been (riwayat karier)
- Heading (verbatim): "Where I've been".
- Daftar (verbatim, perusahaan — role — tanggal):
  - "Genie Studio — Co-Founder & Product Designer — 2025 to now"
  - "Grip — Senior Design Engineer — 2023 to now"
  - "Grain — Product Designer — 2022 to 2023"
  - "PingPong — Product Designer — 2020 to 2022"
  - "YML — Product Designer — 2019 to 2020"
  - "Hotels.ng — Designer — 2017 to 2018"
- CATATAN: Tole mencatat role Grip di sini sebagai "Senior Design Engineer", sedangkan case study Grip (Fase 0) menyebut "I joined as Senior Product Designer in August 2023" — kedua wording dicatat apa adanya; kemungkinan perubahan jabatan/penyebutan. Lihat §12.

### 7.8 Awards I've picked up along the way
- Heading (verbatim): "Awards I've picked up along the way".
- Daftar (verbatim, award — proyek — tanggal):
  - "Honorable Mention — Awwwards · Genie Studio — Oct 2025"
  - "Honorable Mention — Awwwards · Monolith Atelier Two of Design — Oct 2024"
  - "Site of the Day — CSS Winner — Oct 2024"
  - "Website of the Day — CSS Design Awards — Oct 2024"
  - "Innovation Design Award — CSS Design Awards Community — Sep 2024"

### 7.9 I've got your back with… (layanan + Dribbble)
- Heading (verbatim): "I've got your back with…".
- Kalimat pengantar (verbatim): "Craft that makes products feel considered, from the first pixel to the shipped code."
- Grid eksplorasi Dribbble: sembilan gambar (shot Dribbble), tanpa caption di teks yang ter-fetch. Di replika diganti sembilan tile stand-in gradien/SVG (gambar berhak cipta) — lihat laporan verifikasi.
- Daftar layanan (verbatim, sembilan item): "Product design", "Websites / Apps", "Design systems", "Prototyping", "Motion", "Front-end", "Figma", "Brand & identity", "Storytelling".
- Urutan relatif grid Dribbble vs daftar layanan menurut Tole: grid dulu, lalu daftar layanan.

### 7.10 Spotify — "Last played" (widget)
- Widget Spotify "Last played" (menurut Fase 0): 5 lagu terakhir.
- JUDUL LAGU TIDAK TERCATAT di kedua sumber — jangan dikarang. Di replika widget dibangun sebagai bingkai dengan heading "Last played" dan lima baris penanda (snapshot 22 Nov 2026; lagu BUKAN data live — jangan klaim live).
- Posisi persis widget di halaman TIDAK tercatat — lihat §12.

### 7.11 Footer / contact
- Footer SATU KOLOM (menurut Fase 0): "Monolith Atelier Two — Design Engineer" (navigasi, email hello@monolithateliertwo.example, sosial GitHub, LinkedIn, X, Dribbble, Spotify, YouTube), "© 2026 Monolith Atelier Two. All rights reserved."
- KONFLIK: catatan Tole menyatakan footer/contact block "not present in the fetched text — no email, social links or footer copy were observed". Itu keterbatasan text fetch Tole, bukan ketiadaan di live site — Fase 0 (browser live) memverifikasi footer dan email di atas. Build mengikuti Fase 0.
- Email (verbatim): hello@monolithateliertwo.example.
- Sosial (label saja, URL persis tidak tercatat — lihat §12): GitHub, LinkedIn, X, Dribbble, Spotify, YouTube.
- Baris copyright (verbatim): "© 2026 Monolith Atelier Two. All rights reserved."
- Tanpa testimonial/quote di situs ini (terkonfirmasi Fase 0).

### 7.12 Indeks /work
- Heading (menurut Fase 0, verbatim): "All work / projects".
- 8 proyek (verbatim, urutan menurut Fase 0): Grip, Genie Studio, Grain, SalonCentric, Inter V, California Pizza Kitchen, Albertsons, A11y.
- Pitch/metadata untuk 5 proyek pertama sama dengan §7.4. Pitch/metadata untuk Inter V, Albertsons, A11y TIDAK tercatat di kedua sumber — di replika hanya nama proyek yang ditampilkan dengan penanda (jangan dikarang).
- Tautan tiap proyek mengarah ke /work/<slug>; hanya /work/grip yang dibangun pada pass ini.

### 7.13 Case study Grip (/work/grip)
- H1 (verbatim): "Making business relationships happen at the world's biggest events."
- Paragraf pertama (verbatim, termasuk "…" di akhir seperti tercatat): "Grip is an AI-powered event platform for trade shows, conferences, and confex events: it matches the people who should meet, then helps them actually meet. I joined as Senior Product Designer in August 2023 and designed the design systems behind four of its products: Grip Manage, Grip Engage, the Grip mobile app and Grip Web Networking…"
- Meta (verbatim):
  - Role: "Sole designer"
  - Company: "Grip (grip.events)"
  - Scope: "Design systems across 4 products"
  - Timeline: "Aug 2023 to present"
- Section (nama saja, menurut Fase 0): Overview / The Challenge / Approach / The Tools / Outcome. ISI tiap section TIDAK tercatat — di replika hanya nama section + penanda (jangan dikarang).
- Tombol (verbatim): "Read aloud".

## 8. KOMPONEN & INTERAKSI
- H1 hero: animasi typewriter — teks muncul huruf demi huruf dan BERAKHIR pada teks lengkap "I design products you feel something about,". Jangan bekukan teks sebagian. Di replika efek typewriter dibangun dengan JS dan berakhir pada teks lengkap.
- Game Pong: permainan yang bisa dimainkan (tombol "PLAY" memulai permainan; paddle digerakkan pengguna). Itu model interaksi asli — bukan animasi pasif. Skor dan perilaku menang/kalah TIDAK tercatat — replika memakai aturan Pong standar yang paling sederhana (skor bertambah saat lawan gagal mengembalikan bola) dan mencatatnya sebagai pendekatan di laporan verifikasi.
- Widget GitHub: grafik kontribusi (grid sel) + jumlah kontribusi + label bulan; data snapshot 22 Nov 2026, bukan live.
- Widget Spotify "Last played": daftar 5 lagu terakhir; data snapshot, bukan live; judul lagu tidak tercatat (penanda).
- Shot Dribbble: grid sembilan gambar (stand-in di replika).
- Kartu proyek: logo + pitch + metadata + area video hero/still; hover lift TIDAK terverifikasi — replika tidak menambahkan efek hover yang tidak tercatat (kartu hanya tautan biasa).
- Video hero (Grain, SalonCentric: hero.mp4): autoplay muted loop menurut Tole; perilaku pause/fallback TIDAK terverifikasi. Di replika diganti stand-in statis (bukan video) — lihat laporan verifikasi.
- "See all work →": tautan teks ke indeks /work.
- "Read my book": tautan eksternal ke monolithateliertwo.example.
- "Ask Jinx": tombol asisten AI — perilaku AI-nya TIDAK teramati. Di replika dibangun sebagai tombol statis + penanda, tanpa perilaku AI yang dikarang.
- Tombol "Read aloud" (case study Grip): tombol yang membacakan isi case study. Di replika tombol memakai speechSynthesis browser untuk membacakan teks case study yang tampil — perilaku tombolnya sendiri adalah "membaca dengan suara", sesuai labelnya.
- Tanda tangan (signature image): gambar tulisan tangan di bawah teks About (menurut Tole); di replika diganti teks "Cheers, Monolith Atelier Two" dengan gaya tulisan tangan generik (gambar asli berhak cipta/personal) — lihat laporan verifikasi.
- State komponen: empty/no-data, loading, error, hover sistematis TIDAK tercatat di kedua sumber. Filter/sort/search — tidak ada yang tercatat. Pagination/load more/infinite scroll — tidak tercatat.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 7 gerakan. Belum teramati: 8 gerakan/elemen.

Catatan observasi 23 Nov 2026 (Fase 2 batch 34, cloud browser Environment 2): load menampilkan halaman abu terang kosong dengan garis vertikal tipis di tengah; hero terketik penuh sekitar 10 detik setelah load; setelah pengetikan selesai tidak ada gerakan kontinu (dua screenshot 5 detik identik). Tidak ada kontradiksi yang teramati live; counter "7,329TH VISITOR" ada di halaman tapi tidak terlihat di viewport.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Typewriter H1 hero | auto | Teks "I design products you feel something about," muncul huruf demi huruf; baris pertama terketik setelah 5 detik, hero penuh ("…feel something about," / "Then I build them.") dan kolase terlihat setelah sekitar 10 detik; berakhir pada teks lengkap | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; observasi live 23 Nov 2026 batch 34) |
| 2 | Keadaan load: halaman abu terang kosong + garis vertikal tipis | load | Halaman abu terang kosong hanya dengan garis vertikal tipis di tengah — tanpa logo, teks atau counter — sebelum hero mulai terketik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 batch 34) |
| 3 | Game Pong dimainkan pengguna | klik | Klik "Play" memulai Pong di bawah: "PONG · MOVE YOUR CURSOR TO PLAY", "YOU 0 · CPU 0", tombol "Pause", bola dan paddle; setelah 5 detik bola sudah bergerak dan paddle kiri mengikuti tinggi kursor; skor tetap 0–0; skor dan aturan menang-kalah tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; observasi live 23 Nov 2026 batch 34) |
| 4 | Keadaan diam setelah intro — tanpa gerakan kontinu | auto | Setelah pengetikan hero selesai, dua screenshot 5 detik identik — TIDAK ada gerakan kontinu lebih lanjut (tanpa video autoplay, marquee, drift, counter, atau rotasi) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 batch 34) |
| 5 | Oval gelap kecil dengan glow biru di tepi kanan atas (statis) | auto | Oval gelap kecil dengan glow biru, terpotong di tepi kanan atas, muncul di setiap screenshot dan tidak bergerak | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 batch 34) |
| 6 | Sidebar kiri pinned saat scroll; scroll normal tanpa parallax/scroll-jacking | scroll | Navigasi sidebar kiri tetap pinned; konten scroll normal ke "Latest work"; tanpa scroll-jacking atau parallax | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 batch 34) |
| 7 | Hover "Work" di nav kiri | hover | "Work" di nav kiri berubah dari abu ke hitam/tebal saat hover | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 batch 34) |
| 8 | Video hero proyek autoplay muted loop, pause di luar layar | auto | Video hero (Grain, SalonCentric: hero.mp4) terputar muted dan berulang, berhenti saat di luar layar | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 9 | Hover lift kartu proyek | hover | Kartu proyek terangkat halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 10 | Reveal tiap section saat scroll | scroll | Section muncul halus saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 11 | Grafik kontribusi GitHub muncul sel demi sel | scroll | Sel grafik kontribusi muncul satu per satu | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 12 | Tanda tangan menggambar masuk (draw-in) | scroll | Gambar tanda tangan tergambar masuk secara halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 13 | Counter pengunjung "7,329TH VISITOR" | auto | Counter "7,329TH VISITOR" ada di halaman tapi tidak terlihat di viewport saat observasi; perilaku/animasi counter tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke posisi counter dan amati apakah angkanya berubah/beranimasi |
| 14 | "Ask Jinx", "Read my book", "Listen to my album" | klik | Perilaku/animasi ketiga elemen ini tidak teramati di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik masing-masing dan amati apa yang terjadi |
| 15 | Halaman work individual, Copy email, footer | klik/scroll | Perilaku/animasi di halaman work individual, tombol Copy email, dan footer tidak teramati di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman work individual, klik Copy email, dan scroll ke footer |

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi — klik tautan nav (Work/About/Contact) → anchor/halaman terkait; klik "See all work →" → indeks /work; klik kartu proyek → halaman case study /work/<slug>; klik "Read my book" → situs eksternal monolithateliertwo.example; klik "Ask Jinx" → asisten AI (perilaku tidak teramati); klik "PLAY" → game Pong dimulai; klik "Read aloud" → case study dibacakan.
- Tidak ada transaksi; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (kolom menumpuk di layar sempit) — layout ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero (tidak tercatat) — jangan tambah.
- Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, atau newsletter yang teramati.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tema terang saja.
- Tidak ada video latar, peta, atau penampil 3D yang teramati di homepage (video hero proyek adalah video konten kartu, bukan video latar).
- Tidak ada testimonial/quote (terkonfirmasi Fase 0).
- Tidak ada film/fotografi di live site saat ini meskipun deskripsi galeri Lapa Ninja menyebut "Film Maker. Photographer." — jangan tambah section film/fotografi.
- Tidak ada halaman login/paywall.
- Penyimpangan sadar dari generation prompt format lama Tole: prompt lama merekomendasikan (a) membangun sebagai SATU halaman (single-page) dan (b) MENAMBAH contact block dengan placeholder karena fetch-nya tidak menemukan kontak. Aturan Moy melarang menambah/mengubah: (a) situs asli adalah MULTI-page (terverifikasi Fase 0) — replika dibangun multi-page; (b) contact block TIDAK ditambahkan sebagai "perbaikan" — footer/kontak yang dibangun adalah yang terverifikasi di Fase 0 (email hello@monolithateliertwo.example + sosial), bukan placeholder karangan. Prompt lama juga menyarankan menambah strip film/fotografi dan memberi caption pada shot Dribbble — keduanya TIDAK dilakukan karena tidak ada di live site / tidak tercatat.

## 12. YANG BELUM PASTI
- KONFLIK USERNAME GITHUB: Tole "@monolithateliertwo" vs Fase 0 "davee02". Build mengikuti Fase 0 ("davee02"). Perlu cek ulang live: mana username profil yang benar (kemungkinan keduanya merujuk hal berbeda, mis. handle vs username — tidak bisa dipastikan dari catatan).
- KONFLIK TEKS ABOUT: paragraf Fase 0 ("A design engineer with a deep passion for blending design and code, …") vs blok About Tole ("Hello, I'm Monolith Atelier Two. Thanks for stopping by." + 4 paragraf + "Cheers, Monolith Atelier Two" + "Design Engineer · Manchester, UK"). Build mengikuti Fase 0. Perlu cek ulang live apakah keduanya ada di halaman yang sama atau salah satunya kedaluwarsa. Lokasi "Design Engineer · Manchester, UK" juga belum pasti penempatannya.
- KONFLIK ARSITEKTUR: Tole menggambarkan single scrolling portfolio; Fase 0 memverifikasi multi-page (/work, /work/grip). Build mengikuti Fase 0.
- KONFLIK FOOTER: Tole tidak menemukan footer/kontak di text fetch; Fase 0 memverifikasi footer satu kolom + email hello@monolithateliertwo.example + 6 sosial. Build mengikuti Fase 0; ini kemungkinan keterbatasan fetch, bukan perbedaan live.
- KONFLIK ROLE GRIP: "Senior Design Engineer" (riwayat karier, Tole) vs "Senior Product Designer" (paragraf pertama case study Grip, Fase 0). Keduanya dicatat apa adanya.
- Posisi persis widget Pong dan widget Spotify "Last played" di homepage TIDAK tercatat — penempatan di replika (Pong setelah hero; Spotify sebelum footer) adalah pendekatan, bukan observasi.
- Judul 5 lagu terakhir Spotify TIDAK tercatat — jangan dikarang; replika memakai penanda.
- Perilaku not musik 8-bit pada game Pong TIDAK terverifikasi (bunyi/toggle) — replika hanya menampilkan labelnya.
- Skor/aturan menang-kalah game Pong TIDAK tercatat — replika memakai aturan Pong standar sederhana.
- Isi section case study Grip (Overview / The Challenge / Approach / The Tools / Outcome) TIDAK tercatat — hanya nama section yang dibangun + penanda.
- Pitch/metadata Inter V, Albertsons, A11y di indeks /work TIDAK tercatat.
- Isi halaman case study selain Grip (Genie Studio, Grain, SalonCentric, Inter V, California Pizza Kitchen, Albertsons, A11y) TIDAK tercatat — tidak dibangun pada pass ini.
- URL persis profil sosial (GitHub, LinkedIn, X, Dribbble, Spotify, YouTube) dan profil GitHub TIDAK tercatat — di replika tautan memakai href "#" dengan penanda, jangan dikarang URL-nya.
- Perilaku "Ask Jinx" (asisten AI) TIDAK teramati — replika hanya tombol statis + penanda.
- Perilaku header saat scroll, loader/preloader (tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada), judul halaman (title tag) — TIDAK tercatat.
- Semua nilai hex dan nama font: tidak ada yang dipublikasikan — semua hex di §3 adalah perkiraan visual, nama font tidak diklaim.
- Layout tablet/mobile: belum terverifikasi.
- Konten dinamis: widget GitHub/Spotify adalah snapshot 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta: video hero proyek, shot Dribbble, gambar tanda tangan, dan foto proyek tidak bisa disalin mentah — replika memakai stand-in gradien/SVG, dicatat sebagai perbedaan di laporan verifikasi.
- Deskripsi galeri Lapa Ninja ("Product designer. Film Maker. Photographer. Helping nice people build nice products. My true north is the pursuit of excellence and crafting designs that inspire and delight.") adalah copy ERA GALERI (2025-02-18), bukan copy live site saat ini — dicatat di sini saja, tidak dibangun sebagai teks situs.
