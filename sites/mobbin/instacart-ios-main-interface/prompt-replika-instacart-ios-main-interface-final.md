# PROMPT FINAL — REPLIKA NightRun Co (MOBBIN, LAYAR SAJA)

Bangun ulang SATU LAYAR yang ditangkap di Mobbin — layar iOS Main NightRun Co aplikasi NightRun Co iOS (https://nightrunco.example) — agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Mobbin cukup layar aja (keputusan Jo 23 Nov 2026): JANGAN bangun aplikasi NightRun Co utuh atau homepage publik. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka. Jangan invent konten yang tidak teramati. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — NightRun Co (MOBBIN, LAYAR SAJA)

- URL Mobbin: https://nightrunco.example
- Jenis: SATU SCREEN aplikasi iOS — iOS Main NightRun Co (BUKAN halaman publik)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- PENTING: yang direplika adalah SATU LAYAR yang ditangkap di Mobbin — layar iOS Main NightRun Co aplikasi NightRun Co iOS — BUKAN halaman publik atau aplikasi NightRun Co utuh. Keputusan Jo 23 Nov 2026: Mobbin cukup layar aja.

## §1. IDENTITAS

- Nama produk: NightRun Co — aplikasi iOS
- Screen: iOS Main NightRun Co
- URL Mobbin: https://nightrunco.example
- Judul halaman Mobbin: "NightRun Co"
- Heading halaman: "NightRun Co"
- Breadcrumb Mobbin: "Explore > Mobile > Screens"
- Tag Mobbin: "Shop & Storefront", "Home", "Browse & Discover", "Badge", "Tab Bar", "Top Navigation Bar", "Avatar", "Creating Account", "Editing & Updating", "Filtering & Sorting", "Onboarding", "Searching & Finding", "Selecting & Choosing", "Subscribing & Upgrading"
- JENIS: screen aplikasi iOS — iOS Main NightRun Co. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Deskripsi/caption Mobbin: "Main app NightRun Co displaying various store options and promotions."
- Tanggal observasi: 26 Nov 2026, 18:49–18:51 +03, live browser cloud Environment 1; halaman di-reload dua kali.
- Bahasa screen: Inggris.
- Akses: tidak ada login dan tidak ada paywall; halaman Mobbin dimuat bebas.

## §2. PETA SITUS

- Arsitektur: SATU SCREEN aplikasi iOS yang ditangkap di galeri Mobbin. Yang direplika hanya SATU screen ini, seperti yang ditangkap Mobbin.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Halaman /pricing, /about, /blog, /contact, /careers TIDAK dibuat untuk layar Mobbin — layar yang ditangkap tidak punya halaman-halaman itu.
- Tautan antar-screen di dalam aplikasi tidak teramati karena Mobbin hanya menampilkan satu screen statis.
- Homepage publik NightRun Co BUKAN bagian dari replika ini dan TIDAK dibuka saat observasi.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan visual tetap pada satu capture). Tidak ada elemen video, tidak ada audio, tidak ada peta, 3D, atau embed di screen ini. Tidak ada mode gelap/terang yang teramati.
- Konteks galeri Mobbin (bagian dari halaman yang direplika sebagai konteks, BUKAN bagian dari screen aplikasi): header Mobbin, breadcrumb, judul + tombol Save/Copy + deskripsi + tag, tombol "See similar", carousel "Explore similar screens" — lihat §7.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar screen |
| Hitam | #1A1A1A | Teks utama dan ikon |
| Hijau gelap | #043522 | Kartu donasi dan hijau NightRun Co |
| Merah | #E5484D | Badge "New" |
| Kuning | #FFD60A | Badge sorotan "$25 off", "$15 off", "In-store prices" |
| Oranye | #FF8A3D | Kartu promo kedua |
| Biru | #1E90FF | Logo Walmart |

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
2. Header: avatar lingkaran, sapaan "Good evening", lokasi "Home" dan "San Francisco, CA 94110" dengan chevron, ikon keranjang belanja di kanan atas
3. Bar pencarian: "Search stores, products, recipes..."
4. Toggle pemenuhan: "Delivery" (terpilih) dan "Pickup"; di bawahnya "Delivery", "in as fast as 30 min", "Groceries, restaurants, alcohol & more", "$0 delivery fees on first 3 orders", tombol "Try free"
5. Baris kategori: "Grocery", "Restaurants" (badge merah "New"), "Alcohol", "Retail"
6. Kartu kredit: "$10", "Unused restaurant credits", "Save $10 per restaurant order over $35", tombol "Order now"
7. Grid toko 4 kolom × 2 baris: Safeway, Lucky, Costco, Sprouts, Draeger's, Walmart, "Show all" — "121 stores"
8. Carousel promo: kartu hijau gelap "Donate groceries & essentials to LA Fire Relief" + kartu oranye kedua terpotong
9. Heading section: "Score touchdown deals", baris "Sprouts Farmers Market" sebagian terlihat
10. Bottom tab bar (4 tab terlihat): "Home" (aktif), "Restaurants" (badge "New"), "Buy it again", "Flyers"
11. Bar home-indicator iPhone

## §7. PER SECTION

- Status bar: "9:41", dengan ikon sinyal, Wi-Fi, dan baterai.
- Header: avatar lingkaran, sapaan "Good evening", lokasi "Home" dan "San Francisco, CA 94110" dengan chevron, dan ikon keranjang belanja di kanan atas. Avatar asli diganti panel lingkaran berlabel.
- Bar pencarian: "Search stores, products, recipes...".
- Toggle pemenuhan: "Delivery" (terpilih) dan "Pickup"; di bawahnya "Delivery", "in as fast as 30 min", "Groceries, restaurants, alcohol & more", "$0 delivery fees on first 3 orders", tombol "Try free".
- Baris kategori: "Grocery", "Restaurants" (dengan badge merah "New"), "Alcohol", "Retail".
- Kartu kredit: "$10", "Unused restaurant credits", "Save $10 per restaurant order over $35", tombol "Order now".
- Grid toko, baris 1: "Safeway R..." — "By 5:50am"; "Lucky Sup..." — "$25 off"; "Safeway" — "By 6:30am"; "Costco" — "By 10:00am". Baris 2: "Sprouts Fa..." — "$15 off"; "Draeger's..." — "By 8:00am"; "Walmart" — "In-store prices"; "Show all" — "121 stores" (ikon panah). Logo toko asli diganti panel berlabel.
- Carousel promo: kartu hijau gelap "Donate groceries & essentials to LA Fire Relief", tombol "Donate items"; kartu oranye kedua terpotong di tepi kanan.
- Heading section: "Score touchdown deals", diikuti baris yang sebagian terlihat "Sprouts Farmers Market".
- Bottom tab bar (4 tab terlihat): "Home" (aktif), "Restaurants" (dengan badge merah "New"), "Buy it again", "Flyers", di atas home indicator iPhone.
- Harga/uang: "$10" (kredit restoran yang belum dipakai); "$10 per restaurant order over $35" (minimum untuk kredit); "$0 delivery fees on first 3 orders"; "$25 off" (Lucky); "$15 off" (Sprouts). Tidak ada saldo, total keranjang, atau harga item yang terlihat.
- Header Mobbin (konteks galeri — BUKAN bagian screen aplikasi): "MCP", "Customers", "Pricing", "Log in", "Join for free" — mengikuti chrome halaman Mobbin yang teramati di layar Google Pay pada batch 48.
- Breadcrumb, judul, tombol, dan tag Mobbin (di sekitar gambar): breadcrumb "Explore > Mobile > Screens"; heading "NightRun Co"; kontrol "Save" dan "Copy"; tag "Shop & Storefront", "Home", "Browse & Discover", "Badge", "Tab Bar", "Top Navigation Bar", "Avatar", "Creating Account", "Editing & Updating", "Filtering & Sorting", "Onboarding", "Searching & Finding", "Selecting & Choosing", "Subscribing & Upgrading".
- "Explore similar screens": Uber Eats, Deliveroo, foodpanda, Grubhub, DoorDash.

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
| 5 | Ketuk bar pencarian, toggle Delivery/Pickup, atau kategori | Klik | Elemen tidak diklik/diuji | tidak tercatat | B |
| 6 | Ketuk kartu toko, kartu kredit, tombol promo, atau item tab bar | Klik | Elemen tidak diklik/diuji | tidak tercatat | B |
| 7 | Efek hover | Hover | Efek hover tidak terverifikasi | 150ms cubic-bezier(.4, 0, .2, 1) (transisi umum .transition, default CSS Mobbin) | B |
| 8 | Layout mobile halaman Mobbin | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 9 | Gerakan carousel promo | Page load | Komponen carousel ada tetapi gerakan carousel tidak teramati | tidak tercatat | B |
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
- Sumber: https://nightrunco.example — dicek terminal 27 Nov 2026, homepage 475,335 byte, CSS 5 file, total 216.117 karakter (36k929q_swb_o.css 203.458; 3ha5wu7u0g784.css 10.059; 3ohl-pjhox78t.css 2.072; 1-2i0gi7nzr2x.css 384; 3n4sswq-arvg8.css 144). Kelima file CSS ini sama untuk semua halaman Mobbin — stylesheet platform Mobbin, BUKAN CSS aplikasi yang layarnya ditangkap.
- Font: **saans** (var(--font-saans), sans-serif); file woff2 `MSaansVF-s.p.1d4j_3v8rgz85.woff2`.
- Warna token: teks utama --text-primary var(--neutral-100) = 0 0% 8%; teks sekunder --text-secondary var(--neutral-60) = 0 0% 44%; latar putih --neutral-0 = 0 0% 100%; hex tersering #fff, #f0f0f0, #111, #141414, #000, #f4f4f4.
- Prompt box / elemen utama: H1 halaman Mobbin `<h1 class="text-feature-bold text-text-primary min-w-0 shrink truncate">` (font-size 20px, weight 600, line-height 26px); container max-w-[1728px]; frame layar max-w-[420px]; tidak ada inline style transition di HTML mentah (0 kemunculan).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Transisi umum elemen interaktif (.transition) | 150ms | cubic-bezier(.4, 0, .2, 1) | 36k929q_swb_o.css (--default-transition-duration:.15s; --default-transition-timing-function:cubic-bezier(.4, 0, .2, 1)) |
| Enter / exit | 100ms | ease-out | CSS (enter var(--tw-in-duration,.1s) ease-out; exit var(--tw-out-duration,.1s) ease-out) |
| Slide-down / slide-up | 300ms | cubic-bezier(.87,0,.13,1) | CSS (RkL0Vq_slide-down / RkL0Vq_slide-up .3s) |
| Fade-out / wiggle | 300ms | ease-out | CSS (fade-out .3s ease-out; wiggle .3s ease-out) |
| Animasi navbar | 200ms | linear | CSS (--navbar-animation-duration:.2s) |
| Spinner | 800ms linear infinite | linear | CSS (--spinner-animation-duration:.8s) |
| Shimmer | 2,5s ease-in-out infinite | ease-in-out | CSS (shimmer var(--animation-duration,2.5s) ease-in-out infinite) |
| Pulse | 1,5s ease-in-out infinite | ease-in-out | CSS (pulse 1.5s ease-in-out infinite) |
| Flash | 1s ease-in-out | ease-in-out | CSS (flash 1s ease-in-out) |
| Spin | 5s linear infinite | linear | CSS (spin 5s linear infinite) |
| Dot-loader fade | 0,75s infinite | — | CSS (XDzCQG_dot-loader-fade .75s infinite) |
| Kelas durasi Tailwind | 100 / 150 / 200 / 240 / 300ms | — | CSS (.duration-100/150/200/240/300) |
- Layout & mobile: H1 halaman Mobbin 20px / weight 600 / line-height 26px (.text-feature-bold); container max-w-[1728px]; frame layar max-w-[420px]; breakpoint min-width 720 / 840 / 1024 / 1280 / 1536 / 1920px (juga 550 / 768 / 1200 / 1440 / 2100px); radius tersering 8px (5×), 9999px pill (5×), 16px (4×), 24px (4×); `prefers-reduced-motion: reduce` ada (5 kemunculan).
- Yang BELUM TERAMATI: semua nilai di atas adalah CSS platform Mobbin, BUKAN CSS aplikasi yang layarnya ditangkap (foodpanda / Uber Eats / NightRun Co / Wolt / Shake Shack) — isi layar adalah gambar statis, jadi tidak ada durasi gerakan layar yang bisa diukur dari code; 0 elemen `<video>` di HTML mentah (konsisten dengan observasi); durasi carousel di layar, pop-up, modal, dan animasi masuk tidak ada di CSS yang terambil; nilai transisi umum 150ms hanya berlaku untuk elemen interaktif halaman Mobbin (mis. tombol Save/Copy), bukan isi layar yang ditangkap.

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
- TIDAK ada navigasi situs NightRun Co di screen ini — itu isi homepage publik, BUKAN aplikasi, dan TIDAK direplika.
- TIDAK ada footer website, copyright, atau kontak NightRun Co di screen ini.
- TIDAK ada pagination, "load more", peta, penampil 3D, atau embed di screen ini.
- Layar terkait di "Explore similar screens" BUKAN bagian replika — hanya kartu konteks sederhana di galeri.

## §12. YANG BELUM PASTI

- Nama toko yang terpotong ("Safeway R...", "Lucky Sup...", "Sprouts Fa...", "Draeger's...") — replika menampilkan terpotong apa adanya, tanpa melengkapi.
- Teks kartu promo oranye kedua yang sebagian di luar layar (hanya fragmen seperti "Fin..." dan "Sho..." yang terlihat) — replika menampilkan kartu terpotong dengan panel berlabel, tanpa mengarang isinya.
- Konten di bawah "Score touchdown deals" di bawah baris "Sprouts Farmers Market", yang sebagian tertutup tab bar — replika menampilkan baris sebagian terlihat apa adanya.
- Belum pasti ada tab kelima di luar empat tab yang terlihat — replika hanya menampilkan 4 tab yang teramati, tanpa menambah tab kelima.
- Perilaku bar pencarian, toggle, kategori, kartu toko/kredit/promo, item tab bar, tombol Mobbin "Save"/"Copy", "See similar", dan layar serupa tidak diuji.
- Footer Mobbin tidak tercatat di observasi ini — tidak direplika.
- Gambar ponsel adalah gambar milik NightRun Co/Mobbin — tidak bisa disalin mentah; replika menggambar penggantinya dengan CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Homepage publik NightRun Co TIDAK sama dengan aplikasi — jangan mencampur isi situs web ke dalam replika screen ini.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
