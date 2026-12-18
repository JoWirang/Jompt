# PROMPT FINAL — REPLIKA NightRun Works (MOBBIN, LAYAR SAJA)

Bangun ulang SATU LAYAR yang ditangkap di Mobbin — layar iOS Settings & NightRun Works aplikasi NightRun Works iOS (https://nightrunworks.example) — agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Mobbin cukup layar aja (keputusan Jo 23 Nov 2026): JANGAN bangun aplikasi NightRun Works utuh atau homepage publik. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka. Jangan invent konten yang tidak teramati. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — NightRun Works (MOBBIN, LAYAR SAJA)

- URL Mobbin: https://nightrunworks.example
- Jenis: SATU SCREEN aplikasi iOS — iOS Settings & NightRun Works (BUKAN halaman publik)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- PENTING: yang direplika adalah SATU LAYAR yang ditangkap di Mobbin — layar iOS Settings & NightRun Works aplikasi NightRun Works iOS — BUKAN halaman publik atau aplikasi NightRun Works utuh. Keputusan Jo 23 Nov 2026: Mobbin cukup layar aja.

## §1. IDENTITAS

- Nama produk: NightRun Works — aplikasi iOS
- Screen: iOS Settings & NightRun Works
- URL Mobbin: https://nightrunworks.example
- Judul halaman Mobbin: "NightRun Works Screen"
- Heading halaman: "NightRun Works Screen"
- Breadcrumb Mobbin: "Explore > Mobile > Screens"
- Tag Mobbin: "Settings & NightRun Works", "Adding & Creating", "Editing & Updating", "Uploading & Downloading"
- JENIS: screen aplikasi iOS — iOS Settings & NightRun Works. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Tanggal observasi: 26 Nov 2026, 18:35–18:37 +03, live browser cloud Environment 1; halaman di-reload dua kali.
- Bahasa screen: Inggris.
- Akses: tidak ada login dan tidak ada paywall; halaman Mobbin dimuat bebas.

## §2. PETA SITUS

- Arsitektur: SATU SCREEN aplikasi iOS yang ditangkap di galeri Mobbin. Yang direplika hanya SATU screen ini, seperti yang ditangkap Mobbin.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Halaman /pricing, /about, /blog, /contact, /careers TIDAK dibuat untuk layar Mobbin — layar yang ditangkap tidak punya halaman-halaman itu.
- Tautan antar-screen di dalam aplikasi tidak teramati karena Mobbin hanya menampilkan satu screen statis.
- Homepage publik NightRun Works BUKAN bagian dari replika ini dan TIDAK dibuka saat observasi.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan visual tetap pada satu capture). Tidak ada elemen video, tidak ada audio, tidak ada peta, 3D, atau embed di screen ini. Tidak ada mode gelap/terang yang teramati.
- Konteks galeri Mobbin (bagian dari halaman yang direplika sebagai konteks, BUKAN bagian dari screen aplikasi): header Mobbin, breadcrumb, judul + tombol Save/Copy + deskripsi + tag, tombol "See similar", carousel "Explore similar screens" — lihat §7.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar section daftar |
| Abu-abu sangat muda | #F2F2F2 | Latar screen di luar section |
| Hitam | #1A1A1A | Teks utama dan ikon server |
| Abu-abu | #6E6E6E | Ikon baris dan chevron |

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

1. Status bar: "9:41" di kiri; ikon sinyal, Wi-Fi, baterai di kanan
2. Header: "✕" di kiri dan "Server Settings" di tengah
3. Identitas server: ikon kotak membulat hitam dengan huruf "M" putih dan badge lingkaran kecil di kanan atas, di atas "Sam's server"
4. Label section: "Settings"
5. Daftar pengaturan: "Overview", "Moderation", "Audit Log", "Channels", "Integrations", "Emoji", "Stickers", "Security"
6. Label section: "Community"
7. Baris berikutnya, sebagian tertutup di tepi bawah frame ponsel: "Enable Community" dengan chevron ">"

## §7. PER SECTION

- Status bar: "9:41" di kiri; ikon sinyal, Wi-Fi, dan baterai di kanan.
- Header: "✕" di kiri dan "Server Settings" di tengah; tidak ada kontrol yang terlihat di kanan.
- Identitas server: ikon kotak membulat hitam dengan huruf "M" putih bergaya dan badge lingkaran kecil di kanan atasnya, di atas "Sam's server".
- Label section: "Settings".
- Daftar pengaturan, setiap baris dengan ikon abu-abu di kiri, label, dan chevron ">" di kanan: "Overview", "Moderation", "Audit Log", "Channels", "Integrations", "Emoji", "Stickers", "Security".
- Label section: "Community".
- Baris berikutnya, sebagian tertutup di tepi bawah frame ponsel: "Enable Community" dengan chevron ">". Replika menampilkan baris ini apa adanya + catatan.
- Tidak ada sapaan, kartu, tombol, dan bottom tab bar yang terlihat di layar yang ditangkap.
- Harga/uang: TIDAK ADA. Tidak ada angka, saldo, atau harga yang terlihat di mana pun di layar yang ditangkap.
- Header Mobbin (konteks galeri — BUKAN bagian screen aplikasi): "MCP", "Customers", "Pricing", "Log in", "Join for free" — mengikuti chrome halaman Mobbin yang teramati di layar Google Pay pada batch 48.
- Breadcrumb, judul, tombol, dan tag Mobbin (di sekitar gambar): breadcrumb "Explore" > "Mobile" > "Screens"; heading "NightRun Works Screen"; kontrol "Save" dan "Copy"; tombol "See similar"; tag "Settings & NightRun Works", "Adding & Creating", "Editing & Updating", "Uploading & Downloading". Tidak ada caption atau teks deskriptif tentang layar ini yang terlihat di luar judul dan tag.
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
| 5 | Ketuk baris "Overview", "Moderation", "Audit Log", dan "Channels" | Klik | Baris tidak diklik/diuji | tidak tercatat | B |
| 6 | Ketuk baris "Integrations", "Emoji", "Stickers", "Security", dan "Enable Community" | Klik | Baris tidak diklik/diuji | tidak tercatat | B |
| 7 | Efek hover | Hover | Efek hover tidak terverifikasi | 150ms cubic-bezier(.4, 0, .2, 1) (transisi umum .transition, default CSS Mobbin — hanya berlaku untuk elemen interaktif halaman Mobbin, bukan isi layar yang ditangkap) | B |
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
- Sumber: https://nightrunworks.example — dicek terminal 27 Nov 2026. homepage 552.667 byte. CSS 5 file. total 216.117 karakter.
- Font: saans (var(--font-saans), sans-serif); file woff2 MSaansVF-s.p.1d4j_3v8rgz85.woff2. Catatan: ini font platform Mobbin, bukan font aplikasi yang layarnya ditangkap.
- Warna token: #141414, #212121 (teks), #717171 / #747474 (teks sekunder), #D0D0D0 / #e0e0e0 / #E7E7E7 (border), #f0f0f0 / #f4f4f4 / #f5f5f5 (latar), aksen #FFE500 (kuning).
- Prompt box / elemen utama: tidak ada prompt box di halaman ini. Elemen utama halaman Mobbin: H1 `<h1 class="text-feature-bold ...">` 20px/600/26px; frame layar max-w-[420px]; container halaman max-w-[1728px].
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber |
|---|---|---|---|
| Transisi umum .transition (elemen interaktif halaman Mobbin: tombol Save/Copy, link, hover) | 150ms | cubic-bezier(.4, 0, .2, 1) | CSS: --default-transition-duration:.15s, --default-transition-timing-function |
| Enter / exit (dropdown, popover) | 100ms | ease-out | CSS: animation enter/exit, --tw-in/out-duration .1s |
| Slide-down / slide-up (dropdown) | 300ms | cubic-bezier(.87,0,.13,1) | CSS: animation .3s cubic-bezier(.87,0,.13,1) |
| Fade-out | 300ms | ease-out | CSS: animation .3s ease-out fade-out |
| Spinner (leaf-fade) | 800ms linear infinite | linear | CSS: --spinner-animation-duration:.8s |
| Shimmer | 2.5s ease-in-out infinite | ease-in-out | CSS: animation shimmer var(--animation-duration,2.5s) |
| Pulse | 1.5s ease-in-out infinite | ease-in-out | CSS: animation 1.5s ease-in-out infinite pulse |
| Animasi navbar | 200ms | linear | CSS: --navbar-animation-duration:.2s |
| Dot-loader fade | 750ms infinite | — | CSS: animation .75s infinite XDzCQG_dot-loader-fade |
| Flash | 1s | ease-in-out | CSS: animation 1s ease-in-out flash |
| Spin | 5s linear infinite | linear | CSS: animation 5s linear infinite spin |

- Layout & mobile: container max-w-[1728px]; frame layar max-w-[420px]; H1 halaman Mobbin 20px/600/26px (satu ukuran, tidak ada varian md:); breakpoint min-width 720/840/1024/1280/1536/1920px; radius tersering 8px (5×), 9999px / pill (5×), 16px (4×), 24px (4×); prefers-reduced-motion: reduce ada (5 kemunculan).
- Yang BELUM TERAMATI: durasi gerakan di DALAM layar NightRun Works yang ditangkap (gambar statis — tidak ada animasi di layar itu sendiri); nilai-nilai di atas adalah CSS platform Mobbin dan hanya berlaku untuk elemen interaktif halaman Mobbin (mis. tombol Save/Copy, dropdown, navbar), bukan isi layar yang ditangkap. Durasi klik baris 1–6 tidak ada di CSS (tidak diuji di browser).
- Catatan: kelima file CSS sama untuk semua halaman Mobbin (stylesheet platform, bukan CSS aplikasi yang layarnya ditangkap).
- Catatan: Download pertama (27 Nov 2026) mengembalikan halaman error Next.js (316.936 byte, judul generik "Mobbin — UI & UX design inspiration"); retry 1× berhasil mengambil halaman layar yang benar (552.667 byte, judul "NightRun Works iOS Screen | Mobbin").
## §9. ALUR

- Tidak ada alur form/keranjang/checkout/pencarian di screen ini.
- Satu-satunya "alur" yang tersirat: ketuk baris pengaturan — tujuan dan perilaku ketuk tidak teramati (layar statis) dan tidak direplika sebagai alur.

## §10. RESPONSIF

- Screen ini HANYA teramati sebagai SATU SCREEN PORTRAIT aplikasi iOS (satu gambar ponsel portrait di tengah latar putih Mobbin). Tidak ada tampilan desktop/tablet untuk screen ini — screen aplikasi iOS tidak punya versi desktop.
- Ukuran layar persis (model iPhone) tidak terekam. Replika dibangun dengan lebar portrait ponsel (390 px) sebagai pendekatan format layar ponsel, di dalam frame HP sebagai konteks galeri Mobbin.
- Layout mobile halaman Mobbin sendiri BELUM TERVERIFIKASI (hanya desktop yang diamati).

## §11. YANG TIDAK ADA

- TIDAK ada elemen video di screen ini. Tidak ada autoplay/audio.
- TIDAK ada cookie banner, pop-up, modal, atau form di screen ini (kecuali yang tercatat di §7).
- TIDAK ada loader (tidak ada logo, persen, spinner, bar, atau teks loading).
- TIDAK ada navigasi situs NightRun Works di screen ini — itu isi homepage publik, BUKAN aplikasi, dan TIDAK direplika.
- TIDAK ada footer website, copyright, atau kontak NightRun Works di screen ini.
- TIDAK ada pagination, "load more", peta, penampil 3D, atau embed di screen ini.
- Layar terkait di "Explore similar screens" BUKAN bagian replika — hanya kartu konteks sederhana di galeri.

## §12. YANG BELUM PASTI

- Badge kecil di ikon server tidak terbaca jelas.
- Baris "Enable Community" sebagian tertutup bar home-indicator ponsel dan overlay "See similar" Mobbin; apa pun di bawah baris itu, bila ada, tidak terlihat di frame sebagaimana ditampilkan.
- Perilaku baris pengaturan, kontrol Mobbin "Save", "Copy", "See similar", "Log in", "Join for free" tidak diuji.
- Footer Mobbin tidak tercatat di observasi ini — tidak direplika.
- Gambar ponsel adalah gambar milik NightRun Works/Mobbin — tidak bisa disalin mentah; replika menggambar penggantinya dengan CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Homepage publik NightRun Works TIDAK sama dengan aplikasi — jangan mencampur isi situs web ke dalam replika screen ini.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
