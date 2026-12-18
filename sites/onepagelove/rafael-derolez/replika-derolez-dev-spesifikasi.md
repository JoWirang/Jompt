# SPESIFIKASI REPLIKA — Sable & Co East

- URL: https://sablecoeast.example
- Jenis situs: portfolio single-page app (design/software engineer)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- Sumber kebenaran visual: laporan observasi visual Agot, `~/workspace/replika-website-270/inspeksi-visual-batch36-2026-11-26.md`, section "Sable & Co East" (#180).

## §1. IDENTITAS

- Nama situs: Sable & Co East
- URL: https://sablecoeast.example
- Jenis situs: portfolio single-page app — design engineer / software engineer
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Sable & Co East - Software Engineer"
- Baris daftar: `| 180 | Sable & Co East | https://sablecoeast.example | OnePageLove | Portfolio design engineer | baru |`

## §2. PETA SITUS

Situs ini adalah SINGLE-PAGE APP SATU VIEWPORT. Tidak ada halaman terpisah yang live selain homepage root (/); semua path lain yang diuji jatuh kembali ke homepage.

| Halaman / path | URL | Perilaku teramati |
|---|---|---|
| Homepage (satu-satunya halaman live) | / | Single-page app: panel teks kiri + carousel coverflow 3D kanan; 5 panel yang bisa diganti via tab (About, Corral, Halo, Tempora, Career) |
| /pricing | /pricing | BUKAN 404 dan BUKAN redirect: URL tetap di /pricing, SPA ter-load menampilkan panel About yang sama. Tidak ada heading pricing, teks, atau daftar harga di mana pun |
| /about | /about | Redirect ke homepage root (address bar menampilkan root), menampilkan panel About; tidak ada halaman About terpisah |
| /blog | /blog | Redirect ke homepage root; tidak ada halaman blog, tidak ada post |
| /contact | /contact | Redirect ke homepage root; tidak ada halaman kontak dan tidak ada form |
| /careers | /careers | Redirect ke homepage root; tidak ada halaman careers |

Catatan peta situs:

- Tidak ada teks 404 yang terlihat di path mana pun.
- Padanan live terdekat /contact adalah kartu kontak panel Career (email hello@sablecoeast.example, tombol "Copy email address") dan link Chirp/Codehub/Linkwork di panel About.
- Padanan live terdekat /careers adalah panel tab Career (riwayat pekerjaan 2015–2026 dan tombol "Your company — highlight the contact card").

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman, latar panel teks kiri, latar area carousel |
| Hitam / sangat gelap | #111111 | Teks utama, heading |
| Abu-abu | #6B7280 | Teks sekunder, meta panel |
| Biru | #2563EB | Tombol "For hire." bentuk tiket, aksen link |
| Abu-abu muda | #F3F4F6 | Latar kartu carousel placeholder, garis pemisah |

## §4. TIPOGRAFI

- Font display: sans-serif modern, tebal sedang untuk H1 panel (berat persis tidak terverifikasi dari stylesheet).
- Font isi: sans-serif, regular untuk paragraf dan teks sekunder.
- Font mono/label: dipakai untuk jam live panel Career dan label kecil ("№ 008") — jenis persis tidak terverifikasi.
- Alignment: semua teks panel kiri rata kiri.
- Ukuran relatif: H1 panel paling besar; meta panel lebih kecil; teks isi sedang; catatan kecil lebih kecil.

## §5. LAYOUT UMUM

- SATU VIEWPORT penuh, tanpa vertical scroll: halaman tidak bisa di-scroll ke bawah; scroll wheel memajukan carousel, bukan halaman.
- Layout dua kolom: panel teks kiri (~575 px, putih) + area carousel coverflow 3D di kanan di atas latar putih.
- Tidak ada header nav konvensional, tidak ada hero, tidak ada footer.
- Padding sisi panel kiri lega; jarak antar-paragraf sedang.
- Radius sudut: kecil pada tombol; tombol "For hire." berbentuk tiket (tiket biru).
- Bayangan: kartu carousel memakai bayangan lembut (perkiraan visual).

## §6. URUTAN SECTION PER HALAMAN

### Homepage (/) — satu viewport, dari kiri ke kanan

1. Panel teks kiri:
   a. Header panel: tombol breadcrumb "Sable & Co East" / heading "About", tombol biru bentuk tiket "For hire." (membuka panel Career).
   b. Kontrol tab (ada di struktur halaman; baris tab TIDAK tampil sebagai baris terpisah di screenshot): "About Sable & Co East", "Corral", "Halo", "Tempora", "Career".
   c. Panel aktif (salah satu dari lima panel di §7).
2. Area carousel coverflow 3D kanan: kartu-kartu (mock-up ponsel dan foto) di atas latar putih; kartu tengah adalah kartu yang sedang dipilih.

### /pricing

- Sama dengan homepage: SPA ter-load menampilkan panel About yang sama; URL tetap /pricing.

### /about, /blog, /contact, /careers

- Redirect ke homepage root; tampilannya sama dengan homepage.

## §7. PER SECTION

### 7.1 Panel About (tab "About Sable & Co East") — panel default

H1: "About"

Teks verbatim (varian pendek — varian yang paling sering terlihat; lihat §12 untuk varian panjang):

- "I'm Sam, a software engineer based in Lindhaven, Northland."
- "I've built interfaces across everything from esports and fashion to skincare, online sports and entertainment, and web3. Ten years in, I've learned that the field doesn't really matter. I just want to build the best possible experiences for people."
- "Outside work, most of my time belongs to my family: my girlfriend and the sweetest four-year-old ever. When there's time left, I try to spend a day at the beach kitesurfing or some time tinkering with my homelab. It could always use another container, right?"
- "Find me on Chirp, Codehub and Linkwork, or email me at hello@sablecoeast.example" (link Chirp, Codehub, Linkwork; tombol "Copy email address" yang menampilkan "hello@sablecoeast.example").

### 7.2 Panel Corral (tab "Corral")

H1: "Corral"
Meta: "Built at Keystone Labs · iOS · Web"

Teks verbatim:

- "An onchain social network for experimental creators, built at Keystone Labs in 2024. Every post was collectable — fans could tip a creator and hold a stake in the work, with the crypto kept invisible."
- "It grew to over 20,000 daily active users before sunsetting in 2026. I owned every user-facing surface on both web and native, from onboarding to account deletion."

### 7.3 Panel Halo (tab "Halo")

H1: "Halo"
Meta: "Built at Keystone Labs · iOS"

Teks verbatim:

- "A prediction game for pop-culture fanatics, built with Keystone Labs in 2025. Players trade virtual Halo on what happens next in their favourite TV shows — no wallets, no real money — across tag-based markets with a global leaderboard and spoiler protection."
- "For the Castaway 49 finale we onboarded an entire Riverside watch party live: proof that prediction markets work as entertainment layered on culture. Keystone Labs wound down in 2026; I owned the app's design engineering throughout."

### 7.4 Panel Tempora (tab "Tempora")

H1: "Tempora"
Meta: "Freelance · Web"

Teks verbatim:

- "Rebuilt Tempora.example as a headless React-framework and hosted-commerce platform — UX, performance, and brand in one sweep, contributing to a 36x increase in sales." (link "tempora.example ↗")

### 7.5 Panel Career (tab "Career")

H1: "Career"
Meta: "2015–2026 · Eastport & Lindhaven"

Kartu kontak:

- Label: "software engineer"
- "№ 008"
- H2: "For hire."
- Jam live (terlihat di "12:31:37") — jam berdetak, waktu live.
- "I'm based in Lindhaven, Northland. That's 2h behind you, but my hours are flexible."
- "Email me at" "hello@sablecoeast.example" (tombol "Copy email address").

Daftar pekerjaan (verbatim, berurutan):

1. "Swiftline Apr–Aug 2026 Staff Mobile Design Engineer"
2. "Keystone Labs Jun 2024–Mar 2026 Senior Software Engineer"
3. "Tempora May 2021–Jun 2024 Senior Frontend Developer"
4. "Marshal Jan 2020–Jun 2021 Senior Frontend Developer"
5. "Printhouse Apr 2019–Apr 2020 Frontend Developer"
6. "Vantage Mar 2018–May 2019 Frontend Developer"
7. "Farshore Jan 2015–Feb 2018 Intern, then Frontend Developer"

Tombol: "Your company — highlight the contact card".

### 7.6 Kartu carousel (area kanan)

Kartu yang terlihat (mock-up ponsel dan foto) — replika memakai kartu placeholder berlabel, bukan foto asli:

1. Home screen — jam 16:17, widget peta UK/Eropa, ikon app Farshore, Vantage, Printhouse, Marshal, Tempora, Keystone, Swiftline, "You?", dock Browser/Music/Chat/Messages, "Search".
2. Selfie pantai.
3. Foto lereng ski.
4. Foto pria memberi makan a steer.
5. Pria makan burger di luar gedung berkolom dengan bendera.
6. Ponsel Corral — "THE creative SOCIAL NETWORK", "Get started", "I already have an account", "By using Corral, you accept our Terms of Use and Privacy Policy."
7. Ponsel Halo — "this culture stock exchange".
8. Ponsel Tempora — "No other supplement does this."

Pemetaan tab → kartu tengah: tab Corral memusatkan ponsel Corral; tab Halo memusatkan ponsel Halo; tab Tempora memusatkan ponsel Tempora. Kartu tengah untuk tab About dan Career tidak terverifikasi — replika memakai home screen untuk keduanya (lihat §12).

### 7.7 Header panel kiri

Berurutan: tombol breadcrumb "Sable & Co East" / heading "About", dan tombol biru bentuk tiket "For hire." (membuka panel Career).

### 7.8 Footer

Tidak ada — tidak ada konten footer di halaman.

## §8. KOMPONEN & INTERAKSI

- Tab navigasi: lima tab — "About Sable & Co East", "Corral", "Halo", "Tempora", "Career". Ganti tab menukar panel kiri DAN kartu tengah carousel. Baris tab ada di struktur halaman dan berfungsi, tapi TIDAK tampil sebagai baris terpisah di screenshot (header yang terlihat adalah breadcrumb plus tombol "For hire.").
- Carousel coverflow 3D: kartu-kartu tersusun dengan efek 3D (kartu tengah tegak dan paling depan, kartu samping miring/mengecil). Scroll mouse wheel memajukan carousel satu kartu. Memilih tab proyek memusatkan kartu proyek terkait. Kartu tengah juga berbeda antar load.
- Tombol "For hire.": membuka panel Career.
- Tombol breadcrumb "Sable & Co East": tujuan tidak diklik — tidak terverifikasi.
- Tombol "Copy email address": menampilkan "hello@sablecoeast.example"; perilaku klik tidak diklik — tidak terverifikasi.
- Tombol "Your company — highlight the contact card": perilaku klik tidak diklik — tidak terverifikasi.
- Jam panel Career: jam live yang berdetak (waktu Lindhaven).
- Link eksternal (Chirp, Codehub, Linkwork, X, Resume page, tempora.example, link employer): tidak diklik — tidak terverifikasi.
- Tidak ada form, tidak ada modal, tidak ada pop-up, tidak ada cookie banner.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel coverflow maju satu kartu | Scroll mouse wheel | Carousel maju satu kartu ke arah scroll | tidak tercatat | V |
| 2 | Carousel berpusat ulang saat tab proyek dipilih | Klik tab Corral / Halo / Tempora | Kartu proyek terkait (ponsel Corral / Halo / Tempora) pindah ke tengah carousel | tidak tercatat | V |
| 3 | Ganti tab menukar panel kiri | Klik tab | Panel kiri berganti ke panel tab yang dipilih (About / Corral / Halo / Tempora / Career) | 150ms ease (enter/exit, CSS) | V |
| 4 | Jam panel Career berdetak | Otomatis (live) | Jam menampilkan waktu live Lindhaven dan berdetak tiap detik (terlihat di "12:31:37") | tidak tercatat | V |
| 5 | Carousel auto-rotate saat idle | Tidak ada pemicu teramati | Tidak ada gerakan idle yang teramati saat halaman diam — JANGAN klaim auto-rotate | tidak tercatat | B |
| 6 | Efek hover pada tab / tombol / tautan | Hover | Efek hover tidak diuji saat observasi | 150–180ms (transisi umum, CSS) | B |
| 7 | Perilaku klik tombol "Copy email address" | Klik tombol "Copy email address" | Perilaku klik tidak teramati (tombol tidak diklik) | tidak tercatat | B |
| 8 | Perilaku klik tombol "Your company — highlight the contact card" | Klik tombol "Your company — highlight the contact card" | Perilaku klik tidak teramati (tombol tidak diklik) | tidak tercatat | B |
| 9 | Loader / preloader | Page load | TIDAK ADA loader di situs asli — halaman langsung tampil ke panel About dan carousel | tidak tercatat | X |
| 10 | Video / autoplay | — | TIDAK ADA video di situs asli — tidak ada elemen <video>, thumbnail video, atau kontrol play | tidak tercatat | X |
| 11 | Scroll vertikal halaman | Scroll | TIDAK ADA scroll vertikal di situs asli — halaman satu viewport; scroll memajukan carousel | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 7 gerakan/elemen.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

### Navigasi tab

1. Klik tab ("About Sable & Co East" / "Corral" / "Halo" / "Tempora" / "Career").
2. Panel kiri berganti ke panel tab tersebut.
3. Carousel berpusat ulang ke kartu terkait (untuk tab proyek: ponsel Corral / Halo / Tempora).

### Carousel

1. Scroll mouse wheel → carousel maju satu kartu.
2. Kartu tengah berubah; kartu samping bergeser mengikuti efek coverflow 3D.

### Kontak (panel Career)

1. Buka panel Career (tab "Career" atau tombol "For hire.").
2. Lihat kartu kontak ("software engineer", "№ 008", "For hire.", jam live, email hello@sablecoeast.example).
3. Klik "Copy email address" — perilaku klik TIDAK terverifikasi.
4. Klik "Your company — highlight the contact card" — perilaku klik TIDAK terverifikasi.

### Perilaku path

1. Buka /pricing → URL tetap /pricing, SPA menampilkan panel About yang sama.
2. Buka /about, /blog, /contact, atau /careers → redirect ke homepage root (/), menampilkan panel About.

## §10. RESPONSIF

- Layout mobile TIDAK terverifikasi — hanya viewport desktop 1919×998 yang diamati; jangan ditebak.
- Layout tablet TIDAK terverifikasi.
- Observasi dilakukan pada tampilan desktop (1919×998), dalam dua tab browser.

## §11. YANG TIDAK ADA

- Tidak ada header nav konvensional, tidak ada hero, tidak ada vertical scroll, tidak ada footer.
- Tidak ada loader / preloader / spinner / splash screen.
- Tidak ada video, tidak ada elemen <video>, tidak ada autoplay.
- Tidak ada cookie banner / pop-up / modal.
- Tidak ada form (tidak ada field nama/email/pesan di mana pun).
- Tidak ada harga / angka uang di mana pun (tidak ada halaman pricing, tidak ada tarif).
- Tidak ada teks 404 di path mana pun.
- Tidak ada halaman About / blog / kontak / careers terpisah (semua redirect ke root).
- Baris tab tidak tampil sebagai baris terpisah di screenshot (hanya ada di struktur halaman).

## §12. YANG BELUM PASTI

- ANOMALI PANEL ABOUT — DUA VARIAN: panel About menampilkan dua varian. Varian PANJANG muncul di dua load pertama (di tab pertama): H1 "About" dengan teks "I'm Sable & Co East, a design engineer from Lindhaven, Northland. Over the past 11 years, I've shipped across marketing, product and native at startups and agencies — most recently as staff mobile design engineer at Swiftline." plus H2 "Selected work" (Corral 2024–2026; Halo 2025; Tempora 2021–2024; Career 2015–2026) dan H2 "Contact" (Codehub, Linkwork, X, Resume page, Email). Semua load berikutnya, termasuk tab baru, menampilkan varian PENDEK ("I'm Sam…"). Alasan perubahan tidak terlihat. Replika memakai varian pendek (yang paling sering terlihat) sebagai panel About; varian panjang didokumentasikan di sini saja dan TIDAK dibangun sebagai panel kedua.
- Kartu tengah carousel untuk tab About dan Career tidak terverifikasi — replika memakai home screen untuk keduanya.
- Apakah carousel auto-rotate sendiri saat idle — tidak ada gerakan idle yang teramati; jangan diklaim.
- Tujuan dan perilaku semua link eksternal (Chirp, Codehub, Linkwork, X, Resume page, tempora.example, Farshore, Vantage, Marshal Games, Tempora, Keystone Labs, Swiftline) — tidak diklik.
- Perilaku klik tombol "Copy email address", tombol "Your company — highlight the contact card", tombol breadcrumb "Sable & Co East", dan tombol "For hire." di luar panel Career yang sudah terlihat — tidak diklik.
- Rendering baris tab: ada di struktur halaman dan berfungsi, tapi tidak ada baris tab yang terlihat di screenshot.
- Layout mobile/tablet (hanya desktop 1919×998).
- Konten di bawah single viewport: tidak ada — halaman tidak scroll vertikal.
- Perilaku aksesibilitas/keyboard.
- Apakah klaim "36x" dan "20,000" ter-link ke mana pun (tidak ada link yang diikuti).
- Warna hex dan berat font persis — perkiraan visual, bukan nilai dari stylesheet.
