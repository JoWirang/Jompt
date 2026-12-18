# PROMPT FINAL — REPLIKA SynthDrive Nine (MOBBIN, LAYAR SAJA)

Bangun ulang SATU LAYAR yang ditangkap di Mobbin — layar iOS Select aplikasi SynthDrive Nine iOS (https://synthdrivenine.example) — agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Mobbin cukup layar aja (keputusan Jo 23 Nov 2026): JANGAN bangun aplikasi SynthDrive Nine utuh atau homepage publik. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka. Jangan invent konten yang tidak teramati. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — SynthDrive Nine (MOBBIN, LAYAR SAJA)

- URL Mobbin: https://synthdrivenine.example
- Jenis: SATU SCREEN aplikasi iOS — iOS Select (BUKAN halaman publik)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- PENTING: yang direplika adalah SATU LAYAR yang ditangkap di Mobbin — layar iOS Select aplikasi SynthDrive Nine iOS — BUKAN halaman publik atau aplikasi SynthDrive Nine utuh. Keputusan Jo 23 Nov 2026: Mobbin cukup layar aja.

## §1. IDENTITAS

- Nama produk: SynthDrive Nine — aplikasi iOS
- Screen: iOS Select
- URL Mobbin: https://synthdrivenine.example
- Judul halaman Mobbin: "SynthDrive Nine iOS Screen | Mobbin"
- Heading halaman: "SynthDrive Nine Screen"
- Deskripsi: "Select screen — “Link Your Seller Accounts”."
- Breadcrumb Mobbin: "Explore > Mobile > Screens"
- Tag Mobbin: "Select", "Checkbox", "Starting & Completing"
- JENIS: screen aplikasi iOS — iOS Select. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Tanggal observasi: 26 Nov 2026, 18:29–18:30 +03, live browser cloud Environment 1; halaman di-reload dua kali.
- Bahasa screen: Inggris.
- Akses: tidak ada login dan tidak ada paywall; halaman Mobbin dimuat bebas.

## §2. PETA SITUS

- Arsitektur: SATU SCREEN aplikasi iOS yang ditangkap di galeri Mobbin. Yang direplika hanya SATU screen ini, seperti yang ditangkap Mobbin.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Halaman /pricing, /about, /blog, /contact, /careers TIDAK dibuat untuk layar Mobbin — layar yang ditangkap tidak punya halaman-halaman itu.
- Tautan antar-screen di dalam aplikasi tidak teramati karena Mobbin hanya menampilkan satu screen statis.
- Homepage publik SynthDrive Nine BUKAN bagian dari replika ini dan TIDAK dibuka saat observasi.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan visual tetap pada satu capture). Tidak ada elemen video, tidak ada audio, tidak ada peta, 3D, atau embed di screen ini. Tidak ada mode gelap/terang yang teramati.
- Konteks galeri Mobbin (bagian dari halaman yang direplika sebagai konteks, BUKAN bagian dari screen aplikasi): header Mobbin, breadcrumb, judul + tombol Save/Copy + deskripsi + tag, tombol "See similar", carousel "Explore similar screens" — lihat §7.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam/arang gelap | #1C1C1C | Area header dan status bar |
| Abu-abu sedang | #8A8A8A | Badan kosong layar |
| Abu-abu muda | #BFBFBF | Bottom sheet |
| Putih | #FFFFFF | Teks dan ikon |
| Abu-abu tombol | #9E9E9E | Tombol "Next" (tampak redup) |

## §4. TIPOGRAFI

- Satu keluarga font: sans khas aplikasi iOS (nama font persis tidak tercatat) — pakai sans sistem yang mirip (-apple-system / system-ui).
- "alias_": sans tebal, ukuran sedang, putih, rata kiri.
- "90 PTS": sans medium, ukuran kecil, putih.
- "Link Your Seller Accounts": sans tebal, ukuran sedang, putih.
- "GOAT" / "I'm a new seller": sans reguler, putih.
- "Next": sans semibold, putih, di atas abu-abu.
- "Not Now": sans reguler, putih.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.
- Radius sudut: frame ponsel membulat; bottom sheet sudut atas membulat; tombol pill membulat penuh.

## §5. LAYOUT UMUM

- Format: SATU SCREEN PORTRAIT layar ponsel iOS (satu gambar ponsel portrait di tengah latar putih Mobbin, frame ponsel membulat).
- Status bar iOS di dalam capture: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, dan baterai kanan atas — di atas latar gelap.
- Layout: status bar di atas, satu baris header, area badan kosong yang besar, dan bottom sheet yang menempati bagian bawah.
- Tidak ada header website, footer website, atau menu navigasi web di dalam screen aplikasi — ini screen aplikasi.

## §6. URUTAN SECTION PER SCREEN (atas ke bawah)

1. Status bar: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, baterai kanan atas
2. Header: "alias_" di kiri; "90 PTS" dan ikon QR-code di kanan
3. Badan: area kosong abu-abu sedang yang besar dan polos tanpa sapaan, kartu, daftar, gambar, atau teks yang terlihat
4. Bottom sheet (sudut atas membulat, abu-abu lebih muda): judul "Link Your Seller Accounts"
5. Deskripsi pendek: meminta pengguna memilih platform penjualan tempat mereka sudah punya akun, agar listing dan aktivitas penjual dapat dipindahkan ke SynthDrive Nine
6. Baris checkbox 1: kotak tidak dicentang, "GOAT"
7. Baris checkbox 2: kotak dicentang, "I'm a new seller"
8. Tombol: "Next" (abu-abu, tampak redup)
9. Tautan di bawahnya: "Not Now"
10. Tidak ada bottom tab bar di layar ini; sheet berakhir di tepi bawah ponsel yang membulat

## §7. PER SECTION

- Status bar: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, dan baterai kanan atas.
- Header: "alias_" di kiri; "90 PTS" dan ikon QR-code di kanan. "90 PTS" adalah label poin, bukan uang.
- Badan: area kosong abu-abu sedang yang besar dan polos tanpa sapaan, kartu, daftar, gambar, atau teks yang terlihat. Area ini direplika kosong apa adanya — tidak jelas apakah itu area kosong yang disengaja atau gambar/placeholder yang tidak termuat (lihat §12).
- Bottom sheet (sudut atas membulat, abu-abu lebih muda): judul "Link Your Seller Accounts".
- Deskripsi pendek di sheet hanya tercatat sebagai ringkasan observasi (meminta pengguna memilih platform penjualan tempat mereka sudah punya akun, agar listing dan aktivitas penjual dapat dipindahkan ke SynthDrive Nine), bukan verbatim — replika menampilkan ringkasan itu sebagai teks penjelas dengan catatan.
- Baris checkbox 1: kotak tidak dicentang, "GOAT".
- Baris checkbox 2: kotak dicentang, "I'm a new seller".
- Tombol: "Next" (abu-abu, tampak redup) — ketukan tidak diuji.
- Tautan di bawahnya: "Not Now" — ketukan tidak diuji.
- Tidak ada bottom tab bar yang terlihat di layar ini; sheet berakhir di tepi bawah ponsel yang membulat. Tidak ada sapaan, kartu saldo, atau daftar lain yang terlihat. Home indicator ponsel tidak terbaca jelas.
- Harga/uang: TIDAK ADA angka, saldo, atau harga dalam mata uang apa pun yang terlihat di layar. Satu-satunya angka yang ditampilkan adalah "90 PTS", yang merupakan label poin, bukan uang.
- Header Mobbin (konteks galeri — BUKAN bagian screen aplikasi): "MCP", "Customers", "Pricing", "Log in", "Join for free" — mengikuti chrome halaman Mobbin yang teramati di layar Google Pay pada batch 48.
- Breadcrumb, judul, dan tag Mobbin (di sekitar gambar): breadcrumb "Explore" / "Mobile" / "Screens", dengan logo "SynthDrive Nine"; heading "SynthDrive Nine Screen"; tag "Select", "Checkbox", "Starting & Completing". Deskripsi gambar yang diberikan Mobbin: "SynthDrive Nine Screen containing Checkbox UI element". Tidak ada caption atau deskripsi lebih panjang tentang layar ini yang ditampilkan.
- "Explore similar screens": nama layar serupa tidak tercatat di observasi — replika hanya judul section + panel berlabel, tanpa nama karangan.

## §8. KOMPONEN & INTERAKSI

- Semua komponen di screen ini adalah komponen statis di dalam gambar yang ditangkap; ketukan tidak diuji.
- Status bar dan home indicator: elemen statis sistem iOS.
- State komponen: state kosong (no data), loading, error, hover, dan disabled TIDAK teramati di screen ini. State teramati: layar statis seperti yang ditangkap.
- Tidak ada form, keranjang, atau checkout di screen ini (kecuali yang tercatat di §7).
- Konteks Mobbin: tautan "Save" / "Copy", tombol "See similar", dan kartu "Explore similar screens" ada di halaman galeri; tidak ada yang diklik/diuji.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Klik "See similar" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 2 | Klik "Save" / "Copy" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 3 | Klik kartu "Explore similar screens" | Klik | Kartu tidak diklik/diuji | tidak tercatat | B |
| 4 | Klik link header Mobbin ("MCP", "Customers", "Pricing", "Log in", "Join for free") | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 5 | Tombol "Next" dan tautan "Not Now" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 6 | Checkbox "GOAT" / "I'm a new seller" dan ikon QR | Klik | Layar adalah gambar statis; ketukan tidak diuji | tidak tercatat | B |
| 7 | Efek hover | Hover | Efek hover tidak terverifikasi | 150ms cubic-bezier(.4, 0, .2, 1) (transisi umum .transition, default CSS Mobbin) | B |
| 8 | Layout mobile halaman Mobbin | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 9 | Loader / preloader | Page load | TIDAK ADA loader atau preloader yang terlihat | tidak tercatat | X |
| 10 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat; layar yang ditangkap adalah gambar statis | tidak tercatat | X |
| 11 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 12 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 13 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 14 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 15 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 16 | Carousel | Page load | TIDAK ADA gerakan carousel yang teramati di layar yang ditangkap | tidak tercatat | X |
| 17 | Animasi masuk bottom sheet | Page load | Elemen tampil sebagai keadaan akhir statis; TIDAK ADA animasi masuk yang teramati | tidak tercatat | X |
| 18 | Autoplay | Page load | TIDAK ADA autoplay yang teramati | tidak tercatat | X |

Documented: 0 movement(s). Not observed: 18 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://synthdrivenine.example — dicek terminal 27 Nov 2026, homepage 451.081 byte, CSS 5 file, total 216.117 karakter (36k929q_swb_o.css 203.458; 3ha5wu7u0g784.css 10.059; 3ohl-pjhox78t.css 2.072; 1-2i0gi7nzr2x.css 384; 3n4sswq-arvg8.css 144).
- CATATAN MOBBIN: kelima file CSS ini adalah stylesheet platform Mobbin, BUKAN CSS aplikasi SynthDrive Nine. Nilai di bawah hanya berlaku untuk elemen interaktif halaman Mobbin (mis. tombol Save/Copy), bukan isi layar yang ditangkap (gambar statis).
- Font: saans (var(--font-saans), sans-serif). File woff2: MSaansVF-s.p.1d4j_3v8rgz85.woff2.
- Warna token: token HSL skala neutral; hex tersering di CSS: #f0f0f0 (4×), #141414 (4×), #f4f4f4 (3×), #e0e0e0 (2×), #ededed (2×), #717171 (2×), #747474 (2×), #212121 (2×). --background-primary / --text-primary / --border-primary memakai var(--neutral-0) / var(--neutral-100); neutral-0 = 0 0% 100% (putih).
- Prompt box / elemen utama: tidak ada prompt box. H1 halaman Mobbin `<h1 class="text-feature-bold text-text-primary min-w-0 shrink truncate">` (.text-feature-bold: font-size 20px, weight 600, line-height 26px). 0 elemen `<video>` di HTML mentah (konsisten dengan observasi). Tidak ada inline style transition di HTML.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi umum (.transition) | 150ms | cubic-bezier(.4, 0, .2, 1) | CSS: --default-transition-duration:.15s; --default-transition-timing-function:cubic-bezier(.4, 0, .2, 1) |
  | Enter / exit | 100ms | ease-out | CSS: animation:enter var(--tw-in-duration,.1s) var(--tw-in-easing,ease-out) |
  | Slide-down / slide-up | 300ms | cubic-bezier(.87,0,.13,1) | CSS: animation:.3s cubic-bezier(.87,0,.13,1) RkL0Vq_slide-down/up |
  | Fade-out | 300ms | ease-out | CSS: animation:.3s ease-out fade-out |
  | Animasi navbar | 200ms | linear | CSS: --navbar-animation-duration:.2s |
  | Spinner (leaf-fade) | 800ms | linear infinite | CSS: --spinner-animation-duration:.8s |
  | Spinner (spin) | 5s | linear infinite | CSS: animation:5s linear infinite spin |
  | Shimmer | 2,5s | ease-in-out infinite | CSS: animation:shimmer var(--animation-duration,2.5s) ease-in-out infinite |
  | Pulse | 1,5s | ease-in-out infinite | CSS: animation:1.5s ease-in-out infinite pulse |
  | Flash | 1s | ease-in-out | CSS: animation:1s ease-in-out flash |
  | Dot loader | 0,75s | infinite | CSS: animation:.75s infinite XDzCQG_dot-loader-fade |
  | Simpan (mobile/web saved) | 1,5s | tidak tercatat | CSS: animation:1.5s KdfZYq_mobile_saved / web_saved |
  | Kelas durasi | 100 / 150 / 200 / 240 / 300ms | — | CSS: .duration-100/.duration-150/.duration-200/.duration-240/.duration-300 |
- Layout & mobile: container halaman max-w-[1728px]; frame layar ponsel max-w-[420px]; breakpoint min-width 720 / 840 / 1024 / 1280 / 1536 / 1920px; radius tersering 8px (5×), 9999px pill (5×), 16px (4×), 24px (4×); prefers-reduced-motion: reduce ada (5 aturan). H1 halaman Mobbin 20px/600/26px (bukan H1 layar yang ditangkap).
- Yang BELUM TERAMATI: durasi klik/tap tombol Mobbin (Save/Copy/See similar) dan kartu "Explore similar screens" — tidak diuji dan tidak ada durasinya di CSS (navigasi, bukan animasi); semua gerakan di dalam layar yang ditangkap (gambar statis) tetap tidak tercatat; durasi animasi aplikasi SynthDrive Nine yang asli tidak ada di CSS platform Mobbin ini.

## §9. ALUR

- Tidak ada alur form/keranjang/checkout/pencarian di screen ini.
- Satu-satunya "alur" yang tersirat: centang platform penjualan ("GOAT" atau "I'm a new seller") → ketuk "Next" untuk melanjutkan, atau ketuk "Not Now" untuk melewati — tujuan dan perilaku ketuk tidak teramati (layar statis) dan tidak direplika sebagai alur.

## §10. RESPONSIF

- Screen ini HANYA teramati sebagai SATU SCREEN PORTRAIT aplikasi iOS (satu gambar ponsel portrait di tengah latar putih Mobbin). Tidak ada tampilan desktop/tablet untuk screen ini — screen aplikasi iOS tidak punya versi desktop.
- Ukuran layar persis (model iPhone) tidak terekam. Replika dibangun dengan lebar portrait ponsel (390 px) sebagai pendekatan format layar ponsel, di dalam frame HP sebagai konteks galeri Mobbin.
- Layout mobile halaman Mobbin sendiri BELUM TERVERIFIKASI (hanya desktop yang diamati).

## §11. YANG TIDAK ADA

- TIDAK ada elemen video di screen ini. Tidak ada autoplay/audio.
- TIDAK ada cookie banner, pop-up, modal, atau form di screen ini (kecuali yang tercatat di §7).
- TIDAK ada loader (tidak ada logo, persen, spinner, bar, atau teks loading).
- TIDAK ada navigasi situs SynthDrive Nine di screen ini — itu isi homepage publik, BUKAN aplikasi, dan TIDAK direplika.
- TIDAK ada footer website, copyright, atau kontak SynthDrive Nine di screen ini.
- TIDAK ada pagination, "load more", peta, penampil 3D, atau embed di screen ini.
- Layar terkait di "Explore similar screens" BUKAN bagian replika — hanya kartu konteks sederhana di galeri. 

## §12. YANG BELUM PASTI

- Area badan abu-abu besar di atas sheet tidak menunjukkan konten yang dapat dibaca — tidak dapat diverifikasi apakah itu area kosong yang disengaja atau gambar/placeholder yang tidak termuat; replika menampilkannya kosong apa adanya.
- Deskripsi pendek di bottom sheet hanya tercatat sebagai ringkasan observasi, bukan verbatim.
- Home indicator ponsel tidak terbaca jelas di layar yang ditangkap.
- Perilaku tombol "Next", tautan "Not Now", checkbox "GOAT" / "I'm a new seller", ikon QR, "Save", "Copy", "See similar", dan kartu layar serupa tidak diuji.
- Footer Mobbin tidak tercatat di observasi ini — tidak direplika.
- Gambar ponsel adalah gambar milik SynthDrive Nine/Mobbin — tidak bisa disalin mentah; replika menggambar penggantinya dengan CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Homepage publik SynthDrive Nine TIDAK sama dengan aplikasi — jangan mencampur isi situs web ke dalam replika screen ini.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
