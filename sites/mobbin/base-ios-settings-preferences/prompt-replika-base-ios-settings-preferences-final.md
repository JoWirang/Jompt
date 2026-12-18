# PROMPT FINAL — REPLIKA SynthDrive Works (MOBBIN, LAYAR SAJA)

Bangun ulang SATU LAYAR yang ditangkap di Mobbin — layar iOS Settings & SynthDrive Works aplikasi Base iOS (https://synthdriveworks.example) — agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Mobbin cukup layar aja (keputusan Jo 23 Nov 2026): JANGAN bangun aplikasi Base utuh atau homepage publik. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka. Jangan invent konten yang tidak teramati. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — SynthDrive Works (MOBBIN, LAYAR SAJA)

- URL Mobbin: https://synthdriveworks.example
- Jenis: SATU SCREEN aplikasi iOS — iOS Settings & SynthDrive Works (BUKAN halaman publik)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- PENTING: yang direplika adalah SATU LAYAR yang ditangkap di Mobbin — layar iOS Settings & SynthDrive Works aplikasi Base iOS — BUKAN halaman publik atau aplikasi Base utuh. Keputusan Jo 23 Nov 2026: Mobbin cukup layar aja.

## §1. IDENTITAS

- Nama produk: Base — aplikasi iOS
- Screen: iOS Settings & SynthDrive Works
- URL Mobbin: https://synthdriveworks.example
- Judul halaman Mobbin: "SynthDrive Works Screen"
- Heading halaman: "SynthDrive Works Screen"
- Breadcrumb Mobbin: "Explore > Mobile > Screens"
- Tag Mobbin: "Settings & SynthDrive Works", "Progress", "Edit", "Text Field", "Progress Indicator", "Editing Profile"
- JENIS: screen aplikasi iOS — iOS Settings & SynthDrive Works. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Alt text gambar: "SynthDrive Works Screen containing Text Field & Progress Indicator UI elements"
- Tanggal observasi: 26 Nov 2026, 18:42–18:43 +03, live browser cloud Environment 1; halaman di-reload dua kali.
- Bahasa screen: Inggris.
- Akses: tidak ada login dan tidak ada paywall; halaman Mobbin dimuat bebas.

## §2. PETA SITUS

- Arsitektur: SATU SCREEN aplikasi iOS yang ditangkap di galeri Mobbin. Yang direplika hanya SATU screen ini, seperti yang ditangkap Mobbin.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Halaman /pricing, /about, /blog, /contact, /careers TIDAK dibuat untuk layar Mobbin — layar yang ditangkap tidak punya halaman-halaman itu.
- Tautan antar-screen di dalam aplikasi tidak teramati karena Mobbin hanya menampilkan satu screen statis.
- Homepage publik Base BUKAN bagian dari replika ini dan TIDAK dibuka saat observasi.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan visual tetap pada satu capture). Tidak ada elemen video, tidak ada audio, tidak ada peta, 3D, atau embed di screen ini. Tidak ada mode gelap/terang yang teramati.
- Konteks galeri Mobbin (bagian dari halaman yang direplika sebagai konteks, BUKAN bagian dari screen aplikasi): header Mobbin, breadcrumb, judul + tombol Save/Copy + deskripsi + tag, tombol "See similar", carousel "Explore similar screens" — lihat §7.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Sheet dan latar halaman |
| Abu-abu | #8A8A8A | Latar yang diredupkan di belakang sheet |
| Hitam | #1A1A1A | Teks utama |
| Abu-abu muda | #F0F0F0 | Field teks |
| Pink | #F5A8C0 | Avatar pixelated |
| Cyan | #7FE3E3 | Pola pixel avatar |
| Biru terang | #1E90FF | Tombol "Save" |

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
2. Layar latar yang diredupkan: chevron kembali "<" di kiri, "..." di kanan, avatar lingkaran pixelated pink/cyan di kiri atas, label/tombol "Edit Profile" sebagian terlihat di kanan atas
3. Sheet/modal putih: heading "Edit profile", tutup "X"
4. Avatar lingkaran pink dengan pola pixel cyan dan badge pensil/edit hitam
5. Field "Username" — "!2853171"
6. Field "Display name" — "alexsmithmobbin"
7. Field "Bio" — "Excited to trade!", indikator progres lingkaran kecil di kanan baris label
8. Tombol "Save" (biru terang, selebar layar)
9. Bar home-indicator iOS di tengah bawah

## §7. PER SECTION

- Status bar: "9:41", dengan ikon sinyal, Wi-Fi, dan baterai.
- Layar latar yang diredupkan di belakang sheet: chevron kembali "<" di kiri, "..." di kanan, avatar lingkaran pixelated pink/cyan di kiri atas, dan label/tombol "Edit Profile" yang sebagian terlihat di kanan atas. Layar latar tertutup sheet — detail lengkapnya tidak terbaca.
- Sheet/modal putih: heading "Edit profile", tutup "X".
- Avatar lingkaran pink dengan pola pixel cyan dan badge pensil/edit hitam.
- Field "Username" — "!2853171".
- Field "Display name" — "alexsmithmobbin".
- Field "Bio" — "Excited to trade!", dengan indikator progres lingkaran kecil di kanan baris label.
- Tombol: "Save" (biru terang, selebar layar).
- Bawah: tidak ada sapaan, kartu, daftar, atau bottom tab bar yang terlihat; sheet menutupi sebagian besar layar di bawahnya, dan tidak ada tab bar yang terlihat di bawahnya.
- Harga/uang: TIDAK ADA. Tidak ada angka, saldo, atau harga yang terlihat di layar yang ditangkap.
- Header Mobbin (konteks galeri — BUKAN bagian screen aplikasi): "MCP", "Customers", "Pricing", "Log in", "Join for free" — mengikuti chrome halaman Mobbin yang teramati di layar Google Pay pada batch 48.
- Breadcrumb, judul, tombol, dan tag Mobbin (di sekitar gambar): breadcrumb "Explore > Mobile > Screens"; heading "SynthDrive Works Screen"; kontrol "Save" dan "Copy"; tag "Settings & SynthDrive Works", "Progress", "Edit", "Text Field", "Progress Indicator", "Editing Profile".
- "Explore similar screens": Nama layar serupa tidak tercatat di observasi batch ini — hanya judul section + panel berlabel..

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
| 5 | Ketuk tombol "Save", tutup "X", atau isi field "Username" / "Display name" / "Bio" | Klik | Elemen tidak diklik/diisi/diuji | tidak tercatat | B |
| 6 | Ketuk label/tombol "Edit Profile" di layar latar | Klik | Elemen tidak diklik/diuji | tidak tercatat | B |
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
- Sumber: https://synthdriveworks.example — dicek terminal 27 Nov 2026, homepage 532,461 byte, CSS 5 file, total 216.117 karakter (1-2i0gi7nzr2x.css 384; 36k929q_swb_o.css 203.458; 3ha5wu7u0g784.css 10.059; 3n4sswq-arvg8.css 144; 3ohl-pjhox78t.css 2.072). Tidak ada blok `<style>` inline. Catatan: kelima file CSS sama untuk semua halaman Mobbin (stylesheet platform/aplikasi Mobbin, bukan CSS aplikasi yang layarnya ditangkap).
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
- TIDAK ada navigasi situs Base di screen ini — itu isi homepage publik, BUKAN aplikasi, dan TIDAK direplika.
- TIDAK ada footer website, copyright, atau kontak Base di screen ini.
- TIDAK ada pagination, "load more", peta, penampil 3D, atau embed di screen ini.
- Layar terkait di "Explore similar screens" BUKAN bagian replika — hanya kartu konteks sederhana di galeri.

## §12. YANG BELUM PASTI

- Layar profil di bawah sheet "Edit profile" yang diredupkan tertutup — label lengkap, detail avatar, dan konten/tab bar bawahnya tidak terbaca; replika menampilkan layar latar diredupkan apa adanya.
- Karakter pertama username, ditampilkan sebagai "!2853171", yang tampak seperti "!" tetapi bisa jadi tanda serupa — replika menampilkan apa adanya tanpa "memperbaiki".
- Nilai tepat yang ditampilkan indikator progres lingkaran kecil di samping "Bio" tidak terbaca — replika menampilkan indikator tanpa nilai karangan.
- Perilaku tombol "Save", tutup "X", field, tombol Mobbin "Save"/"Copy", "See similar", dan kartu layar serupa tidak diuji.
- Footer Mobbin tidak tercatat di observasi ini — tidak direplika.
- Gambar ponsel adalah gambar milik Base/Mobbin — tidak bisa disalin mentah; replika menggambar penggantinya dengan CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Homepage publik Base TIDAK sama dengan aplikasi — jangan mencampur isi situs web ke dalam replika screen ini.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
