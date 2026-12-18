# Prompt Final Replika 1:1 — Northbound Digital

- **URL:** https://northbounddigital.example
- **JENIS SITUS:** Direktori talent / casting (Aotearoa)
- **Tanggal observasi:** 29 Nov 2026 ~13:07 Makkah (tugas browser 12:36–13:07, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-126-dps-lapa (laporan-inspeksi-batch-126-dps.md) + replika-beings-co-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Northbound Digital (https://northbounddigital.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka dan harga disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. JANGAN PERNAH replikasi banner/modal cookie (teksnya §12 saja).
5. JANGAN UBAH MODEL INTERAKSI. Animasi yang Terverifikasi dibangun; yang BELUM terverifikasi — jangan ditebak.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Halaman kedua eksternal didokumentasi, TIDAK dibangun sebagai view (kecuali tautan yang bagian dari copy homepage — tetap dipertahankan); halaman kedua internal dibangun sebagai view.
7. JANGAN PINDAH ELEMEN.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi Terverifikasi harus berjalan terus.
10. JANGAN GANTI GAMBAR DENGAN SEMBARANGAN. Deskripsikan gambar asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata di luar section INSPEKSI TERMINAL; kalau tidak terpublikasi tulis "described, no hex published".
13. Durasi/easing animasi HANYA kalau teramati atau terukur terminal dan Terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik. Nilai terminal untuk baris BELUM hanya ada di section INSPEKSI TERMINAL dan TIDAK mengisi §8A.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.
15. Layar putih beberapa menit adalah slow loader — TIDAK dibangun; replika load normal langsung ke homepage.
16. Wordmark raksasa lalu mengecil adalah transisi loader, bukan animasi — tampilkan hero normal langsung.
17. Foto hero dibangun potret pertama statis — pergantian foto tidak dibangun.
18. Cincin kursor emas adalah pointer-driven — JANGAN bangun follow behaviour.
19. "65,385 VISITORS ©" dibangun statis.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Northbound Digital

- **URL:** https://northbounddigital.example
- **JENIS SITUS:** Direktori talent / casting (Aotearoa)
- **Tanggal observasi:** 29 Nov 2026 ~13:07 Makkah (tugas browser 12:36–13:07, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-126-dps-lapa (laporan-inspeksi-batch-126-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. IDENTITAS

- Nama situs: Northbound Digital
- URL: https://northbounddigital.example
- Jenis situs: Direktori talent / casting
- Tanggal observasi: 29 Nov 2026

## 2. PETA SITUS

- Banyak halaman (homepage + halaman Talent).
- Halaman utama: homepage (https://northbounddigital.example)
- Halaman kedua: Talent (https://northbounddigital.example) — halaman internal, dibangun sebagai view di replika (lihat §7.9 dan §11).
- Halaman lain di navigasi (ABOUT, PLAY, KOHA, JOIN, SHORTLIST(0)) adalah tautan yang perilakunya BELUM TERAMATI satu per satu (tidak diklik satu per satu).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Background: putih.
- Wordmark dan heading: cokelat sangat gelap.
- Section intro: cokelat gelap dengan teks peach pucat.
- Fotografi: hitam-putih, dengan satu potret berwarna.
- Cincin kursor: emas tipis.
- Tidak ada warna lain yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Wordmark dan heading: sans-serif sangat besar dan berat.
- Navigasi dan heading "Discover Aotearoa's POC, Rainbow and Disabled talent.": sans-serif kecil sampai sedang yang bersih.
- Intro dan teks "Talent": serif kecil.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header "Northbound Digital" (bergaris bawah), "TALENT", "ABOUT", "PLAY, KOHA, JOIN, SHORTLIST(0)".
- Wordmark raksasa "Northbound Digital®".
- Hero dengan potret besar di kiri dan heading di kanan.
- Dua potret besar.
- Section intro cokelat gelap.
- Section "Talent" dengan dua foto.
- Daftar supporters dalam dua kolom dengan satu foto.
- Section penutup "Discover Aotearoa's POC, Rainbow and Disabled talent." dengan terjemahan Māori, "Northbound Digital®" raksasa pucat, dan baris footer "NOTHING ABOUT US, WITHOUT US." / "TĀTOU TĀTOU" / "65,385 VISITORS ©".
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://northbounddigital.example)
1. Header ("Northbound Digital", "TALENT", "ABOUT", "PLAY, KOHA, JOIN, SHORTLIST(0)")
2. Wordmark raksasa "Northbound Digital®"
3. Hero (potret besar kiri + heading kanan "Discover Aotearoa's POC, Rainbow and Disabled talent.")
4. Dua potret besar
5. Section intro cokelat gelap
6. Section "Talent" (dua foto)
7. Daftar supporters (dua kolom + foto)
8. Section penutup (terjemahan Māori, "Northbound Digital®" raksasa pucat, "NOTHING ABOUT US, WITHOUT US." / "TĀTOU TĀTOU" / "65,385 VISITORS ©")

### Halaman kedua — Talent (https://northbounddigital.example)
1. Header (sama dengan homepage)
2. "Cast Aotearoa's POC, Rainbow and Disabled talent" + paragraf pengantar
3. Filter: "ALL" / "RAINBOW" / "DISABLED" / "POC"

## 7. PER SECTION

### 7.1 Header
- Teks verbatim: "Northbound Digital" / "TALENT" / "ABOUT" / "PLAY, KOHA, JOIN, SHORTLIST(0)".

### 7.2 Wordmark dan hero
- Teks verbatim: "Northbound Digital®" / "Discover Aotearoa's POC, Rainbow and Disabled talent."
- Wordmark raksasa full-screen lalu mengecil saat load adalah transisi loader, bukan animasi — replika menampilkan hero normal langsung (§11).
- Foto hero berganti (potret hitam-putih jelas → siluet gelap) = BELUM — replika membangun potret pertama secara statis (§11).

### 7.3 Intro (section cokelat gelap)
- Teks verbatim: "What we put on stage and screen matters. Yet despite the extensive wealth of talent available, identities are misrepresented because roles are given to those without lived experience. Northbound Digital is an online directory to explore, discover, and cast Aotearoa's POC, Rainbow, and Disabled talent. Championing authenticity and representation by elevating visibility, accessibility, and opportunities — no more excuses." / "Tātou tātou. Nothing about us without us."

### 7.4 Section Talent (homepage)
- Teks verbatim: "Talent" / "If you're looking to tick a box, you've come to the wrong place. Our talent directory is for those bold enough to choose authenticity over imitation."

### 7.5 Supporters
- Teks verbatim (hanya 10 yang terlihat di screenshot — daftar mungkin berlanjut, lihat §11): "Creative New Zealand" / "TMH Management" / "Auckland Pride" / "Foundation North" / "The D*List" / "New Zealand Film Commission" / "Public Library" / "Burnett Foundation" / "Finch Company" / "Gail Cowan Management".
- Teks verbatim: "We thrive on the support of those who show up, advocate, and push for change – minimizing the gap and shaping culture."

### 7.6 Penutup dan footer
- Teks verbatim: "Tūhuratia ngā pūkenga o ngā tāngata kirimangu, takatāpui, whai kaha o Aotearoa." / "NOTHING ABOUT US, WITHOUT US." / "TĀTOU TĀTOU" / "65,385 VISITORS ©".
- "65,385 VISITORS ©" dibangun statis — satu bacaan saja, kenaikan tidak terverifikasi (§8A r6 BELUM, §11).

### 7.7 Preloader (loader, TIDAK dibangun)
- Load pertama dan reload sama-sama bertahan di layar putih kosong (preloader "LOADING" dengan daftar counting multibahasa ada di DOM halaman) selama beberapa menit. Setelah reload pemulihan, homepage render penuh dan identik.
- Layar putih + preloader adalah loader — TIDAK dibangun di replika; replika load normal langsung ke homepage (§11).

### 7.8 Cincin kursor (pointer-driven, TIDAK dibangun)
- Cincin emas tipis mengikuti posisi kursor (terlihat di tengah bawah, lalu di tengah kursor di atas potret dan heading) — pointer-driven, bukan animasi (§8A r4 BELUM).
- Replika TIDAK membangun perilaku follow kursor; kursor standar browser dipakai (§11).

### 7.9 Halaman kedua — Talent
- Teks verbatim: "Northbound Digital" / "TALENT" / "ABOUT" / "PLAY, KOHA, JOIN, SHORTLIST(0)" / "Cast Aotearoa's POC, Rainbow and Disabled talent" / "Here you'll find experience that can't be begged, borrowed, stolen, or schooled. Perspectives that can't be practised. Insights that can't be rehearsed. And instincts earnt through grit." / "ALL" / "RAINBOW" / "DISABLED" / "POC".
- Filter ALL / RAINBOW / DISABLED / POC dibangun sebagai tombol filter (state aktif saja — daftar talent per filter tidak teramati, lihat §11).

## 8. KOMPONEN & INTERAKSI

- Preloader counting multibahasa: loader, excluded; counting tidak terlihat di screenshot mana pun (§8A r1 BELUM).
- Wordmark raksasa: diduga scale-down dari full-screen ke hero normal — transisi loader (§8A r2 BELUM).
- Foto hero: berganti dari potret hitam-putih jelas ke siluet gelap, tanpa slide/fade yang tertangkap (§8A r3 BELUM) — dibangun potret pertama statis.
- Cincin emas: mengikuti kursor — pointer-driven, bukan animasi (§8A r4 BELUM) — JANGAN bangun follow behaviour.
- Navigasi TALENT / ABOUT / KOHA / JOIN di-hover: underline muncul (JOIN bergaris bawah saat hover) (§8A r5 BELUM).
- "65,385 VISITORS ©": diduga naik, hanya satu bacaan (§8A r6 BELUM) — dibangun statis.
- Tidak ada banner cookie yang terlihat di situs ini; tidak ada yang diklik untuk cookie.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load | White screen / "LOADING" preloader with multilingual counting list | Counting 1–100 in several languages | BELUM | tidak tercatat | Loader/preloader excluded; the counting was not visible in any screenshot (white screen only) |
| 2 | Load / reload | Giant "Northbound Digital®" wordmark | Suspected scale-down from a full-screen wordmark to the normal hero | BELUM | tidak tercatat | Loader/preloader transition; no mid-transition motion captured in two states within one load |
| 3 | Load / scroll | Hero portrait | Image change: clear black-and-white portrait in the first rendered view, dark silhouette in later views, unchanged over a five-second wait | BELUM | tidak tercatat | Suspected slideshow / image change; no slide/fade motion captured; bangun potret pertama statis |
| 4 | Mouse move | Thin gold circle | Ring follows the cursor position (seen at the bottom centre, then centred on the cursor over the portraits and over the heading) | BELUM | tidak tercatat | Pointer-driven position, not an animation; no slide/fade; JANGAN bangun follow behaviour |
| 5 | Hover | Navigation TALENT / ABOUT / KOHA / JOIN | Underline appears (JOIN underlined on hover) | BELUM | tidak tercatat | Hover reveal without motion |
| 6 | Load / time | "65,385 VISITORS ©" | Suspected increment | BELUM | tidak tercatat | Only one screenshot reading; no second screenshot value to verify a change; bangun statis |

Terdokumentasi: 0 gerakan Terverifikasi. Belum teramati: 6 gerakan/elemen.

## 9. ALUR

1. Load homepage → (layar putih beberapa menit, preloader "LOADING" + counting — loader, tidak dibangun; replika load normal) → wordmark "Northbound Digital®" → hero potret + heading → dua potret → intro cokelat gelap → Talent → supporters → penutup + "65,385 VISITORS ©".
2. Klik "TALENT" → view Talent (§7.9) dengan filter ALL / RAINBOW / DISABLED / POC.
3. Alur klik ABOUT, PLAY, KOHA, JOIN, SHORTLIST(0): BELUM TERAMATI (tidak diklik satu per satu).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie / modal.
- Tidak ada video di halaman yang dikunjungi.
- Layar putih beberapa menit di load pertama (preloader "LOADING" + counting multibahasa di DOM) adalah slow loader — TIDAK dibangun; replika load normal langsung ke homepage.
- Wordmark raksasa full-screen lalu mengecil adalah transisi loader, bukan animasi — replika menampilkan hero normal langsung.
- Foto hero berganti (potret hitam-putih jelas → siluet gelap) = BELUM — replika membangun potret pertama secara statis; pergantian foto tidak dibangun.
- Cincin kursor emas adalah pointer-driven — replika TIDAK membangun perilaku follow kursor; kursor standar browser dipakai.
- "65,385 VISITORS ©" dibangun statis — satu bacaan saja, kenaikan tidak terverifikasi.
- Daftar supporters hanya 10 yang terlihat di screenshot — daftar mungkin berlanjut; hanya 10 yang dibangun.
- Filter Talent (ALL / RAINBOW / DISABLED / POC) dibangun sebagai tombol dengan state aktif; daftar talent per filter tidak teramati di laporan, jadi tidak ada daftar talent yang dibangun.
- Stand-in di replika: semua foto potret memakai blok placeholder berlabel, bukan gambar asli.
- Nilai terminal (visitors +1 per kunjungan) adalah nilai terukur, TETAPI §8A r6 tetap BELUM — nilai itu TIDAK dipakai sebagai animasi di replika dan TIDAK mengisi §8A. Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL.

## 12. YANG BELUM PASTI

- Perilaku klik ABOUT, PLAY, KOHA, JOIN, SHORTLIST(0): BELUM TERAMATI.
- Daftar talent di halaman Talent dan isi per filter (ALL / RAINBOW / DISABLED / POC): tidak teramati.
- Kelanjutan daftar supporters di luar 10 nama yang terlihat: tidak teramati.
- Durasi / easing baris §8A r1–r6: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Mekanisme pergantian foto hero dan cincin kursor: tidak ditemukan di chunk JS utama terminal (kemungkinan di chunk lain).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://northbounddigital.example — dicek terminal 29 Nov 2026 ~13:10–13:25 Makkah, homepage HTTP 200, 109.274 B (cocok cek silang parent: 109.274 B, 11× "Northbound Digital").
- Stack: Nuxt 3 (Vue) + GSAP + Prismic + Firebase (Firestore).
- File yang dibedah: 6 CSS Nuxt — `entry.G1KgH-JH.css` (13.971 B), `GlobalMainMenu.CB5NE7U8.css` (10.965 B), `GlobalMainMenuMobile.Dxer6yg-.css` (12.104 B), `ImagePreloader.CwYmjcBA.css` (3.188 B), `ImageHalf.liotgVr_.css` (3.188 B), `footerAnimation.BWQq5sM4.css` (10.133 B), semua 200; inline `<style>` homepage (15 blok, 85.169 B); chunk JS utama `_nuxt/Doj6l3bP.js` (862.125 B, 200).
- Font: `Bonto` (serif), `Die Grotesk B Black / Bold / SemiBold`, `Die Grotesk C Black / Bold`.
- Warna token: cokelat gelap #1b0800; peach #fff4ec (background preloader non-homepage); #78492d, #381a06, #3d1801, #804627; peach muda #f6c9a1, #ffe2cc, #ffc79b, #e6975e, #fae3cf, #fdf4ed, #db9a68; putih #fff.
- Durasi (preloader timeline, GSAP, detik — konteks r1/r2, loader): `scrollTo: 0` duration .4; `.home-logo` opacity 1, duration **.75**, delay .5, ease `power1.inOut`. Logo images: width `18.2672934856%`, scaleX, duration **.65**, custom ease `M0,0 C1,0 0,1 1,1`, `yoyo: !0`, delay .75. `.js-preloader-image img` + `.preloader-numbers span`: visibility, duration **.75**, stagger each **.1**. Preloader fade: alpha 0, duration **1**, delay 1, lalu `display: none`. Intro kiri: translateY(100%) → 0, opacity 1, duration **1**, ease `power4.inOut`; intro kanan: opacity 1, duration **1**, `power4.inOut`. Cabang non-homepage: numbers duration .75, stagger .1; fade duration 1, delay 0.
- Durasi (CSS): `body.has-selected-talent .footer-wrapper/.talent-header`: `opacity .3s ease`. `.open-blur`: `filter: blur(20px)`, `transition: filter .3s ease`. `.skip-link`: `top .3s ease`. `.main-menu` (CSS file): `top .3s ease`. Hamburger mobile: `transform .25s ease-in-out`. Supporters item: `.default` `opacity .3s ease`; hover underline (thickness 1px). Keyframes: `lineAnimation-eaa1ae85` = `0% {opacity: 0} 50% {opacity: 1} to {opacity: 0}` — **hanya definisi; pemakaian `animation:` tidak ditemukan di HTML**. Nav: `a:hover {text-decoration: underline}` (global, instan, tanpa durasi).
- Visitors (r6): Firestore doc `visitors/count` — dibaca, lalu `amount + 1` ditulis kembali **per kunjungan (per load)**; tampil via `toLocaleString()`; **tanpa durasi animasi, tanpa interval**.
- Breakpoint: 812 / 1380 / 1800 px. Radius: 0 (semua aturan radius terukur = 0). Ukuran teks: via variabel (`--smallBold`, `--body`, `--mediumBold`, `--tiny`, `--smallBonto`, `--mobileMenu`); `.wrap` max-width 1800px.
- Pemetaan ke §8A (parent 0/6): r1 preloader counting (excluded) — Tidak dipetakan (excluded). Konteks: `.preloader-numbers span` stagger 0,1 detik, duration 0,75; fade preloader 1 detik, delay 1. r2 wordmark scale-down — Kandidat: timeline preloader: `.home-logo` hanya **opacity 1, duration 0,75 detik, delay 0,5, `power1.inOut`** (TIDAK ada scale pada wordmark); logo images scaleX 0,65 detik (elemen lain). Observasi "scale-down" tidak cocok dengan kode — yang terukur hanya fade. r3 foto hero berganti — Tidak terpetakan (tidak ditemukan mekanisme swap/crossfade foto hero di chunk JS utama; yang ada hanya stagger visibility gambar preloader, 0,75 detik, stagger 0,1 — loader). r4 cincin emas ikut kursor — Tidak terpetakan (pencarian "ring"/"gold"/"quickTo" di HTML inline style, 6 file CSS Nuxt, dan chunk JS utama nihil; "gold"/"ring" hanya false positive `font-rendering`). Mekanisme cincin kursor kemungkinan berada di chunk Nuxt lain yang tidak diunduh. r5 hover underline — Kandidat: underline nav via `a:hover {text-decoration: underline}` = **instan, tanpa durasi**; transisi 0,3 detik yang ada milik elemen lain (skip-link `top .3s`, supporters opacity `.3s`, menu `top .3s`). r6 visitors diduga naik — **TERPETAKAN**: Firestore `visitors/count`: **+1 per kunjungan (per load)**, ditulis kembali ke database; tanpa durasi animasi, tanpa interval waktu. Satu bacaan saja tidak bisa menunjukkan kenaikan — cocok dengan BELUM parent.
- Semua nilai di section ini HANYA nilai terukur terminal; tidak satu pun mengisi kolom Durasi §8A (semua baris BELUM, "tidak tercatat").

---
- Slow loader (layar putih) TIDAK dibangun; wordmark adalah transisi loader.
- Foto hero potret pertama statis; cincin kursor TIDAK dibangun (pointer-driven).
- "65,385 VISITORS ©" statis; daftar supporters hanya 10 yang terlihat.
- Talent dibangun sebagai view dengan filter ALL / RAINBOW / DISABLED / POC.
- Perilaku mobile/tablet yang tidak teramati ditulis "not verified", bukan ditebak.
