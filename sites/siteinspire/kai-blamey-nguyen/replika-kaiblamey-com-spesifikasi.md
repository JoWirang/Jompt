# Spesifikasi Replika 1:1 — Kai Camille Laurent Lab — https://camillelaurentlab.example

Gabungan No. 888 (DPS #688, batch 138, SiteInspire). Diobservasi live 29 Nov 2026 ~14:18–14:31 Makkah (tugas browser, cloud Env 1, desktop). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas-bawah, hover 2× pada elemen interaktif utama, satu halaman kedua dibuka (Tom Odell: Don't Let Me Go) dan di-reload. Tidak ada form yang diisi, tidak ada login, tidak ada kontrol cookie yang diklik.

## 1. Ringkasan

- Nama situs: Camille Laurent Lab
- URL: https://camillelaurentlab.example
- Jenis: portofolio sutradara / filmmaker — satu halaman fullscreen yang menggilir proyek film saat scroll/hover (director portfolio).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada teks cookie/privasi yang terlihat di screenshot mana pun.

## 2. Struktur

- Satu halaman fullscreen; scroll menggilir proyek, bukan menampilkan footer.
- Load pertama menampilkan layar "Loading" (foto gelap dengan teks "Loading"); reload langsung ke homepage.
- Gambar film fullscreen proyek aktif, daftar proyek di kiri, filter di tengah bawah, kredit di kanan bawah.
- Halaman kedua: proyek Tom Odell (player video).
- Urutan halaman: loading (load pertama) — film fullscreen + daftar proyek — halaman proyek.

## 3. Warna & Tipografi (kata-kata saja, described, no hex published)

- Citra fotografi gelap dengan teks putih dan abu.
- Sans-serif polos kecil; judul aktif putih tebal, sisanya abu.
- Tidak ada nama font yang dicatat di observasi browser; tidak ada kode hex yang dicatat di observasi browser. Nama font dan nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL di akhir dokumen ini dan di prompt final, bukan di bagian deskriptif spesifikasi ini.

## 4. Header

- Kiri: "KAI Camille Laurent Lab".
- Kanan: "Information".
- Hover ronde 2: "Information" — tidak ada perubahan terlihat pada label atau halaman.

## 5. Film Fullscreen (Proyek Aktif)

- Proyek aktif tampil putih tebal dan memenuhi layar dengan gambar filmnya.
- Film proyek fullscreen berputar: frame berubah antar screenshot dalam satu sesi tanpa scroll/klik — close-up profil, lalu adegan gym, lalu lengan terangkat dengan langit mendung (§8A baris 1, Terverifikasi; durasi tetap "tidak tercatat" — video loop, tanpa durasi terukur).
- Kredit kanan bawah berubah mengikuti proyek aktif, contoh:
  - Practice Magazine — "Director Rawtape / Production Smuggler"
  - IWOYI: Within The Echo — "Director Tayo Rapoport & Rohan Ayinde / Production Noir"
  - Prada: Multiple Views — "Director Martine Syms / Production Partner Films Ltd"
  - Nike: PSG — "Director Suzie & Leo / Production WeFolk"
  - Jorja Smith: Feelings — "Director Femi Ladi / Production Somesuch"
  - Fred Perry: Dear Sheffield — "Director Aria Shahrokhshahi / Production Object and Animal"
  - Tom Odell: Don't Let Me Go — "Director Alex Legatt & Tom Odell / Production Untold Studio"

## 6. Section demi section

### 6.1 Daftar Proyek

- Daftar proyek di kiri; proyek aktif putih tebal, sisanya abu.
- Judul proyek yang teramati (dibangun sekali; daftar di situs asli berulang/loop saat scroll, lihat §11):
  - "Prada: Multiple Views"
  - "Nike: PSG"
  - "Fred Perry: Dear Sheffield"
  - "Tom Odell: Don't Let Me Go"
  - "Practice Magazine"
  - "Jorja Smith: Feelings"
  - "Prada: Cass"
  - "IWOYI: Within The Echo"
- Daftar berulang dalam loop di situs asli ("Nike: PSG" muncul dua kali dalam satu tangkapan daftar); tidak ada footer tercapai — scroll mengulang daftar 11 proyek.
- Hover ronde 1: "Jorja Smith: Feelings" — judul berubah putih tebal dan gambar fullscreen berganti instan ke close-up Jorja Smith.
- Hover ronde 2: "Tom Odell: Don't Let Me Go" — judul berubah putih tebal dan gambar berganti instan ke penampilan band di studio biru pucat.
- Ganti proyek saat hover = instant swap (§8A baris 2, BELUM).

### 6.2 Filter

- Filter tengah bawah: "Selected" (putih, tebal), "Branded", "Music", "Special", "Beauty".
- Hover filter "Music": label mencerah ke putih; gambar sudah berganti ke Fred Perry saat kursor melintasi daftar.

### 6.3 Siklus Saat Scroll

- Scroll menggilir proyek: proyek berikutnya menjadi aktif (§8A baris 3, BELUM — ditentukan posisi scroll).

## 7. Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot (bukan page data):

- Header: "KAI Camille Laurent Lab" / "Information".
- Daftar proyek: "Prada: Multiple Views" / "Nike: PSG" / "Fred Perry: Dear Sheffield" / "Tom Odell: Don't Let Me Go" / "Practice Magazine" / "Jorja Smith: Feelings" / "Prada: Cass" / "IWOYI: Within The Echo".
- Filter: "Selected" / "Branded" / "Music" / "Special" / "Beauty".
- Kredit: "Director Rawtape / Production Smuggler" / "Director Tayo Rapoport & Rohan Ayinde / Production Noir" / "Director Martine Syms / Production Partner Films Ltd" / "Director Suzie & Leo / Production WeFolk" / "Director Femi Ladi / Production Somesuch" / "Director Aria Shahrokhshahi / Production Object and Animal" / "Director Alex Legatt & Tom Odell / Production Untold Studio".
- Layar loading (load pertama): "Loading".
- Halaman kedua Tom Odell: "Info" / "Pause" / "Unmute" / "Fullscreen" / "Close" / "0:00" / "Tom Odell: Don't Let Me Go".

## 8. Animasi & Interaksi

- Film proyek fullscreen berputar tanpa scroll/klik (§8A baris 1, Terverifikasi; durasi tidak tercatat).
- Hover judul proyek mengganti gambar fullscreen secara instan (§8A baris 2, BELUM).
- Scroll menggilir proyek (§8A baris 3, BELUM).
- Preloader "Loading" di load pertama (§8A baris 4, BELUM — loader, dikecualikan; TIDAK dibangun).
- Video halaman proyek tetap "0:00" di dua screenshot (§8A baris 5, BELUM).

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis | Gambar fullscreen proyek aktif (film Fred Perry) | Frame berubah antar screenshot dalam satu sesi tanpa scroll/klik — close-up profil, lalu adegan gym, lalu lengan terangkat dengan langit mendung; video berputar | Terverifikasi | tidak tercatat | Video loop, tanpa durasi terukur; ffprobe diblokir 403 / timeout — tidak diulang |
| 2 | Hover pada judul proyek | Gambar fullscreen | Berganti instan ke film proyek itu | BELUM | tidak tercatat | Instant swap |
| 3 | Scroll | Daftar dan gambar fullscreen | Proyek berikutnya menjadi aktif | BELUM | tidak tercatat | Perubahan ditentukan posisi scroll |
| 4 | Load halaman | Layar loading | Layar loading singkat, lalu homepage | BELUM | tidak tercatat | Loader, dikecualikan |
| 5 | Otomatis | Video player halaman proyek | Tidak ada yang teramati, tetap "0:00" | BELUM | tidak tercatat | Video stuck 0:00 |

Terverifikasi: 1 animasi. BELUM: 4 animasi.

## 9. Halaman Kedua

- Tom Odell: Don't Let Me Go — https://camillelaurentlab.example — dibuka dari daftar proyek.
- Player video hitam dengan kontrol "Info" (kiri atas), "Pause", "Unmute", "Fullscreen" (tengah atas), "Close" (kanan atas) dan "0:00" tengah bawah; frame video lalu muncul (band di studio biru pucat). Waktu tetap "0:00" di dua screenshot yang diambil.
- Layar "Loading" muncul saat kembali dari halaman proyek ke homepage (tidak di reload langsung) — loading TIDAK dibangun.
- Halaman kedua ini dibangun di build sebagai view atas di file index.html yang sama (klik "Tom Odell: Don't Let Me Go" membuka view proyek; "Close" kembali ke homepage). Player dibangun statis dengan "0:00", sesuai yang teramati.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Film fullscreen (§5, §8A baris 1, Terverifikasi): dibangun di build sebagai placeholder video berlabel per proyek aktif — frame berlabel yang berganti sesuai proyek aktif saat hover/klik judul, TANPA interval auto-advance dan TANPA klaim durasi; durasi loop tetap "tidak tercatat" dan tidak ada stand-in angka yang dipakai. Video asli tidak tersedia; 11 tag video di homepage situs asli semuanya `loop` tanpa durasi di kode, dan percobaan ukur durasi file media diblokir (403 / timeout) — tidak diulang.
- Ganti proyek saat hover (§6.1, §8A baris 2, BELUM): dibangun sebagai instant swap tanpa durasi transisi, sesuai observasi. KONFLIK terminal-only (BUKAN fill): kode situs memakai fade (`.project-preview` `opacity .4s ease`, `.project--title` `opacity .35s ease`), sementara observasi mencatat berganti instan — nilai kode TIDAK dipakai untuk mengisi §8A dan tidak dipakai di build; konflik ini dicatat di sini dan di laporan-beda.
- Siklus saat scroll (§6.3, §8A baris 3, BELUM): dibangun sebagai daftar proyek yang aktif mengikuti hover/klik judul; scroll tidak dibuat memutar proyek secara otomatis berwaktu — pergantian ditentukan interaksi, bukan interval.
- Preloader "Loading" (§8A baris 4, BELUM): TIDAK dibangun (loader dikecualikan).
- Video halaman proyek (§9, §8A baris 5, BELUM): dibangun sebagai player statis dengan kontrol "Info" / "Pause" / "Unmute" / "Fullscreen" / "Close" dan "0:00" — video tidak berputar, sesuai observasi (stuck 0:00).
- Tidak ada footer (§6.1): build tidak menambahkan footer — daftar proyek dibangun sekali (8 judul teramati); 3 judul proyek lainnya dari total 11 tidak teramati di screenshot dan tidak dikarang; pengulangan/loop daftar saat scroll dicatat di sini, tidak dibangun sebagai duplikasi daftar.
- "Information" di header (§4): hover tanpa perubahan; di build bukan tautan ke halaman baru — tidak ada halaman Information yang dibuka di observasi, tidak dikarang.
- Warna pada build memakai warna bernama umum (black, white, dimgray, silver) sebagai aproksimasi — bukan nilai terukur; nilai terukur hanya ada di section INSPEKSI TERMINAL.
- Filter "Selected" / "Branded" / "Music" / "Special" / "Beauty" (§6.2): dibangun sebagai label; filter tidak mengubah daftar di build (perilaku filter tidak teramati lebih jauh selain label "Music" mencerah saat hover).
- Tidak ada stand-in durasi di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Tidak ada teks cookie/privasi terlihat di screenshot mana pun.
- Tidak ada cookie banner atau modal yang dibangun.
- Tidak ada data lain yang dikutip dari page data sebagai copy teramati.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:37–14:50 Makkah (cara Moy: curl homepage 1× dengan browser user-agent + unduh CSS utama + chunk JS yang relevan + bedah python3/grep; file mentah di /tmp/kai-blamey-cek, dihapus setelah selesai). Homepage HTTP 200, 56.300 byte (satu baris panjang). CSS `styles.555d8e83664cfcf19ea3.css` (6.404 byte — dibaca utuh), JS `app-ab304162299bd06d59c3.js` (81.424 byte, bundle Gatsby/React).

- **Font:** `ABC Schengen A` (`@font-face`, woff2 + woff, `font-display: swap`, weight 400). `body { font-size: 14px; }`; `.f-12 { font-size: 12px }`; `.f-16 { font-size: 16px }`.
- **Warna:** hanya `#000` dan `#fff` (plus `rgba(0,0,0,.1/.2/.25)`). `body { background-color: #000; color: #fff; }`.
- **Breakpoint:** satu — `@media(max-width: 768px)`.
- **Radius:** `0` (semua `border-radius: 0`).
- **Grid:** `.grid { display: grid; gap: 20px; grid-template-columns: repeat(3, 1fr); }`; `.grid-2` 2 kolom.
- **Sticky/fixed:** class `.sticky { position: sticky; top: 0 }` (1×); `position: fixed` 6× (masthead, categories modal, film scrub, info/project modal, `body:before`).
- **Transisi/animasi terukur:**
  - `.project-preview { transition: opacity .4s ease }` (`.active` → `opacity: 1`)
  - `.project--title { transition: opacity .35s ease }` (`.active` → `opacity: 1`; `.project-list-viewport:hover .project--title { opacity: .5 !important }`)
  - `.active-info, .preview-wrap, .project-list-viewport { transition: opacity .45s ease }` (`.category-changing … { opacity: 0 }`)
  - `body:before { content: "Loading"; transition: opacity .4s ease }` (`body.project-loading:before { opacity: 1 }`)
  - `.full--film:before, .full--film:after { background-color: #000; height: calc(50% - 1px); transition: height 1s ease }` (`.full--film.active:before/after { height: 0 }` — tirai hitam atas-bawah membuka)
  - `.info--modal { transition: height .65s ease }`; `.info--modal.active .inner { transition: opacity .4s ease .5s }` (delay .5s)
  - `.project--modal { transition: height .45s ease }`; `.project--modal.active .inner { transition: opacity .4s ease .3s }` (delay .3s)
  - `.page--transition.fade--out { animation: fadeOut .45s ease forwards }`; `.fade--in { animation: fadeIn .4s ease forwards }`; keyframes `fadeIn`/`fadeOut` (opacity 0↔1).
  - `.film--progress-fill { background: #fff; height: 100% }` (bar progres scrub, tanpa durasi di CSS); `.bg-image { object-fit: cover; position: absolute; inset: 0; width/height: 100% }`.
- **Film fullscreen (PRIORITAS) — video adalah file media, durasi TIDAK ada di kode:** **11 tag `<video>`** di homepage, SEMUA dengan atribut persis: `muted="" playsinline="" loop="" class="bg-image"`, tanpa atribut `autoplay`, tanpa durasi. `src` = Vimeo progressive redirect, `rendition/1080p/file.mp4 (1080p).mp4`, 11 playback ID berbeda (mis. `1193204013`, `1208855395`, `1208550786`, `1193200992`, `1208527913`, …). Satu video per proyek (11 proyek unik; daftar judul di HTML berulang 3×). **Tidak ada durasi/interval pergantian di JS:** `app.js` tidak mengandung `currentTime`, `.play()`, `.pause()`, `setInterval`, atau nilai durasi video. Satu-satunya `setTimeout(f, 1e4)` (= 10.000 ms = 10 detik) adalah kode Partytown (service worker), tidak terkait film.
- **Percobaan ffprobe (durasi file media):** video ke-5 (playback `1208527913`) → server mengembalikan **403 Forbidden**. Percobaan ffprobe video ke-1 (playback `1193204013`) memerlukan persetujuan yang **timeout** — TIDAK diulang (sesuai instruksi: jangan retry bagian yang tidak disetujui). Akibatnya **tidak ada durasi video terukur** dari file media. Pemetaan video↔proyek tidak dapat dipastikan dari urutan DOM (semua tag `<video>` berada setelah blok daftar judul yang berulang; tidak ada label proyek di sekitar tag).

**Pemetaan §8A:**
- r1 — film proyek fullscreen = KANDIDAT (terminal-only, BUKAN fill). Video `loop=""` = berputar tanpa henti (loop tak berujung, tanpa interval pergantian), dan **durasi film tidak tercatat** (tidak ada di kode; probe file media diblokir 403 / tidak selesai). Satu-satunya nilai terkait elemen film adalah tirai `.full--film` (`height 1s ease`, bar hitam atas-bawah membuka saat aktif) dan crossfade `.project-preview` (`opacity .4s ease`) — keduanya adalah transisi pergantian/reveal, BUKAN durasi atau interval loop film itu sendiri. Jadi tidak ada nilai yang cocok dengan "durasi/loop film". Durasi §8A tetap "tidak tercatat".
- r2 — ganti proyek saat hover = KANDIDAT (konflik dengan observasi, terminal-only, BUKAN fill). Kode: `.project-preview { transition: opacity .4s ease }` + `.project--title { transition: opacity .35s ease }` — pergantian preview memakai fade 0,4 detik di kode, sementara observasi mencatat berganti instan. Nilai ada tapi bertentangan dengan observasi; jangan isi §8A dari sini. Durasi §8A tetap "tidak tercatat".
- r3 — siklus proyek saat scroll = KANDIDAT (terminal-only, BUKAN fill). Tidak ada interval auto-siklus; pergantian ditentukan scroll. Nilai terdekat: `.project-list-viewport` / `.preview-wrap` / `.active-info` `opacity .45s ease` saat `.category-changing` — itu fade pergantian kategori, bukan siklus scroll. Belum tentu cocok.
- r4 — preloader "Loading" = TERPETAKAN (terminal-only, BUKAN fill karena status BELUM/loader). `body:before { content: "Loading"; transition: opacity .4s ease }`, tampil saat `body.project-loading` (`opacity: 1`). Nilai 0,4 detik terukur untuk elemen persis baris r4. Baris r4 berstatus BELUM karena loader dikecualikan — pemetaan ini hanya menyatakan nilainya cocok dengan elemennya, bukan usulan isi §8A. Durasi §8A tetap "tidak tercatat".
- r5 — video halaman proyek = TIDAK ADA NILAI. Hanya homepage yang diinspeksi; halaman proyek (`/project/...`) tidak dibuka. Video di sana memakai pola Vimeo yang sama (berdasarkan homepage), tapi durasi/intervalnya tidak diperiksa — tetap tidak tercatat.
