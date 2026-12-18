# Prompt Final Replika 1:1 — Cinder Press Co

- **URL:** https://cinderpressco.example
- **JENIS SITUS:** Portofolio desainer / galeri satu viewport
- **Tanggal observasi:** 29 Nov 2026 ~11:56 Makkah (tugas browser 11:32–11:56, cloud Env 1; homepage dimuat 2×, scroll penuh, reload 1×)
- **Sumber:** laporan inspeksi batch-121-dps-godly (laporan-inspeksi-batch-121-dps.md) + replika-keepsmesane-co-uk-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Cinder Press Co (https://cinderpressco.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. "Cinder Press Co [@]", "CD+D+UI", "CoFounder + CD", "at. Six", "Founder + Curator", "at. We Occupy", "© 2022" disalin apa adanya.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi (counter "01 75" dst., "© 2022").
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. JANGAN buatkan gambar galeri dari tebakan — area tengah memakai placeholder berlabel karena gambar asli tidak pernah render. JANGAN buatkan view internal untuk cinderpressco.example — itu situs eksternal yang isinya belum teramati.
5. JANGAN UBAH MODEL INTERAKSI. Counter + teks role dibangun dengan JS timer 700 ms (bukan per scroll — koreksi terminal). Hover "Six" adalah colour swap instan tanpa gerak. Hover nama tidak ada perubahan.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini SATU HALAMAN satu viewport; halaman kedua adalah situs eksternal cinderpressco.example, bukan halaman internal.
7. JANGAN PINDAH ELEMEN. Nama tetap kiri atas, role + counter tetap kanan atas, dua role tetap kiri bawah, "© 2022" tetap kanan bawah.
8. JANGAN UBAH BERAT FONT. Kalau aslinya ringan, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Counter dan teks role harus berubah tiap 700 ms dengan swap instan.
10. JANGAN GANTI GAMBAR DENGAN SEMBARANGAN. Gambar galeri tidak pernah terlihat — pakai placeholder berlabel dan catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata di luar section INSPEKSI TERMINAL; kalau tidak terpublikasi tulis "described, no hex published".
13. Durasi/easing animasi HANYA kalau teramati atau terukur terminal dan Terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik. Pemicu §8A r2/r3 adalah TIMER 700 ms, bukan scroll — jangan klaim scroll menggerakkan counter/role.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Cinder Press Co

- **URL:** https://cinderpressco.example
- **JENIS SITUS:** Portofolio desainer / galeri satu viewport
- **Tanggal observasi:** 29 Nov 2026 ~11:56 Makkah (tugas browser 11:32–11:56, cloud Env 1; homepage dimuat 2×, scroll penuh, reload 1×)
- **Sumber:** laporan inspeksi batch-121-dps-godly (laporan-inspeksi-batch-121-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. IDENTITAS

- Nama situs: Cinder Press Co
- URL: https://cinderpressco.example
- Jenis situs: Portofolio desainer / galeri satu viewport
- Tanggal observasi: 29 Nov 2026

## 2. PETA SITUS

- Satu halaman (homepage saja, satu viewport, tanpa section di bawahnya).
- Halaman kedua: "CoFounder + CD at. Six" membuka situs EKSTERNAL https://cinderpressco.example — hanya navigasinya yang terlihat ("Projects Info Notes Feed Contact") di atas bidang abu-abu polos; body belum render di capture — didokumentasikan, BUKAN view internal.
- Tidak ada halaman internal lain yang teramati.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Background: hitam.
- Teks: putih polos.
- Area gambar tengah: hitam (gambar tidak pernah render); saat link "Six" di-hover, area tengah berubah menjadi abu-biru redup yang datar.
- Teks "Six" saat di-hover: hitam (dari putih).
- Tipografi: sans-serif polos, kecil, ringan.

## 4. TIPOGRAFI

(described, no font names published)

- Nama "Cinder Press Co": sans-serif polos, kecil.
- Role + counter kanan atas: sans-serif polos, kecil.
- Role kiri bawah: sans-serif polos, kecil.
- Copyright "© 2022": sans-serif polos, kecil.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Satu viewport penuh tanpa scroll section: nama kiri atas, role + counter galeri kanan atas, dua role kiri bawah, copyright kanan bawah, dan gambar galeri full-screen di tengah yang tidak pernah render.
- Scroll tidak menampilkan section baru; counter galeri berubah seiring waktu (lihat §8A r2 — KOREKSI TERMINAL: pemicu timer, bukan scroll).
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://cinderpressco.example)
1. Kiri atas: "Cinder Press Co [@]"
2. Kanan atas: role "CD+D+UI" + counter galeri ("01 75" dst.)
3. Tengah: gambar galeri full-screen (tidak pernah render — broken-image glyph)
4. Kiri bawah: "CoFounder + CD" / "at. Six" / "Founder + Curator" / "at. We Occupy"
5. Kanan bawah: "© 2022"

### Halaman kedua — EKSTERNAL cinderpressco.example (https://cinderpressco.example)
1. Navigasi saja yang terlihat: "Projects Info Notes Feed Contact" di atas bidang abu-abu polos; body belum render.

## 7. PER SECTION

### 7.1 Kiri atas
- Nama verbatim: "Cinder Press Co [@]" (tanda "[@]" berupa mark kecil bergaya superscript).

### 7.2 Kanan atas
- Role verbatim (bersiklus): "CD+D+UI" — terlihat juga sebagai "CD+D" dan "CD" di capture lain.
- Counter galeri verbatim: "01 75", lalu "28 75", "64 75", "08 75", "21 75" (counter berputar kembali setelah 75).
- Role + counter kadang absen di load (lihat §11).

### 7.3 Tengah — galeri
- Gambar galeri full-screen di tengah TIDAK PERNAH render: hanya glyph broken-image kecil yang terlihat di semua capture; tidak ada karya yang pernah terlihat.
- Galeri berisi 75 gambar (total dari counter; lihat INSPEKSI TERMINAL).

### 7.4 Kiri bawah
- Teks verbatim:
  - "CoFounder + CD"
  - "at. Six"
  - "Founder + Curator"
  - "at. We Occupy"

### 7.5 Kanan bawah
- Copyright verbatim: "© 2022"

### 7.6 Halaman kedua — cinderpressco.example
- Dibuka lewat "CoFounder + CD at. Six": https://cinderpressco.example ("Six", navigasi: "Projects Info Notes Feed Contact").
- Di capture hanya navigasi yang terlihat di atas bidang abu-abu polos; body belum render — isi halaman TIDAK TERAMATI.

## 8. KOMPONEN & INTERAKSI

- Nama "Cinder Press Co [@]": di-hover 2× — tidak ada perubahan terlihat.
- Link "CoFounder + CD at. Six": di-hover — background berubah dari hitam menjadi abu-biru redup yang datar dan "Six" berubah dari putih menjadi hitam (colour swap instan, tanpa gerak).
- Counter galeri + teks role: berubah tiap 700 ms oleh timer (KOREKSI TERMINAL — lihat §11); bukan oleh scroll.
- Role + counter kadang absen di load (load kedua dan setelah reload akhir) — loading tidak konsisten.
- Tidak ada banner cookie di situs ini; tidak ada yang diklik untuk cookie.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load | Gambar galeri tengah full-screen | Gambar gagal load/decode di semua capture ("loading or decoding failed") | BELUM | tidak tercatat | Loading gagal, bukan animasi terverifikasi |
| 2 | Timer | Counter galeri (kanan atas) | Nilai berubah 01 → 06 → 16 → 28 → 46 → 64, lalu loop ke 08 | Terverifikasi | tiap 700 ms (setInterval), pemicu timer — BUKAN scroll; swap instant | KOREKSI TERMINAL: pemicu sebenarnya timer 700 ms (setInterval), bukan scroll — korelasi dengan scroll di observasi adalah semu; nilai terukur dari inspeksi terminal |
| 3 | Timer | Teks role "CD+D+UI" | Teks bersiklus "CD+D+UI" → "CD+D" → "CD" | Terverifikasi | tiap 700 ms (setInterval), pemicu timer — BUKAN scroll/ambient; swap instant | KOREKSI TERMINAL: sama seperti r2 — teks role = kategori gambar dari event slideshow tiap 700 ms; pemicu timer, bukan scroll/ambient |
| 4 | Hover | Link "Cinder Press Co [@]" | Tidak ada perubahan terlihat | BELUM | tidak tercatat | Di-hover 2×, tanpa perubahan di screenshot |
| 5 | Hover | Link "CoFounder + CD at. Six" | Background hitam → abu-biru redup datar; "Six" putih → hitam | BELUM | tidak tercatat | Colour swap instan tanpa gerak, bukan animasi terverifikasi |
| 6 | Load | Teks role + counter kanan atas | Absen di load kedua dan lagi setelah reload akhir; hadir di capture lain | BELUM | tidak tercatat | Loading tidak konsisten, bukan animasi terverifikasi |

Terdokumentasi: 2 gerakan Terverifikasi. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Load homepage → satu viewport: nama kiri atas, role + counter kanan atas, galeri tengah (tidak render), dua role kiri bawah, "© 2022" kanan bawah.
2. Timer 700 ms berjalan: counter galeri maju (01 → 75, lalu loop) dan teks role bersiklus ("CD+D+UI" → "CD+D" → "CD").
3. Hover link "Six" → background area tengah menjadi abu-biru redup datar, "Six" menjadi hitam.
4. Klik "CoFounder + CD at. Six" → situs eksternal cinderpressco.example (hanya navigasi terlihat, body belum render).
5. Alur klik "Cinder Press Co [@]" dan "Founder + Curator at. We Occupy": BELUM TERAMATI (tujuan klik tidak teramati).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie / modal.
- Tidak ada section di bawah viewport (halaman berakhir di satu viewport).
- Tidak ada footer terpisah (halaman berakhir di "© 2022" kanan bawah).
- Gambar galeri tengah TIDAK PERNAH render di observasi (broken-image glyph di semua capture) — replika memakai placeholder berlabel, bukan gambar karangan; jangan klaim gambar asli terlihat.
- Teks role + counter kadang absen di load (load kedua dan setelah reload akhir) — dicatat apa adanya; replika menampilkan keduanya (keadaan yang paling sering teramati).
- Halaman kedua (cinderpressco.example) adalah situs EKSTERNAL — didokumentasikan saja, bukan view internal; isinya BELUM TERAMATI.
- KOREKSI TERMINAL (dua arah): observasi mencatat counter galeri dan teks role berubah "per langkah scroll" — kode situs membuktikan keduanya digerakkan timer `setInterval` 700 ms dan TIDAK ADA scroll listener untuk slideshow. Jadi perubahan terjadi tiap 700 ms secara otonom; korelasi dengan scroll di observasi adalah semu (scroll memakan waktu, timer terus jalan). Replika membangun timer 700 ms; jangan klaim scroll menggerakkan counter/role. Pemicu §8A r2 dan r3 diubah dari Scroll menjadi Timer.
- Stand-in di replika: area galeri tengah memakai blok placeholder berlabel (gambar asli tidak pernah terlihat, jadi tidak ada yang bisa disalin); counter + role dibangun dengan JS timer 700 ms sesuai nilai terukur.
- Nilai terminal lain (loading bar transform 0,1 detik ease delay 0,15 detik, bar width 0,15 detik ease; hover "Six" overlay tanpa transition; `.nuxt-progress` width 0,1 detik, opacity 0,4 detik) adalah nilai CSS terukur, TETAPI baris §8A terkait semuanya BELUM — nilai-nilai itu TIDAK dipakai sebagai durasi animasi di replika dan TIDAK mengisi §8A, kecuali r2/r3 yang Terverifikasi. Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL.

## 12. YANG BELUM PASTI

- Isi halaman cinderpressco.example (body belum render di capture) — BELUM TERAMATI.
- Tujuan klik "Cinder Press Co [@]" dan "Founder + Curator at. We Occupy" — BELUM TERAMATI.
- Isi gambar galeri (tidak satu pun yang pernah render) — BELUM TERAMATI.
- Durasi / easing baris §8A r1, r4, r5, r6: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://cinderpressco.example — dicek terminal 29 Nov 2026, homepage HTTP 200, 54.740 B (cocok cek silang parent: 54.740 B, 2× "Cinder Press Co").
- Stack: Nuxt. CSS eksternal: TIDAK ADA — inline `<style>` 38.305 karakter (termasuk Foundation + komponen). JS dibedah: `_nuxt/pages/index.67d069a.js` 3.924 B; `app.290fe3d.js` 103.788 B; `commons/app.ec48120.js` 171.850 B; `vendors~app.87f6002.js` 21.493 B.
- H1: tidak ada `<h1>` yang tercatat di HTML (judul dari `<title>` + meta).
- Font: `NHaasGroteskDSPro` (+ sans-serif); `monospace,serif` hanya fallback. Font-size: 18px/20px body, 1,125–2,221vw.
- Warna token: `#000` (background), `#fff` (teks), `#ff0` (1×), `#8f9da4` (1× — overlay hover, lihat bawah).
- Breakpoint: 46.25em (740px), 67.5em (1080px), 86.25em, 100em. Tidak ada border-radius. Container `.container` max-width 70vw/9999px (grid Foundation).
- Durasi/easing: `.nuxt-progress{transition:width .1s, opacity .4s}`; `.c-loading{transition:transform .1s ease; transition-delay:.15s}`; `.c-loading__bar{transition:width .15s ease; height:5px; background:#fff}`. Tidak ada @keyframes, tidak ada transition pada teks header/counter.
- Pemetaan ke §8A: r2 (counter galeri) + r3 (teks role bersiklus) — TERPETAKAN sebagai KOREKSI PEMICU: sebenarnya TIMER 700 ms, BUKAN scroll. Bukti mentah `index.67d069a.js`: `setInterval((function(){e.isIndex===e.images.length-1?e.isIndex=0:e.isIndex++, e.$nuxt.$emit("slideshow",{index:e.isIndex, cat:e.images[e.isIndex].cat, total:e.images.length})}), 700)` — slide maju tiap 700 ms dan loop setelah gambar terakhir. Bukti `app.290fe3d.js` (komponen header): `this.$nuxt.$on("slideshow",(function(t){e.index=e.pad(t.index+1,2), e.total=e.pad(t.total,2), e.cat=t.cat}))` — counter = index+1 dipad 2 digit, total = jumlah gambar (75, dari API `wp-json/wp/v2/media?per_page=100`), role text = `cat` (nama media_category, digabung "+"). Tidak ada scroll listener untuk slideshow di JS (hanya listener `resize` untuk tinggi header/footer). Jadi perubahan 01→06→16→28→46→64 dan "CD+D+UI"→"CD+D"→"CD" terjadi tiap 700 ms secara otonom; korelasi dengan scroll di observasi adalah semu (scroll memakan waktu, timer terus jalan). Durasi transisi visual: 0 — instant swap (tanpa transition pada `.l-header__type`/`.l-header__counter`).
- Nilai terminal-only (baris BELUM — JANGAN jadi fill): r1 (gambar galeri gagal load): gambar diambil dari API eksternal `https://cinderpressco.example` (source_url per gambar); slideshow baru jalan setelah `images-loaded` (`imageProgress` → `startSlideshow`). Loading bar: transform 0,1 detik ease delay 0,15 detik, bar width 0,15 detik ease. r4 (hover nama): tidak ada efek hover pada nama di CSS. r5 (hover "Six" hitam→abu-biru): `.site-hover.is-hovered{background:#8f9da4}` (overlay fixed full-screen, tanpa transition — instant) + `a:hover .hover{color:#000}` (tanpa transition) — konsisten dengan BELUM (colour swap tanpa gerak). r6 (role+counter kadang absen di load): terkonfirmasi kode — `.l-header__type` dan `.l-header__counter` berisi `<span>` kosong di HTML awal; terisi hanya setelah event `slideshow` pertama (700 ms setelah slideshow start, yang sendiri menunggu semua gambar load).

---
- Gambar galeri tengah tidak pernah render di observasi — build memakai placeholder berlabel, bukan gambar karangan.
- Counter + teks role digerakkan timer 700 ms (koreksi terminal), bukan scroll — jangan klaim scroll menggerakkan keduanya.
- Halaman kedua (cinderpressco.example) adalah situs eksternal — build tidak membuatkan view internal untuknya.
- Teks role + counter kadang absen di load — build menampilkan keduanya (keadaan yang paling sering teramati).
- Perilaku mobile/tablet yang tidak teramati ditulis "not verified", bukan ditebak.
