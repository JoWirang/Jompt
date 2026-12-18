# SPESIFIKASI REPLIKA — Halcyon Co Works / halcyoncoworks.example Halcyon Co Works
# URL: https://halcyoncoworks.example
# Design Gallery: https://halcyoncoworks.example
# JENIS SITUS: Portfolio (hub eksperimen untuk studio kreatif) — SATU halaman (single-page app)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: cssda-research-2-2026-11-22.md bagian "2. Halcyon Co Works" (observasi live Fase 1,
# 22 Nov 2026) dan cssda-fase-0-batch2-2026-11-22.md bagian 12 (Fase 0, 22 Nov 2026).

---

## 1. IDENTITAS
- Nama situs: Halcyon Co Works — halcyoncoworks.example Halcyon Co Works (Halcyon Co Works / halcyoncoworks.example Halcyon Co Works)
- URL: https://halcyoncoworks.example
- Halaman detail Design Gallery: https://halcyoncoworks.example
- JENIS SITUS: Portfolio — hub eksperimen untuk studio kreatif. Bukan toko, bukan blog, bukan SaaS, bukan company profile biasa.
- Penghargaan: Website of the Day 10 Nov 2026; skor juri akhir 8.31; public UI 8.24, UX 8.33, INN 8.34 (14 votes). Desainer: halcyoncoworks.example, Nordmark. Kategori: Experimental. Tags: Animated, Fullscreen, WebGL.
- Design Gallery "About" (terpotong di halaman detail — kutip hanya sejauh yang ditampilkan): "This is where ideas take shape through code and design. Meant to be seen. It's about experimentation"
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN (single-page app). Tidak ada URL halaman terpisah yang terekspos di homepage.
- Halaman utama (ditiru dulu — dan satu-satunya halaman): Homepage — https://halcyoncoworks.example — daftar/grid eksperimen + panel About dalam halaman.
- Header: Halcyon Co Works (home), toggle tampilan LIST/GRID, ABOUT (panel dalam halaman), LET'S TALK (tautan kontak).
- Footer: "Halcyon Co Works HUB", "↓ KŌBŌ", ©2026.
- Tidak ada halaman detail eksperimen yang dibuka — tidak ada URL halaman detail yang terverifikasi (lihat §12).
- Tidak ada login, paywall, atau langganan.
- Sifat konten: dinamis/interaktif — permukaan eksperimen bergaya canvas/WebGL (sebagian besar putih kosong di browser ini, dengan bar animasi glitchy saat load), toggle suara SFX, dan switcher tema warna kanan-bawah: BLACK / RED / GREEN / YELLOW / BLUE. Teks Jepang "エクス" muncul di samping Inggris. Tanpa video, peta, atau model 3D; tanpa login/paywall.

## 3. PALET WARNA (perkiraan visual)
- Latar saat load: hitam ~#000000–#0A0A0A (perkiraan), dengan bar putih glitchy ~#FFFFFF (perkiraan).
- Latar halaman setelah transisi: pastel wash lembut — mint pucat ~#D8F0E4 (perkiraan), pink ~#FAD9E8 (perkiraan), lavender ~#E4DCF5 (perkiraan), biru pucat ~#D6E6F5 (perkiraan) — menyatu sebagai wash di atas halaman.
- Kartu eksperimen: hitam ~#0A0A0A–#111111 (perkiraan) sebagai dasar kartu.
- Strip footer: hitam ~#000000 (perkiraan) dengan kata BLACK, RED, GREEN, YELLOW, BLUE putih ~#FFFFFF (perkiraan).
- Artwork kartu (kuat, jenuh): portrait biru blur ~#3B6FE0 (perkiraan); mobil pink ~#FF7AB8 (perkiraan) di atas biru ~#2E63E7 (perkiraan); kubus pixel merah ~#E03131 (perkiraan) / hitam; landscape pixel-art hijau ~#3FA34D (perkiraan); kartu gelap dengan figur garis putih ~#FFFFFF (perkiraan).
- Teks utama: hitam ~#111111 (perkiraan) di atas pastel wash; putih ~#FFFFFF (perkiraan) di atas kartu hitam dan strip footer.
- Teks sekunder/label: hitam/abu gelap di atas pastel wash (nilai persis tidak tercatat).

## 4. TIPOGRAFI
- Dua keluarga font (nama font tidak dipublikasikan — jangan karang nama font):
  1. Display: grotesque sans besar, BERAT (heavy), tightly tracked (jarak huruf rapat). Dipakai untuk "Halcyon Co Works" dan judul kartu besar.
  2. Label/meta: mono-style uppercase kecil dan rapi, untuk meta text: "EXPRSSN03 HUB", "halcyoncoworks.example — Halcyon Co Works", "LIST / GRID", "ABOUT", "LET'S TALK".
- Teks Jepang vertikal di tepi kartu (teks Jepang "エクス" muncul di samping Inggris — lihat §7.2).
- Radius sudut: tidak tercatat di observasi — lihat §12.
- Bayangan: tidak tercatat di observasi — lihat §12.
- Garis pemisah: tidak tercatat di observasi — lihat §12.

## 5. LAYOUT UMUM
- Full-bleed, satu halaman, tanpa container sempit yang terlihat.
- Top bar: satu baris — "halcyoncoworks.example — Halcyon Co Works" kiri; "LIST/GRID", "ABOUT", "LET'S TALK" dan toggle "SFX" kanan.
- Area utama: carousel horizontal / grid tersebar kartu eksperimen.
- Bawah: baris footer besar "3D FLLS" / "EXPRSSN03 HUB", panah bawah "↓ KŌBŌ", "©2026", strip warna BLACK / RED / GREEN / YELLOW / BLUE.
- Lebar maksimum, padding sisi, dan jarak antar-section: tidak tercatat dengan angka di observasi — lihat §12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Transisi loading glitchy (setiap kali halaman dimuat: layar hitam, bar putih, teks scramble/terpotong yang berubah jadi pastel wash)
2. Top bar (satu baris, di atas)
3. Heading besar "Halcyon Co Works" + area utama kartu eksperimen (carousel horizontal; beralih ke grid tersebar saat toggle LIST/GRID diklik)
4. Panel ABOUT (dalam halaman — tampil saat "ABOUT" diklik; isi: kutipan Design Gallery "About", lihat §7.3)
5. Footer — baris besar "3D FLLS" / "EXPRSSN03 HUB", "↓ KŌBŌ", "©2026", strip warna BLACK / RED / GREEN / YELLOW / BLUE
6. Cookie banner (menawarkan "Reject all") — teks lengkap banner tidak tercatat (lihat §7.5 dan §12)

## 7. PER SECTION
### 7.1 Transisi loading (loader)
- Halaman live dibuka hitam dengan bar putih glitchy, lalu berubah jadi pastel wash lembut.
- Elemen teramati: layar hitam, bar putih glitchy, teks scramble/terpotong (scrambled/clipped text) yang berubah (resolving) jadi pastel wash.
- Teks scramble yang persis (kata per kata) TIDAK tercatat di observasi — yang tercatat hanya sifatnya: scrambled/clipped text yang berubah jadi pastel wash. JANGAN mengarang string scramble persis.
- Durasi transisi tidak tercatat — lihat §12.
- TIDAK ADA yang tercatat soal: angka persen, progress bar, logo di layar loading — lihat §12.

### 7.2 Top bar + area utama (kartu eksperimen)
- Top bar, kiri: "halcyoncoworks.example — Halcyon Co Works"
- Top bar, kanan, berurutan: "LIST/GRID", "ABOUT", "LET'S TALK", toggle "SFX".
- Catatan ejaan label toggle: layout mencatat "LIST/GRID" (tanpa spasi), daftar tipografi mencatat bentuk label "LIST / GRID" (dengan spasi). Keduanya dicatat apa adanya; perbedaan ini dicatat di §12.
- Header menurut Fase 0: Halcyon Co Works (home), toggle tampilan LIST/GRID, ABOUT (panel dalam halaman), LET'S TALK (tautan kontak).
- Heading besar: "Halcyon Co Works" (grotesque sans besar, berat, tightly tracked).
- Area utama — carousel horizontal / grid tersebar kartu eksperimen. Tiap kartu: judul + baris pendek (short line). Judul kartu yang teramati, berurutan seperti dicatat: "TT GRD", "GRL FLX", "PXD VTD", "CNVS BLR", "HP VLCT", "3D FLLS", "GSS BLR", "KŌBŌ".
- Isi baris pendek (short line) tiap kartu TIDAK tercatat verbatim di observasi — JANGAN dikarang (lihat §12).
- Artwork kartu (kuat, jenuh) — deskripsi yang teramati, TANPA pemetaan judul-ke-artwork yang tercatat (pemetaan mana judul memakai artwork mana TIDAK tercatat — lihat §12): blurred blue portrait (portrait biru blur); pink car on blue (mobil pink di atas biru); red/black pixel cube (kubus pixel merah/hitam); green pixel-art landscape (landscape pixel-art hijau); dark card with white line figure (kartu gelap dengan figur garis putih).
- Teks Jepang vertikal di tepi kartu. Teks Jepang yang teramati: "エクス" (muncul di samping Inggris).
- Keadaan saat load pertama: kartu tampak sebagai kotak/persegi hitam polos di atas pastel wash; artwork kartu baru muncul setelah scrolling.
- Design Gallery capture (dilabeli sebagai itu — BUKAN observasi live): menunjukkan tampilan desktop yang dimaksud: halaman putih dengan grid rapi thumbnail kecil berwarna-warni di bawah heading besar "Halcyon Co Works".

### 7.3 Panel ABOUT (dalam halaman)
- "ABOUT" di top bar membuka panel dalam halaman (bukan halaman terpisah).
- Satu-satunya teks About yang teramati adalah kutipan Design Gallery "About" (terpotong di halaman detail — kutip hanya sejauh yang ditampilkan): "This is where ideas take shape through code and design. Meant to be seen. It's about experimentation"
- Isi panel About di situs live SELAIN kutipan di atas TIDAK terverifikasi — lihat §12.
- Cara panel menutup TIDAK tercatat — lihat §12.

### 7.4 Footer
- Baris footer besar: "3D FLLS" / "EXPRSSN03 HUB"
- Panah bawah: "↓ KŌBŌ"
- "©2026"
- Label footer menurut Fase 0: "Halcyon Co Works HUB" — dicatat apa adanya; hubungannya dengan baris besar "3D FLLS" / "EXPRSSN03 HUB" dari observasi Fase 1 tidak terverifikasi (lihat §12).
- Strip warna: strip hitam dengan kata BLACK, RED, GREEN, YELLOW, BLUE putih.
- Switcher tema warna kanan-bawah (Fase 0): BLACK / RED / GREEN / YELLOW / BLUE — dicatat sebagai switcher tema warna di kanan-bawah; apakah strip footer dan switcher tema adalah elemen yang sama atau dua elemen berbeda TIDAK terverifikasi (lihat §12).

### 7.5 Cookie banner
- Cookie banner menawarkan "Reject all".
- Teks lengkap banner dan tombol lain di banner TIDAK tercatat di observasi — hanya "Reject all" yang tercatat. JANGAN mengarang teks banner.

## 8. KOMPONEN & INTERAKSI
- Toggle tampilan List/Grid: mengklik toggle LIST/GRID menyusun ulang kartu dari carousel horizontal menjadi grid tersebar dan miring dengan label vertikal — TERVERIFIKASI. Model interaksi: SATU toggle yang menyusun ulang kartu yang sama di halaman yang sama; BUKAN navigasi ke halaman terpisah, BUKAN filter yang menyembunyikan kartu.
- Toggle suara SFX: toggle "SFX" di top bar kanan. Keadaan on/off dan perilakunya TIDAK tercatat rinci — lihat §12.
- Carousel/grid eksperimen horizontal: kartu tampak melengkung/miring (warped/tilted) saat bergerak.
- Strip warna footer / switcher tema warna: BLACK / RED / GREEN / YELLOW / BLUE (kanan-bawah). Efek tiap pilihan tema pada halaman TIDAK tercatat rinci — lihat §12.
- Cookie banner: menawarkan "Reject all" (lihat §7.5).
- Animasi teks scramble/glitch: teks scramble/terpotong saat loading BERAKHIR menjadi pastel wash / teks normal yang bisa dibaca — bersifat SEMENTARA, bukan permanen. Jangan pernah membekukan teks acak hasil screenshot tengah animasi sebagai teks final.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 13 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load gradien pastel seketika, tanpa preloader | load | Halaman langsung tampil dengan gradien pastel (pink/lavender/teal); tidak ada preloader | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 2 | Barisan kartu auto-drift ke kiri | kontinu (saat diam) | Barisan kartu eksperimen gelap terus bergerak ke kiri; kartu bergerak kira-kira selebar kartu selama ~5 detik (kecepatan persis tidak tercatat) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 3 | Kubus kecil berputar/tumbling | kontinu (saat diam) | Kubus kecil di bawah barisan kartu terus berputar/tumbling | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 4 | Hue gradien bergeser | kontinu (saat diam) | Hue gradien latar terus bergeser; halaman tidak pernah diam | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 5 | Kata footer berputar | kontinu (saat diam) | Kata footer berputar: "EXPERIMENTSHUB" → "EXPLORATION HUB" → "EXPRESSION HUB" (periode tidak tercatat) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 6 | Scroll menggerakkan carousel horizontal dengan tilt perspektif 3D | scroll | Scroll vertikal menggerakkan carousel horizontal — kartu meluncur ke kiri dengan tilt perspektif 3D (kartu samping menekuk/melengkung); judul kartu yang di tengah muncul di bawahnya ("MTN CPTR", lalu "H1 3" untuk kartu merah "3D FLLS") | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 7 | Header/footer tetap fixed | scroll | Header dan footer tetap fixed saat scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 8 | Hover "LIST / GRID" tanpa perubahan | hover | Hover "LIST / GRID" tidak menunjukkan perubahan terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 9 | Hover "BLUE" meng-underline "BLUE" | hover | Hover "BLUE" meng-underline "BLUE"; panah "→ BLUE" menandai tema aktif | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 10 | Klik "BLUE" mewarnai ulang gradien | klik | Klik "BLUE" mewarnai ulang seluruh gradien menjadi biru/lavender seketika di frame yang tertangkap | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 11 | Klik "LIST / GRID" beralih ke grid tersebar yang terus drift | klik | Klik "LIST / GRID" seketika beralih ke grid kartu tersebar di posisi/rotasi bervariasi yang terus drift; kontrol mendapat latar biru penuh; satu toggle menyusun ulang kartu yang sama di halaman yang sama, bukan navigasi | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 12 | Kartu melengkung/miring saat bergerak | scroll | Kartu tampak melengkung/miring (warped/tilted) saat bergerak mengikuti carousel/grid | tidak tercatat | Terverifikasi (sumber: riset) |
| 13 | Artwork kartu muncul setelah scroll | scroll | Saat load pertama kartu tampil sebagai kotak hitam polos di atas pastel wash; artwork kartu baru muncul setelah scrolling | tidak tercatat | Terverifikasi (sumber: riset) |
| 14 | Transisi loading glitchy (layar hitam, bar putih, teks scramble) | load | Klaim lama: halaman dibuka hitam dengan bar putih glitchy dan teks scramble/terpotong lalu berubah jadi pastel wash — observasi live 23 Nov 2026: load gradien pastel seketika, tanpa preloader | tidak tercatat | TIDAK terverifikasi di observasi |
| 15 | Efek hover kartu | hover | Satu upaya hover berbasis look pada kartu gagal karena error screenshot dan tidak diulang | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap kartu dan catat perubahan visualnya |
| 16 | Konten dalam tiap eksperimen | klik | Tidak ada kartu eksperimen yang diklik; halaman eksperimen individual tidak dibuka | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik kartu eksperimen dan catat isi serta interaksinya |
| 17 | Panel ABOUT | klik | "ABOUT" tidak diklik pada observasi 23 Nov 2026; isi panel dan cara menutup tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "ABOUT" dan catat isi panel serta cara menutupnya |
| 18 | "LET'S TALK" | klik | "LET'S TALK" tidak diklik pada observasi 23 Nov 2026; tujuan tautan tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "LET'S TALK" dan catat tujuannya |
| 19 | Tujuan "↓ KŌBŌ" | klik | "↓ KŌBŌ" tidak diklik pada observasi 23 Nov 2026; tujuannya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "↓ KŌBŌ" dan catat tujuannya |
| 20 | Toggle suara SFX / audio | klik | Toggle "SFX" tidak di-toggle pada observasi 23 Nov 2026 (sesuai instruksi tanpa audio); keadaan on/off dan perilakunya tidak tercatat rinci | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik SFX dan catat keadaan on/off serta suaranya |
| 21 | Switcher tema warna lain (BLACK/RED/GREEN/YELLOW) | klik | Hanya "BLUE" yang diklik dan terverifikasi (baris 10); efek klik BLACK, RED, GREEN, YELLOW pada halaman tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap warna BLACK/RED/GREEN/YELLOW dan catat perubahan halaman |
- "LET'S TALK": tautan kontak di top bar kanan. Tujuan tautan (href) TIDAK terverifikasi — lihat §12.
- State komponen: keadaan loading teramati (transisi glitchy; kartu hitam polos sebelum artwork muncul setelah scrolling). Empty/no-data state: tidak ada di situs ini. Error state: tidak ada di situs ini. Hover state: tidak diverifikasi sistematis. Active/selected state toggle LIST/GRID: tidak tercatat rinci.
- Filter/sort/search: tidak ada di situs ini. Pagination / "load more" / infinite scroll: tidak ada di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: klik toggle LIST/GRID → kartu tersusun ulang (carousel ↔ grid tersebar); klik ABOUT → panel dalam halaman tampil; klik LET'S TALK → tautan kontak (tujuan tidak terverifikasi); klik pilihan warna BLACK / RED / GREEN / YELLOW / BLUE → switcher tema warna (efek rinci tidak terverifikasi); klik "Reject all" pada cookie banner → (perilaku sesudah klik tidak tercatat).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Observasi live: tampilan desktop. Design Gallery capture (dilabeli sebagai itu) menunjukkan tampilan desktop yang dimaksud: halaman putih dengan grid rapi thumbnail kecil berwarna-warni di bawah heading besar "Halcyon Co Works".
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
- Tidak ada halaman detail eksperimen yang dibuka (konten dalam tiap eksperimen tidak terverifikasi) — dan tidak ada URL halaman terpisah yang terekspos di homepage.
- Tidak ada form apa pun yang teramati (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada video, peta, atau model 3D (Fase 0).
- Tidak ada login/paywall.
- Tidak ada filter/sort/search; tidak ada pagination, "load more", atau infinite scroll.
- Tidak ada popup atau modal selain panel ABOUT dalam halaman dan cookie banner yang tercatat.
- Tidak ada harga, keranjang, atau checkout.

## 12. YANG BELUM PASTI
- KONFLIK (observasi live 23 Nov 2026): klaim transisi loading glitchy (layar hitam, bar putih glitchy, teks scramble/terpotong) TIDAK terverifikasi — load live gradien pastel seketika, tanpa preloader (lihat §8A baris 14). Sekilas halaman tampak seperti gradien statis, tetapi ia tidak pernah diam: kartu auto-drift, kubus berputar, hue gradien bergeser, kata footer berputar. Klik item nav tidak mengubah URL.
- Isi baris pendek (short line) tiap kartu eksperimen — tidak tercatat verbatim; JANGAN dikarang.
- Pemetaan artwork ke judul kartu (artwork mana untuk "TT GRD", "GRL FLX", dst.) — tidak tercatat; deskripsi artwork hanya tercatat sebagai daftar.
- String scramble persis saat loading, durasi transisi loading, dan apakah ada angka persen / progress bar / logo di layar loading — tidak tercatat.
- Ejaan label toggle: "LIST/GRID" (layout) vs "LIST / GRID" (daftar tipografi) — keduanya tercatat apa adanya.
- Label header: "halcyoncoworks.example — Halcyon Co Works" (Fase 1) vs "Halcyon Co Works" (Fase 0) — keduanya tercatat apa adanya; penempatan persis "Halcyon Co Works" tidak dirinci di Fase 0.
- Footer: baris besar "3D FLLS" / "EXPRSSN03 HUB" (Fase 1) vs label "Halcyon Co Works HUB" (Fase 0) — keduanya tercatat apa adanya; hubungannya tidak terverifikasi.
- Apakah strip warna footer dan switcher tema warna kanan-bawah adalah satu elemen yang sama atau dua elemen berbeda — tidak terverifikasi; efek tiap pilihan warna pada halaman tidak tercatat rinci.
- Isi panel ABOUT di situs live selain kutipan Design Gallery "About" — tidak terverifikasi; cara panel menutup tidak tercatat.
- Tujuan tautan "LET'S TALK" (href) — tidak terverifikasi. Tidak ada alamat email/telepon kontak yang tercatat di observasi.
- Keadaan on/off dan perilaku toggle "SFX" — tidak tercatat rinci.
- Teks lengkap cookie banner dan tombol selain "Reject all" — tidak tercatat.
- Konten dalam tiap eksperimen (halaman detail eksperimen) — tidak ada yang dibuka, tidak terverifikasi.
- Radius sudut, bayangan, garis pemisah, lebar maksimum, padding sisi, jarak antar-section — tidak tercatat dengan angka di observasi.
- Permukaan eksperimen canvas/WebGL: sebagian besar putih kosong di browser ini saat Fase 0 (dengan bar animasi glitchy saat load) — apakah itu keadaan normal situs atau kegagalan render di browser ini tidak dapat dipastikan dari catatan ini.
- Layout tablet/mobile — belum terverifikasi.
- Foto/artwork berhak cipta: artwork kartu tidak bisa disalin mentah — replika memakai stand-in berwarna sesuai deskripsi dan mencatatnya sebagai perbedaan di laporan verifikasi.
