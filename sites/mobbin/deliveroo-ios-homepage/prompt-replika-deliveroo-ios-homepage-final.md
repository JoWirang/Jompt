# PROMPT FINAL — REPLIKA ChronoBox West (MOBBIN, LAYAR SAJA)

Bangun ulang SATU LAYAR yang ditangkap di Mobbin — layar iOS ChronoBox West aplikasi ChronoBox West iOS (https://chronoboxwest.example) — agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Mobbin cukup layar aja (keputusan Jo 23 Nov 2026): JANGAN bangun aplikasi ChronoBox West utuh atau ChronoBox West publik. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka. Jangan invent konten yang tidak teramati. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — ChronoBox West (MOBBIN, LAYAR SAJA)

- URL Mobbin: https://chronoboxwest.example
- Jenis: SATU SCREEN aplikasi iOS — iOS ChronoBox West (BUKAN halaman publik)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- PENTING: yang direplika adalah SATU LAYAR yang ditangkap di Mobbin — layar iOS ChronoBox West aplikasi ChronoBox West iOS — BUKAN halaman publik atau aplikasi ChronoBox West utuh. Keputusan Jo 23 Nov 2026: Mobbin cukup layar aja.

## §1. IDENTITAS

- Nama produk: ChronoBox West — aplikasi iOS
- Screen: iOS ChronoBox West
- URL Mobbin: https://chronoboxwest.example
- Judul halaman Mobbin: "ChronoBox West"
- Heading halaman: "ChronoBox West"
- Breadcrumb Mobbin: "Explore > Mobile > Screens"
- Tag Mobbin: "Home", "Location & Address", "Card", "Badge", "Search Bar", "Carousel", "Status Dot", "Adding & Creating", "Onboarding", "Subscribing & Upgrading"
- JENIS: screen aplikasi iOS — iOS ChronoBox West. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Deskripsi/caption Mobbin: "ChronoBox West with search bar and various food categories."
- Tanggal observasi: 26 Nov 2026, 18:42–18:44 +03, live browser cloud Environment 1; halaman di-reload dua kali.
- Bahasa screen: Inggris.
- Akses: tidak ada login dan tidak ada paywall; halaman Mobbin dimuat bebas.

## §2. PETA SITUS

- Arsitektur: SATU SCREEN aplikasi iOS yang ditangkap di galeri Mobbin. Yang direplika hanya SATU screen ini, seperti yang ditangkap Mobbin.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Halaman /pricing, /about, /blog, /contact, /careers TIDAK dibuat untuk layar Mobbin — layar yang ditangkap tidak punya halaman-halaman itu.
- Tautan antar-screen di dalam aplikasi tidak teramati karena Mobbin hanya menampilkan satu screen statis.
- ChronoBox West publik ChronoBox West BUKAN bagian dari replika ini dan TIDAK dibuka saat observasi.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan visual tetap pada satu capture). Tidak ada elemen video, tidak ada audio, tidak ada peta, 3D, atau embed di screen ini. Tidak ada mode gelap/terang yang teramati.
- Konteks galeri Mobbin (bagian dari halaman yang direplika sebagai konteks, BUKAN bagian dari screen aplikasi): header Mobbin, breadcrumb, judul + tombol Save/Copy + deskripsi + tag, tombol "See similar", carousel "Explore similar screens" — lihat §7.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar screen |
| Teal ChronoBox West | #00CCBC | Ikon, filter pencarian, dan panah |
| Ungu gelap | #3D2C5B | Banner promo |
| Hitam | #1A1A1A | Teks utama |
| Abu-abu | #6E6E6E | Teks sekunder |

## §4. TIPOGRAFI

- Satu keluarga font: sans khas aplikasi iOS (nama font persis tidak tercatat) — pakai sans sistem yang mirip (-apple-system / system-ui).
- Judul/header screen: sans tebal, ukuran sedang, gelap, rata kiri/tengah sesuai layar.
- Label baris/field: sans tebal untuk label, sans reguler untuk nilai.
- Teks sekunder: sans reguler, abu-abu, ukuran lebih kecil.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.
- Radius sudut: frame ponsel membulat; kartu/field membulat; tombol pill membulat penuh.

## §5. LAYOUT UMUM

- Format: SATU SCREEN PORTRAIT layar ponsel iOS (satu gambar ponsel portrait di tengah latar putih Mobbin, frame ponsel membulat). Layar ditampilkan sebagai gambar datar bersudut membulat di halaman Mobbin putih — tanpa frame perangkat iPhone (file gambar 720×1679 px).
- Status bar iOS di dalam capture: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, dan baterai kanan atas.
- Latar screen tersusun vertikal dari atas ke bawah dalam satu kolom sesuai urutan §6.
- Tidak ada header website, footer website, atau menu navigasi web di dalam screen aplikasi — ini screen aplikasi.

## §6. URUTAN SECTION PER SCREEN (atas ke bawah)

1. Status bar: "9:41", ikon sinyal, Wi-Fi, baterai
2. Header: "Delivery · Now"; "Bukit Batok Eas…" (terpotong, panah lokasi + chevron); ikon hati dan ikon profil dengan titik merah
3. Bar pencarian: "Restaurants, groceries, dishes", ikon filter teal
4. Baris kategori: "Grocery", "Offers", "Chinese", "Japanese", "Weste…" (terpotong)
5. Carousel banner promo: "SWIPE FOR MORE DEALS"; "$0 DELIVERY FOR ALL YOUR MEALS"; "EXPLORE NOW →"; banner kedua oranye sebagian terlihat di tepi kanan
6. "Top picks in your neighbourhood": kartu Cedele + kartu kedua terpotong
7. "Offers near you" dengan panah teal; hanya tepi atas kartu di bawahnya yang terlihat
8. Bar home-indicator hitam

## §7. PER SECTION

- Status bar: "9:41", dengan ikon sinyal, Wi-Fi, dan baterai.
- Header: "Delivery · Now"; "Bukit Batok Eas…" (terpotong, dengan panah lokasi dan chevron); ikon hati dan ikon profil dengan titik merah. Tidak ada sapaan yang terlihat.
- Bar pencarian: "Restaurants, groceries, dishes", dengan ikon filter teal.
- Baris kategori: "Grocery", "Offers", "Chinese", "Japanese", "Weste…" (terpotong).
- Carousel banner promo: "SWIPE FOR MORE DEALS"; "$0 DELIVERY FOR ALL YOUR MEALS"; "EXPLORE NOW →". Banner kedua, oranye, hanya sebagian terlihat di tepi kanan.
- "Top picks in your neighbourhood": kartu pertama "20% off selected items"; "Cedele BAKERY KITCHEN"; "TOP RATED ON ChronoBox West"; "UP TO 30% OFF"; "(89)"; "15 – 25 min"; "Cedele Bakery Kitchen"; "4.5 Excellent (500+)"; "1.9 km away · Free delivery". Kartu kedua, sebagian terpotong: "Spend $2…"; "Get 30%…"; "Canton …"; "4.7 Ex…"; "2.2 km aw…". Foto makanan asli diganti panel berlabel (foto berhak cipta) — lihat laporan beda.
- "Offers near you" dengan panah teal; hanya tepi atas kartu di bawahnya yang terlihat.
- Bawah: tidak ada bottom tab bar yang terlihat — capture berakhir di bawah "Offers near you", dengan bar home-indicator hitam. Strip gelap di paling bawah, "ChronoBox West" / "curated by Mobbin", adalah watermark Mobbin, bukan bagian dari aplikasi — TIDAK direplika di dalam layar.
- Harga/uang: "$0" ("$0 DELIVERY FOR ALL YOUR MEALS"); "20% off selected items"; "UP TO 30% OFF"; "Spend $2…" dan "Get 30%…" (keduanya terpotong, jadi angka lengkapnya tidak dapat dibaca); "Free delivery". Tidak ada saldo, harga item, atau total yang terlihat.
- Header Mobbin (konteks galeri — BUKAN bagian screen aplikasi): "MCP", "Customers", "Pricing", "Log in", "Join for free" — mengikuti chrome halaman Mobbin yang teramati di layar Google Pay pada batch 48.
- Breadcrumb, judul, tombol, dan tag Mobbin (di sekitar gambar): breadcrumb "Explore > Mobile > Screens"; heading "ChronoBox West"; kontrol "Save" dan "Copy"; tag "Home", "Location & Address", "Card", "Badge", "Search Bar", "Carousel", "Status Dot", "Adding & Creating", "Onboarding", "Subscribing & Upgrading".
- "Explore similar screens": Baemin, Postmates, Gojek, Glovo, Instacart, Uber Eats, iFood, Rappi, Swiggy, DoorDash, Zomato, Grubhub, talabat, Uber, Grab.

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
| 5 | Ketuk bar pencarian atau tile kategori | Klik | Elemen tidak diklik/diuji | tidak tercatat | B |
| 6 | Ketuk kartu restoran, "Offers near you", atau ikon header (hati/profil/lokasi) | Klik | Elemen tidak diklik/diuji | tidak tercatat | B |
| 7 | Efek hover | Hover | Efek hover tidak terverifikasi | 150ms cubic-bezier(.4, 0, .2, 1) (transition umum .transition, default CSS Mobbin) | B |
| 8 | Layout mobile halaman Mobbin | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 9 | Gerakan carousel banner promo | Page load | Komponen carousel ada ("SWIPE FOR MORE DEALS") tetapi gerakan carousel tidak teramati | tidak tercatat | B |
| 10 | Loader / preloader | Page load | TIDAK ADA loader atau preloader yang terlihat | tidak tercatat | X |
| 11 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat; layar yang ditangkap adalah gambar statis | tidak tercatat | X |
| 12 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 13 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 14 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 15 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 16 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 17 | Animasi masuk kartu dan angka | Page load | Elemen tampil sebagai keadaan akhir statis; TIDAK ADA animasi masuk yang teramati | tidak tercatat | X |
| 18 | Autoplay | Page load | TIDAK ADA autoplay yang teramati | tidak tercatat | X |

Documented: 0 movement(s). Not observed: 18 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://chronoboxwest.example — dicek terminal 27 Nov 2026, ChronoBox West 450,882 byte, CSS 5 file, total 216.117 karakter (1-2i0gi7nzr2x.css 384; 36k929q_swb_o.css 203.458; 3ha5wu7u0g784.css 10.059; 3n4sswq-arvg8.css 144; 3ohl-pjhox78t.css 2.072). Tidak ada blok `<style>` inline. Catatan: kelima file CSS sama untuk semua halaman Mobbin (stylesheet platform/aplikasi Mobbin, bukan CSS aplikasi yang layarnya ditangkap).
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
- TIDAK ada navigasi situs ChronoBox West di screen ini — itu isi ChronoBox West publik, BUKAN aplikasi, dan TIDAK direplika.
- TIDAK ada footer website, copyright, atau kontak ChronoBox West di screen ini.
- TIDAK ada pagination, "load more", peta, penampil 3D, atau embed di screen ini.
- Layar terkait di "Explore similar screens" BUKAN bagian replika — hanya kartu konteks sederhana di galeri.

## §12. YANG BELUM PASTI

- Lokasi lengkap ("Bukit Batok Eas…"), kategori terakhir ("Weste…"), nama/rating/jarak lengkap restoran kedua ("Canton …", "4.7 Ex…", "2.2 km aw…"), dan penawaran lengkap "Spend $2…" / "Get 30%…" terpotong — replika menampilkan terpotong apa adanya, tanpa melengkapi.
- Banner promo kedua di tepi kanan dan kartu di bawah "Offers near you" hanya sebagian/tepi atasnya yang terlihat — replika tidak mengarang isinya.
- Layar ditampilkan sebagai gambar datar bersudut membulat di halaman Mobbin putih — tanpa frame perangkat iPhone (file gambar 720×1679 px) — replika memakai bingkai datar, bukan bezel iPhone.
- Strip bawah "ChronoBox West" / "curated by Mobbin" adalah watermark Mobbin, BUKAN bagian aplikasi — tidak direplika di dalam layar.
- Perilaku bar pencarian, kategori, banner promo, kartu restoran, tombol Mobbin "Save"/"Copy", "See similar", dan kartu layar serupa tidak diuji.
- Footer Mobbin tidak tercatat di observasi ini — tidak direplika.
- Gambar ponsel adalah gambar milik ChronoBox West/Mobbin — tidak bisa disalin mentah; replika menggambar penggantinya dengan CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- ChronoBox West publik ChronoBox West TIDAK sama dengan aplikasi — jangan mencampur isi situs web ke dalam replika screen ini.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
