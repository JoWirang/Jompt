# PROMPT FINAL — REPLIKA SynthDrive Co (MOBBIN, LAYAR SAJA)

Bangun ulang SATU LAYAR yang ditangkap di Mobbin — layar SynthDrive Co aplikasi SynthDrive Co Pay iOS (https://synthdriveco.example) — agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Mobbin cukup layar aja (keputusan Jo 23 Nov 2026): JANGAN bangun aplikasi SynthDrive Co Pay utuh atau SynthDrive Co publik. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka. Jangan invent isi di balik bottom sheet atau detail ilustrasi yang tidak terbaca. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — SynthDrive Co (MOBBIN, LAYAR SAJA)

- URL Mobbin: https://synthdriveco.example
- URL setelah redirect (live): https://synthdriveco.example
- Jenis: SATU SCREEN aplikasi iOS — SynthDrive Co (BUKAN SynthDrive Co publik)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.
- PENTING: yang direplika adalah SATU LAYAR yang ditangkap di Mobbin — layar SynthDrive Co aplikasi SynthDrive Co Pay iOS — BUKAN SynthDrive Co publik atau aplikasi SynthDrive Co Pay utuh. Keputusan Jo 23 Nov 2026: Mobbin cukup layar aja.

## §1. IDENTITAS

- Nama produk: SynthDrive Co Pay — aplikasi pembayaran iOS
- Screen: SynthDrive Co — layar SynthDrive Co dengan pesan sambutan dan call to action
- URL Mobbin: https://synthdriveco.example
- URL setelah redirect (live): https://synthdriveco.example
- Judul halaman Mobbin: "SynthDrive Co | Mobbin"
- Heading halaman: "SynthDrive Co"; caption: "SynthDrive Co with welcome message and call to action."
- Breadcrumb Mobbin: "Explore > Mobile > Screens"
- Tag Mobbin: "Acknowledgement & Success", "Bottom Sheet", "Button", "Creating Account", "Switching Account"
- Alt text gambar: "SynthDrive Co containing Bottom Sheet & Button UI elements"
- JENIS: screen aplikasi iOS — SynthDrive Co. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Tanggal observasi: 26 Nov 2026, 18:03–18:05 +03, live browser cloud Environment 1; halaman di-reload dua kali.
- Bahasa screen: Inggris.
- Akses: tidak ada login dan tidak ada paywall; halaman Mobbin dimuat bebas.

## §2. PETA SITUS

- Arsitektur: SATU SCREEN aplikasi iOS yang ditangkap di galeri Mobbin. Yang direplika hanya SATU screen ini, seperti yang ditangkap Mobbin.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Halaman /pricing, /about, /blog, /contact, /careers TIDAK dibuat untuk layar Mobbin — layar yang ditangkap tidak punya halaman-halaman itu.
- Tautan antar-screen di dalam aplikasi tidak teramati karena Mobbin hanya menampilkan satu screen statis.
- SynthDrive Co publik SynthDrive Co Pay BUKAN bagian dari replika ini dan TIDAK dibuka saat observasi.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan visual tetap pada satu capture). Tidak ada elemen video, tidak ada audio, tidak ada peta, 3D, atau embed di screen ini. Tidak ada mode gelap/terang yang teramati.
- Konteks galeri Mobbin (bagian dari halaman yang direplika sebagai konteks, BUKAN bagian dari screen aplikasi): header Mobbin, breadcrumb, judul + tombol Save/Copy + subtitle + tag, tombol "See similar", carousel "Explore similar screens" — lihat §7.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Biru navy gelap | #0B2A5B | Banner hero |
| Biru | #1A73E8 | Tombol "Got it", ikon aksi |
| Putih | #FFFFFF | Bottom sheet, latar halaman |
| Abu-abu muda | #F5F5F5 | Area badan di belakang aksi cepat |
| Hitam | #111111 | Teks utama |
| Abu-abu | #6E6E6E | Teks sekunder |

## §4. TIPOGRAFI

- Satu keluarga font: sans khas aplikasi iOS (nama font persis tidak tercatat) — pakai sans sistem yang mirip (-apple-system / system-ui).
- "Welcome to SynthDrive Co Pay": sans tebal, ukuran sedang, gelap, rata kiri.
- Label aksi cepat ("Send or request", "View offers", "Track spending", "Create a group"): sans reguler, ukuran kecil, gelap, rata tengah di bawah ikon.
- "Businesses": sans tebal, ukuran sedang, gelap.
- "Businesses you've recently paid will show up here": sans reguler, ukuran kecil, abu-abu.
- Tombol "Got it": sans medium, putih, di atas biru.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.
- Radius sudut: frame ponsel membulat; bottom sheet atas membulat; tombol aksi dan "Got it" membulat.

## §5. LAYOUT UMUM

- Format: SATU SCREEN PORTRAIT layar ponsel iOS (satu gambar ponsel portrait di tengah latar putih Mobbin, frame ponsel membulat).
- Status bar iOS di dalam capture: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, dan baterai kanan atas.
- Latar screen tersusun vertikal dari atas ke bawah dalam satu kolom: baris header, hero ilustrasi besar, baris empat aksi cepat yang sama besar, section empty-state "Businesses", lalu bottom sheet putih, lalu bar home-indicator iOS.
- Tidak ada header website, footer website, atau menu navigasi web di dalam screen aplikasi — ini screen aplikasi.
- Tidak ada bottom tab bar yang terlihat — area bawah tertutup bottom sheet.

## §6. URUTAN SECTION PER SCREEN (atas ke bawah)

1. Status bar: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, baterai kanan atas
2. Baris header: ikon pencarian (kaca pembesar) kiri; ikon lingkaran tanpa label dan lingkaran avatar "J" dengan "$0" di bawahnya kanan
3. Hero/banner: adegan ilustrasi biru gelap (kota, orang, seseorang dengan anjing, pohon palem) dengan logo "G Pay" di tengah
4. Empat tombol aksi cepat sebaris: "Send or request", "View offers", "Track spending", "Create a group"
5. Section "Businesses": heading "Businesses" + baris empty-state "Businesses you've recently paid will show up here" (dengan ikon toko kecil)
6. Bottom sheet putih: heading "Welcome to SynthDrive Co Pay", teks pendek, ilustrasi ponsel dengan lonceng kuning, tombol biru selebar layar "Got it"
7. Bar home-indicator iOS di paling bawah

## §7. PER SECTION

- Status bar: "9:41" kiri atas; ikon sinyal seluler, Wi-Fi, baterai kanan atas.
- Baris header: ikon pencarian (kaca pembesar) di kiri; di kanan, ikon lingkaran tanpa label dan lingkaran avatar "J" dengan "$0" di bawahnya.
- Hero/banner: adegan ilustrasi biru gelap (kota, orang, seseorang dengan anjing, pohon palem) dengan logo "G Pay" di tengah. Detail halus ilustrasi (figur/bangunan kecil) tidak terbaca jelas — replika memakai panel ilustrasi berlabel.
- Empat aksi cepat: "Send or request" (ikon tanda dolar), "View offers" (ikon tag harga), "Track spending" (ikon grafik batang), "Create a group" (ikon orang-plus) — masing-masing ikon di atas labelnya.
- "Businesses": heading "Businesses"; baris empty-state "Businesses you've recently paid will show up here" dengan ikon toko kecil.
- Bottom sheet: heading "Welcome to SynthDrive Co Pay"; isi teks diringkas sebagai tawaran penawaran eksklusif dan update lewat email dan notifikasi, dengan opsi opt-out/pengaturan di Settings (ringkasan observasi, bukan teks verbatim); ilustrasi kecil ponsel dengan lonceng kuning; tombol biru selebar layar "Got it".
- Home indicator: bar home-indicator iOS di paling bawah. Tidak ada bottom tab bar yang terlihat — area bawah tertutup bottom sheet.
- Harga/uang: hanya satu angka yang terlihat di layar: "$0", di bawah avatar "J" di header. Tidak ada saldo, harga, atau angka lain.
- Header Mobbin (konteks galeri — BUKAN bagian screen aplikasi): "MCP", "Customers", "Pricing", "Log in", "Join for free".
- Breadcrumb, judul, tombol, subtitle, dan tag Mobbin (di sekitar gambar): breadcrumb "Explore > Mobile > Screens"; heading "SynthDrive Co"; caption "SynthDrive Co with welcome message and call to action."; kontrol "Save" dan "Copy" di kanan atas; tombol mengambang "See similar" (UI Mobbin, bukan bagian dari layar yang ditangkap); tag "Acknowledgement & Success", "Bottom Sheet", "Button", "Creating Account", "Switching Account".
- "Explore similar screens": PayPal, Vipps, Venmo, Memrise, GoPay, Kakao Pay, Klarna, Instacart, Waze, Gojek, Setel, Revolut, Notion, LINE, Everyday Rewards, Affirm, Signal, One. Kartu-kartu ini adalah tangkapan layar aplikasi lain di galeri Mobbin, direplika sebagai kartu konteks sederhana (nama yang teramati) — bukan replika penuh layar-layar itu.

## §8. KOMPONEN & INTERAKSI

- Empat tombol aksi cepat: komponen statis di dalam gambar; ketukan tidak diuji.
- Bottom sheet "Welcome to SynthDrive Co Pay" dengan tombol "Got it": tombol tidak diklik/diuji.
- Section "Businesses": empty-state statis.
- Status bar dan home indicator: elemen statis sistem iOS.
- State komponen: state kosong (no data), loading, error, hover, dan disabled TIDAK teramati di screen ini. State teramati: layar SynthDrive Co statis dengan bottom sheet.
- Tidak ada form, keranjang, atau checkout di screen ini.
- Konteks Mobbin: tautan "Save" / "Copy", tombol "See similar", dan kartu "Explore similar screens" ada di halaman galeri; tidak ada yang diklik/diuji.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Klik "See similar" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 2 | Klik "Save" / "Copy" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 3 | Klik kartu "Explore similar screens" | Klik | Kartu tidak diklik/diuji | tidak tercatat | B |
| 4 | Klik link header Mobbin ("MCP", "Customers", "Pricing", "Log in", "Join for free") | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 5 | Tombol "Got it" menutup bottom sheet | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 6 | Ketuk elemen di dalam layar yang ditangkap (aksi cepat, "Businesses") | Klik | Layar adalah gambar statis; ketukan tidak diuji | tidak tercatat | B |
| 7 | Efek hover | Hover | Efek hover tidak terverifikasi | 150ms cubic-bezier(.4, 0, .2, 1) (transition umum .transition, default CSS Mobbin) | B |
| 8 | Layout mobile halaman Mobbin | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 9 | Loader / preloader | Page load | TIDAK ADA loader atau preloader yang terlihat | tidak tercatat | X |
| 10 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat; layar yang ditangkap adalah gambar statis | tidak tercatat | X |
| 11 | Pop-up (selain bottom sheet "Welcome to SynthDrive Co Pay") | Page load | TIDAK ADA pop-up lain yang terlihat | tidak tercatat | X |
| 12 | Modal | Page load | TIDAK ADA modal yang terlihat (selain bottom sheet) | tidak tercatat | X |
| 13 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 14 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 15 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 16 | Carousel di dalam layar | Page load | TIDAK ADA gerakan carousel yang teramati di layar yang ditangkap | tidak tercatat | X |
| 17 | Animasi muncul bottom sheet | Page load | TIDAK ADA animasi muncul yang teramati; bottom sheet tampil sebagai keadaan akhir statis | tidak tercatat | X |
| 18 | Autoplay | Page load | TIDAK ADA autoplay yang teramati | tidak tercatat | X |

Documented: 0 movement(s). Not observed: 18 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://synthdriveco.example — dicek terminal 27 Nov 2026, SynthDrive Co 497.482 byte, CSS 5 file, total 216.117 karakter (1-2i0gi7nzr2x.css 384; 36k929q_swb_o.css 203.458; 3ha5wu7u0g784.css 10.059; 3n4sswq-arvg8.css 144; 3ohl-pjhox78t.css 2.072). Tidak ada blok `<style>` inline. Catatan: kelima file CSS sama untuk semua halaman Mobbin (stylesheet platform/aplikasi Mobbin, bukan CSS aplikasi yang layarnya ditangkap).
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
- Layout & mobile: breakpoint min-width 720/840/1024/1280/1536/1920px; radius tersering 8px, 9999px (pill), 16px, 24px; font-size tersering 14px, 16px; `prefers-reduced-motion: reduce` ada (3+ aturan).
- Yang BELUM TERAMATI: layar yang ditangkap adalah gambar statis — tidak ada gerakan di dalam layar yang bisa diukur dari CSS (CSS yang terambil adalah stylesheet halaman/aplikasi Mobbin, bukan aplikasi yang layarnya ditangkap); durasi klik "Save"/"Copy"/"See similar", ketuk elemen layar, dan animasi bottom sheet/saldo/kartu tidak ada di code; nilai transisi umum di atas hanya berlaku untuk elemen interaktif halaman Mobbin (mis. tombol Save/Copy), bukan untuk isi layar yang ditangkap.

## §9. ALUR

- Tidak ada alur form/keranjang/checkout/pencarian di screen ini.
- Satu-satunya "alur" yang tersirat: ketuk "Got it" untuk menutup bottom sheet sambutan; ketuk aksi cepat untuk mengirim/meminta uang, melihat penawaran, melacak pengeluaran, atau membuat grup — tujuan dan perilaku ketuk tidak teramati (layar statis) dan tidak direplika sebagai alur.

## §10. RESPONSIF

- Screen ini HANYA teramati sebagai SATU SCREEN PORTRAIT aplikasi iOS (satu gambar ponsel portrait di tengah latar putih Mobbin). Tidak ada tampilan desktop/tablet untuk screen ini — screen aplikasi iOS tidak punya versi desktop.
- Ukuran layar persis (model iPhone) tidak terekam. Replika dibangun dengan lebar portrait ponsel (390 px) sebagai pendekatan format layar ponsel, di dalam frame HP sebagai konteks galeri Mobbin.
- Layout mobile halaman Mobbin sendiri BELUM TERVERIFIKASI (hanya desktop yang diamati).

## §11. YANG TIDAK ADA

- TIDAK ada angka uang lain selain "$0" di bawah avatar "J". Tidak ada harga/mata uang/biaya lain.
- TIDAK ada elemen video di screen ini. Tidak ada autoplay/audio.
- TIDAK ada cookie banner, pop-up (selain bottom sheet "Welcome to SynthDrive Co Pay"), modal, atau form di screen ini.
- TIDAK ada loader (tidak ada logo, persen, spinner, bar, atau teks loading).
- TIDAK ada bottom tab bar yang terlihat — area bawah tertutup bottom sheet.
- TIDAK ada navigasi situs SynthDrive Co Pay di screen ini — itu isi SynthDrive Co publik, BUKAN aplikasi, dan TIDAK direplika.
- TIDAK ada footer website, copyright, atau kontak SynthDrive Co Pay di screen ini.
- TIDAK ada pagination, "load more", filter/sort, peta, penampil 3D, atau embed di screen ini.
- Layar terkait (PayPal, Vipps, Venmo, dan lain-lain) BUKAN bagian replika — hanya kartu konteks sederhana di "Explore similar screens".

## §12. YANG BELUM PASTI

- Ikon lingkaran kecil di samping avatar di header tidak terbaca jelas; detail halus ilustrasi hero (figur/bangunan kecil) tidak terbaca jelas.
- Apa pun di balik bottom sheet (konten atau tab bar di bawahnya) tidak dapat dibaca.
- Isi teks bottom sheet di luar heading "Welcome to SynthDrive Co Pay" dan tombol "Got it" hanya tercatat sebagai ringkasan observasi, bukan teks verbatim.
- Perilaku tombol "Got it", "Save", "Copy", "See similar", kartu layar serupa, dan link header Mobbin tidak diuji.
- Footer Mobbin tidak tercatat di observasi ini — tidak direplika.
- Gambar ponsel adalah gambar milik SynthDrive Co Pay/Mobbin — tidak bisa disalin mentah; replika menggambar penggantinya dengan CSS dan mencatatnya sebagai perbedaan di laporan verifikasi.
- SynthDrive Co publik SynthDrive Co Pay TIDAK sama dengan aplikasi — jangan mencampur isi situs web ke dalam replika screen ini.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
