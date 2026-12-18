# PROMPT FINAL — REPLIKA PixelDrift Press (MOBBIN, LAYAR SAJA)

Bangun ulang SATU LAYAR yang ditangkap di Mobbin — layar iOS PixelDrift Press aplikasi PixelDrift Press iOS (https://pixeldriftpress.example) — agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Mobbin cukup layar aja (keputusan Jo 23 Nov 2026): JANGAN bangun aplikasi PixelDrift Press utuh atau homepage publik. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka. Jangan invent konten yang tidak teramati. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — PixelDrift Press (MOBBIN, LAYAR SAJA)

- URL Mobbin: https://pixeldriftpress.example
- Jenis: SATU SCREEN aplikasi iOS — iOS PixelDrift Press (BUKAN halaman publik)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- PENTING: yang direplika adalah SATU LAYAR yang ditangkap di Mobbin — layar iOS PixelDrift Press aplikasi PixelDrift Press iOS — BUKAN halaman publik atau aplikasi PixelDrift Press utuh. Keputusan Jo 23 Nov 2026: Mobbin cukup layar aja.

## §1. IDENTITAS

- Nama produk: PixelDrift Press — aplikasi iOS
- Screen: iOS PixelDrift Press
- URL Mobbin: https://pixeldriftpress.example
- Judul halaman Mobbin: "PixelDrift Press"
- Heading halaman: "PixelDrift Press"
- Breadcrumb Mobbin: "Explore > Mobile > Screens"
- Tag Mobbin: "Acknowledgement & Success", "Confetti", "Card", "Full-Screen Overlay", "Button", "Enabling & Disabling", "Starting & Completing"
- JENIS: screen aplikasi iOS — iOS PixelDrift Press. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Deskripsi/caption Mobbin: "PixelDrift Press screen with stats, sharing options, and confetti animation."
- Alt text gambar: "PixelDrift Press containing Card, Full-Screen Overlay & Button UI elements"
- Tanggal observasi: 26 Nov 2026, 19:02–19:03 +03, live browser cloud Environment 1; halaman di-reload dua kali.
- Bahasa screen: Inggris.
- Akses: tidak ada login dan tidak ada paywall; halaman Mobbin dimuat bebas.

## §2. PETA SITUS

- Arsitektur: SATU SCREEN aplikasi iOS yang ditangkap di galeri Mobbin. Yang direplika hanya SATU screen ini, seperti yang ditangkap Mobbin.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Halaman /pricing, /about, /blog, /contact, /careers TIDAK dibuat untuk layar Mobbin — layar yang ditangkap tidak punya halaman-halaman itu.
- Tautan antar-screen di dalam aplikasi tidak teramati karena Mobbin hanya menampilkan satu screen statis.
- Homepage publik PixelDrift Press BUKAN bagian dari replika ini dan TIDAK dibuka saat observasi.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan visual tetap pada satu capture). Tidak ada elemen video, tidak ada audio, tidak ada peta, 3D, atau embed di screen ini. Tidak ada mode gelap/terang yang teramati.
- Konteks galeri Mobbin (bagian dari halaman yang direplika sebagai konteks, BUKAN bagian dari screen aplikasi): header Mobbin, breadcrumb, judul + tombol Save/Copy + deskripsi + tag, tombol "See similar", carousel "Explore similar screens" — lihat §7.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam/charcoal gelap | #1A1A1A | Bagian atas layar |
| Abu-abu sedang | #6E6E6E | Bagian bawah layar |
| Putih | #FFFFFF | Teks di atas latar gelap |
| Hijau mint terang | #2EE6A8 | Tombol "SHARE MY PixelDrift Press" |
| Confetti warna-warni | #E5484D / #FFD60A / #2EE6A8 / #4A90D9 / #9B59B6 / #FF8AC2 | Potongan confetti di seluruh layar |

## §4. TIPOGRAFI

- Satu keluarga font: sans khas aplikasi iOS (nama font persis tidak tercatat) — pakai sans sistem yang mirip (-apple-system / system-ui).
- Judul/header screen: sans tebal, ukuran sedang, gelap, rata kiri/tengah sesuai layar.
- Label baris/field: sans tebal untuk label, sans reguler untuk nilai.
- Teks sekunder: sans reguler, abu-abu, ukuran lebih kecil.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.
- Radius sudut: frame ponsel membulat; kartu/field membulat; tombol pill membulat penuh.

## §5. LAYOUT UMUM

- Format: SATU SCREEN PORTRAIT layar ponsel iOS (satu gambar ponsel portrait di tengah latar putih Mobbin, frame ponsel membulat). Layar adalah overlay layar penuh TANPA bottom tab bar — bukan halaman dengan tab bar.
- Status bar iOS di dalam capture: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, dan baterai kanan atas.
- Latar screen tersusun vertikal dari atas ke bawah dalam satu kolom sesuai urutan §6.
- Tidak ada header website, footer website, atau menu navigasi web di dalam screen aplikasi — ini screen aplikasi.

## §6. URUTAN SECTION PER SCREEN (atas ke bawah)

1. Status bar: "9:41", ikon sinyal, Wi-Fi, baterai
2. Kanan atas: ikon tutup "X"; tidak ada teks header lain atau sapaan/headline yang terlihat di layar itu sendiri
3. Kartu gelap di tengah: "PixelDrift Press" di kiri atas, ikon kamera di tengah, tiga statistik di kaki — "1" / "minute", "12" / "calories", "1" / "exercise"
4. Di bawah kartu: "Stretching Routine" (judul tebal) dan "Katie Chung Hua"
5. Dua titik carousel di bawahnya (titik pertama terisi)
6. Baris dua kontrol: "Share to Feed" dengan toggle (kenop putih di kiri, tampak mati) dan "Save"
7. Tombol hijau terang selebar layar di kaki: "SHARE MY PixelDrift Press"
8. Bar home-indicator iPhone di paling bawah; tidak ada bottom tab bar

## §7. PER SECTION

- Status bar: "9:41", dengan ikon sinyal, Wi-Fi, dan baterai.
- Kanan atas: ikon tutup "X"; tidak ada teks header lain atau sapaan/headline yang terlihat di layar itu sendiri.
- Kartu gelap di tengah: "PixelDrift Press" di kiri atas, ikon kamera di tengah, dan tiga statistik di kakinya — "1" / "minute", "12" / "calories", "1" / "exercise". Area gambar kartu adalah placeholder abu-abu dengan ikon kamera, bukan foto orang atau PixelDrift Press — replika memakai panel berlabel.
- Di bawah kartu: "Stretching Routine" (judul tebal) dan "Katie Chung Hua".
- Dua titik carousel di bawahnya (titik pertama terisi).
- Baris dua kontrol: "Share to Feed" dengan toggle (kenop putih di kiri, tampak mati) dan "Save".
- Tombol hijau terang selebar layar di kaki: "SHARE MY PixelDrift Press".
- Bawah: bar home-indicator iPhone di paling bawah. Tidak ada bottom tab bar di layar ini — ini overlay layar penuh.
- Confetti: potongan confetti warna-warni (merah, kuning, hijau, biru, ungu, pink) tersebar di seluruh layar sebagai gambar statis di capture — animasi confetti yang disebut caption Mobbin TIDAK teramati bergerak; dicatat BELUM terverifikasi di §8A.
- Harga/uang: Tidak ada. Tidak ada angka, saldo, harga, atau simbol mata uang yang terlihat di mana pun di layar yang ditangkap. Satu-satunya angka adalah angka PixelDrift Press "1" menit, "12" kalori, dan "1" exercise, serta jam status bar "9:41".
- Header Mobbin (konteks galeri — BUKAN bagian screen aplikasi): "MCP", "Customers", "Pricing", "Log in", "Join for free" — mengikuti chrome halaman Mobbin yang teramati di layar Google Pay pada batch 48.
- Breadcrumb, judul, tombol, dan tag Mobbin (di sekitar gambar): breadcrumb "Explore > Mobile > Screens"; heading "PixelDrift Press"; kontrol "Save" dan "Copy"; tag "Acknowledgement & Success", "Confetti", "Card", "Full-Screen Overlay", "Button", "Enabling & Disabling", "Starting & Completing".
- "Explore similar screens": Hevy, Fitbit, Fitbod, Gentler Streak, Aaptiv, Ladder, Runna, Any Distance, Future Pro, adidas Running, Gymshark Training and Fitness, Lifesum, Open, Tempo, Bevel, AllTrails.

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
| 5 | Ketuk "X", toggle "Share to Feed", atau "Save" | Klik | Elemen tidak diklik/diuji | tidak tercatat | B |
| 6 | Ketuk tombol "SHARE MY PixelDrift Press" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 7 | Animasi confetti | Page load | Caption Mobbin menyebut "confetti animation", tetapi confetti tidak terlihat bergerak di halaman ini | tidak tercatat | B |
| 8 | Efek hover | Hover | Efek hover tidak terverifikasi | 150ms cubic-bezier(.4, 0, .2, 1) (transition umum .transition, default CSS Mobbin) | B |
| 9 | Layout mobile halaman Mobbin | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 10 | Gerakan carousel (titik carousel di bawah judul PixelDrift Press) | Page load | Titik carousel ada tetapi gerakan carousel tidak teramati | tidak tercatat | B |
| 11 | Loader / preloader | Page load | TIDAK ADA loader atau preloader yang terlihat | tidak tercatat | X |
| 12 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat; layar yang ditangkap adalah gambar statis | tidak tercatat | X |
| 13 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 14 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 15 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 16 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 17 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 18 | Animasi masuk kartu dan angka | Page load | Elemen tampil sebagai keadaan akhir statis; TIDAK ADA animasi masuk yang teramati | tidak tercatat | X |
| 19 | Autoplay | Page load | TIDAK ADA autoplay yang teramati | tidak tercatat | X |

Documented: 0 movement(s). Not observed: 19 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pixeldriftpress.example (di-redirect ke /explore/screens/) — dicek terminal 27 Nov 2026, homepage 458820 byte, CSS 5 file, total 216.117 karakter (36k929q_swb_o.css 203.458; 3ha5wu7u0g784.css 10.059; 3ohl-pjhox78t.css 2.072; 1-2i0gi7nzr2x.css 384; 3n4sswq-arvg8.css 144). Kelima file CSS sama untuk semua halaman Mobbin (stylesheet platform Mobbin, bukan CSS aplikasi PixelDrift Press).
- Font: **saans** (var(--font-saans), sans-serif); file woff2 `MSaansVF-s.p.1d4j_3v8rgz85.woff2`.
- Warna token: #fff, #111, #141414, #f0f0f0, #f4f4f4; teks --text-primary (var(--neutral-0/100)); latar --background-primary (var(--neutral-0)).
- Prompt box / elemen utama: tidak ada form/prompt box — halaman galeri Mobbin. H1 halaman `<h1 class="text-feature-bold text-text-primary min-w-0 shrink truncate">` "PixelDrift Press" = 20px, weight 600, line-height 26px; frame layar max-w-[420px]; tombol "Save" dan "Copy" di kanan atas.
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
- Yang BELUM TERAMATI: nilai-nilai di atas hanya berlaku untuk elemen interaktif halaman Mobbin (mis. tombol Save/Copy), BUKAN isi layar yang ditangkap (gambar statis). Gerakan di dalam layar — animasi confetti (caption Mobbin menyebut 'confetti animation', tetapi confettinya tidak bergerak selama observasi dan tidak ada animasi confetti di CSS halaman Mobbin) dan titik carousel di bawah judul PixelDrift Press — tidak ada di CSS halaman Mobbin dan tidak terukur; 0 elemen `<video>` di HTML mentah; tidak ada blok `<style>` inline.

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
- TIDAK ada navigasi situs PixelDrift Press di screen ini — itu isi homepage publik, BUKAN aplikasi, dan TIDAK direplika.
- TIDAK ada footer website, copyright, atau kontak PixelDrift Press di screen ini.
- TIDAK ada pagination, "load more", peta, penampil 3D, atau embed di screen ini.
- Layar terkait di "Explore similar screens" BUKAN bagian replika — hanya kartu konteks sederhana di galeri.

## §12. YANG BELUM PASTI

- Caption Mobbin menyebut "confetti animation", tetapi confetti tidak terlihat bergerak selama observasi — confetti direplika sebagai potongan statis (CSS), bukan animasi; dicatat BELUM terverifikasi di §8A.
- Kata "calories" dan sebagian tombol "SHARE MY PixelDrift Press" sebagian tertutup potongan confetti di capture, meskipun keduanya tetap terbaca — replika menampilkan teks apa adanya.
- Pada viewport awal pill Mobbin "See similar" menutupi tombol hijau, tetapi teks tombol dikonfirmasi pada tampilan yang di-scroll dan diperbesar — pill itu chrome Mobbin, bukan bagian layar.
- Kartu foto adalah placeholder abu-abu dengan ikon kamera, bukan foto orang atau PixelDrift Press — replika memakai panel berlabel.
- Perilaku "X", toggle, "Save", "SHARE MY PixelDrift Press", tombol Mobbin "Save"/"Copy", "See similar", dan item layar serupa tidak diuji.
- Footer Mobbin tidak tercatat di observasi ini — tidak direplika.
- Gambar ponsel adalah gambar milik PixelDrift Press/Mobbin — tidak bisa disalin mentah; replika menggambar penggantinya dengan CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Homepage publik PixelDrift Press TIDAK sama dengan aplikasi — jangan mencampur isi situs web ke dalam replika screen ini.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
