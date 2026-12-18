# SPESIFIKASI REPLIKA — ClearLedger Studio
# URL: https://clearledgerstudio.example
# JENIS SITUS: SaaS/dashboard landing page (cloud development environment / VM)
# Tanggal observasi: 22 Nov 2026 (Lapa research 14:51–15:04 WIB; Fase 0 19:06–19:09 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/lapa-research-2026-11-22.md §6 ("clearledgerstudio.example") dan
# replika-website/lapa-fase-0-batch1-2026-11-22.md §6 ("ClearLedger Studio").

---

## 1. IDENTITAS
- Nama situs: ClearLedger Studio (clearledgerstudio.example)
- URL: https://clearledgerstudio.example
- JENIS SITUS: SaaS/dashboard landing page — cloud development environment / VM, "A private computer for your agents". Bukan toko, bukan blog, bukan portofolio, bukan company profile murni.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Hirarki datar: Home, Pricing, Blog, Docs, Uses, About, Security, Terms, Privacy.
- Halaman utama (ditiru dulu): Homepage — https://clearledgerstudio.example
- Halaman 2: Pricing — https://clearledgerstudio.example
- Halaman 3: Docs — https://clearledgerstudio.example
- Halaman lain yang terdaftar di navigasi/footer: Blog (URL tidak terverifikasi dari sumber ini), Uses — https://clearledgerstudio.example About — https://clearledgerstudio.example Security — https://clearledgerstudio.example Terms of Use — https://clearledgerstudio.example Privacy Policy — https://clearledgerstudio.example
- Header: Product (tautan ke /), Pricing /pricing, Blog, Docs /docs, Uses /uses, Log in /auth, tombol "Start Building".
- Footer: About /about, Security /security, Terms of Use /terms, Privacy Policy /privacy.
- Sidebar kiri (slim, fixed) di homepage: Home, Pricing, Blog, Deploy, About, Source, Terms, Privacy.
- Halaman di balik login: Log in /auth adalah pintu masuk aplikasi yang gated — hanya tampilan luarnya yang bisa ditiru, bukan isi di dalamnya.
- Sifat konten: konten marketing STATIS plus demo interaktif di halaman (animasi VM-pool dengan "Play again", tab Sharing / Secrets / Disk, kalkulator harga storage). Tanpa video, audio, peta, 3D, atau embed sosial. Inggris saja. Tema terang, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: off-white bertekstur kertas ~#F4F1EA (perkiraan)
- Panel hero: teal-blue ~#2F6B7A (perkiraan)
- Teks headline di panel hero: krem ~#F2EAD8 (perkiraan)
- Panel hero Pricing: olive/khaki ~#8A7D4F (perkiraan)
- Kartu pricing: abu terang-beige ~#E8E4D8 (perkiraan)
- Tombol hero: hitam ~#111111 (perkiraan)
- Teks utama: hitam/abu gelap ~#1A1A1A (perkiraan)
- Ilustrasi gelombang: grayscale (hitam-putih/abu)
- Aksen: tidak ada warna aksen terang yang tercatat selain panel teal dan panel olive/khaki.

## 4. TIPOGRAFI
- Dua keluarga font (pasangan khas situs ini):
  1. Display: serif (display serif, menurut Lapa) — dipakai untuk headline raksasa ("A Private Computer for Your Agents.", "Pricing") dan judul section. Berat tidak terverifikasi secara pasti — tulis "medium (teramati)", jangan dikarang beratnya.
  2. Isi/label: monospace — dipakai untuk subhead hero dan teks body/label.
- Tidak ada nama font lain yang dipublikasikan di sumber observasi — jangan karang nama font selain display serif yang tercatat di Lapa.
- Radius sudut: kecil. Bayangan: minimal. Motif berulang: binding notebook (titik putih + garis vertikal) di tepi panel hero dan panel Pricing.

## 5. LAYOUT UMUM
- Latar off-white bertekstur kertas; sidebar kiri slim FIXED di samping konten utama.
- Panel hero besar (teal-blue) dengan tepi binding notebook bertitik (titik putih + garis vertikal) di salah satu sisinya.
- Section demo produk mengikuti hero, dari atas ke bawah.
- Radius sudut kecil, bayangan minimal, motif binding notebook berulang di panel-panel besar.
- Lebar maksimum container, padding sisi, dan jarak antar-section persis TIDAK tercatat di sumber observasi — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Sidebar kiri slim fixed (Home, Pricing, Blog, Deploy, About, Source, Terms, Privacy)
2. Hero — panel teal-blue dengan headline "A Private Computer for Your Agents.", subhead monospace, tombol "Try free with ChatAssist", tombol copy "ssh clearledgerstudio.example"; di bawahnya ilustrasi gelombang laut grayscale bergaya ukiran
3. "It's Just a Computer" — demo VM-pool interaktif
4. "It's Just an API"
5. "It's Just a Browser" — demo (Play again, "0 OF 1 MESSAGES · FREE")
6. "It's Just a Desktop"
7. "It's Yours. Truly." — tabel multi-baris ("Run your own agents / 6 CPU / 512 GB of disk / 16 GB of RAM / $15 / MO")
8. "BYOK" (bring your own key)
9. Tabel perbandingan besar
10. "The Only Computer That Stays Yours"
11. "It's Yours. Truly. $15 / MONTH"
12. FAQ accordion
13. Footer — "Friends Don't Make Agents Use BigCloud."

Halaman Pricing (https://clearledgerstudio.example atas ke bawah):
1. Panel hero olive/khaki dengan serif krem raksasa "Pricing" + binding notebook yang sama
2. Tiga kartu: Personal $15/mo, Work $75 dicoret → $37.50/mo for first 3 months, Enterprise Custom
3. (Footer — isi footer halaman Pricing tidak tercatat terpisah; diasumsikan sama dengan homepage, lihat section 12.)

Halaman Docs (https://clearledgerstudio.example):
- Isi halaman Docs TIDAK tercatat di sumber observasi — lihat section 12. Hanya URL dan posisinya di navigasi yang terverifikasi.

## 7. PER SECTION
### 7.1 Sidebar kiri (fixed, slim, semua halaman — teramati di homepage)
- Item, berurutan: Home, Pricing, Blog, Deploy, About, Source, Terms, Privacy.
- Item aktif ditandai bagaimana: TIDAK tercatat di sumber observasi — lihat section 12.
- Source: tautan eksternal (URL persis tidak tercatat).

### 7.2 Header (homepage)
- Item, berurutan: Product (tautan ke /), Pricing /pricing, Blog, Docs /docs, Uses /uses, Log in /auth, tombol "Start Building".
- Logo: TIDAK tercatat bentuk/teksnya di sumber observasi — lihat section 12.
- Perilaku saat scroll (fixed/menyusut/hilang): TIDAK tercatat — lihat section 12.

### 7.3 Hero (homepage)
- Latar: off-white bertekstur kertas; panel hero teal-blue ~#2F6B7A dengan tepi binding notebook bertitik (titik putih + garis vertikal).
- Headline serif krem raksasa, verbatim: "A Private Computer for Your Agents."
- Subhead monospace: teks persisnya TIDAK tercatat di sumber observasi — lihat section 12.
- Tombol: hitam "Try free with ChatAssist" dan tombol copy "ssh clearledgerstudio.example".
- Di bawah panel: ilustrasi gelombang laut grayscale bergaya ukiran (engraved).
- TIDAK ADA di hero (menurut sumber): tidak ada teks lain yang tercatat.

### 7.4 "It's Just a Computer" — demo VM-pool interaktif
- Judul section, verbatim: "It's Just a Computer"
- Komponen demo: tombol "Play again", tombol "+ New VM", label "0 OF 50 VMS · $15 / MO", tab SHARING / SECRETS / DISK, radio Private / Public.
- Isi tiap tab dan perilaku animasi demo: TIDAK tercatat rinci di sumber observasi — lihat section 12.

### 7.5 "It's Just an API"
- Judul section, verbatim: "It's Just an API"
- Isi section: TIDAK tercatat di sumber observasi — lihat section 12.

### 7.6 "It's Just a Browser" — demo
- Judul section, verbatim: "It's Just a Browser"
- Komponen demo: tombol "Play again", label "0 OF 1 MESSAGES · FREE".
- Isi demo lainnya: TIDAK tercatat di sumber observasi — lihat section 12.

### 7.7 "It's Just a Desktop"
- Judul section, verbatim: "It's Just a Desktop"
- Isi section: TIDAK tercatat di sumber observasi — lihat section 12.

### 7.8 "It's Yours. Truly." — tabel multi-baris
- Judul section, verbatim: "It's Yours. Truly."
- Tabel multi-baris, verbatim: "Run your own agents" / "6 CPU" / "512 GB of disk" / "16 GB of RAM" / "$15 / MO".
- Struktur baris/kolom tabel persis: TIDAK tercatat rinci — lihat section 12.

### 7.9 "BYOK"
- Judul section, verbatim: "BYOK" (bring your own key).
- Isi section: TIDAK tercatat di sumber observasi — lihat section 12.

### 7.10 Tabel perbandingan besar
- Judul section (bila ada) dan isi sel tabel: TIDAK tercatat di sumber observasi — lihat section 12.
- Yang terverifikasi hanya keberadaan "tabel perbandingan besar" di urutan ini.

### 7.11 "The Only Computer That Stays Yours"
- Judul section, verbatim: "The Only Computer That Stays Yours"
- Isi section: TIDAK tercatat di sumber observasi — lihat section 12.

### 7.12 "It's Yours. Truly. $15 / MONTH"
- Judul/teks section, verbatim: "It's Yours. Truly. $15 / MONTH"
- Isi section lainnya: TIDAK tercatat di sumber observasi — lihat section 12.

### 7.13 FAQ accordion
- Judul section FAQ (bila ada): TIDAK tercatat di sumber observasi.
- Pertanyaan (accordion, verbatim, berurutan):
  1. "What's an ledgerVM?"
  2. "How is this different from a cloud VM?"
  3. "What can I build with it?"
  4. "Which plans does clearledgerstudio.example offer?"
  5. "Do you offer an SLA?"
  6. "Is my computer private?"
  7. "How fast does it get set up?"
- Jawaban tiap pertanyaan: TIDAK tercatat di sumber observasi — lihat section 12.
- Perilaku accordion (satu terbuka vs beberapa, pertanyaan pertama terbuka atau tertutup saat load): TIDAK tercatat — lihat section 12.

### 7.14 Footer
- Teks footer, verbatim: "Friends Don't Make Agents Use BigCloud."
- Tautan footer: About /about, Security /security, Terms of Use /terms, Privacy Policy /privacy.
- Baris copyright, alamat, email, sosial media: TIDAK tercatat di sumber observasi — lihat section 12.

### 7.15 Halaman Pricing — panel hero
- Panel hero olive/khaki dengan serif krem raksasa, verbatim: "Pricing"
- Motif binding notebook yang sama seperti hero homepage.
- Subhead/teks lain di panel hero Pricing: TIDAK tercatat di sumber observasi — lihat section 12.

### 7.16 Halaman Pricing — kartu Personal
- Nama + harga, verbatim: Personal $15/mo
- "7-day free trial"
- Kontrol segmented pool-size: 2/4/8/16 vCPUs = $15/$35/$75/$155
- Fitur berbullet ✳: isi tiap fitur TIDAK tercatat di sumber observasi — lihat section 12.

### 7.17 Halaman Pricing — kartu Work
- Nama + harga, verbatim: Work $75 dicoret → $37.50/mo for first 3 months
- Toggle Hourly/Monthly
- Slider pool-resource 2–512
- "+$0.105/hour/pool"
- Fitur kartu Work: TIDAK tercatat di sumber observasi — lihat section 12.

### 7.18 Halaman Pricing — kartu Enterprise
- Nama + harga, verbatim: Enterprise Custom
- "VPC on BigCloud/SkyCompute, dedicated support" (deskripsi tercatat di sumber sebagai "VPC on BigCloud/SkyCompute, dedicated support")
- Fitur/detail lain kartu Enterprise: TIDAK tercatat di sumber observasi — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Demo VM-pool ("It's Just a Computer"): tombol "Play again" (memutar ulang animasi demo), tombol "+ New VM" (menambah VM), label counter "0 OF 50 VMS · $15 / MO", tab SHARING / SECRETS / DISK (berpindah tab), radio Private / Public (pilihan saling eksklusif). Perilaku rinci tiap tab dan animasi: TIDAK tercatat — lihat section 12.
- Demo "It's Just a Browser": tombol "Play again", label "0 OF 1 MESSAGES · FREE".
- Kontrol harga Personal: segmented control 2/4/8/16 vCPUs mengubah harga menjadi $15/$35/$75/$155.
- Kontrol harga Work: toggle Hourly/Monthly mengubah mode harga; slider pool-resource 2–512; harga "+$0.105/hour/pool".
- FAQ: accordion — klik pertanyaan membuka/menutup jawabannya. Apakah satu atau beberapa jawaban bisa terbuka bersamaan: TIDAK tercatat.
- Tombol copy "ssh clearledgerstudio.example": menyalin teks "ssh clearledgerstudio.example" (model interaksi copy-button, teramati dari labelnya).
- Tombol "Try free with ChatAssist": tujuan/aksi klik TIDAK tercatat di sumber observasi.
- Tombol "Start Building": tujuan/aksi klik TIDAK tercatat.
- Animasi scroll/hover: dipicu scroll, one-shot, per section (lihat §8A) — diagram diam statis saat rest, tidak ada gerakan kontinu; hover "+ New VM" tanpa perubahan terlihat.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 10 gerakan. Belum teramati: 3 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load halaman — tanpa preloader / banner cookie | load | Halaman langsung bisa dipakai; tidak ada preloader dan tidak ada banner cookie | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 2 | Tidak ada gerakan kontinu saat diam | — | Dua screenshot berjarak 5 detik identik — tidak ada gerakan kontinu di mana pun di hero | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 3 | Diagram count-up "It's Just a Computer" | scroll | Memasuki section memulai count-up one-shot: "2 OF 50 VMS", "0.8 of 2 vCPU" tumbuh menjadi "7 OF 50 VMS", "1.6 of 2 vCPU in use", "3.2 of 4 GiB", baris VM (kilo-kiwi, leviathan-gateau, alekhine-anchor, "+ 4 more") muncul | selesai dalam ≤5 detik setelah masuk viewport; easing tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 4 | Demo VM-pool "Play again" — reset + replay | klik | Klik "Play again" me-reset diagram seketika ke state awal ("1 OF 50 VMS", "0.3 vCPU", satu baris VM) lalu count-up diputar ulang | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 5 | Demo "It's Prod for Your Agents." — tab SECRETS | klik | Klik tab "SECRETS" mengganti diagram dari tampilan SHARING ("You → clearledgerstudio.example → kilo-kiwi", "Private") ke kilo-kiwi → "LLM gateway" → "Model provider" ("holds no key", "key added", "integration llm (default)"); tampak seketika di frame yang ditangkap | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 6 | Hover "+ New VM" | hover | Hover tombol "+ New VM" tidak menunjukkan perubahan terlihat di frame yang ditangkap | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 7 | Demo VM-pool — "+ New VM" dan counter | klik | Tombol "+ New VM" menambah VM; label counter "0 OF 50 VMS · $15 / MO" | tidak tercatat | Terverifikasi (sumber: riset) |
| 8 | Segmented control vCPU Personal | klik | Pilihan 2/4/8/16 vCPUs mengubah harga menjadi $15/$35/$75/$155 | tidak tercatat | Terverifikasi (sumber: riset) |
| 9 | Toggle Hourly/Monthly dan slider pool Work | klik | Toggle mengubah mode harga; slider pool-resource 2–512 mengubah harga, "+$0.105/hour/pool" | tidak tercatat | Terverifikasi (sumber: riset) |
| 10 | FAQ accordion | klik | Klik pertanyaan membuka/menutup jawabannya; apakah satu atau beberapa jawaban bisa terbuka bersamaan tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 11 | Diagram ketiga "Don't Settle for Sandboxes." | scroll | Diagram "Agents, each in its own VM" — apakah main saat masuk section tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke section "Don't Settle for Sandboxes.", catat apakah diagram main dan urutannya |
| 12 | Demo VM-pool — tab DISK | klik | Isi dan gerakan tab DISK tidak teramati (hanya SHARING sebagai tampilan awal dan SECRETS yang diklik) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tab DISK, catat isi dan gerakannya |
| 13 | Animasi footer dan halaman Pricing/Blog/Docs | scroll/klik | Gerakan apa pun di footer dan di halaman Pricing, Blog, dan Docs tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll footer dan buka halaman Pricing/Blog/Docs, catat gerakan yang muncul |
- State kosong/loading/error: TIDAK tercatat di sumber observasi.
- Filter/sort/search/pagination/load more/infinite scroll: tidak ada yang tercatat di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di situs ini.
- Alur yang teramati: navigasi header/sidebar → halaman (Home, Pricing, Blog, Docs, Uses, About, Security, Terms, Privacy); Log in /auth → pintu masuk aplikasi (gated).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran layar yang diamati: TIDAK tercatat di sumber observasi (desktop diasumsikan dari konteks Lapa, tapi viewport persis tidak tercatat).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
- Apakah sidebar kiri tetap/fixed di mobile, apakah muncul hamburger: BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada video, audio, peta, 3D, atau embed sosial di situs ini.
- Tidak ada mode gelap/terang (tema terang saja).
- Tidak ada multi-bahasa (Inggris saja).
- Tidak ada form, popup, banner cookie, newsletter, keranjang, atau checkout yang tercatat di sumber observasi.
- Tidak ada filter/sort/search, pagination, "load more", atau infinite scroll yang tercatat.
- Tidak ada harga/stok live — harga yang tercatat adalah harga statis saat observasi (snapshot 22 Nov 2026).

## 12. YANG BELUM PASTI
- Teks subhead monospace hero (kata per kata) — tidak tercatat di sumber observasi; JANGAN dikarang.
- Bentuk/teks logo header — tidak tercatat.
- Perilaku header saat scroll — tidak tercatat.
- Penanda item aktif di sidebar kiri — tidak tercatat.
- Diagram situs tampak seperti dashboard live, tetapi sebenarnya animasi one-shot yang dipicu skrip — diam statis saat rest dan hanya diputar ulang lewat "Play again" atau saat masuk section lagi; tidak ada yang bergerak tanpa scroll atau klik (observasi live 23 Nov 2026).
- Isi tiap tab demo VM-pool (SHARING / SECRETS / DISK) dan isi animasi demo "Play again" — tidak tercatat rinci.
- Isi section "It's Just an API", "It's Just a Desktop", "BYOK", tabel perbandingan besar, "The Only Computer That Stays Yours", dan "It's Yours. Truly. $15 / MONTH" selain judulnya — tidak tercatat.
- Struktur baris/kolom persis tabel "It's Yours. Truly." — hanya lima baris teks yang tercatat.
- Jawaban FAQ (ketujuh pertanyaan) — tidak tercatat; JANGAN dikarang.
- Perilaku accordion FAQ saat load (terbuka/tertutup, satu/boleh banyak) — tidak tercatat.
- Isi fitur berbullet ✳ kartu Personal, fitur kartu Work, dan detail kartu Enterprise selain yang tercatat di §7.16–7.18 — tidak tercatat.
- Subhead/teks lain di panel hero Pricing selain "Pricing" — tidak tercatat.
- Isi footer selain "Friends Don't Make Agents Use BigCloud." dan empat tautan footer — tidak tercatat (copyright, email, sosial media, alamat).
- Isi halaman Blog, Uses, About, Security, Terms, Privacy, dan Docs — tidak tercatat di sumber observasi; halaman-halaman itu tidak dibangun di pass ini kecuali Docs sebagai kerangka (lihat laporan verifikasi).
- URL Blog (header dan sidebar) — tidak terverifikasi dari sumber ini.
- Aksi klik "Try free with ChatAssist" dan "Start Building" — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi.
- Hex warna adalah perkiraan visual dari screenshot, bukan nilai stylesheet.
- Halaman di balik login (/auth): isi aplikasi tidak bisa direplikasi — hanya tampilan luarnya.
- Foto/ilustrasi berhak cipta: ilustrasi gelombang laut grayscale bergaya ukiran tidak bisa disalin mentah — replika memakai pengganti SVG yang paling mirip dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Sumber observasi untuk situs ini adalah catatan Lapa research + Fase 0 (bukan observasi Fase 1 penuh per-section seperti pilot ZIRKA); banyak teks isi section tidak terekam verbatim dan sengaja dibiarkan kosong di spesifikasi ini, bukan diisi karangan.
