# PROMPT FINAL — REPLIKA NightRun Studio (MOBBIN, LAYAR SAJA)

Bangun ulang SATU LAYAR yang ditangkap di Mobbin — layar iOS NightRun Studio Screen aplikasi NightRun Studio iOS (https://nightrunstudio.example) — agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Mobbin cukup layar aja (keputusan Jo 23 Nov 2026): JANGAN bangun aplikasi NightRun Studio utuh atau homepage publik. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka. Jangan invent konten yang tidak teramati. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — NightRun Studio (MOBBIN, LAYAR SAJA)

- URL Mobbin: https://nightrunstudio.example
- Jenis: SATU SCREEN aplikasi iOS — iOS NightRun Studio Screen (BUKAN halaman publik)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- PENTING: yang direplika adalah SATU LAYAR yang ditangkap di Mobbin — layar iOS NightRun Studio Screen aplikasi NightRun Studio iOS — BUKAN halaman publik atau aplikasi NightRun Studio utuh. Keputusan Jo 23 Nov 2026: Mobbin cukup layar aja.

## §1. IDENTITAS

- Nama produk: NightRun Studio — aplikasi iOS
- Screen: iOS NightRun Studio Screen
- URL Mobbin: https://nightrunstudio.example
- Judul halaman Mobbin: "NightRun Studio"
- Heading halaman: "NightRun Studio"
- Breadcrumb Mobbin: "Explore > Mobile > Screens"
- Tag Mobbin: "Home", "Date & Time", "Card", "Progress Indicator", "Tab Bar", "Avatar", "Onboarding"
- JENIS: screen aplikasi iOS — iOS NightRun Studio Screen. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Deskripsi/caption Mobbin: "NightRun Studio screen displaying activity, workouts and trends."
- Tanggal observasi: 26 Nov 2026, 19:02–19:03 +03, live browser cloud Environment 1; halaman di-reload dua kali.
- Bahasa screen: Inggris.
- Akses: tidak ada login dan tidak ada paywall; halaman Mobbin dimuat bebas.

## §2. PETA SITUS

- Arsitektur: SATU SCREEN aplikasi iOS yang ditangkap di galeri Mobbin. Yang direplika hanya SATU screen ini, seperti yang ditangkap Mobbin.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Halaman /pricing, /about, /blog, /contact, /careers TIDAK dibuat untuk layar Mobbin — layar yang ditangkap tidak punya halaman-halaman itu.
- Tautan antar-screen di dalam aplikasi tidak teramati karena Mobbin hanya menampilkan satu screen statis.
- Homepage publik NightRun Studio BUKAN bagian dari replika ini dan TIDAK dibuka saat observasi.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan visual tetap pada satu capture). Tidak ada elemen video, tidak ada audio, tidak ada peta, 3D, atau embed di screen ini. Tidak ada mode gelap/terang yang teramati.
- Konteks galeri Mobbin (bagian dari halaman yang direplika sebagai konteks, BUKAN bagian dari screen aplikasi): header Mobbin, breadcrumb, judul + tombol Save/Copy + deskripsi + tag, tombol "See similar", carousel "Explore similar screens" — lihat §7.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar layar |
| Abu-abu gelap | #1C1C1E | Kartu Activity, Workouts, Trends |
| Putih | #FFFFFF | Teks utama |
| Merah gelap/pink | #E84A6B | Cincin aktivitas dan chip "Move" |
| Hijau limau | #B5E61D | Durasi workout, "Show More", dan tab terpilih |
| Abu-abu | #8E8E93 | Teks sekunder |

## §4. TIPOGRAFI

- Satu keluarga font: sans khas aplikasi iOS (nama font persis tidak tercatat) — pakai sans sistem yang mirip (-apple-system / system-ui).
- Judul/header screen: sans tebal, ukuran sedang, gelap, rata kiri/tengah sesuai layar.
- Label baris/field: sans tebal untuk label, sans reguler untuk nilai.
- Teks sekunder: sans reguler, abu-abu, ukuran lebih kecil.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.
- Radius sudut: frame ponsel membulat; kartu/field membulat; tombol pill membulat penuh.

## §5. LAYOUT UMUM

- Format: SATU SCREEN PORTRAIT layar ponsel iOS (satu gambar ponsel portrait di tengah latar putih Mobbin, frame ponsel membulat). Latar layar hitam — screen aplikasi gelap, bukan putih.
- Status bar iOS di dalam capture: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, dan baterai kanan atas.
- Latar screen tersusun vertikal dari atas ke bawah dalam satu kolom sesuai urutan §6.
- Tidak ada header website, footer website, atau menu navigasi web di dalam screen aplikasi — ini screen aplikasi.

## §6. URUTAN SECTION PER SCREEN (atas ke bawah)

1. Status bar: "9:41", ikon sinyal, Wi-Fi, baterai
2. Header: "SUNDAY, APR 9" di atas judul besar "NightRun Studio"; foto avatar bundar kecil di kanan atas
3. Kartu "Activity": cincin aktivitas merah gelap/pink besar di kanan dan chip panah pink — "Move", "24/300CAL"; "Steps", "991"; "Distance", "0.69KM"
4. Section "Workouts" dengan "Show More" di kanan: dua baris "Traditional Strength Training", "0:02", bertanggal "8/9/22 >" dan "8/8/22 >"
5. Section "Trends": heading di atas kartu gelap (isinya tidak terbaca jelas)
6. Bottom tab bar: "NightRun Studio" (terpilih, hijau), "NightRun Studio+", "Sharing", dengan bar home-indicator di bawahnya

## §7. PER SECTION

- Status bar: "9:41", dengan ikon sinyal, Wi-Fi, dan baterai.
- Header: "SUNDAY, APR 9" di atas judul besar "NightRun Studio"; foto avatar bundar kecil di kanan atas (orangnya tidak bernama/tidak terbaca — replika memakai panel avatar berlabel).
- Kartu "Activity": kartu gelap dengan cincin aktivitas merah gelap/pink besar di kanan dan chip panah pink: "Move", "24/300CAL"; "Steps", "991"; "Distance", "0.69KM".
- Section "Workouts" dengan "Show More" di kanan. Dua baris identik: "Traditional Strength Training", "0:02", yang pertama bertanggal "8/9/22 >", yang kedua "8/8/22 >", masing-masing dengan ikon workout putih bergaya "F".
- Section "Trends": heading di atas kartu gelap; isinya tidak bisa dibaca jelas — replika menampilkan heading "Trends" + panel berlabel "isi tidak terbaca", tanpa mengarang isinya.
- Bottom tab bar: "NightRun Studio" (terpilih, hijau), "NightRun Studio+", "Sharing", dengan bar home-indicator di bawahnya. Tidak ada sapaan, nama, atau tombol lain yang terlihat di layar ini.
- Harga/uang: Tidak ada. Tidak ada angka, saldo, harga, atau simbol mata uang yang terlihat di layar yang ditangkap. Angka yang ditampilkan hanya metrik aktivitas: "24/300CAL", "991" (langkah), "0.69KM", dan "0:02" (durasi workout).
- Header Mobbin (konteks galeri — BUKAN bagian screen aplikasi): "MCP", "Customers", "Pricing", "Log in", "Join for free" — mengikuti chrome halaman Mobbin yang teramati di layar Google Pay pada batch 48.
- Breadcrumb, judul, tombol, dan tag Mobbin (di sekitar gambar): breadcrumb "Explore > Mobile > Screens"; heading "NightRun Studio"; kontrol "Save" dan "Copy"; tag "Home", "Date & Time", "Card", "Progress Indicator", "Tab Bar", "Avatar", "Onboarding".
- "Explore similar screens": Google Fit, Meta Quest, Fitbit, Peloton.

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
| 5 | Ketuk "Show More" atau baris workout | Klik | Elemen tidak diklik/diuji | tidak tercatat | B |
| 6 | Ketuk item tab bar ("NightRun Studio", "NightRun Studio+", "Sharing") | Klik | Elemen tidak diklik/diuji | tidak tercatat | B |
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
- Sumber: https://nightrunstudio.example (di-redirect ke /explore/screens/) — dicek terminal 27 Nov 2026, homepage 483746 byte, CSS 5 file, total 216.117 karakter (36k929q_swb_o.css 203.458; 3ha5wu7u0g784.css 10.059; 3ohl-pjhox78t.css 2.072; 1-2i0gi7nzr2x.css 384; 3n4sswq-arvg8.css 144). Kelima file CSS sama untuk semua halaman Mobbin (stylesheet platform Mobbin, bukan CSS aplikasi NightRun Studio).
- Font: **saans** (var(--font-saans), sans-serif); file woff2 `MSaansVF-s.p.1d4j_3v8rgz85.woff2`.
- Warna token: #fff, #111, #141414, #f0f0f0, #f4f4f4; teks --text-primary (var(--neutral-0/100)); latar --background-primary (var(--neutral-0)).
- Prompt box / elemen utama: tidak ada form/prompt box — halaman galeri Mobbin. H1 halaman `<h1 class="text-feature-bold text-text-primary min-w-0 shrink truncate">` "NightRun Studio" = 20px, weight 600, line-height 26px; frame layar max-w-[420px]; tombol "Save" dan "Copy" di kanan atas.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi umum (.transition) | 150ms | cubic-bezier(.4, 0, .2, 1) | CSS: --default-transition-duration:.15s, --default-transition-timing-function |
  | Enter / exit (dropdown/dialog) | 100ms | ease-out | CSS: animation enter/exit var(--tw-in-duration,.1s) |
  | Slide-down / slide-up | 300ms | cubic-bezier(.87,0,.13,1) | CSS: animation .3s cubic-bezier(.87,0,.13,1) |
  | Fade-out | 300ms | ease-out | CSS: animation .3s ease-out fade-out |
  | Spinner (leaf-fade) | 800ms | linear infinite | CSS: --spinner-animation-duration:.8s |
  | Shimmer | 2.5s | ease-in-out infinite | CSS: animation shimmer var(--animation-duration,2.5s) |
  | Pulse | 1.5s | ease-in-out infinite | CSS: animation 1.5s ease-in-out infinite pulse |
  | Flash | 1s | ease-in-out | CSS: animation 1s ease-in-out flash |
  | Dot-loader | 0.75s | infinite | CSS: animation .75s infinite XDzCQG_dot-loader-fade |
  | Spin | 5s | linear infinite | CSS: animation 5s linear infinite spin |
  | Navbar | 200ms | linear | CSS: --navbar-animation-duration:.2s |
  | Saved (mobile/web) | 1.5s | — | CSS: animation 1.5s KdfZYq_mobile_saved / web_saved |
  | Kelas durasi | 100 / 150 / 200 / 240 / 300ms | — | CSS: .duration-100/150/200/240/300 |
- Layout & mobile: container max-w-[1728px]; konten --max-content-width 1280px (1920px di layar lebar); padding kontainer 16px/20px; H1 20px; frame layar max-w-[420px]; breakpoint min-width 720/840/1024/1280/1536/1920px; radius tersering 8px dan 9999px (pill, masing-masing 5×), lalu 16px dan 24px (4×); `prefers-reduced-motion: reduce` ada (5 aturan).
- Yang BELUM TERAMATI: nilai-nilai di atas hanya berlaku untuk elemen interaktif halaman Mobbin (mis. tombol Save/Copy), BUKAN isi layar yang ditangkap (gambar statis). Gerakan di dalam layar — cincin aktivitas dan daftar workout (gambar statis) — tidak ada di CSS halaman Mobbin dan tidak terukur; 0 elemen `<video>` di HTML mentah; tidak ada blok `<style>` inline.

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
- TIDAK ada navigasi situs NightRun Studio di screen ini — itu isi homepage publik, BUKAN aplikasi, dan TIDAK direplika.
- TIDAK ada footer website, copyright, atau kontak NightRun Studio di screen ini.
- TIDAK ada pagination, "load more", peta, penampil 3D, atau embed di screen ini.
- Layar terkait di "Explore similar screens" BUKAN bagian replika — hanya kartu konteks sederhana di galeri.

## §12. YANG BELUM PASTI

- Isi kartu "Trends" tidak bisa dibaca jelas (sebagian besar di bawah lipatan dan sebagian tertutup tombol "See similar") — replika menampilkan heading "Trends" + panel berlabel "isi tidak terbaca", tanpa mengarang isinya.
- Orang di avatar tidak bernama/tidak terbaca — replika memakai panel avatar berlabel, tanpa mengarang nama.
- Konten layar apa pun di bawah tab bar tidak teramati.
- Perilaku "Show More", baris workout, item tab bar, tombol Mobbin "Save"/"Copy", "See similar", dan tautan layar serupa tidak diuji.
- Footer Mobbin tidak tercatat di observasi ini — tidak direplika.
- Gambar ponsel adalah gambar milik NightRun Studio/Mobbin — tidak bisa disalin mentah; replika menggambar penggantinya dengan CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Homepage publik NightRun Studio TIDAK sama dengan aplikasi — jangan mencampur isi situs web ke dalam replika screen ini.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
