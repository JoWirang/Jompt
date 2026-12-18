# SPESIFIKASI REPLIKA — Mateo Cruz Group (mateocruzgroup.example)
# URL: https://mateocruzgroup.example
# JENIS SITUS: Portfolio (design engineer, Mateo Cruz Group)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# PENTING — YANG DIREPLIKASI ADALAH VERSI LITE: https://mateocruzgroup.example mengarahkan
# browser ini ke versi lite di https://mateocruzgroup.example yaitu portfolio satu halaman
# (hero, proyek pilihan, LAB, footer kontak). Versi WebGL penuh (pengalaman
# imersif WebGPU dengan navigasi scroll-driven) TIDAK DIAMATI di sesi ini dan
# TIDAK direplikasi — hanya dicatat keberadaannya. Scene 3D jungle/arch dari
# Design Gallery capture tidak pernah tampil live.
# Sumber: cssda-research-2-2026-11-22.md §8 (observasi live Fase 1, 22 Nov 2026)
# dan cssda-fase-0-batch2-2026-11-22.md §18 (Fase 0).

---

## 1. IDENTITAS
- Nama situs: Mateo Cruz Group (Mateo Cruz Group)
- URL: https://mateocruzgroup.example — mengarahkan ke versi lite di https://mateocruzgroup.example
- JENIS SITUS: Portfolio (design engineer / creative developer). Bukan toko, bukan blog, bukan SaaS, bukan company profile.
- Desainer: Mateo Cruz Group, Aurelle. Kategori: Portfolio.
- Award: Website of the Day 4 Nov 2026; final judge score 8.48; public UI 8.42, UX 8.46, INN 8.55 (14 votes). Tags: Animated, Fullscreen, Scroll.
- Design Gallery "About": "Fully immersive WebGPU experience with scroll-driven navigation, and a lite version for mobile devices."
- Tanggal observasi: 22 Nov 2026
- YANG DIREPLIKASI: versi LITE (/lite) — portfolio satu halaman. Versi WebGL penuh TIDAK diamati dan TIDAK direplikasi; lihat §2 dan §12.

## 2. PETA SITUS
- Arsitektur: MULTI-PAGE — dengan catatan: https://mateocruzgroup.example mengarahkan browser ini ke versi lite di https://mateocruzgroup.example yaitu portfolio satu halaman (hero, proyek pilihan, LAB, footer kontak).
- Halaman utama (ditiru dulu): Homepage versi lite — https://mateocruzgroup.example — hero + proyek pilihan + LAB + footer kontak.
- Halaman 2: About — /about (terverifikasi ada; isinya TIDAK tercatat — lihat §12).
- Footer juga mencantumkan halaman Contact dan Legal notice (URL tidak diverifikasi satu per satu; isinya TIDAK tercatat — lihat §12).
- Proyek menaut KELUAR ke situs eksternal lewat tautan "Visit" — BUKAN ke halaman detail di situs ini. URL tujuan tiap proyek TIDAK terverifikasi satu per satu.
- Tombol "View Full Experience" mengarah ke pengalaman penuh (non-lite). Tujuan penuh TIDAK dibangun dalam replika ini — versi WebGL penuh tidak diamati.
- Hierarki: homepage lite halaman primer; About halaman sekunder. Urutan replikasi: homepage (/lite), lalu /about.
- Tidak ada login/paywall di versi lite.
- Sifat konten: STATIS di versi lite. Tanpa video, audio, peta, atau 3D di lite (versi penuh diduga 3D/WebGL — tidak diamati). Inggris saja; tanpa pemilih bahasa atau toggle tema di lite. Estetika gelap, grid/blueprint.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam ~#000000–#0A0A0A (perkiraan), dengan grid gelap samar (garis grid abu sangat gelap, ~#1A1A1A–#222222, perkiraan)
- Teks utama: putih ~#FFFFFF
- Teks sekunder/label: abu terang ~#9A9A9A–#BBBBBB (perkiraan)
- Aksen: satu titik merah kecil (titik status live) ~#FF0000–#E02020 (perkiraan) — dipakai hanya sebagai titik status kecil
- Kartu preview: monokrom — foto daun pisang hitam-putih dan gambar arch wireframe pucat (abu terang di atas hitam, ~#CCCCCC–#E8E8E8, perkiraan)
- Scene yang dimaksud (hanya dari Design Gallery capture, dilabeli sebagai itu — TIDAK tampil live): reruntuhan jungle gelap dengan arch batu dan kristal/bunga biru bercahaya (~#3A7BFF–#66Aaff, perkiraan dari capture)

## 4. TIPOGRAFI
- Tiga gaya huruf (nama font tidak dipublikasikan — jangan karang nama font):
  1. Display: grotesque sans besar, berat, condensed — dipakai untuk "Mateo Cruz Group" dan "DESIGN ENGINEER" (huruf kapital semua, sangat besar).
  2. Label/mono: sans mono-style kecil, rapi, uppercase, letterspaced — dipakai untuk label ("000 — PORTFOLIO", "MADE IN EARTH", "mateocruzgroup.example", "FETCHING ASSETS").
  3. Serif — dipakai untuk judul proyek dalam daftar ("VERITY.AI", "MESHMART", "N3T.ONE", "VERDANT", "SOLARI", "FLOW OF WORTH").
- Berat font: display berat (heavy, teramati); label mono-style berat regular (teramati); serif judul proyek berat regular–medium (teramati).
- Radius sudut: ~0 — kartu preview dan elemen tampak tajam/kotak (tidak ada sudut membulat yang terverifikasi).
- Bayangan: tidak ada yang terverifikasi (desain datar, hitam).
- Garis pemisah: grid gelap samar sebagai latar; tidak ada divider tebal yang tercatat.

## 5. LAYOUT UMUM
- Full-bleed, full-screen: hero memenuhi satu layar penuh (pinned).
- Hero: "Mateo Cruz Group" tipe putih raksasa dengan "DESIGN ENGINEER" di bawahnya; "000 — PORTFOLIO" kiri atas; strip seperti barcode "mateocruzgroup.example"; "MADE IN EARTH" kiri bawah; di kanan bawah dua kartu preview kecil (".GLB / PLANTS" dan "ARCH // VARIANT 01") plus counter besar "0".
- Baris loading "FETCHING ASSETS" di bawah judul.
- Daftar proyek tampil sebagai daftar indeks (satu baris per proyek).
- Tidak ada header/menu navigasi yang tercatat di observasi — jangan ditambahkan (lihat §11 dan §12).
- Tidak ada lebar maksimum/container sempit yang tercatat.

## 6. URUTAN SECTION PER HALAMAN
Homepage versi lite (/lite), atas ke bawah:
1. Hero (pinned, full-screen) — "Mateo Cruz Group" / "DESIGN ENGINEER" + "000 — PORTFOLIO" + strip "mateocruzgroup.example" + "MADE IN EARTH" + dua kartu preview + counter "0" + baris "FETCHING ASSETS"
2. Proyek pilihan — daftar indeks 6 proyek (dalam teks halaman, berurutan — lihat §7.2)
3. LAB (nama section tercatat di Fase 0; isinya TIDAK tercatat — lihat §12)
4. Footer kontak (mencantumkan halaman Contact dan Legal notice; isi dan URL tidak diverifikasi satu per satu — lihat §12)
Halaman About (/about): isi TIDAK tercatat — hanya penanda halaman (lihat §12).
Catatan: teks halaman juga berisi intro "I render the noise into something you can feel. Crafting interactive worlds where design, code and motion breathe as one." dan baris section "Turning complex ideas into living, breathing digital worlds." — posisi pastinya dalam urutan section TIDAK tercatat secara terpisah (hanya sebagai teks halaman); keduanya ditempatkan di area proyek dalam replika dan dicatat sebagai ketidakpastian di §12.

## 7. PER SECTION
### 7.1 Hero (pinned, full-screen)
- Latar: hitam dengan grid gelap samar. Tidak ada foto hero besar yang tampil live — hero tetap grid hitam selama sesi.
- Teks, verbatim, berurutan:
  - Kiri atas: "000 — PORTFOLIO"
  - Judul raksasa: "Mateo Cruz Group" (tipe putih raksasa, grotesque berat condensed)
  - Di bawahnya: "DESIGN ENGINEER"
  - Baris loading di bawah judul: "FETCHING ASSETS"
  - Strip seperti barcode: "mateocruzgroup.example"
  - Kiri bawah: "MADE IN EARTH"
  - Kanan bawah: counter besar "0"
- Kartu preview kecil, kanan bawah (dua kartu, monokrom):
  - Kartu 1: foto daun pisang hitam-putih, label ".GLB / PLANTS"
  - Kartu 2: gambar arch wireframe pucat, label "ARCH // VARIANT 01"
- Titik status: satu titik merah kecil (titik status live).
- Tombol: "View Full Experience" — mengarah ke pengalaman penuh (non-lite). Posisi pastinya di halaman TIDAK tercatat; tujuan penuh TIDAK dibangun.
- TIDAK ADA di hero (yang tercatat): tidak ada tombol lain, tidak ada menu navigasi yang tercatat, tidak ada scene 3D yang tampil live.
- Perilaku: hero PINNED — scrolling tidak memajukan visual melewati hero dalam sesi ini; baris "FETCHING ASSETS" dan counter "0" tetap di layar.

### 7.2 Proyek pilihan — daftar indeks (6 proyek, dalam teks halaman, berurutan)
- Pola tiap baris: NAMA PROYEK (serif) — NAMA PROYEK — WEBGL — TAHUN. Tiap proyek menaut keluar lewat tautan "Visit" (URL tujuan tidak terverifikasi satu per satu).
- Baris-baris, verbatim:
  1. "VERITY.AI — VERITY.AI — WEBGL — 2026"
  2. "MESHMART — MESHMART — WEBGL — 2026"
  3. "N3T.ONE — N3T.ONE — WEBGL — 2024"
  4. "VERDANT — VERDANT — WEBGL — 2024"
  5. "SOLARI — SOLARI — WEBGL — 2023"
  6. "FLOW OF WORTH — FLOW OF WORTH — WEBGL — 2026"
- Teks halaman di area proyek:
  - Intro: "I render the noise into something you can feel. Crafting interactive worlds where design, code and motion breathe as one."
  - Baris section: "Turning complex ideas into living, breathing digital worlds."
- Visual tiap proyek dan navigasi scroll-driven mereka TIDAK BISA DIVERIFIKASI di sesi ini — enam proyek terverifikasi hanya dari teks halaman (lihat §12).

### 7.3 LAB
- Nama section "LAB" tercatat di Fase 0 sebagai bagian dari homepage lite (hero, proyek pilihan, LAB, footer kontak).
- Isi LAB TIDAK tercatat — jangan dikarang (lihat §12). Di replika, section ini hanya menampilkan judul "LAB" dengan penanda bahwa isinya tidak tercatat.

### 7.4 Footer kontak
- Footer mencantumkan halaman Contact dan Legal notice (URL tidak diverifikasi satu per satu).
- Isi footer (email, telepon, alamat, tautan sosial, baris copyright) TIDAK tercatat — jangan dikarang (lihat §12).
- Di replika, footer hanya menampilkan tautan bernama "Contact" dan "Legal notice" (tujuan tidak dibangun) dan tautan "About".

### 7.5 About (/about)
- Halaman terverifikasi ADA di /about.
- Isinya TIDAK tercatat — jangan dikarang (lihat §12). Di replika, halaman ini hanya penanda.

## 8. KOMPONEN & INTERAKSI
- Hero pinned full-screen: hero tetap di layar saat scroll; model interaksi ASLI adalah scroll-driven (scene WebGPU scroll-driven menurut Design Gallery "About").
- Baris asset-loading: "FETCHING ASSETS" — tetap tampil di layar selama sesi; tidak teramati selesai/berubah (counter tetap "0").
- Counter: angka besar "0" di kanan bawah hero — tetap "0" selama sesi; tidak teramati menghitung naik.
- Daftar indeks proyek: semua 6 baris tampil sebagai daftar (bukan accordion — tidak ada perilaku buka/tutup yang tercatat); tiap baris punya tautan "Visit" ke situs eksternal.
- Kartu preview: dua kartu kecil statis (".GLB / PLANTS", "ARCH // VARIANT 01") — tidak ada perilaku klik yang terverifikasi.
- Titik status: satu titik merah kecil (live status dot) — statis dalam pengamatan.
- "View Full Experience": tombol/tautan ke pengalaman penuh (non-lite) — tujuan tidak diamati.
- Animasi: scene WebGPU scroll-driven — TAPI di sesi ini scrolling tidak memajukan visual melewati hero; tidak ada animasi lain yang terverifikasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 7 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load pengalaman penuh: "Loading" / "TRANSCODING TEXTURES" + counter "033 PORTFOLIO" → "100" → "Ready" | load | Progress bar "Loading" / "TRANSCODING TEXTURES" (~40% saat pertama terlihat); counter berdetak "033 PORTFOLIO" → "100", lalu "Ready"; load selesai kurang dari 8 detik | kurang dari 8 detik; easing tidak tercatat | Terverifikasi (sumber: observasi live the test browser, 23 Nov 2026 — inspeksi-animasi-fase2-chrome-queue-a-2026-11-23.md §5) |
| 2 | Hero pengalaman penuh saat diam — tanpa gerakan | kontinu | Grid gelap statis, "Mateo Cruz Group / DESIGN ENGINEER", kartu "PLANTS .GLB" daun dan "ARCH // VARIANT 01 / MADE IN EARTH / 100 PORTFOLIO", tautan "LITE VERSION"; tidak ada gerakan yang teramati dalam tunggu 5 detik | tidak tercatat | Terverifikasi (sumber: observasi live the test browser, 23 Nov 2026 — inspeksi-animasi-fase2-chrome-queue-a-2026-11-23.md §5) |
| 3 | Kunang-kunang teal + kupu-kupu biru di dalam experience (ambient 3D, bukan animasi halaman) | kontinu (ambient 3D) | Kunang-kunang teal melayang dan kupu-kupu biru berkibar melewati scene gapura — terlihat di satu frame, hilang 5 detik kemudian; gerakan ambient di dalam scene 3D | tidak tercatat | Terverifikasi (sumber: observasi live the test browser, 23 Nov 2026 — inspeksi-animasi-fase2-chrome-queue-a-2026-11-23.md §5) |
| 4 | "ENTER IN THE EXPERIENCE" — fade ke hampir hitam lalu scene 3D fade-in | masuk pengalaman ("ENTER IN THE EXPERIENCE") | Layar memudar ke hampir hitam selama ~8 detik, lalu scene 3D fade-in (gapura batu berlumut ivy, god rays, pantulan air) | ~8 detik (layar hampir hitam); easing tidak tercatat | Terverifikasi (sumber: observasi live the test browser, 23 Nov 2026 — inspeksi-animasi-fase2-chrome-queue-a-2026-11-23.md §5) |
| 5 | Penerbangan kamera WebGL scroll-driven | scroll | Scroll menerbangkan kamera ke depan: gapura → jalan taman bermandikan matahari di antara pagar tanaman → kembali ke gapura → portal biru berputar yang dikelilingi pecahan kristal bercahaya → halaman bernavigasi ke /projects | tidak tercatat | Terverifikasi (sumber: observasi live the test browser, 23 Nov 2026 — inspeksi-animasi-fase2-chrome-queue-a-2026-11-23.md §5) |
| 6 | Viewer proyek /projects — "01 / 06 VERITY.AI" | navigasi ke /projects | Viewer menampilkan proyek "01 / 06 VERITY.AI" (monolit kristal hijau bercahaya di atas terrain wireframe) dengan "DISCOVER PROJECT ↘" dan "01 / 06 > NEXT PROJECT" | tidak tercatat | Terverifikasi (sumber: observasi live the test browser, 23 Nov 2026 — inspeksi-animasi-fase2-chrome-queue-a-2026-11-23.md §5) |
| 7 | Transisi "NEXT PROJECT" → "02 / 06 MESHMART" | klik "NEXT PROJECT" | Bertransisi ke "02 / 06 MESHMART" (kristal biru bercahaya dengan figur mirip astronaut di dalamnya, pegunungan wireframe, pantulan lantai); judul tertangkap di tengah reveal ("CGTRAD…"); kedua tombol nonaktif selama transisi | tidak tercatat | Terverifikasi (sumber: observasi live the test browser, 23 Nov 2026 — inspeksi-animasi-fase2-chrome-queue-a-2026-11-23.md §5) |
| 8 | Baris "FETCHING ASSETS" tetap di layar (klaim sesi lite) | load | Klaim lama: baris asset-loading "FETCHING ASSETS" tetap tampil selama sesi; observasi 23 Nov tidak membukanya — di pengalaman penuh yang terlihat adalah "Loading" / "TRANSCODING TEXTURES" | tidak tercatat | TIDAK terverifikasi di observasi (23 Nov hanya membuka pengalaman penuh, bukan /lite) |
| 9 | Counter "0" tetap (klaim sesi lite) | load | Klaim lama: counter besar "0" tetap "0" selama sesi; di pengalaman penuh counter justru berdetak "033 PORTFOLIO" → "100" | tidak tercatat | TIDAK terverifikasi di observasi (klaim berasal dari sesi lite 22 Nov; /lite tidak dibuka ulang 23 Nov) |
| 10 | Titik status merah (klaim sesi lite) | load | Klaim lama: satu titik merah kecil (live status dot), statis; tidak terlihat di pengalaman penuh 23 Nov | tidak tercatat | TIDAK terverifikasi di observasi (klaim berasal dari sesi lite 22 Nov; /lite tidak dibuka ulang 23 Nov) |
| 11 | Hero pinned — scroll tidak memajukan visual (klaim sesi lite) | scroll | Klaim lama: scrolling tidak memajukan visual melewati hero; di pengalaman penuh scroll justru menerbangkan kamera (baris 5) | tidak tercatat | TIDAK terverifikasi di observasi — dibantah untuk pengalaman penuh; klaim lama hanya berlaku untuk sesi lite 22 Nov |
| 12 | Kartu preview — klik | klik | Dua kartu kecil di kanan bawah hero (".GLB / PLANTS", "ARCH // VARIANT 01"); perilaku klik tidak pernah diuji | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik kedua kartu preview di hero pengalaman penuh dan catat apa yang terjadi |
| 13 | Viewer proyek 03–06 + "DISCOVER PROJECT ↘" | klik | Hanya proyek 01 (VERITY.AI) dan 02 (MESHMART) yang terlihat di viewer; visual N3T.ONE (2024), Verdant (2024), Solari (2023), Flow of worth (2026) belum terlihat; "DISCOVER PROJECT ↘" belum diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "NEXT PROJECT" sampai 06/06 dan catat visual tiap kristal; klik "DISCOVER PROJECT ↘" dan catat tujuannya |
| 14 | "View Full Experience" (di /lite) | klik | Tombol/tautan ke pengalaman penuh (non-lite); kliknya sendiri tidak teramati — pengalaman penuh 23 Nov sudah terbuka saat observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "View Full Experience" di /lite dan catat pengalaman penuh yang terbuka |
| 15 | "LITE VERSION" (di hero pengalaman penuh) | klik | Tautan "LITE VERSION" terlihat di hero pengalaman penuh; belum diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik dan catat apakah membuka /lite |
| 16 | Audio / tombol "Mute" | klik | Tombol "Mute" ada setelah masuk pengalaman; audio tidak dites dan tombol tidak disentuh | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: uji audio (dengan izin Jo) dan klik "Mute", catat apa yang berubah |
- State komponen: loading state teramati ("FETCHING ASSETS", counter "0" yang tidak bergerak). Empty/no-data state: tidak ada di situs ini (tidak tercatat). Error state: tidak ada di situs ini (tidak tercatat). Hover state: tidak diverifikasi. Filter/sort/search: tidak ada di situs ini (tidak tercatat). Pagination/load more/infinite scroll: tidak ada di situs ini (tidak tercatat).
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di versi lite.
- Satu-satunya alur yang tercatat: navigasi — klik "Visit" pada proyek → situs eksternal; klik "View Full Experience" → pengalaman penuh (non-lite); footer → halaman Contact / Legal notice (URL tidak diverifikasi); navigasi ke /about.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak tercatat angkanya di research file).
- Versi mobile "lite version" TIDAK DIUJI — Design Gallery "About" menyebut ada "a lite version for mobile devices", dan browser ini diarahkan ke /lite, tetapi perilaku mobile yang sebenarnya belum terverifikasi.
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
- Tidak ada video, audio, peta, atau 3D di versi lite (versi penuh diduga 3D/WebGL — tidak diamati).
- Tidak ada pemilih bahasa atau toggle tema di lite.
- Tidak ada login/paywall di lite.
- Tidak ada form apa pun yang tercatat di versi lite (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada header/menu navigasi yang tercatat di observasi — jangan ditambahkan.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual yang tercatat.
- Scene 3D jungle/arch imersif TIDAK ADA di tampilan live versi lite (hanya ada di Design Gallery capture sebagai scene yang dimaksud).

## 12. YANG BELUM PASTI
- KONFLIK 23 Nov 2026 (observasi live the test browser, pengalaman penuh vs sesi lite 22 Nov): klaim lite "scroll tidak memajukan visual melewati hero", counter "0" tetap, baris "FETCHING ASSETS" tetap, dan titik status merah — semuanya dari sesi lite — TIDAK terverifikasi / dibantah untuk pengalaman penuh (counter berdetak "033 PORTFOLIO" → "100", loader "Loading / TRANSCODING TEXTURES", scroll menerbangkan kamera WebGL). Klaim-klaim itu tetap tercatat sebagai klaim sesi lite sampai /lite dibuka ulang; animasi pengalaman penuh di §8A sudah terdokumentasi tapi BELUM dibangun dalam replika (replika tetap hanya versi lite).
- VERSI WEBGL PENUH TIDAK DIAMATI: pengalaman imersif WebGPU dengan navigasi scroll-driven (scene jungle/arch gelap dengan arch batu dan kristal/bunga biru bercahaya, menurut Design Gallery capture) tidak pernah tampil live — hero tetap grid hitam. Replika ini HANYA mereplikasi versi lite (/lite). Jangan klaim replika ini sama dengan versi penuh.
- Isi halaman About (/about) — tidak tercatat; JANGAN dikarang. Di replika hanya penanda.
- Isi halaman Contact dan Legal notice — tidak tercatat; URL-nya tidak diverifikasi satu per satu; JANGAN dikarang.
- Isi section LAB — hanya namanya yang tercatat; isinya tidak tercatat; JANGAN dikarang.
- Isi footer kontak (email, telepon, alamat, tautan sosial, baris copyright) — tidak tercatat; JANGAN dikarang.
- Visual tiap proyek (VERITY.AI, MESHMART, N3T.ONE, VERDANT, SOLARI, FLOW OF WORTH) — hanya teks indeks yang terverifikasi; visual dan navigasi scroll-driven mereka tidak bisa diverifikasi di sesi ini; JANGAN dikarang.
- URL tujuan tautan "Visit" tiap proyek — tidak diverifikasi satu per satu; JANGAN dikarang.
- Posisi pasti tombol "View Full Experience" di halaman — tidak tercatat; tujuan penuh tidak dibangun.
- Posisi pasti teks intro ("I render the noise into something you can feel…") dan baris section ("Turning complex ideas into living, breathing digital worlds.") dalam urutan section — hanya tercatat sebagai teks halaman; penempatannya di replika adalah perkiraan dari urutan teks, bukan posisi terverifikasi.
- Posisi pasti strip barcode "mateocruzgroup.example" dan titik status merah dalam hero — tercatat keberadaannya, bukan koordinat pastinya.
- Apakah counter "0" seharusnya menghitung naik atau memang tetap "0" — selama sesi tetap "0"; tidak terverifikasi.
- Layout tablet/mobile — belum terverifikasi; versi mobile "lite version" tidak diuji.
- Ukuran viewport desktop observasi — tidak tercatat angkanya di research file.
- Foto/gambar berhak cipta: foto daun pisang dan gambar arch wireframe tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (deskripsi/gaya yang dicatat) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada data live yang tercatat di versi lite; counter "0" dan baris "FETCHING ASSETS" direplikasi apa adanya seperti teramati (tetap di layar), bukan sebagai animasi yang dikarang.
