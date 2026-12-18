# Prompt Replika 1:1 — Note & Type Press (notetypepress.example)

Replika situs Note & Type Press (gabungan No. 382) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Note & Type Press (notetypepress.example)

- Nomor gabungan: 382 (DPS-500 #182)
- Sumber: Godly
- Jenis: Studio branding dan desain, Berlin. Situs studio satu halaman panjang + halaman proyek.
- URL: https://notetypepress.example
- Diobservasi live: 27 November 2026 (Environment 1, batch 37). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas-bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Izaio).
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Note & Type Press
- Deskripsi: situs studio branding & desain dari Berlin; hero ilustrasi "WERK", grid karya terpilih, satu sorotan case study besar (Izaio), bagian Blog, dan footer hitam.
- Bahasa tampilan: Inggris (dengan pemilih bahasa "DE").

## 2. Peta Situs

- Homepage: https://notetypepress.example
- Halaman kedua yang dibuka: Izaio — https://notetypepress.example
- Navigasi: "Home" / "Work" / "Services" / "Studio" / "Contact" / "Request proposal" / "DE"; menu dropdown hitam di bawah header untuk "Work", "Services", dan "Contact".

## 3. Header & Navigasi

- Atas halaman: "Home" / mark Note & Type Press di kiri atas; "Work", "Services", "Studio", "Contact" di tengah; "Request proposal" di kanan atas; "DE" di paling kanan.
- Menu dropdown (panel hitam, teks putih), dibuka saat hover:
  - "Work": "Branding", "Print Design", "Website Design", "WordPress Development"
  - "Services": "Branding", "Print Design", "Website Design", "WordPress Development", "WordPress Support & Hosting"
  - "Contact": "Contact", "Get in touch"
  - "Studio": panel terbuka saat hover, tetapi isi panelnya tidak tercatat di laporan — tidak dikarang di sini (lihat §12).
- Hover ("Work", "Services", "Studio", "Contact", masing-masing 2x): panel dropdown hitam terbuka di bawah header; panel sudah terbuka penuh di tangkapan layar setelah hover — tidak ada gerakan antara yang tertangkap.
- Tautan dan tombol lain: "See project", "View all articles", tiap judul karya, tiap judul blog, dan di banner cookie "OK", "DECLINE", "PRIVACY POLICY" (banner cookie hanya §12, lihat §12).

## 4. Hero

- Kata ilustrasi besar "WERK" dan baris, verbatim: "We help brands, products and people tell their stories beautifully."
- Ilustrasi "WERK" adalah gambar — di build diganti teks "WERK" besar + kotak placeholder netral (lihat §11).

## 5. Bagian Homepage

- Judul bagian karya, verbatim: "Selected work".
- Grid karya — seluruh teks grid yang tercatat di laporan, verbatim, dalam urutan tampil: "Izaio", "Branding", "Logo Design", "Print Design", "Posters", "Identity Kit", "Stationery", "Website Design", "JPEOPLE", "L'ORÉAL", "The World is a Stage", "Print Design", "Editorial Design", "Illustration", "Website Design", "JPEOPLE Studio", "Identity Kit", "Print Design", "Stationery", "Editorial Design", "Website Design", "Logo Design", "Corporate Design", "Identity Kit", "Stationery", "Illustration", "Identity Kit", "Logo Design", "Print Design", "Stationery", "Editorial Design", "Website Design", "Identity Kit", "Stationery", "Brochure", "Print Design", "Editorial Design", "Logo Design", "Identity Kit", "Stationery", "Website Design", "Logo Design", "Identity Kit", "Stationery", "Editorial Design", "Website Design", "Corporate Design", "Brochure", "Editorial Design", "Print Design", "Website Design", "Corporate Design", "Logo Design", "Identity Kit", "Brochure", "Stationery", "Editorial Design", "Website Design", "Logo Design", "Print Design", "Brochure", "Website Design", "Identity Kit", "Stationery", "Editorial Design", "Website Design".
- Judul proyek yang teridentifikasi di grid: "Izaio", "JPEOPLE", "L'ORÉAL", "The World is a Stage", "JPEOPLE Studio". Urutan tag setelah "JPEOPLE Studio" tidak dapat dipasangkan secara terverifikasi ke proyek masing-masing — penugasan tag ke proyek tidak dikarang di build (lihat §11).
- Hover thumbnail Izaio, 2x: thumbnail yang di-hover menjadi opaque penuh dan lebih besar, dengan bayangan, sementara thumbnail lain memudar menjadi pucat dan tercuci. Hanya keadaan akhir yang tertangkap, tanpa gerakan antara.
- Hover ilustrasi "WERK", 2x: tidak ada perubahan yang terlihat.
- Bagian sorotan Izaio (gambar case study besar), verbatim: "Izaio", "New brand identity for the creative studio of Berlin's leading model agency IZAIO.", "Izaio is an award-winning model agency representing both male and female models, with a portfolio of more than 150 models. Since its inception in 1991, IZAIO has established itself as one of Europe's most sought-after high fashion and modelling agencies, representing some of the most exclusive models in the industry.", "See project".
- Load pertama: hanya header yang terlihat dulu; area di bawahnya kosong putih. Setelah menunggu sekitar lima detik, ilustrasi hero, "WERK", baris pengantar, dan grid karya muncul. Reload (load kedua): teks hero dan ilustrasi "WERK" terlihat di tangkapan layar yang diambil segera setelah reload. Reload mempertahankan layout dan konten yang sama.

## 6. Blog & Footer

- Bagian Blog, verbatim:
  - "Blog"
  - "WordPress 6.8: What's new for you?", "16 April 2025", "The latest major release of WordPress, version 6.8, has landed! This update brings a fresh wave of features and improvements aimed at both website owners and developers. From enhanced security to performance optimizations, 6.8 offers meaningful upgrades for everyone using WordPress."
  - "Branding Design in 2025: Trends and Developments", "31 March 2025", "In the ever-evolving landscape of design, staying ahead means understanding and applying the latest branding trends. Let's explore the most important branding design trends of 2025."
  - "WordPress 6.7: New features at a glance", "27 November 2024", "WordPress 6.7 is here, bringing new features and improvements. This article gives you an overview of the most important new features and how you can use them for your projects."
  - "WordPress plugins: How to get the most out of your website", "19 November 2024", "WordPress plugins offer almost unlimited possibilities for expanding your website's functionality. Here you'll find practical tips on how to get the most out of your WordPress website with the right plugins."
  - "Our new Website is live!", "12 September 2024", "We're thrilled to announce that our new website is officially live! After months of planning and hard work, we've redesigned and optimized our online presence to better reflect who we are and what we do. Check it out!"
  - "View all articles"
- Footer (hitam), verbatim: "Contact", "Hagenauer Strasse 10", "10435 Berlin, Germany", "+49 (0)30 28884921", "hello@notetypepress.example", "Hours", "Monday—Friday: 9:00AM–5:00PM", "Saturday & Sunday: closed", "Menu", "Home", "Work", "Services", "Studio", "Contact", "Request proposal", "Branding", "Logo / CI Design", "Print Design", "Website Design", "WordPress Development", "WordPress Support & Hosting".
- Banner cookie menempel di bawah selama kedua load dan dibiarkan tidak disentuh — teksnya hanya §12, TIDAK di build (lihat §12).

## 7. Footer

- Lihat §6 — footer hitam berisi "Contact", alamat, jam, menu, dan daftar layanan.

## 8. Animasi & Interaksi

- Hover, "Work", "Services", "Studio", "Contact", masing-masing di-hover 2x: panel dropdown hitam terbuka di bawah header — untuk "Work": "Branding", "Print Design", "Website Design", "WordPress Development"; untuk "Services": sama ditambah "WordPress Support & Hosting"; untuk "Contact": "Contact", "Get in touch". Panel sudah terbuka penuh di tangkapan layar setelah hover; tidak ada gerakan antara yang tertangkap. Durasi: tidak tercatat (pengamatan visual).
- Hover, thumbnail Izaio, 2x: thumbnail yang di-hover menjadi opaque penuh dan lebih besar, dengan bayangan, sementara thumbnail lain memudar menjadi pucat dan tercuci. Durasi: tidak tercatat (pengamatan visual).
- Hover, ilustrasi "WERK", 2x: tidak ada perubahan yang terlihat.
- Load: konten muncul setelah jeda pada load pertama (kosong putih, lalu konten hadir setelah sekitar lima detik). Tidak ada durasi fade atau slide yang terukur. Durasi: tidak tercatat.
- Scroll: section dan gambar muncul saat di-scroll ke dalam tampilan; tidak ada durasi gerakan yang dipicu scroll yang terukur. Durasi: tidak tercatat.
- Tidak ada animasi looping otomatis yang terlihat di homepage.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hover menu nav (Work/Services/Studio/Contact): panel dropdown hitam terbuka (sudah terbuka penuh di screenshot, tanpa gerakan antara tertangkap) | Hover 2×, header | BELUM TERAMATI (hanya keadaan akhir) | 880 ms + delay 60 ms (nilai terukur CSS, bukan durasi terverifikasi visual) |
| 2 | Hover thumbnail Izaio: jadi opaque penuh + lebih besar + bayangan, thumbnail lain memudar pucat (hanya keadaan akhir, tanpa gerakan tertangkap) | Hover 2×, grid karya | BELUM TERAMATI (hanya keadaan akhir) | 380 ms + delay 60 ms (nilai terukur CSS, bukan durasi terverifikasi visual) |
| 3 | Hover ilustrasi "WERK": tidak ada perubahan terlihat | Hover 2×, hero | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |
| 4 | Load: layar putih kosong lalu konten muncul (~5 detik), tanpa fade/slide terukur | Load, homepage | BELUM TERAMATI (tanpa fade/slide terukur) | tidak tercatat |
| 5 | Scroll: section/gambar muncul saat masuk viewport, tanpa gerakan terukur | Scroll, homepage | BELUM TERAMATI (tanpa gerakan terukur) | tidak tercatat |

Terdokumentasi: 0. Belum teramati: 5.

## 9. Warna & Tipografi

- Latar putih, teks hitam, dengan ilustrasi besar bernuansa oranye-merah, pink, biru, hijau, dan kuning. Thumbnail karya berupa foto, dengan satu gambar oranye yang kuat. Footer dan menu hover hitam dengan teks putih.
- Huruf besar dan tebal untuk "WERK" dan heading, kecil dan polos untuk teks isi dan item menu.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Izaio

- URL: https://notetypepress.example (dibuka dengan mengklik "Izaio").
- Semua teks yang terlihat, verbatim: "Home", "Work", "Services", "Studio", "Contact", "Request proposal", "DE", "Izaio", "Branding", "Identity Kit", "Logo Design", "Posters", "Stationery", "izaio.de", "IZAIO Management is an independent high fashion and modeling agency based in Berlin. IZAIO's custom-tailored approach to model management has made it one of the most successful agencies in the world.", "We knew IZAIO from our" / "JPEOPLE" / "days. When Cornelia decided to renew her logo, CI and website, Note & Type Press had not yet been founded, but we agreed to take on the project as a team. Now, over 10 years later, we remain proud partners of IZAIO, continuously updating their branding and digital presence." [kalimat terpotong "We knew IZAIO from our" / "JPEOPLE" / "days..." direplika seperti tampil], "Next", "Contact", "Hagenauer Strasse 10", "10435 Berlin, Germany", "+49 (0)30 28884921", "hello@notetypepress.example", "Hours", "Monday—Friday: 9:00AM–5:00PM", "Saturday & Sunday: closed", "Menu", "Home", "Work", "Services", "Studio", "Contact", "Request proposal", "Branding", "Logo / CI Design", "Print Design", "Website Design", "WordPress Development", "WordPress Support & Hosting", ditambah teks banner cookie di atas.
- Halaman menampilkan logo Izaio, materi branding, kartu nama, poster, dan tangkapan layar website dalam galeri, dengan tombol-tombol galeri kecil tanpa nama.
- Animasi di sana: tidak ada yang teramati kecuali kemunculan awal yang sama lambatnya (kosong putih, lalu konten setelah sekitar lima detik). Durasi: tidak tercatat.
- Di halaman kedua ini pola loading yang sama berulang: layar putih kosong dulu, lalu konten muncul setelah sekitar lima detik.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Ilustrasi hero "WERK" adalah gambar — di build diganti teks "WERK" besar + kotak placeholder netral bernuansa warna ilustrasi (oranye-merah, pink, biru, hijau, kuning); thumbnail karya fotografis diganti kotak placeholder netral, tanpa gambar.
- Satu thumbnail oranye yang kuat tercatat di laporan tetapi tidak dapat dipasangkan ke proyek tertentu — semua thumbnail di build memakai placeholder netral yang sama; tidak ada penugasan warna ke proyek yang dikarang.
- Grid karya: kartu dibangun untuk judul proyek yang teridentifikasi ("Izaio", "JPEOPLE", "L'ORÉAL", "The World is a Stage", "JPEOPLE Studio"). Kartu Izaio memakai 7 tag yang langsung mengikutinya dalam urutan laporan ("Branding", "Logo Design", "Print Design", "Posters", "Identity Kit", "Stationery", "Website Design"). Tag-tag setelah "JPEOPLE Studio" tercatat sebagai urutan datar di §5 — penugasan tag ke tiap proyek tidak terverifikasi, jadi tidak dipasangkan di build.
- Dropdown "Studio" tidak dibangun — isi panelnya tidak tercatat di laporan (lihat §12).
- Transisi dropdown di build memakai nilai terukur CSS (880 ms + delay 60 ms, easing cubic-bezier(0.19,1,0.22,1)); transisi hover thumbnail memakai nilai terukur CSS (380 ms + delay 60 ms, easing cubic-bezier(0.17,0.89,0.28,1)). Kedua nilai itu berasal dari stylesheet situs, bukan karangan — tetapi status §8A keduanya tetap BELUM TERAMATI karena pengamatan visual hanya menangkap keadaan akhir.
- Kandidat 1,6 detik untuk hover ilustrasi "WERK" TIDAK dipakai di build — observasi mencatat tidak ada perubahan, jadi nilai itu hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Halaman proyek Izaio dibangun sebagai tampilan dalam file yang sama (dibuka lewat "Izaio" / "See project", kembali lewat "Home"); tombol "Next" tidak berfungsi (data-dead); tombol galeri kecil tanpa nama dibangun sebagai tombol kosong tanpa label, sesuai yang tampil.
- Load sekitar 5 detik (layar putih kosong lalu konten muncul) tidak direplika sebagai jeda — build menampilkan konten langsung.
- "DE" dan "Request proposal" tidak berfungsi (data-dead).

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Teks banner cookie, hanya §12, TIDAK di build: "We use cookies to offer you the best possible user experience.", "OK", "DECLINE", "PRIVACY POLICY", "→".
- Isi panel dropdown "Studio" tidak tercatat di laporan — tidak dikarang di sini dan tidak dibangun.
- Kandidat hover ilustrasi "WERK" 1,6 detik (`#home-illustration …ico-hover`, + delay 60 ms) TIDAK terkonfirmasi visual — observasi mencatat tidak ada perubahan; nilai itu hanya tercatat di section INSPEKSI TERMINAL pada prompt final, durasi §8A #3 tetap "tidak tercatat".
- Aturan 1 detik pada `.c-portfolio-item__img` TIDAK dipakai — kelas itu muncul 0× di homepage (halaman detail portfolio, bukan grid homepage).
- Load sekitar 5 detik tidak punya durasi CSS yang cocok (digerakkan JS) — tetap "tidak tercatat".
- Kelas Motion UI 500 ms (fade/slide/hinge/scale/spin) ada di CSS sebagai pustaka, tetapi pemakaiannya di homepage tidak terkonfirmasi — tetap "tidak tercatat".
- Nilai 2 detik (`fa-spin`) dan 1 detik (`fa-pulse`) adalah default pustaka, bukan animasi yang teramati di homepage.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://notetypepress.example — dicek terminal 27 Nov 2026, homepage 92.073 byte, HTTP 200, platform WordPress (tema kustom + Foundation). File mentah di /tmp sudah dihapus setelah selesai; file ini satu-satunya artefak inspeksi.
- File CSS: `style.css` (https://notetypepress.example 299.819 karakter) + blok-blok `<style>` inline di homepage (gaya preset WordPress, 14.097 karakter).
- Font (nama font situs, terukur dari CSS — sah hanya di section ini): **Helvetica Neue** ×44, **Helvetica** ×44, **Arial** ×44, **sans-serif** ×44 (tumpukan dasar); **HelveticaNeue** ×35, **Telegraf** ×30 (font judul/portfolio), **Roboto** ×17, **Quattrocento Sans** ×13, **monospace** ×7, **Font Awesome** ×4, **Genericons** ×4, **Consolas**/**Liberation Mono**/**Courier** ×3.
- Warna token (terukur dari CSS — sah hanya di section ini): 47 unik, 321 total. Terbanyak: `#fff` ×74, `#000` ×46, `#9b9b9b` ×27, `#cacaca` ×18, `#fefefe` ×16, `#0a0a0a` ×16, `#000000` ×14, `#c60f13` ×13 (merah aksen tema), `#595959` ×7, `#4e4a4a` ×7, `#8a8a8a` ×6, `#e6e6e6` ×6, `#4e4e4e` ×6, `#5da423` ×5, `#ffae00` ×5, `#ddd` ×4, `#2d2d2d` ×3, `#63080a` ×3, `#2f5212` ×3, `#805700` ×3, `#333` ×3, `#777` ×3. Inline `<style>`: 35 unik (preset palet WordPress) — bukan palet tema situs.
- Durasi & easing (terukur dari style.css):
  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi UTAMA situs: `transition: all 0.88s cubic-bezier(0.19,1,0.22,1) 0.06s` — dipakai header, logo, `#header__menu` / `#header__menu-alt` (termasuk `ul` dropdown yang memakai `clip-path`), overlay gambar portfolio, teks home-intro, tautan, dsb. | **880 ms** (`0.88s` ×32) + delay 60 ms (`0.06s`) | **cubic-bezier(0.19,1,0.22,1)** ×46 | style.css |
  | Grid karya homepage `.c-showcase-item` (24× di homepage) dan `#mobile-nav` | **380 ms** (`0.38s` ×6) + delay 60 ms (`0.06s`) | **cubic-bezier(0.17,0.89,0.28,1)** ×6 | style.css |
  | Lapisan hover ilustrasi WERK `#home-illustration a .home-illustration__ico-hover` (3× di homepage) dan gambarnya | **1600 ms** (`1.6s` ×4) + delay 60 ms — kandidat BELUM terkonfirmasi visual (observasi: tidak ada perubahan) | — | style.css |
  | Gambar portfolio `.c-portfolio-item__img-orig` / `__img-hover` (geser gambar portfolio) | **1000 ms** (`1s` ×10) — kelas ini TIDAK ADA di homepage (0×); itu halaman detail portfolio, bukan grid homepage — JANGAN dipakai | — | style.css |
  | Kelas Motion UI Foundation (`.slide-in-*`, `.fade-in`, `.hinge-in-*`, `.scale-in-*`, `.spin-in-*`, masing-masing `.mui-enter`/`.mui-leave`) + `.shake`/`.spin-ccw`/`.spin-cw`/`.wiggle` + `.owl-height` | **500 ms** (`0.5s` ×20, `500ms` ×64) — default pustaka, pemakaian di homepage tidak terkonfirmasi | — | style.css |
  | Tooltip | **580 ms** (`0.58s` ×2) | — | style.css |
  | `fa-spin` (spinner Font Awesome, infinite, linear) | **2000 ms** (`2s` ×2) | linear | style.css |
  | `fa-pulse` | **1000 ms** (`1000ms` ×2) | steps(8) | style.css |
  | Durasi lain: `0s` ×9, `0.1s` ×47, `100ms` ×5, `0.15s` ×4, `0.18s` ×4, `0.2s` ×2, `200ms` ×2, `0.22s` ×8, `0.24s` ×2, `0.25s` ×30, `250ms` ×4, `0.28s` ×5, `0.4s` ×2, `400ms` ×4, `750ms` ×4, `0.98s` ×2. Delay: `300ms` ×4, `700ms` ×4 (kelas `.slow`/`.fast` Motion UI). `0.06s` = 60 ms ×46 — sebagian besar sebagai DELAY (bukan durasi) di transisi situs. Inline `<style>`: TIDAK ADA durasi (hanya `linear` ×19 dari preset gradasi WordPress) | — | — | style.css |
  | Easing lain: `linear` ×76, `cubic-bezier(0.25,0.46,0.45,0.94)` ×38, `ease-in-out` ×24, `ease` ×24, `cubic-bezier(0.645,0.045,0.355,1)` ×14, `ease-out` ×10, `ease-in` ×8, `cubic-bezier(0.65,0,0.35,1)` ×8, `cubic-bezier(0,0,0.25,1)` ×5, `cubic-bezier(0.485,0.155,0.24,1.245)` ×4, `cubic-bezier(0.485,0.155,0.515,0.845)` ×4, `cubic-bezier(0.76,-0.245,0.24,1.245)` ×4, `cubic-bezier(0.34,1.56,0.64,1)` ×2 (mobile nav) | — | — | style.css |
  | Keyframes: `fa-spin`, `fadeOut`, `shake-7`, `spin-ccw-1turn`, `spin-cw-1turn`, `wiggle-7deg`. `fadeOut` dipakai `.owl-carousel .fadeOut`; `fa-spin` = putaran 360° (2 dtk, infinite, linear) | — | — | style.css |
- Layout: breakpoint `1024px` ×132, `1941px` ×130, `1280px` ×75, `640px` ×70, `1440px` ×64, `480px` ×39, `64em` ×26, `40em` ×25, `400px` ×8, `800px` ×4, `39.99875em` ×2, `63.99875em` ×2, `360px` ×2, `75em` ×1, `74.99875em` ×1; inline `600px` ×1. Radius: `0px` ×8, `0` ×2, `0px 0 0 0px` ×1, `0 0px 0px 0` ×1, `0.1em` ×1, `4px` ×1, `5px` ×1, `12px` ×1, `3px` ×1 (tema ini hampir tanpa sudut membulat); inline `9999px` ×1. Ukuran teks: `18px` ×24, `22px` ×23, `28px` ×20, `36px` ×14, `16px` ×12, `30px` ×12, `20px` ×11, `50px` ×9, `60px` ×9, `40px` ×9, `72px` ×8, `24px` ×7, `66px` ×6, `1rem` ×5, `14px` ×5, `32px` ×5, `23px` ×5, `48px` ×5, `45px` ×5, `38px` ×5, `12px` ×4, `26px` ×4, `33px` ×4, `25px` ×4, `2em` ×3, `1em` ×3, `1.25rem` ×3, `15px` ×3, `21px` ×3, `59px` ×3, `58px` ×3, `96px` ×3, `136px` ×3, `176px` ×3, `216px` ×3, `260px` ×3, `80px` ×3. H1: `h1 { font-size: 36px; line-height: 36px; margin: 0 0 38px; font-family: "Quattrocento Sans", "HelveticaNeue", "Helvetica Neue", Helvetica, Arial, sans-serif; }`; `.h1, h1` dasar `1.5rem` (naik ke `3rem` di breakpoint); `.c-portfolio-item h1` `36px` → `40px` → `50px`, font `Telegraf`. Container/grid (Foundation): `.grid-container { padding: 1.25rem; max-width: 105rem; margin: auto; }`, `.grid-x` (flex row wrap), `.grid-y`, `.grid-frame` (100vw), `.grid-margin-x/y`, `.grid-padding-x/y`. Inline style: 1 atribut `style="..."`, tanpa `transition`/`animation`; 4 blok `<style>` (preset WordPress, tanpa durasi).
- Kaitan dengan §8A (382: 0/5):
  - §8A #1 hover menu nav → dropdown hitam terbuka: KANDIDAT KUAT — `header #header__menu-alt>ul>li ul` (dropdown, `id="header__menu-alt" class="js-header-menu"` ada di homepage) memakai `transition: all 0.88s cubic-bezier(0.19,1,0.22,1) 0.06s` (clip-path + semua properti) → **880 ms + delay 60 ms**. Observasi hanya menangkap keadaan terbuka penuh; durasi 880 ms ini dari CSS, bukan dari pengamatan visual — catat sebagai nilai terukur CSS, bukan sebagai durasi terverifikasi visual.
  - §8A #2 hover thumbnail Izaio (opaque penuh + membesar + bayangan, lain memudar): KANDIDAT — grid karya homepage memakai `.c-showcase-item` (24× di homepage) dengan `transition: all 0.38s cubic-bezier(0.17,0.89,0.28,1) 0.06s` → **380 ms + delay 60 ms**. JANGAN pakai aturan `1s` pada `.c-portfolio-item__img-orig/__img-hover`: kelas itu TIDAK ADA di homepage (0×) — itu halaman detail portfolio, bukan grid homepage.
  - §8A #3 hover ilustrasi "WERK" (tidak ada perubahan terlihat): ada lapisan `#home-illustration a .home-illustration__ico-hover` (3× di homepage) dengan transisi `1.6s` (1600 ms) + delay 60 ms — kandidat yang belum terkonfirmasi visual; observasi mencatat tidak ada perubahan, jadi jangan tetapkan sebagai durasi §8A tanpa observasi ulang.
  - §8A #4 load (putih kosong ±5 detik lalu konten muncul): TIDAK ADA durasi CSS yang cocok dengan 5 detik; kemunculan digerakkan JS (`main.min.js`) → tetap "tidak tercatat".
  - §8A #5 scroll (section muncul saat masuk viewport): kelas Motion UI `500ms` (fade/slide/hinge/scale/spin) ada di CSS sebagai pustaka, tetapi pemakaiannya di homepage tidak terkonfirmasi dari CSS → tetap "tidak tercatat".
  - Nilai `500ms` (Motion UI), `2s` (`fa-spin`) dan `1s` (`fa-pulse`) adalah default pustaka, bukan animasi yang teramati di homepage.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Note & Type Press sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan header ("Home" / mark Note & Type Press kiri, "Work", "Services", "Studio", "Contact" tengah dengan dropdown hitam — Work: Branding, Print Design, Website Design, WordPress Development; Services: sama + WordPress Support & Hosting; Contact: Contact, Get in touch; Studio tanpa dropdown — dengan "Request proposal" dan "DE" kanan), hero "WERK" besar + "We help brands, products and people tell their stories beautifully.", grid "Selected work" (kartu Izaio dengan 7 tagnya, JPEOPLE, L'ORÉAL, The World is a Stage, JPEOPLE Studio — thumbnail sebagai kotak placeholder netral), bagian sorotan Izaio + "See project", 5 kartu Blog + "View all articles", dan footer hitam (Contact, alamat, jam, menu, layanan). Klik "Izaio" / "See project" membuka tampilan proyek Izaio dalam file yang sama (teks verbatim termasuk kalimat terpotong "We knew IZAIO from our" / "JPEOPLE" / "days...", galeri sebagai placeholder + tombol galeri kosong tanpa label, "Next" data-dead; kembali lewat "Home"). Transisi dropdown memakai nilai terukur CSS 880 ms + delay 60 ms (cubic-bezier(0.19,1,0.22,1)); transisi hover thumbnail memakai 380 ms + delay 60 ms (cubic-bezier(0.17,0.89,0.28,1)); keduanya diungkap di §11 sebagai nilai terukur CSS, dan status §8A tetap BELUM TERAMATI. Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Jangan replika banner cookie (teksnya hanya §12). Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif. Jangan tambah elemen yang tidak ada di spesifikasi dan jangan pasangkan tag grid ke proyek yang tidak terverifikasi.
