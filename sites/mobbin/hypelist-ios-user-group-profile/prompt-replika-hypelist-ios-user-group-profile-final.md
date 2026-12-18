# PROMPT FINAL — REPLIKA PixelDrift Works (MOBBIN, LAYAR SAJA)

Bangun ulang SATU LAYAR yang ditangkap di Mobbin — layar iOS PixelDrift Works / Group Profile aplikasi PixelDrift Works iOS (https://pixeldriftworks.example) — agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Mobbin cukup layar aja (keputusan Jo 23 Nov 2026): JANGAN bangun aplikasi PixelDrift Works utuh atau homepage publik. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka. Jangan invent konten yang tidak teramati. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — PixelDrift Works (MOBBIN, LAYAR SAJA)

- URL Mobbin: https://pixeldriftworks.example
- Jenis: SATU SCREEN aplikasi iOS — iOS PixelDrift Works / Group Profile (BUKAN halaman publik)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- PENTING: yang direplika adalah SATU LAYAR yang ditangkap di Mobbin — layar iOS PixelDrift Works / Group Profile aplikasi PixelDrift Works iOS — BUKAN halaman publik atau aplikasi PixelDrift Works utuh. Keputusan Jo 23 Nov 2026: Mobbin cukup layar aja.

## §1. IDENTITAS

- Nama produk: PixelDrift Works — aplikasi iOS
- Screen: iOS PixelDrift Works / Group Profile
- URL Mobbin: https://pixeldriftworks.example
- Judul halaman Mobbin: "PixelDrift Works Screen"
- Heading halaman: "PixelDrift Works Screen"
- Breadcrumb Mobbin: "Explore > Mobile > Screens"
- Tag Mobbin: "PixelDrift Works / Group Profile", "Avatar", "Following & Subscribing", "Reporting"
- JENIS: screen aplikasi iOS — iOS PixelDrift Works / Group Profile. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Tanggal observasi: 26 Nov 2026, 18:42–18:43 +03, live browser cloud Environment 1; halaman di-reload dua kali.
- Bahasa screen: Inggris.
- Akses: tidak ada login dan tidak ada paywall; halaman Mobbin dimuat bebas.

## §2. PETA SITUS

- Arsitektur: SATU SCREEN aplikasi iOS yang ditangkap di galeri Mobbin. Yang direplika hanya SATU screen ini, seperti yang ditangkap Mobbin.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Halaman /pricing, /about, /blog, /contact, /careers TIDAK dibuat untuk layar Mobbin — layar yang ditangkap tidak punya halaman-halaman itu.
- Tautan antar-screen di dalam aplikasi tidak teramati karena Mobbin hanya menampilkan satu screen statis.
- Homepage publik PixelDrift Works BUKAN bagian dari replika ini dan TIDAK dibuka saat observasi.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan visual tetap pada satu capture). Tidak ada elemen video, tidak ada audio, tidak ada peta, 3D, atau embed di screen ini. Tidak ada mode gelap/terang yang teramati.
- Konteks galeri Mobbin (bagian dari halaman yang direplika sebagai konteks, BUKAN bagian dari screen aplikasi): header Mobbin, breadcrumb, judul + tombol Save/Copy + deskripsi + tag, tombol "See similar", carousel "Explore similar screens" — lihat §7.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar screen |
| Pink | #F5A8C0 | Banner ilustrasi |
| Hitam | #1A1A1A | Teks utama dan tombol "Follow" |
| Abu-abu muda | #F0F0F0 | Pill statistik dan area tab |
| Cokelat | #8D6E63 | Kartu daftar pertama (pola titik/grid) |
| Cokelat kemerahan gelap | #6D4C41 | Kartu daftar kedua (pola titik/grid) |

## §4. TIPOGRAFI

- Satu keluarga font: sans khas aplikasi iOS (nama font persis tidak tercatat) — pakai sans sistem yang mirip (-apple-system / system-ui).
- Judul/header screen: sans tebal, ukuran sedang, gelap, rata kiri/tengah sesuai layar.
- Label baris/field: sans tebal untuk label, sans reguler untuk nilai.
- Teks sekunder: sans reguler, abu-abu, ukuran lebih kecil.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.
- Radius sudut: frame ponsel membulat; kartu/field membulat; tombol pill membulat penuh.

## §5. LAYOUT UMUM

- Format: SATU SCREEN PORTRAIT layar ponsel iOS (satu gambar ponsel portrait di tengah latar putih Mobbin, frame ponsel membulat).
- Status bar iOS di dalam capture: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, dan baterai kanan atas.
- Latar screen tersusun vertikal dari atas ke bawah dalam satu kolom sesuai urutan §6.
- Tidak ada header website, footer website, atau menu navigasi web di dalam screen aplikasi — ini screen aplikasi.

## §6. URUTAN SECTION PER SCREEN (atas ke bawah)

1. Status bar: "9:41", ikon sinyal, Wi-Fi, baterai
2. Header/banner: banner ilustrasi pink dengan artwork anime dan logo "TETRIS", tombol kembali lingkaran "<" di kiri atas, ikon share di kanan atas
3. Profil: avatar anime bulat (karakter anime berambut pirang) menutupi bagian bawah banner; "crumbs"; "@pixeldriftworks.gurl"
4. Baris statistik dalam pill abu-abu muda: "1 following", "0 followers", tombol hitam "Follow"
5. Dua tab: "Hypelists" (aktif) dan "Saved"
6. Kartu daftar pertama (cokelat, pola titik/grid): "1 item", "♡animation movies✖", ikon bintang dengan "0"
7. Kartu daftar kedua (cokelat kemerahan gelap, pola titik sama, terpotong di tepi bawah frame ponsel)
8. Bar home-indicator iOS di tengah bawah

## §7. PER SECTION

- Status bar: "9:41", dengan ikon sinyal, Wi-Fi, dan baterai.
- Header/banner: banner ilustrasi pink dengan artwork bergaya anime dan logo "TETRIS", plus cetakan kecil termasuk "@©ELORG"; tombol kembali lingkaran "<" di kiri atas dan ikon share di kanan atas, menutupi banner. Artwork asli diganti panel berlabel (gambar berhak cipta) — lihat laporan beda.
- Profil: avatar anime bulat (karakter anime berambut pirang) yang menutupi bagian bawah banner; nama tampilan "crumbs"; handle "@pixeldriftworks.gurl". Avatar asli diganti panel lingkaran berlabel.
- Baris statistik dalam pill abu-abu muda: "1 following", "0 followers", dan tombol hitam "Follow".
- Dua tab: "Hypelists" (aktif) dan "Saved".
- Kartu daftar pertama (cokelat, pola titik/grid): avatar plus "crumbs" di kiri atas, menu "..." di kanan atas, "1 item" dan "♡animation movies✖" di kiri bawah, ikon bintang dengan "0" di bawahnya di kanan bawah.
- Kartu daftar kedua (cokelat kemerahan gelap, pola titik sama, terpotong di tepi bawah frame ponsel): avatar plus "crumbs" di kiri atas dan "..." di kanan atas; judul/isinya tidak terlihat.
- Bawah: tidak ada teks sapaan, bottom tab bar, dan bar navigasi lain yang terlihat di layar yang ditangkap — kartu kedua terpotong tepi bawah frame ponsel. Pill overlay Mobbin, "See similar", berada di bagian bawah gambar ponsel; itu UI milik Mobbin, bukan bagian dari layar aplikasi yang ditangkap.
- Harga/uang: TIDAK ADA. Tidak ada angka, saldo, harga, atau simbol mata uang yang muncul di mana pun di layar yang ditangkap. Satu-satunya angka adalah hitungan: "1" following, "0" follower, "1 item", dan "0" di bawah ikon bintang.
- Header Mobbin (konteks galeri — BUKAN bagian screen aplikasi): "MCP", "Customers", "Pricing", "Log in", "Join for free" — mengikuti chrome halaman Mobbin yang teramati di layar Google Pay pada batch 48.
- Breadcrumb, judul, tombol, dan tag Mobbin (di sekitar gambar): breadcrumb "Explore > Mobile > Screens"; heading "PixelDrift Works Screen"; kontrol "Save" dan "Copy"; tag "PixelDrift Works / Group Profile", "Avatar", "Following & Subscribing", "Reporting".
- "Explore similar screens": Medium, Beli, Pinterest, Weverse, Insight Timer, Mimo, Fable, Depop, Duolingo, AllTrails, Kakao T, Reddit, Cosmos, Glassdoor, Alan, Wish, komoot, TikTok.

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
| 5 | Ketuk tombol "Follow" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 6 | Ketuk tab "Hypelists" / "Saved", kartu daftar, tombol kembali/share, menu "...", ikon bintang/hati | Klik | Elemen tidak diklik/diuji | tidak tercatat | B |
| 7 | Efek hover | Hover | Efek hover tidak terverifikasi | 150ms cubic-bezier(.4, 0, .2, 1) (transition umum .transition, default CSS Mobbin) | B |
| 8 | Layout mobile halaman Mobbin | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 9 | Loader / preloader | Page load | TIDAK ADA loader atau preloader yang terlihat | tidak tercatat | X |
| 10 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat; layar yang ditangkap adalah gambar statis | tidak tercatat | X |
| 11 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 12 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 13 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 14 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 15 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 16 | Carousel | Page load | TIDAK ADA gerakan carousel yang teramati di layar yang ditangkap | tidak tercatat | X |
| 17 | Animasi masuk kartu dan angka | Page load | Elemen tampil sebagai keadaan akhir statis; TIDAK ADA animasi masuk yang teramati | tidak tercatat | X |
| 18 | Autoplay | Page load | TIDAK ADA autoplay yang teramati | tidak tercatat | X |

Documented: 0 movement(s). Not observed: 18 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pixeldriftworks.example — dicek terminal 27 Nov 2026, homepage 488,823 byte, CSS 5 file, total 216.117 karakter (1-2i0gi7nzr2x.css 384; 36k929q_swb_o.css 203.458; 3ha5wu7u0g784.css 10.059; 3n4sswq-arvg8.css 144; 3ohl-pjhox78t.css 2.072). Tidak ada blok `<style>` inline. Catatan: kelima file CSS sama untuk semua halaman Mobbin (stylesheet platform/aplikasi Mobbin, bukan CSS aplikasi yang layarnya ditangkap).
- Font: saans (var(--font-saans), sans-serif; --default-font-family). File woff2: MSaansVF-s.p.1d4j_3v8rgz85.woff2.
- Warna token: #fff, #f0f0f0, #111, #141414, #000, #f4f4f4, #e0e0e0.
- Prompt box / elemen utama: H1 halaman Mobbin `<h1 class="text-feature-bold ...">` font-size 20px, weight 600, line-height 26px; container max-w-[1728px]; frame layar max-w-[420px]; tidak ada form/prompt box di halaman.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Transisi umum elemen interaktif (.transition) | 150ms | cubic-bezier(.4, 0, .2, 1) | CSS Mobbin, --default-transition-duration:.15s, --default-transition-timing-function |
  | Enter/exit | 100ms | ease-out | CSS, animation enter/exit var(--tw-in-duration,.1s) |
  | Slide-down / slide-up | 300ms | cubic-bezier(.87,0,.13,1) | CSS |
  | Fade-out | 300ms | ease-out | CSS |
  | Spinner | 800ms linear infinite | linear | CSS, --spinner-animation-duration:.8s |
  | Shimmer | 2,5s ease-in-out infinite | ease-in-out | CSS, animation shimmer var(--animation-duration,2.5s) |
  | Pulse | 1,5s ease-in-out infinite | ease-in-out | CSS |
  | Animasi navbar | 200ms | linear | CSS, --navbar-animation-duration:.2s |
- Layout & mobile: breakpoint min-width 720/840/1024/1280/1536/1920px; radius tersering 8px, 9999px (pill), 16px, 24px; font-size tersering 14px, 16px; `prefers-reduced-motion: reduce` ada (5 kemunculan).
- Yang BELUM TERAMATI: layar yang ditangkap adalah gambar statis — tidak ada gerakan di dalam layar yang bisa diukur dari CSS (CSS yang terambil adalah stylesheet halaman/aplikasi Mobbin, bukan aplikasi yang layarnya ditangkap); durasi klik "Save"/"Copy"/"See similar", ketuk elemen layar, dan animasi masuk kartu/angka tidak ada di code; nilai transisi umum di atas hanya berlaku untuk elemen interaktif halaman Mobbin (mis. tombol Save/Copy), bukan untuk isi layar yang ditangkap.

## §9. ALUR

- Tidak ada alur form/keranjang/checkout/pencarian di screen ini.
- Satu-satunya "alur" yang tersirat: ketuk elemen-elemen yang tercatat di §7 — tujuan dan perilaku ketuk tidak teramati (layar statis) dan tidak direplika sebagai alur.

## §10. RESPONSIF

- Screen ini HANYA teramati sebagai SATU SCREEN PORTRAIT aplikasi iOS (satu gambar ponsel portrait di tengah latar putih Mobbin). Tidak ada tampilan desktop/tablet untuk screen ini — screen aplikasi iOS tidak punya versi desktop.
- Ukuran layar persis (model iPhone) tidak terekam. Replika dibangun dengan lebar portrait ponsel (390 px) sebagai pendekatan format layar ponsel, di dalam frame HP sebagai konteks galeri Mobbin.
- Layout mobile halaman Mobbin sendiri BELUM TERVERIFIKASI (hanya desktop yang diamati).

## §11. YANG TIDAK ADA

- TIDAK ada elemen video di screen ini. Tidak ada autoplay/audio.
- TIDAK ada cookie banner, pop-up, modal, atau form di screen ini (kecuali yang tercatat di §7).
- TIDAK ada loader (tidak ada logo, persen, spinner, bar, atau teks loading).
- TIDAK ada navigasi situs PixelDrift Works di screen ini — itu isi homepage publik, BUKAN aplikasi, dan TIDAK direplika.
- TIDAK ada footer website, copyright, atau kontak PixelDrift Works di screen ini.
- TIDAK ada pagination, "load more", peta, penampil 3D, atau embed di screen ini.
- Layar terkait di "Explore similar screens" BUKAN bagian replika — hanya kartu konteks sederhana di galeri.

## §12. YANG BELUM PASTI

- Cetakan kecil banner (termasuk teks artwork "TETRIS" dan baris Jepang/kredit) tidak dapat dibaca penuh pada resolusi yang tersedia — replika menampilkan logo "TETRIS" dan cetakan "@©ELORG" saja, tanpa mengarang teks kecil lainnya.
- Judul kartu daftar kedua terpotong dan tidak terbaca — replika menampilkan kartu kedua terpotong apa adanya.
- Nama aplikasi di layar itu sendiri tidak ditampilkan sebagai wordmark di dalam gambar yang ditangkap; "PixelDrift Works" berasal dari judul halaman dan tag Mobbin.
- Perilaku tombol "Follow", tab "Hypelists"/"Saved", kartu daftar, tombol kembali dan share, menu "...", ikon bintang/hati, tombol Mobbin "Save"/"Copy", "See similar", dan tautan layar serupa tidak diuji.
- Footer Mobbin tidak tercatat di observasi ini — tidak direplika.
- Gambar ponsel adalah gambar milik PixelDrift Works/Mobbin — tidak bisa disalin mentah; replika menggambar penggantinya dengan CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Homepage publik PixelDrift Works TIDAK sama dengan aplikasi — jangan mencampur isi situs web ke dalam replika screen ini.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
