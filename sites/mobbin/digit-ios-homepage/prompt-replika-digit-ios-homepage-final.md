# PROMPT FINAL — REPLIKA ChronoBox One (MOBBIN, LAYAR SAJA)

Bangun ulang SATU LAYAR yang ditangkap di Mobbin — layar ChronoBox One aplikasi ChronoBox One iOS (https://chronoboxone.example) — agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Mobbin cukup layar aja (keputusan Jo 23 Nov 2026): JANGAN bangun aplikasi ChronoBox One utuh atau ChronoBox One publik. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka. Jangan invent nama layar serupa atau fungsi ikon header tanpa label. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — ChronoBox One (MOBBIN, LAYAR SAJA)

- URL Mobbin: https://chronoboxone.example
- URL setelah redirect (live): https://chronoboxone.example
- Jenis: SATU SCREEN aplikasi iOS — ChronoBox One (BUKAN ChronoBox One publik)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- PENTING: yang direplika adalah SATU LAYAR yang ditangkap di Mobbin — layar ChronoBox One aplikasi ChronoBox One iOS — BUKAN ChronoBox One publik atau aplikasi ChronoBox One utuh. Keputusan Jo 23 Nov 2026: Mobbin cukup layar aja.

## §1. IDENTITAS

- Nama produk: ChronoBox One — aplikasi keuangan iOS
- Screen: ChronoBox One — layar ChronoBox One dengan opsi tabungan, investasi, dan reward
- URL Mobbin: https://chronoboxone.example
- URL setelah redirect (live): https://chronoboxone.example
- Judul tab browser: "ChronoBox One | Mobbin"
- Heading halaman: "ChronoBox One"
- Subheading/deskripsi: "ChronoBox One with options for savings, investments, and rewards."
- Breadcrumb Mobbin: "Explore > Mobile > Screens"
- Tag Mobbin: "Home", "Illustration", "Button", "Bottom Sheet", "Card", "Banner", "Setting Up"
- Alt text gambar: ChronoBox One yang berisi elemen UI Illustration, Button, Bottom Sheet, Card, Banner & Icon
- JENIS: screen aplikasi iOS — ChronoBox One. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Tanggal observasi: 26 Nov 2026, 18:21–18:23 +03, live browser cloud Environment 1; halaman di-reload dua kali.
- Bahasa screen: Inggris.
- Akses: tidak ada login dan tidak ada paywall; halaman Mobbin dimuat bebas.

## §2. PETA SITUS

- Arsitektur: SATU SCREEN aplikasi iOS yang ditangkap di galeri Mobbin. Yang direplika hanya SATU screen ini, seperti yang ditangkap Mobbin.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Halaman /pricing, /about, /blog, /contact, /careers TIDAK dibuat untuk layar Mobbin — layar yang ditangkap tidak punya halaman-halaman itu.
- Tautan antar-screen di dalam aplikasi tidak teramati karena Mobbin hanya menampilkan satu screen statis.
- ChronoBox One publik ChronoBox One BUKAN bagian dari replika ini dan TIDAK dibuka saat observasi.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan visual tetap pada satu capture). Tidak ada elemen video, tidak ada audio, tidak ada peta, 3D, atau embed di screen ini. Tidak ada mode gelap/terang yang teramati.
- Konteks galeri Mobbin (bagian dari halaman yang direplika sebagai konteks, BUKAN bagian dari screen aplikasi): header Mobbin, breadcrumb, judul + tombol Save/Copy + subtitle + tag, tombol "See similar", section "Explore similar screens" — lihat §7.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Biru gradien | #2E7DE9 → #5B8DEF | Header |
| Abu-abu pucat | #F4F4F4 | Latar screen |
| Putih | #FFFFFF | Kartu, latar halaman |
| Hijau mint/teal | #7ED3B2 | Kartu Investments |
| Ungu | #7C5CFF | Ikon payung "Rainy Day" |
| Biru | #2E7DE9 | Ikon hadiah header |
| Merah/oranye | #E8604C | Ikon "Savings Bonus" |
| Emas | #F2B705 | Koin ilustrasi Investments |
| Hitam | #111111 | Teks utama |
| Abu-abu | #6E6E6E | Teks sekunder |

## §4. TIPOGRAFI

- Satu keluarga font: sans khas aplikasi iOS (nama font persis tidak tercatat) — pakai sans sistem yang mirip (-apple-system / system-ui).
- "ChronoBox One": sans reguler, huruf kecil, putih, ukuran sedang, di tengah header.
- "Savings", "Investments", "Rewards": sans tebal, ukuran sedang, gelap.
- "Rainy Day": sans tebal, ukuran sedang, gelap.
- "$0.00": sans reguler, ukuran sedang, gelap.
- "+ Savings Goal": sans medium, ukuran sedang, gelap.
- "ChronoBox One invests your money intelligently for the long haul.": sans reguler, ukuran sedang, gelap, di atas kartu hijau.
- "Set Up": sans medium, gelap, di atas tombol pill putih.
- "Earn $100": sans tebal, ukuran sedang, gelap.
- "Refer 3 friends by next Wednesday", "Savings Bonus in 90 days": sans reguler, ukuran kecil, abu-abu.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.
- Radius sudut: frame ponsel membulat; kartu membulat; tombol pill membulat penuh.

## §5. LAYOUT UMUM

- Format: SATU SCREEN PORTRAIT layar ponsel iOS (satu gambar ponsel portrait di tengah latar putih Mobbin, frame ponsel membulat).
- Status bar iOS di dalam capture: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, dan baterai kanan atas.
- Latar screen tersusun vertikal dari atas ke bawah dalam satu kolom: header di atas, lalu tiga section bertumpuk — Savings, Investments, Rewards — dan home indicator di bawah.
- Tidak ada header website, footer website, atau menu navigasi web di dalam screen aplikasi — ini screen aplikasi.
- Tidak ada bottom tab bar yang terlihat.

## §6. URUTAN SECTION PER SCREEN (atas ke bawah)

1. Status bar: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, baterai kanan atas
2. Header: bar gradien biru; ikon profil/orang di kiri, "ChronoBox One" putih huruf kecil di tengah, ikon hadiah di kanan; tidak ada sapaan atau total saldo
3. "Savings" — kartu putih berisi "Rainy Day" dengan ikon payung ungu dan "$0.00", lalu "+ Savings Goal" dengan chevron ">"
4. "Investments" — kartu hijau: "ChronoBox One invests your money intelligently for the long haul." dengan tombol pill putih "Set Up"
5. "Rewards" — kartu putih berisi "Earn $100" dengan sub-label "Refer 3 friends by next Wednesday" dan chevron ">", lalu "Savings Bonus in 90 days" dengan chevron ">"
6. Bawah: tidak ada bottom tab bar; layar berakhir dengan bar home-indicator iOS hitam

## §7. PER SECTION

- Status bar: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, baterai kanan atas.
- Header: bar gradien biru; ikon profil/orang di kiri, "ChronoBox One" putih huruf kecil di tengah, ikon hadiah di kanan. Tidak ada sapaan atau total saldo yang ditampilkan. Ikon header kecil tidak membawa label teks, jadi fungsi tepatnya tidak dapat dibaca.
- "Savings": kartu putih berisi "Rainy Day" dengan ikon payung ungu dan "$0.00", lalu "+ Savings Goal" dengan chevron ">".
- "Investments": kartu hijau "ChronoBox One invests your money intelligently for the long haul." dengan tombol pill putih "Set Up"; ilustrasi tanaman yang tumbuh dari pot di atas koin emas, dengan koin "$" — replika memakai panel ilustrasi berlabel.
- "Rewards": kartu putih berisi "Earn $100" dengan sub-label "Refer 3 friends by next Wednesday" dan chevron ">", lalu "Savings Bonus in 90 days" dengan chevron ">".
- Bawah: tidak ada bottom tab bar yang terlihat. Layar berakhir dengan bar home-indicator iOS hitam.
- Harga/uang: hanya dua angka yang terlihat di layar: "$0.00" (Rainy Day) dan "$100" (Earn $100). Tidak ada angka, saldo, atau harga lain yang ditampilkan.
- Header Mobbin (konteks galeri — BUKAN bagian screen aplikasi): "MCP", "Customers", "Pricing", "Log in", "Join for free" — mengikuti chrome halaman Mobbin yang teramati di layar Google Pay pada batch yang sama.
- Breadcrumb, judul, tombol, subtitle, dan tag Mobbin (di sekitar gambar): breadcrumb "Explore > Mobile > Screens"; heading "ChronoBox One"; subheading "ChronoBox One with options for savings, investments, and rewards."; kontrol "Save" dan "Copy" serta tombol "See similar"; tag "Home", "Illustration", "Button", "Bottom Sheet", "Card", "Banner", "Setting Up".
- "Explore similar screens": section dengan judul itu ada di bawah layar; nama layar serupa TIDAK tercatat di observasi ini — replika menampilkan judul section + panel berlabel, tanpa nama yang dikarang.

## §8. KOMPONEN & INTERAKSI

- Tombol "Set Up" kartu Investments: komponen statis di dalam gambar; ketukan tidak diuji.
- Baris "+ Savings Goal", "Earn $100", "Savings Bonus in 90 days" dengan chevron: komponen statis; ketukan tidak diuji.
- Ikon header (profil, hadiah): komponen statis; ketukan tidak diuji.
- Status bar dan home indicator: elemen statis sistem iOS.
- State komponen: state kosong (no data), loading, error, hover, dan disabled TIDAK teramati di screen ini. State teramati: layar ChronoBox One statis.
- Tidak ada form, keranjang, atau checkout di screen ini.
- Konteks Mobbin: tautan "Save" / "Copy", tombol "See similar", dan section "Explore similar screens" ada di halaman galeri; tidak ada yang diklik/diuji.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Klik "See similar" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 2 | Klik "Save" / "Copy" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 3 | Klik kartu "Explore similar screens" | Klik | Kartu tidak diklik/diuji | tidak tercatat | B |
| 4 | Klik link header Mobbin ("MCP", "Customers", "Pricing", "Log in", "Join for free") | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 5 | Tombol "Set Up" kartu Investments | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 6 | Ketuk baris "Savings", "Rewards", ikon header | Klik | Layar adalah gambar statis; ketukan tidak diuji | tidak tercatat | B |
| 7 | Efek hover | Hover | Efek hover tidak terverifikasi | 150ms cubic-bezier(.4, 0, .2, 1) (transition umum .transition, default CSS Mobbin) | B |
| 8 | Layout mobile halaman Mobbin | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 9 | Loader / preloader | Page load | TIDAK ADA loader atau preloader yang terlihat | tidak tercatat | X |
| 10 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat; layar yang ditangkap adalah gambar statis | tidak tercatat | X |
| 11 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 12 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 13 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 14 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 15 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 16 | Carousel di dalam layar | Page load | TIDAK ADA gerakan carousel yang teramati di layar yang ditangkap | tidak tercatat | X |
| 17 | Animasi masuk kartu Savings, Investments, Rewards | Page load | Kartu tampil sebagai keadaan akhir statis; TIDAK ADA animasi masuk yang teramati | tidak tercatat | X |
| 18 | Autoplay | Page load | TIDAK ADA autoplay yang teramati | tidak tercatat | X |

Documented: 0 movement(s). Not observed: 18 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://chronoboxone.example — dicek terminal 27 Nov 2026, ChronoBox One 476,355 byte, CSS 5 file, total 216.117 karakter (36k929q_swb_o.css 203.458; 3ha5wu7u0g784.css 10.059; 3ohl-pjhox78t.css 2.072; 1-2i0gi7nzr2x.css 384; 3n4sswq-arvg8.css 144). Kelima file CSS sama untuk semua halaman Mobbin (stylesheet platform Mobbin, bukan CSS aplikasi ChronoBox One).
- Font: **saans** (var(--font-saans), sans-serif); file woff2 `MSaansVF-s.p.1d4j_3v8rgz85.woff2`.
- Warna token: tidak tercatat sebagai token bernama — CSS platform memakai nilai generik (--tw-ring-offset-color:#fff; gradient #f5f5f5); warna layar yang ditangkap ada di §3, bukan dari stylesheet ini.
- Prompt box / elemen utama: tidak ada prompt box — halaman Mobbin: H1 `<h1 class="text-feature-bold text-text-primary min-w-0 shrink truncate">` (20px / 600 / 26px); container max-w-[1728px]; frame layar max-w-[420px].
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi umum .transition (elemen interaktif halaman Mobbin, mis. tombol Save/Copy) | 150ms | cubic-bezier(.4, 0, .2, 1) | 36k929q_swb_o.css — --default-transition-duration:.15s; --default-transition-timing-function:cubic-bezier(.4, 0, .2, 1) |
  | Enter / exit (dropdown, dialog) | 100ms | ease-out | CSS — animation:enter var(--tw-in-duration,.1s) ease-out; exit var(--tw-out-duration,.1s) ease-out |
  | Slide-down / slide-up | 300ms | cubic-bezier(.87, 0, .13, 1) | CSS — animation:.3s cubic-bezier(.87,0,.13,1) RkL0Vq_slide-down/up |
  | Fade-out | 300ms | ease-out | CSS — animation:.3s ease-out fade-out |
  | Spinner | 800ms, linear infinite | linear | CSS — --spinner-animation-duration:.8s |
  | Shimmer | 2.5s, ease-in-out infinite | ease-in-out | CSS — animation:shimmer var(--animation-duration,2.5s) ease-in-out infinite |
  | Pulse | 1.5s, ease-in-out infinite | ease-in-out | CSS — animation:1.5s ease-in-out infinite pulse |
  | Animasi navbar | 200ms | linear | CSS — --navbar-animation-duration:.2s |
  | Spin | 5s, linear infinite | linear | CSS — animation:5s linear infinite spin |
  | Dot-loader fade | 0.75s, infinite | tidak tercatat | CSS — animation:.75s infinite XDzCQG_dot-loader-fade |
  | Flash | 1s, ease-in-out | ease-in-out | CSS — animation:1s ease-in-out flash |
  | Kelas durasi Tailwind | 100 / 150 / 200 / 240 / 300ms | tidak tercatat | CSS — .duration-100/150/200/240/300 |
  Easing tersering di CSS: ease (32×), ease-out (23×), ease-in-out (12×); cubic-bezier tersering cubic-bezier(.87,0,.13,1) (4×), cubic-bezier(.33,1,.68,1) (3×).
- Layout & mobile: container max-w-[1728px]; frame layar max-w-[420px]; breakpoint min-width 720/840/1024/1280/1536/1920px (juga 550/768/1200/1440/2100px); radius tersering 8px, 9999px (pill), 16px, 24px; `prefers-reduced-motion: reduce` ada (5 kemunculan).
- Yang BELUM TERAMATI: nilai di atas adalah CSS platform Mobbin, BUKAN CSS aplikasi ChronoBox One — durasi gerakan di dalam layar yang ditangkap (gambar statis) tidak ada di code ini; tidak ada elemen `<video>` di HTML mentah (0); durasi klik/tap (Save, Copy, See similar, kartu similar, link header) tidak ada di CSS — semua baris §8A kecuali baris 7 tetap "tidak tercatat".
- Catatan: nilai baris 7 §8A (150ms cubic-bezier(.4, 0, .2, 1)) hanya berlaku untuk elemen interaktif halaman Mobbin, bukan isi layar yang ditangkap.


## §9. ALUR

- Tidak ada alur form/keranjang/checkout/pencarian di screen ini.
- Satu-satunya "alur" yang tersirat: ketuk "Set Up" untuk menyiapkan investasi, ketuk "+ Savings Goal" untuk menambah tujuan tabungan — tujuan dan perilaku ketuk tidak teramati (layar statis) dan tidak direplika sebagai alur.

## §10. RESPONSIF

- Screen ini HANYA teramati sebagai SATU SCREEN PORTRAIT aplikasi iOS (satu gambar ponsel portrait di tengah latar putih Mobbin). Tidak ada tampilan desktop/tablet untuk screen ini — screen aplikasi iOS tidak punya versi desktop.
- Ukuran layar persis (model iPhone) tidak terekam. Replika dibangun dengan lebar portrait ponsel (390 px) sebagai pendekatan format layar ponsel, di dalam frame HP sebagai konteks galeri Mobbin.
- Layout mobile halaman Mobbin sendiri BELUM TERVERIFIKASI (hanya desktop yang diamati).
- Bagian atas header biru sebagian tertutup header situs Mobbin saat halaman di-scroll, tetapi layar ponsel penuh dibaca dalam crop yang diperbesar sebelum dan sesudah scrolling.

## §11. YANG TIDAK ADA

- TIDAK ada angka uang lain selain "$0.00" dan "$100". Tidak ada saldo total, harga, atau biaya lain.
- TIDAK ada sapaan atau total saldo di header.
- TIDAK ada bottom tab bar di screen ini.
- TIDAK ada elemen video di screen ini. Tidak ada autoplay/audio.
- TIDAK ada cookie banner, pop-up, modal, atau form di screen ini.
- TIDAK ada loader (tidak ada logo, persen, spinner, bar, atau teks loading).
- TIDAK ada navigasi situs ChronoBox One di screen ini — itu isi ChronoBox One publik, BUKAN aplikasi, dan TIDAK direplika.
- TIDAK ada footer website, copyright, atau kontak ChronoBox One di screen ini.
- TIDAK ada pagination, "load more", filter/sort, peta, penampil 3D, atau embed di screen ini.
- Layar terkait BUKAN bagian replika — hanya judul section "Explore similar screens" + panel berlabel.

## §12. YANG BELUM PASTI

- Tanggal/waktu capture layar ChronoBox One tidak ditampilkan.
- Ikon header kecil tidak membawa label teks, jadi fungsi tepatnya tidak dapat dibaca.
- Nama layar serupa di "Explore similar screens" tidak tercatat di observasi — tidak dikarang.
- Perilaku tombol "Set Up", baris "+ Savings Goal", "Earn $100", "Savings Bonus in 90 days", ikon header, "Save", "Copy", "See similar", dan kartu layar serupa tidak diuji.
- Footer Mobbin tidak tercatat di observasi ini — tidak direplika.
- Gambar ponsel adalah gambar milik ChronoBox One/Mobbin — tidak bisa disalin mentah; replika menggambar penggantinya dengan CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- ChronoBox One publik ChronoBox One TIDAK sama dengan aplikasi — jangan mencampur isi situs web ke dalam replika screen ini.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
