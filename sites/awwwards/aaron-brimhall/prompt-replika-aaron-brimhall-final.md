# PROMPT FINAL — REPLIKA Camille Laurent

Bangun ulang website Camille Laurent (https://camillelaurent.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Citra bergerak hero/generator diganti panel berlabel + animasi CSS sederhana, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Camille Laurent

- URL: https://camillelaurent.example
- Jenis situs: portfolio fotografer otomotif/aksi
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Camille Laurent
- URL: https://camillelaurent.example
- Jenis situs: portfolio — satu halaman panjang (fotografer aksi & otomotif) + halaman about
- Tanggal observasi: 26 Nov 2026 ~21:12–21:18 +03 — pemeriksaan visual live oleh Agot sendiri via browser; homepage di-reload dua kali
- Judul halaman: "Camille Laurent | Camille Laurent"

## §2. PETA SITUS

Situs dengan halaman: homepage (satu halaman panjang); /about termuat; /pricing, /blog, /contact, /careers 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (satu halaman panjang) |
| Pricing | /pricing | 404 (judul "Not Found | Camille Laurent", heading "YOU LOST BRO?" dengan ikon dokumen "!" abu-abu) |
| About | /about | Termuat (judul "About | Camille Laurent", potret, ringkasan biografi, daftar klien) |
| Blog | /blog | 404 (halaman "YOU LOST BRO?" yang sama seperti /pricing) |
| Contact | /contact | 404 (halaman "YOU LOST BRO?" yang sama; "CONTACT" di header adalah tombol dialog, bukan tautan ke URL ini) |
| Careers | /careers | 404 (halaman "YOU LOST BRO?" yang sama) |

Catatan peta situs:

- Tidak ada redirect yang teramati; setiap alamat tetap di URL yang dimasukkan.
- Penilaian 404 di atas dari judul browser dan konten "Not Found" / "YOU LOST BRO?" di halaman; tidak ada alat kode status HTTP terpisah yang dipakai.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar utama |
| Putih | #FFFFFF | Tipografi dan fotografi |
| Pink panas / magenta | #FF2E88 | Blok logo, garis, highlight, detail kecil |
| Abu-abu | #888888 | Fotografi hitam-putih |

## §4. TIPOGRAFI

- Monogram "AB" bergaya gothic.
- Tipografi display besar putih.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Hero layar penuh, section scroll satu kolom, grid galeri tile gambar besar, strip brand horizontal, lalu section shop, image-generator, dan footer.
- Citra sebagian besar fotografi otomotif/aksi hitam-putih dan berwarna; ikon minimal — monogram "AB" bergaya gothic, mark grid/titik kecil di samping "IMAGE GENERATOR", dan tautan sosial berupa teks, bukan ikon gambar.
- Tidak ada cookie banner yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):

1. Header: blok logo "AB" pink di kiri, "GALLERY", "ABOUT", "CONTACT" (tombol membuka dialog, bukan halaman), dan di kanan "IMAGE GENERATOR →"
2. Hero: monogram "AB" putih besar yang diisi wajah fotografis bergerak, dengan "Camille Laurent©" dan "LOOKS LIKE CGI" di bawahnya, plus jam yang tampak live bertuliskan "09:16 PM" dan teks yang teracak/glitching
3. "Dive into the world of Camille Laurent" — pengantar singkat (diringkas: fotografi dinamis, berenergi tinggi, berbasis perjalanan dengan kesenangan sebagai prinsipnya); latar fotografis bergerak
4. Galeri proyek besar, dengan tile: "BMW", "ASTON MARTIN", "HARLEY DAVIDSON", "100% EYEWEAR", "MB&F WATCHES", "PURPLE BRAND", "ALPINESTARS", "LAMBORGHINI", "BOSS", "FERRARI", "ALL TERRA", "DJI", "GT3RS", "DOLCE & GABBANA", "RYFT", "LONELY GHOST", "ROYAL ENFIELD", "ONE WHEEL", "PERSONAL PROJECTS", "INFINITI", "CAKE MOTORCYCLES", "BELLINI NAUTICA", "CAN-AM", "ZERO MOTORCYCLES", "NASCAR", "THENX" dan "TAMED PSYCHOTIC"
5. "THOSE WHO GET IT" — baris brand: "BMW", "Aston Martin", "Harley-Davidson", "100% Eyewear", "Bellini Nautica", "MB&F", "Lamborghini", "Alpinestars", "Ferrari", "Dolce & Gabbana", "Infiniti" dan "Ducati" (yang terakhir hanya ditampilkan sebagai gambar)
6. "SHOP PRINTS" — "Ready-to-hang photography"
7. "IMAGE GENERATOR" — "Enter a few words and watch them shift into unexpected visuals.", dengan "POWERED BY", "ARTISTIC INTELLIGENCE", "LIVE", contoh "snow & speed", "tokenizing · 2 tokens", "resolving… 14/28", "AB-1 · SAMPLING", "SEED 809987", "1.75", tombol "ENTER THE IMAGE GENERATOR →", tombol "Pause the live demo", label "RAW" dan "VISION"
8. Footer: "LET'S MAKE SOMETHING", tombol "Open channel", tautan sosial "INSTAGRAM", "TIKTOK", "BEHANCE", "YOUTUBE", "©2026 Camille Laurent", "DESIGNED & BUILT BY", "BEEMSTUDIO", "BACK TO TOP"

Halaman /about:

1. "Camille Laurent", "SUBJECT FILE", "DISCIPLINE", "ACTION & AUTOMOTIVE PHOTOGRAPHY", "TRAINING", "SELF-TAUGHT", "FILES", "27 PROJECTS" dan "CLIENT LOG" (potret, ringkasan biografi, daftar klien)

Halaman 404 (/pricing, /blog, /contact, /careers — sama):

1. "YOU LOST BRO?" dengan ikon dokumen "!" abu-abu (judul "Not Found | Camille Laurent")

## §7. PER SECTION

- Header: blok logo "AB" pink di kiri, "GALLERY", "ABOUT", "CONTACT" (tombol membuka dialog, bukan halaman), dan di kanan "IMAGE GENERATOR →".
- Hero: monogram "AB" putih besar yang diisi wajah fotografis bergerak, dengan "Camille Laurent©" dan "LOOKS LIKE CGI" di bawahnya, plus jam yang tampak live bertuliskan "09:16 PM" dan teks yang teracak/glitching.
- "Dive into the world of Camille Laurent": pengantar singkat (diringkas: fotografi dinamis, berenergi tinggi, berbasis perjalanan dengan kesenangan sebagai prinsipnya); latar fotografis bergerak.
- Galeri proyek: tile "BMW", "ASTON MARTIN", "HARLEY DAVIDSON", "100% EYEWEAR", "MB&F WATCHES", "PURPLE BRAND", "ALPINESTARS", "LAMBORGHINI", "BOSS", "FERRARI", "ALL TERRA", "DJI", "GT3RS", "DOLCE & GABBANA", "RYFT", "LONELY GHOST", "ROYAL ENFIELD", "ONE WHEEL", "PERSONAL PROJECTS", "INFINITI", "CAKE MOTORCYCLES", "BELLINI NAUTICA", "CAN-AM", "ZERO MOTORCYCLES", "NASCAR", "THENX" dan "TAMED PSYCHOTIC".
- "THOSE WHO GET IT": baris brand "BMW", "Aston Martin", "Harley-Davidson", "100% Eyewear", "Bellini Nautica", "MB&F", "Lamborghini", "Alpinestars", "Ferrari", "Dolce & Gabbana", "Infiniti" dan "Ducati" (yang terakhir hanya ditampilkan sebagai gambar).
- "SHOP PRINTS": "Ready-to-hang photography".
- "IMAGE GENERATOR": "Enter a few words and watch them shift into unexpected visuals.", "POWERED BY", "ARTISTIC INTELLIGENCE", "LIVE", contoh "snow & speed", "tokenizing · 2 tokens", "resolving… 14/28", "AB-1 · SAMPLING", "SEED 809987", "1.75", tombol "ENTER THE IMAGE GENERATOR →", tombol "Pause the live demo", label "RAW" dan "VISION".
- Footer: "LET'S MAKE SOMETHING", tombol "Open channel", "INSTAGRAM", "TIKTOK", "BEHANCE", "YOUTUBE", "©2026 Camille Laurent", "DESIGNED & BUILT BY", "BEEMSTUDIO", "BACK TO TOP".
- Halaman /about: "Camille Laurent", "SUBJECT FILE", "DISCIPLINE", "ACTION & AUTOMOTIVE PHOTOGRAPHY", "TRAINING", "SELF-TAUGHT", "FILES", "27 PROJECTS" dan "CLIENT LOG".
- Halaman 404: "YOU LOST BRO?" dengan ikon dokumen "!" abu-abu.
- Harga/uang: TIDAK ada. Tidak ada harga, simbol mata uang, atau jumlah yang terlihat di homepage, /about, atau halaman 404. Angka yang terlihat bukan harga: loader "100", "27 PROJECTS", "SEED 809987", "1.75", "28/28", "2 tokens" dan "©2026".

## §8. KOMPONEN & INTERAKSI

- Loader menampilkan monogram "AB" putih di atas hitam dengan "100" dan karakter teracak yang berubah.
- Gambar monogram hero berubah antar tampilan, konsisten dengan citra video/bergerak; section "Dive into…" memiliki latar fotografis bergerak.
- Halaman /about terbuka melalui transisi pixel-dissolve.
- Image generator adalah demo live: huruf teracak dan berubah, gambar pixelated berangsur ter-resolve, dengan "resolving… 14/28", "SAMPLING" dan "LIVE" yang ditampilkan.
- Tidak ada carousel atau efek hover yang diuji. Tidak ada audio yang berputar selama 5 detik mendengarkan di homepage. Durasi tidak ditiming. Tidak ada video player terpisah atau kontrol autoplay yang terlihat; citra bergerak tampil sebagai gerakan latar/hero, dengan foto diam sebagai konten fallback di galeri.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader "AB" + "100" + karakter scramble | Page load | Loader menampilkan monogram "AB" putih di atas hitam dengan "100" dan karakter teracak yang berubah — di replika diganti loader berlabel dengan scramble CSS | tidak tercatat | V |
| 2 | Gambar monogram hero berubah antar tampilan | Page load | Gambar monogram hero berubah antar tampilan, konsisten dengan citra video/bergerak — di replika diganti panel berlabel yang berganti + animasi CSS sederhana, BUKAN tag video | autoplay=true (data-player-autoplay, .bunny-bg) + muted + playsInline terverifikasi di HTML mentah; durasi klip tidak tercatat | V |
| 3 | Latar fotografis bergerak di section "Dive into…" | Scroll | Section "Dive into the world of Camille Laurent" memiliki latar fotografis bergerak | tidak tercatat | V |
| 4 | Transisi pixel-dissolve ke halaman /about | Klik | Halaman /about terbuka melalui transisi pixel-dissolve | tidak tercatat | V |
| 5 | Image generator live demo | Page load | Image generator adalah demo live: huruf teracak dan berubah, gambar pixelated berangsur ter-resolve, dengan "resolving… 14/28", "SAMPLING" dan "LIVE" — di replika diganti demo berlabel dengan scramble + resolve CSS/JS | tidak tercatat | V |
| 6 | Jam live "09:16 PM" | Page load | Jam yang tampak live bertuliskan "09:16 PM" — di replika diganti jam live sederhana | tidak tercatat | V |
| 7 | Tile proyek galeri | Klik | Tile proyek galeri mana pun tidak diklik/dibuka/diuji | tidak tercatat | B |
| 8 | "SHOP PRINTS" | Klik | "SHOP PRINTS" tidak diklik/diuji; harga di dalamnya tidak diuji | tidak tercatat | B |
| 9 | "ENTER THE IMAGE GENERATOR" | Klik | "ENTER THE IMAGE GENERATOR" tidak diklik/diuji | tidak tercatat | B |
| 10 | Dialog "Contact" / "Open channel" | Klik | Dialog "Contact" / "Open channel" tidak diklik/dibuka/diuji | tidak tercatat | B |
| 11 | Tautan sosial | Klik | Tautan sosial ("INSTAGRAM", "TIKTOK", "BEHANCE", "YOUTUBE") tidak diklik/diuji | tidak tercatat | B |
| 12 | "BACK TO TOP" | Klik | "BACK TO TOP" tidak diklik/diuji | tidak tercatat | B |
| 13 | Form | Klik | Form apa pun tidak diklik/diuji | tidak tercatat | B |
| 14 | Teks hero/generator glitching saat capture | Page load | Teks hero dan generator yang sengaja teracak/glitching tidak terbaca jelas pada saat capture | tidak tercatat | B |
| 15 | Teks logo brand kecil di strip | Scroll | Teks logo brand kecil di strip "THOSE WHO GET IT" tidak terbaca jelas | tidak tercatat | B |
| 16 | Gambar gagal decode di beberapa screenshot | Page load | Satu gambar di beberapa screenshot dilaporkan sebagai tidak tersedia/gagal decode | tidak tercatat | B |
| 17 | Efek hover | Hover | Efek hover tidak diuji | 400ms (all, tile galeri .other-collection-item, webflow.min.css) | B |
| 18 | Durasi animasi | Page load | Durasi tidak ditiming | tidak tercatat | B |
| 19 | Layout mobile/responsif | Resize | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 20 | Video player terpisah / kontrol autoplay | Page load | TIDAK ADA video player terpisah atau kontrol autoplay yang terlihat; citra bergerak tampil sebagai gerakan latar/hero | tidak tercatat | X |
| 21 | Carousel | Page load | TIDAK ADA carousel yang terverifikasi | tidak tercatat | X |
| 22 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 23 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |

Documented: 6 movement(s). Not observed: 17 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://camillelaurent.example — dicek terminal 27 Nov 2026, homepage 120.691 byte, CSS 2 file, total 91.142 karakter (lenis.css 513; webflow.shared.min.css 90.629).
- Font: IBM Plex Mono (mono) + Inter Variable (body); tidak ada file woff2 di HTML/CSS mentah (font dimuat via layanan eksternal).
- Warna token: pink #fe019a (11×), #101010, #fafafa; token --black, --pink #fe019a.
- Prompt box / elemen utama: tidak ada prompt box; tile galeri .other-collection-item — transition all .4s; gambar slider .slider-main_img/.slider-main_gif — opacity .45s (crossfade img/gif); garis bawah nav .nav---link-line — transform 1s.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber |
| Tile galeri (all) | 400ms | — | webflow.min.css |
| Crossfade img/gif slider (opacity) | 450ms | — | webflow.min.css |
| Garis bawah nav (transform) | 1s | — | webflow.min.css |
| Tombol (background-color) | 400ms | — | webflow.min.css |
| Spinner (spin) | 800ms | linear infinite | webflow.min.css |
- Layout & mobile: H1 tidak ada di HTML mentah (monogram hero "AB" adalah video/gambar, bukan teks H1); h1 di CSS Webflow 38px; breakpoint max-width 991/767/479px (Webflow, desktop-first); radius tersering 3px, 50%; prefers-reduced-motion: reduce tidak ada.
- Yang BELUM TERAMATI: durasi loader scramble "AB"/"100" (JS); durasi transisi pixel-dissolve ke /about (JS/canvas); durasi demo image generator (JS, sampling); durasi jam live (JS); 1 elemen <video> di HTML mentah — video latar hero .bunny-bg__video (preload auto, muted, playsInline; wrapper data-player-autoplay="true", data-player-activated="true") + file .mp4 loop per proyek di aaron-loops.b-cdn.net (BMW, Aston Martin, Alpinestars, dll.) — INI MENJAWAB observasi browser: monogram hero yang berubah antar tampilan adalah video latar, bukan gambar statis; durasi tiap klip tidak tercatat.

## §9. ALUR

- Alur tersirat: loader → hero → Dive into… → galeri proyek → THOSE WHO GET IT → SHOP PRINTS → IMAGE GENERATOR → footer.
- Alur lain: tile proyek galeri, "SHOP PRINTS", "ENTER THE IMAGE GENERATOR", dialog "Contact" / "Open channel", tautan sosial, "BACK TO TOP", form — tidak diklik/diuji.
- Tidak ada form yang diisi atau dikirim saat observasi.

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.
- Ukuran layar persis tidak terekam.

## §11. YANG TIDAK ADA

- TIDAK ada harga, simbol mata uang, atau jumlah.
- TIDAK ada halaman pricing, blog, contact, atau careers (semua 404; "CONTACT" header adalah tombol dialog).
- TIDAK ada video player terpisah, kontrol autoplay, carousel, marquee, atau pop-up yang terverifikasi.
- TIDAK ada cookie banner.

## §12. YANG BELUM PASTI

- Tile proyek galeri mana pun, "SHOP PRINTS", "ENTER THE IMAGE GENERATOR", dialog "Contact" / "Open channel", tautan sosial, "BACK TO TOP", atau form apa pun tidak diklik/dibuka/diuji. Harga di dalam Shop Prints atau image generator karena itu tidak diuji.
- Teks hero dan generator yang sengaja teracak/glitching tidak terbaca jelas pada saat capture; teks logo brand kecil di strip tidak terbaca jelas; satu gambar di beberapa screenshot dilaporkan sebagai tidak tersedia/gagal decode.
- Situs sendiri tidak gagal termuat; tidak ada error browser.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
