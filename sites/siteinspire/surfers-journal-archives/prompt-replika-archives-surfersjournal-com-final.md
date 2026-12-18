# Spesifikasi Replika 1:1 — Broadsheet West — https://broadsheetwest.example

Gabungan No. 873 (DPS batch 135, SiteInspire; DPS #673). Diobservasi live 29 Nov 2026 ~13:52 Makkah, browser cloud Env 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh atas-bawah (termasuk tombol End), hover 2×, halaman kedua Collections. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada tombol cookie yang diklik. FULL. Tidak ada modal cookie yang terlihat. §8A: 0/4 Terverifikasi.

## 1. Ringkasan

- Nama situs: Broadsheet West (THE Broadsheet West)
- URL: https://broadsheetwest.example
- Jenis: Arsip majalah selancar (arsip digital edisi majalah, daftar virtualised/infinite).
- Bahasa: Inggris.
- Page title homepage: tidak tercatat di laporan.
- Load 1: error browser — halaman error "This site can't be reached" / "ERR_TIMED_OUT"; retry baru tampil. Setiap load/reload berikutnya diawali splash hitam sekitar 15 detik sebelum halaman muncul (lihat §11 — splash TIDAK dibangun).
- Tidak ada login gate atau age gate; tidak ada modal cookie yang terlihat.

## 2. Struktur

- Header putih sticky: "Issues", "Collections", "Search", "THE Broadsheet West JOURNAL", "Subscribe", "Library".
- Tumpukan vertikal sampul majalah lebar penuh.
- Bar bawah (bottom bar) fixed: "2026", "All (189)", dan nomor issue saat ini (mis. "35.6").
- Tidak ada footer konvensional yang tercapai: daftar virtualised/infinite, tombol End tidak melewati issue 35.4.
- Halaman kedua Collections sebagai view terpisah.
- Urutan halaman: header — sampul-sampul majalah — bar bawah fixed.
- Splash hitam layar penuh di tiap load: teks "THE Broadsheet West 1992 — P." (terpotong di tepi), "THE Broadsheet West JOURNAL", "CALIFORNIA" — splash adalah loader, TIDAK dibangun (lihat §11).

## 3. Warna & Tipografi

- Halaman putih; teks hitam kecil serif; header hitam; judul dan punggung majalah merah; foto selancar besar berwarna.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Header

- Header putih sticky, tetap di atas saat scroll.
- Kiri: "Issues", "Collections", "Search".
- Tengah: "THE Broadsheet West JOURNAL".
- Kanan: "Subscribe", "Library".
- Hover "Collections" (2×): tidak ada perubahan terlihat di screenshot akhir. Hover "Subscribe" (2×): garis bawah (underline) muncul di bawah kursor — pergantian instan, tanpa gerak tertangkap.

## 5. Hero

- Tidak ada hero konvensional: halaman langsung berupa tumpukan vertikal sampul majalah lebar penuh.
- Pada sampul terlihat "THE Broadsheet West JOURNAL" dan nomor issue "35.6", "35.5", "35.4".
- Setiap load/reload diawali splash hitam layar penuh sekitar 15 detik sebelum halaman muncul — splash adalah loader, TIDAK dibangun (lihat §11).

## 6. Section demi section

- Daftar sampul (homepage): tumpukan vertikal sampul majalah lebar penuh; nomor issue yang terlihat "35.6", "35.5", "35.4". Foto placeholder yang belum load dibangun sebagai placeholder berlabel (lihat §11).
- Bar bawah fixed: "2026", "All (189)", dan nomor issue saat ini, mis. "35.6" — dibangun sebagai bar fixed di build.
- Collections (halaman kedua, view terpisah): pertama layar putih kosong, lalu setelah sekitar 15 detik muncul "TSJ Pillars" dan empat kotak placeholder abu pucat: "16 Articles / People", "13 Articles / Culture", "17 Articles / Travel", "19 Articles / Art". Foto placeholder belum load setelah 15 detik — dibangun sebagai placeholder berlabel. Satu layar lebih bawah: section hitam "Storytellers" dengan "Steve Pezman" putih, lalu "Scott Hulet", "C.R. Stecyk III", "Jamie Brisick", "Dave Parmenter", "Derek Hynd", "Richard Kenvin", "Matt Warshaw", "Kyle DeNuccio", "Joe Donnelly", dan "9 Articles".
- Tidak ada footer konvensional: daftar virtualised/infinite, tombol End tidak melewati issue 35.4 — footer TIDAK dibangun (lihat §11).

## 7. Teks Verbatim

- Splash hitam: "THE Broadsheet West 1992 — P." (terpotong di tepi), "THE Broadsheet West JOURNAL", "CALIFORNIA".
- Header: "Issues", "Collections", "Search", "THE Broadsheet West JOURNAL", "Subscribe", "Library".
- Homepage: "THE Broadsheet West JOURNAL", "35.6", "35.5", "35.4".
- Bar bawah: "2026", "All (189)", "35.6".
- Collections: "TSJ Pillars", "16 Articles / People", "13 Articles / Culture", "17 Articles / Travel", "19 Articles / Art", "Storytellers", "Steve Pezman", "Scott Hulet", "C.R. Stecyk III", "Jamie Brisick", "Dave Parmenter", "Derek Hynd", "Richard Kenvin", "Matt Warshaw", "Kyle DeNuccio", "Joe Donnelly", "9 Articles".
- Error load 1 (halaman error browser, bukan situs): "This site can't be reached", "broadsheetwest.example took too long to respond.", "Try:", "Checking the connection", "Checking the proxy and the firewall", "ERR_TIMED_OUT", "Details", "Reload".

## 8. Animasi & Interaksi

- Splash hitam tiap load: layar hitam dengan teks serif putih, lalu halaman muncul setelah sekitar 15 detik — loader/preloader, bukan animasi terukur.
- Sampul berganti saat scroll: satu sampul menggantikan sampul berikutnya — tidak ada fade/slide yang terukur.
- Hover "Subscribe": underline muncul — pergantian instan, tanpa gerak tertangkap.
- Hover "Collections": tidak ada perubahan terlihat.
- Header dan bar bawah: keduanya tetap fixed saat scroll — sticky/fixed, bukan animasi berdurasi.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Setiap load/reload | Splash hitam layar penuh | Layar hitam dengan teks serif putih, lalu halaman muncul setelah sekitar 15 detik | BELUM | tidak tercatat | Loader/preloader, TIDAK dibangun; TIDAK ADA FILL terminal — koreksi terminal: `loader-fade-in` 2 detik milik trigger infinite-scroll, BUKAN splash hitam (terminal-only) |
| 2 | Scroll | Sampul majalah | Satu sampul menggantikan sampul berikutnya | BELUM | tidak tercatat | Tidak ada fade/slide yang terukur; TIDAK ADA FILL terminal — kandidat terminal (grid fadein 1,2 detik) lemah, JANGAN diisi ke kolom Durasi |
| 3 | Hover, 2× | Tautan "Subscribe" | Underline muncul | BELUM | tidak tercatat | Instant swap, tanpa gerak; TIDAK ADA FILL terminal — kandidat terminal (hover-fade 0,2 detik) lemah, JANGAN diisi ke kolom Durasi |
| 4 | Tanpa pemicu | Header dan bar bawah | Keduanya tetap fixed saat scroll | BELUM | tidak tercatat | Sticky/fixed, bukan animasi berdurasi; terminal-only |

Terverifikasi: 0/4. BELUM: 4.

## 9. Halaman Kedua

- "Collections": https://broadsheetwest.example — dibangun sebagai view kedua di file index.html yang sama (klik "Collections" membuka view Collections; kembali ke homepage dari view Collections).
- Isi view Collections yang tertangkap: "TSJ Pillars", empat kotak placeholder abu pucat ("16 Articles / People", "13 Articles / Culture", "17 Articles / Travel", "19 Articles / Art"), section hitam "Storytellers" dengan daftar nama (lihat §6/§7) dan "9 Articles".
- Saat pertama dibuka: layar putih kosong, lalu setelah sekitar 15 detik tampilan "TSJ Pillars" muncul; foto placeholder masih belum load setelah 15 detik. Final reload: splash hitam lagi, lalu setelah sekitar 15 detik tampilan "TSJ Pillars" yang sama dengan placeholder abu.
- Halaman "Issues", "Search", dan "Library" tidak dibuka — TIDAK dibangun sebagai view.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Load 1 = error browser ERR_TIMED_OUT, retry baru tampil (§1/§7) — halaman error browser TIDAK dibangun; build langsung menampilkan homepage.
- Splash hitam sekitar 15 detik tiap load (§2/§5/§8A baris 1): loader, TIDAK dibangun di build.
- Tidak ada footer konvensional yang tercapai (§2/§6): daftar virtualised/infinite, tombol End tidak melewati issue 35.4 — footer TIDAK dibangun; build berakhir di bar bawah fixed.
- Collections sebagai view (§9): "TSJ Pillars" + 4 kotak placeholder + daftar Storytellers.
- Foto placeholder belum load (§6/§9): foto sampul dan foto placeholder Collections dibangun sebagai placeholder berlabel di build (foto asli tidak disalin).
- Bar bawah fixed (§6): "2026", "All (189)", nomor issue — dibangun sebagai bar fixed.
- "THE Broadsheet West 1992 — P." (§7): terpotong di tepi screenshot — ditampilkan apa adanya, JANGAN dilengkapi; splash tidak dibangun sehingga teks ini hanya ada di spesifikasi, bukan di build.
- Koreksi terminal (§8A baris 1): `loader-fade-in` 2 detik milik trigger infinite-scroll, BUKAN splash hitam — nilai itu terminal-only, tidak dipetakan ke §8A.
- Tidak ada stand-in durasi di situs ini (tidak ada animasi yang dibangun dengan durasi; semua Durasi §8A "tidak tercatat").
- Tidak ada kontradiksi yang tercatat.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Tidak ada modal atau strip cookie yang terlihat di screenshot mana pun.
- Tidak ada banner cookie yang direplika di build.
- Teks di spesifikasi ini HANYA dari screenshot observasi browser; tidak ada teks dari page data / text view yang dikutip sebagai copy teramati.
- Teks halaman error browser load 1 dicatat sebagai catatan observasi, bukan copy situs.
- Tidak ada data pribadi yang dikumpulkan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Diukur 29 Nov 2026 ~14:01 Makkah (curl + bedah CSS/HTML/JS). Homepage HTTP 200, 1.211.968 byte. Platform: aplikasi web (Tailwind + DataStar; hint `lenis` di HTML). CSS dibedah: `/dist/assets/app-C5ZsU7Bn.css` 147.471 byte. Total CSS dibedah: 147.471 byte. JS utama dicek: `/dist/assets/app-KLghBKJP.js` 360.462 byte (setTimeout/setInterval saja).

### Durasi / animasi (variabel `--animate-*`, terukur persis)

- `--animate-loader-fade-in: loader-fade-in 2s ease-in-out forwards` — keyframes `loader-fade-in`: `0% {opacity: 0; transform: scale(.95)}`, `20% {opacity: 1}`, `to {opacity: 1; transform: scale(1)}`. Diterapkan pada `.infinite-trigger.-show` (loader infinite-scroll), **BUKAN** splash screen hitam.
- `--animate-grid-fadein: fadein 1.2s ease-out 0s forwards` — diterapkan pada `.article-grid` dan `.collection-grid` (grid cover). Keyframes `fadein`: `0% {opacity: 0}` → `to {opacity: 1}`.
- `--animate-fadein-800: fadein .8s ease-in-out forwards` — diterapkan pada `.current-issue .issue-image.-success.-show`.
- `--animate-collection-fadein: fadein 1.2s var(--t-ease-out) 0s forwards` — pada `.collection`.
- `--animate-collection-fadeup: fadeup-20 1.2s var(--t-ease-out) .6s forwards` — pada `.collection .collection-content` (keyframes `fadeup-20`: opacity 0 + translateY(20px) → opacity 1 + translateY(0)).
- `--animate-icon-fadein: icon-fadein .6s var(--t-ease) .2s forwards`.
- `--animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite`.
- `--animate-pulse-text: pulse-text 1.5s ease-in-out infinite` — pada placeholder headline/blurb issue (keyframes `pulse-text`: warna hitam ↔ `#b3b3b3`).
- `--transition-hover-fade: opacity .2s var(--t-ease)` (hover umum, dipakai di banyak tempat).
- Transisi lain: `color .6s var(--t-ease)`, `background-color .6s var(--t-ease)`, `opacity .4s var(--t-ease)`, `opacity .1s / .15s var(--t-ease-out)`, `transform .1s var(--t-ease-out)`.
- Easing: `--t-ease: cubic-bezier(.54, .01, .25, 1.01)`; `--t-ease-out: cubic-bezier(.35, .25, .15, 1)`; default Tailwind `cubic-bezier(.4, 0, .2, 1)`, durasi default `.15s`.
- @keyframes: `fadeup`, `fadein`, `dropin` (translateY(-100%) → 0), `pulse-text`, `fadeup-20`, `loader-fade-in`, `icon-fadein`, `pulse`.

### JS (app-KLghBKJP.js)

- `setTimeout`: 0, 200, 400, 500, 1200 ms; `setInterval`: 250 ms. Tidak ada nilai yang jelas terikat ke splash/loader (`loader` 0×, `splash` 0× di JS). Satu `delay: 15` (konteks tidak jelas — **tidak** dipakai sebagai nilai).

### Font (persis)

- Serif: `"Practice", Georgia, serif` (`--font-serif`); serif display: `"Practice-Display", sans-serif` (`--font-serif-display`); sans: `"Plain", sans-serif` (`--font-sans`); mono: ui-monospace stack.
- File woff2: `Plain-Regular`, `Plain-Bold`, `Plain-Italic`, `Plain-Bold-Italic`, `Plain-Thin`, `Plain-Thin-Italic`, `Practice-Regular`, `Practice-Bold`, `Practice-Italic`, `Practice-Display-Regular` (semua di `/dist/assets/`, hash di nama file).

### Warna (token)

- `--color-neutral-0: #fff`, `--color-neutral-50: #f2f2f2`, `--color-neutral-100: #e6e6e6`, `--color-neutral-200: #ccc`, `--color-neutral-300: #b3b3b3`, `--color-neutral-500: gray`, `--color-neutral-900: #1a1a1a`, `--color-neutral-1000: #000`, `--color-neutral-950: oklch(14.5% 0 0)`; aksen Tailwind: `--color-cyan-600: oklch(60.9% .126 221.723)`, `--color-cyan-800: oklch(45% .085 224.283)`. Merah judul majalah (teramati di screenshot) **tidak tercatat** sebagai token di CSS ini.

### Layout / breakpoint / radius / font-size

- Grid 12 kolom (`repeat(12, minmax(0, 1fr))`), juga `repeat(2/3/4, minmax(0, 1fr))`, `subgrid`; container hingga `80rem` (7xl), `48rem` (3xl).
- Breakpoint: 800px (134×), 1180px (101×), 1400px (97×), 2000px (63×), 799px, 1179px, 500px.
- Border-radius: `0` (2×), `var(--radius-lg)` (1×) — praktis tanpa radius.
- Font-size: 1rem (11×), 1.25rem (11×), 1.5rem (9×), 3rem (8×), 1.125rem (8×), .875rem (6×), 2rem (5×), 1.75rem (5×), 5.125rem (4×), 3.375rem (4×), 7.375rem (3×), 9.75rem (3×), 2.5rem (3×).
- Max-width: `calc(100% - 80px)`, 1156px, 953px, 628px, 568px, 490px, 470px, 387px, 320px, 300px, 150px.
- H1: `<h1 class="-h1 sr-only" id="page-title">` (tersembunyi, sr-only).
- Inline style `transition`/`animation` di HTML: tidak ada (0).

### Pemetaan §8A

- r1 splash hitam tiap load = BELUM → **tidak ada kandidat.** `--animate-loader-fade-in` 2 detik ternyata milik loader infinite-scroll (`.infinite-trigger`), bukan splash hitam. Tidak ada animasi splash hitam yang terukur di CSS/JS. Durasi splash ~15 detik tetap **tidak tercatat** sebagai nilai animasi → terminal-only.
- r2 cover berganti saat scroll = BELUM → **kandidat (lemah):** `--animate-grid-fadein` = **fadein 1,2 detik, ease-out** pada `.article-grid` / `.collection-grid`. Caveat: ini fade grid saat load, bukan pergantian cover saat scroll (daftar virtualised); kecocokan tidak yakin. Bukan TERPETAKAN.
- r3 hover Subscribe underline = BELUM → **kandidat (lemah):** `--transition-hover-fade` = **opacity 0,2 detik, cubic-bezier(.54, .01, .25, 1.01)**. Caveat: ini transisi opacity hover generik, bukan underline khusus Subscribe; underline hover tidak terukur sebagai durasi. Bukan TERPETAKAN.
- r4 sticky header/bottom bar = BELUM → bukan animasi berdurasi → terminal-only.
- **Fill TERPETAKAN: tidak ada.** Fill kandidat: r2 (1,2 detik), r3 (0,2 detik).
