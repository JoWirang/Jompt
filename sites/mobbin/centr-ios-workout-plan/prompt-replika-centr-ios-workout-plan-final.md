# PROMPT FINAL — REPLIKA PulsePlay Lab (MOBBIN, LAYAR SAJA)

Bangun ulang SATU LAYAR yang ditangkap di Mobbin — layar iOS PulsePlay Lab Plan aplikasi PulsePlay Lab iOS (https://pulseplaylab.example) — agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Mobbin cukup layar aja (keputusan Jo 23 Nov 2026): JANGAN bangun aplikasi PulsePlay Lab utuh atau homepage publik. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka. Jangan invent konten yang tidak teramati. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — PulsePlay Lab (MOBBIN, LAYAR SAJA)

- URL Mobbin: https://pulseplaylab.example
- Jenis: SATU SCREEN aplikasi iOS — iOS PulsePlay Lab Plan (BUKAN halaman publik)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- PENTING: yang direplika adalah SATU LAYAR yang ditangkap di Mobbin — layar iOS PulsePlay Lab Plan aplikasi PulsePlay Lab iOS — BUKAN halaman publik atau aplikasi PulsePlay Lab utuh. Keputusan Jo 23 Nov 2026: Mobbin cukup layar aja.

## §1. IDENTITAS

- Nama produk: PulsePlay Lab — aplikasi iOS
- Screen: iOS PulsePlay Lab Plan
- URL Mobbin: https://pulseplaylab.example
- Judul halaman Mobbin: "PulsePlay Lab"
- Heading halaman: "PulsePlay Lab"
- Breadcrumb Mobbin: "Explore > Mobile > Screens"
- Tag Mobbin: "Progress", "Class & Lesson Detail", "Progress Indicator", "Starting & Completing", "Watching Video"
- JENIS: screen aplikasi iOS — iOS PulsePlay Lab Plan. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Deskripsi/caption Mobbin: "PulsePlay Lab plan with completed PulsePlay Lab highlighted."
- Tanggal observasi: 26 Nov 2026, 19:02–19:03 +03, live browser cloud Environment 1; halaman di-reload dua kali.
- Bahasa screen: Inggris.
- Akses: tidak ada login dan tidak ada paywall; halaman Mobbin dimuat bebas.

## §2. PETA SITUS

- Arsitektur: SATU SCREEN aplikasi iOS yang ditangkap di galeri Mobbin. Yang direplika hanya SATU screen ini, seperti yang ditangkap Mobbin.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Halaman /pricing, /about, /blog, /contact, /careers TIDAK dibuat untuk layar Mobbin — layar yang ditangkap tidak punya halaman-halaman itu.
- Tautan antar-screen di dalam aplikasi tidak teramati karena Mobbin hanya menampilkan satu screen statis.
- Homepage publik PulsePlay Lab BUKAN bagian dari replika ini dan TIDAK dibuka saat observasi.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan visual tetap pada satu capture). Tidak ada elemen video, tidak ada audio, tidak ada peta, 3D, atau embed di screen ini. Tidak ada mode gelap/terang yang teramati.
- Konteks galeri Mobbin (bagian dari halaman yang direplika sebagai konteks, BUKAN bagian dari screen aplikasi): header Mobbin, breadcrumb, judul + tombol Save/Copy + deskripsi + tag, tombol "See similar", carousel "Explore similar screens" — lihat §7.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Abu-abu muda/off-white | #F5F3F0 | Latar screen |
| Putih | #FFFFFF | Kartu |
| Hitam | #1A1A1A | Teks utama |
| Abu-abu gelap | #6E6E6E | Teks sekunder |
| Abu-abu pucat | #E5E5E5 | Lingkaran minggu |

## §4. TIPOGRAFI

- Satu keluarga font: sans khas aplikasi iOS (nama font persis tidak tercatat) — pakai sans sistem yang mirip (-apple-system / system-ui).
- Judul/header screen: sans tebal, ukuran sedang, gelap, rata kiri/tengah sesuai layar.
- Label baris/field: sans tebal untuk label, sans reguler untuk nilai.
- Teks sekunder: sans reguler, abu-abu, ukuran lebih kecil.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.
- Radius sudut: frame ponsel membulat; kartu/field membulat; tombol pill membulat penuh.

## §5. LAYOUT UMUM

- Format: SATU SCREEN PORTRAIT layar ponsel iOS (satu gambar ponsel portrait di tengah latar putih Mobbin, frame ponsel membulat). Layar ditampilkan dalam frame iPhone abu-abu muda membulat.
- Status bar iOS di dalam capture: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, dan baterai kanan atas.
- Latar screen tersusun vertikal dari atas ke bawah dalam satu kolom sesuai urutan §6.
- Tidak ada header website, footer website, atau menu navigasi web di dalam screen aplikasi — ini screen aplikasi.

## §6. URUTAN SECTION PER SCREEN (atas ke bawah)

1. Status bar: "9:41", ikon sinyal, Wi-Fi, baterai
2. Header: panah kembali, "POWER SHRED AT HOME: INTERMEDIATE", menu tiga titik vertikal
3. Bar progres tipis, lalu "Progress" dan "1 / 84"
4. "UP NEXT"
5. Kartu dengan foto pria memegang dumbbell: "Week 1 · Day 2", "Back to abs", "35 min | Bench (incline) · Dumbbells"
6. Lingkaran minggu: "1", "2", "3", "4", "5"; "1" terisi sebagian/aktif
7. Dua paragraf pengantar pendek (ringkasan): pengantar "Power Shred" dengan tautan "read the At Home guide", dan catatan tentang tutorial "Luke" dan "Ingrid"
8. Daftar timeline: "Day 1", "Lower-body fire up", "35 min | Bench · Dumbbells" (lingkaran centang gelap — selesai); "Day 2", "Back to abs", "35 min | Bench (incline) · Du..." (terpotong, lingkaran kosong)
9. Bar home-indicator iOS di paling bawah; tidak ada bottom tab bar

## §7. PER SECTION

- Status bar: "9:41", dengan ikon sinyal, Wi-Fi, dan baterai.
- Header: panah kembali, "POWER SHRED AT HOME: INTERMEDIATE", menu tiga titik vertikal.
- Bar progres tipis, lalu "Progress" dan "1 / 84".
- "UP NEXT".
- Kartu dengan foto pria memegang dumbbell: "Week 1 · Day 2", "Back to abs", "35 min | Bench (incline) · Dumbbells". Foto PulsePlay Lab asli diganti panel berlabel (foto berhak cipta) — lihat laporan beda.
- Lingkaran minggu: "1", "2", "3", "4", "5"; "1" terisi sebagian/aktif.
- Dua paragraf pengantar pendek (hanya ringkasan observasi, bukan verbatim): pengantar program "Power Shred" dengan tautan "read the At Home guide", dan catatan tentang tutorial "Luke" dan "Ingrid" di tiap PulsePlay Lab. Replika menampilkan ringkasan dengan catatan, bukan teks karangan.
- Daftar timeline: "Day 1", "Lower-body fire up", "35 min | Bench · Dumbbells", dengan lingkaran centang gelap di timeline kiri — PulsePlay Lab yang sudah selesai; "Day 2", "Back to abs", "35 min | Bench (incline) · Du..." — baris detail terpotong di bawah layar yang ditangkap, dengan lingkaran kosong di timeline.
- Bawah: tidak ada sapaan, tombol call-to-action, atau bottom tab bar yang terlihat; hanya bar home-indicator iOS yang muncul di bawah.
- Harga/uang: Tidak ada. Tidak ada angka, saldo, harga, atau simbol mata uang yang terlihat di layar yang ditangkap. Satu-satunya angka adalah hitungan dan durasi, mis. "1 / 84", "Week 1 · Day 2", dan "35 min".
- Header Mobbin (konteks galeri — BUKAN bagian screen aplikasi): "MCP", "Customers", "Pricing", "Log in", "Join for free" — mengikuti chrome halaman Mobbin yang teramati di layar Google Pay pada batch 48.
- Breadcrumb, judul, tombol, dan tag Mobbin (di sekitar gambar): breadcrumb "Explore > Mobile > Screens"; heading "PulsePlay Lab"; kontrol "Save" dan "Copy"; tag "Progress", "Class & Lesson Detail", "Progress Indicator", "Starting & Completing", "Watching Video".
- "Explore similar screens": Gymshark Training and Fitness, Nike Run Club, Aaptiv.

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
| 5 | Ketuk panah kembali, menu tiga titik, atau tautan "At Home guide" | Klik | Elemen tidak diklik/diuji | tidak tercatat | B |
| 6 | Ketuk kartu PulsePlay Lab atau lingkaran minggu | Klik | Elemen tidak diklik/diuji | tidak tercatat | B |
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
- Sumber: https://pulseplaylab.example (di-redirect ke /explore/screens/) — dicek terminal 27 Nov 2026, homepage 454557 byte, CSS 5 file, total 216.117 karakter (36k929q_swb_o.css 203.458; 3ha5wu7u0g784.css 10.059; 3ohl-pjhox78t.css 2.072; 1-2i0gi7nzr2x.css 384; 3n4sswq-arvg8.css 144). Kelima file CSS sama untuk semua halaman Mobbin (stylesheet platform Mobbin, bukan CSS aplikasi PulsePlay Lab).
- Font: **saans** (var(--font-saans), sans-serif); file woff2 `MSaansVF-s.p.1d4j_3v8rgz85.woff2`.
- Warna token: #fff, #111, #141414, #f0f0f0, #f4f4f4; teks --text-primary (var(--neutral-0/100)); latar --background-primary (var(--neutral-0)).
- Prompt box / elemen utama: tidak ada form/prompt box — halaman galeri Mobbin. H1 halaman `<h1 class="text-feature-bold text-text-primary min-w-0 shrink truncate">` "PulsePlay Lab" = 20px, weight 600, line-height 26px; frame layar max-w-[420px]; tombol "Save" dan "Copy" di kanan atas.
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
- Yang BELUM TERAMATI: nilai-nilai di atas hanya berlaku untuk elemen interaktif halaman Mobbin (mis. tombol Save/Copy), BUKAN isi layar yang ditangkap (gambar statis). Gerakan di dalam layar — bar progres, lingkaran minggu, dan daftar timeline PulsePlay Lab — tidak ada di CSS halaman Mobbin dan tidak terukur; 0 elemen `<video>` di HTML mentah; tidak ada blok `<style>` inline.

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
- TIDAK ada navigasi situs PulsePlay Lab di screen ini — itu isi homepage publik, BUKAN aplikasi, dan TIDAK direplika.
- TIDAK ada footer website, copyright, atau kontak PulsePlay Lab di screen ini.
- TIDAK ada pagination, "load more", peta, penampil 3D, atau embed di screen ini.
- Layar terkait di "Explore similar screens" BUKAN bagian replika — hanya kartu konteks sederhana di galeri.

## §12. YANG BELUM PASTI

- Tepi kanan lingkaran minggu "5" terpotong — replika menampilkan terpotong apa adanya.
- Baris detail "Day 2" terpotong di bawah layar yang ditangkap ("35 min | Bench (incline) · Du...") — replika menampilkan terpotong apa adanya.
- Dua paragraf pengantar hanya ringkasan observasi, bukan verbatim — replika menampilkan ringkasan dengan catatan, bukan teks karangan.
- Foto PulsePlay Lab adalah foto berhak cipta — replika memakai panel berlabel, bukan foto asli.
- Perilaku panah kembali, menu tiga titik, tautan "At Home guide", kartu PulsePlay Lab, lingkaran minggu, tombol Mobbin "Save"/"Copy", "See similar", dan layar serupa tidak diuji.
- Footer Mobbin tidak tercatat di observasi ini — tidak direplika.
- Gambar ponsel adalah gambar milik PulsePlay Lab/Mobbin — tidak bisa disalin mentah; replika menggambar penggantinya dengan CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Homepage publik PulsePlay Lab TIDAK sama dengan aplikasi — jangan mencampur isi situs web ke dalam replika screen ini.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
