Bangun ulang website Velora Craft agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau ““memperbaiki”” apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Velora Craft

- URL: https://veloracraft.example
- Jenis situs: Tool — 3D logo generator (GIF)
- Tanggal observasi: 27 Nov 2026 (04:59–05:14 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, lalu di-scroll section demi section; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Velora Craft
- URL: https://veloracraft.example
- Jenis situs: Tool — 3D logo generator (judul tab: “Velora Craft MAKER — 2D to 3D Logo Rotation”)
- Tanggal observasi: 27 Nov 2026 (04:59–05:14 +03), viewport desktop 1919×998

## §2. PETA SITUS

Satu halaman panjang. Kelima path 404 polos tidak bermerek yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 polos (“Not Found”) |
| About | /about | 404 polos (identik) — header ABOUT adalah anchor, BUKAN halaman |
| Blog | /blog | 404 polos (identik) |
| Contact | /contact | 404 polos (identik) — header CONTACT adalah anchor, BUKAN halaman |
| Careers | /careers | 404 polos (identik) |

- Header: sticky — tautan “ABOUT”, “EXAMPLES”, “CASES”, “FAQ”, “CONTACT” (anchor, TIDAK diklik), mark logo asterisk hitam kecil di tengah, tombol pill “GENERATOR” dan “EN” (digarisbawahi) di kanan. Tidak ada kontrol header lain yang terlihat.
- Dialog cookie: TIDAK ADA di titik mana pun.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Biru pucat / putih gradien | #EAF2FB / #FFFFFF | Latar halaman |
| Hitam | #111111 | Teks, header, asterisk hero |
| Abu-abu | #888888 | Teks sekunder |
| Biru cerah | #2E6BFF | Aksen tombol, divider |
| Abu-abu muda | #E8E8E8 | Placeholder tile video |
| Emas / perak | #D4AF37 / #C0C0C0 | Asterisk di Pricing / Use Cases |

## §4. TIPOGRAFI

- Hero: sans-serif condensed tebal yang besar.
- Heading section: kapital sans-serif besar yang tipis/ringan (“HOW IT WORKS”, “FEATURES”, “EXAMPLES”, “PRICING”, “USE CASES”, “FAQ”).
- Navigasi: sans-serif uppercase kecil. Body: sans-serif reguler kecil.

## §5. LAYOUT UMUM

- Satu halaman panjang, latar gradien biru pucat ke putih, layout berpusat, lebar, white space lapang, kartu/grid dua kolom.

## §6. URUTAN SECTION PER HALAMAN

Homepage: Header → Hero (“3D LOGO / ROTATION”) → How It Works → Features → Examples → Pricing → Use Cases → FAQ → Final CTA → Footer.
404: “Not Found” + “The requested URL was not found on this server.”

## §7. PER SECTION

### Hero
- H1 hitam raksasa: “3D LOGO / ROTATION”.
- Subheading berpusat: “2D to 3D logo or text to rotation in seconds. Add quality materials, edit background and export it as image, video or GIF.”
- Bentuk asterisk/bintang 3D hitam besar terpotong di tepi kiri.
- Tidak ada harga di hero.

### How It Works
- Heading: “HOW IT WORKS”.
- 3 kartu putih:
  1. “01 Upload Your Logo — Drag or drop your 2D logo to instantly generate a 3D version.”
  2. “02 Customize and Animate — Adjust depth, select materials and add smooth animations.”
  3. “03 Easy Export — Export your design as a GIF, video, image or 3D model.”

### Features
- Heading: “FEATURES”.
- 5 grup, masing-masing dengan empat baris bergaya bullet:
  - “Generator”: “Upload a JPG with background, SVG or transparent PNG”; “Automatic extrusion, bevel and lighting transformation”; “Live preview that updates as you make changes or edits” (di build ditulis ulang “Live view that updates as you make changes or edits” — lihat §12); “Nothing is uploaded on server, it runs on your device”.
  - “Materials”: “Original colors of the logo are the preselected material”; “Chrome, Gold, Rose, Matte, Glass, Silver, Metal etc.”; “Leather, Rust, Marble, Concrete, Ceramic PRO Materials”; “Every month new materials and fonts are uploaded”.
  - “Motion”: “Rotations (L/R), Vertical Spin, Burst Spin, Wave Spin”; “Seamless, frame perfect loops, animation as preview” (di build ditulis ulang “animation as a live render” — lihat §12); “Adjustable speed, logo thickness and zoom for size” (baris keempat ada di teks halaman tetapi tidak ter-render jelas — tidak ditebak).
  - “Export”: “Animated GIF and MP4 video infinite loop”; “Static PNG image and GLB export for 3D object”; “Background color or image and transparent options”; “High resolution, ready for web, social and print”.
  - “Design”: “Interactive 3D logo for any website or social media”; “For clothing brands”; “For streamers or DJs” (baris keempat tidak ter-render jelas — tidak ditebak).
- Divider horizontal biru cerah tipis dengan dua label pill kecil melintasi halaman di antara/seputar section; pill kiri membaca “MATERIAL” di kedua penampakan, pill kanan membaca “CONCRETE” di dekat Features dan “METAL” di dekat Pricing, jadi label kanan berubah seiring halaman berjalan.

### Examples
- Heading: “EXAMPLES”.
- Grid dua kolom berisi enam tile video (konten “3D LOGO” / “ROTATION” yang bergantian). Dalam tampilan browser tile ter-render terutama sebagai placeholder abu-abu/putih polos; tile pertama menampilkan latar bertekstur putih dengan teks 3D hitam “Velora Craft”, dan data halaman mencantumkan beberapa video sebagai “Unable to play media”.
- Tidak ada kontrol carousel, panah atau dot yang terlihat; grid statis.
- Replika pakai panel berlabel abu-abu/putih + tile pertama teks “Velora Craft” + catatan, BUKAN tag video.

### Pricing
- Heading: “PRICING”.
- Dua kartu putih, TANPA angka uang di mana pun:
  - “Free”: “2D to 3D logo preview in seconds” (di build ditulis ulang “2D to 3D logo render in seconds” — lihat §12); “PNG, GIF, MP4 and GLB exports”; “Access to 6 materials”; “Exports with watermark”.
  - “Pro”: “Watermark free exports”; “Access to all materials”; “Access to all animations”; “Unlimited exports”.
- TIDAK ADA harga, simbol mata uang, jumlah, tombol “Buy” atau tombol harga yang terlihat di homepage sama sekali — JANGAN karang harga.

### Use Cases
- Heading: “USE CASES”.
- Empat kartu gambar berjajar: “Profile Image” (gelap, dengan kubus 3D bercahaya), “Presentation” (laptop di atas meja putih), “Social Media” (tangan memegang ponsel yang menampilkan logo 3D hitam di layar biru), dan “Website” (monitor desktop, sebagian tertutup — lihat Animasi).
- Pemeriksaan gambar melaporkan 4 gambar tidak tersedia di posisi scroll ini, meskipun tiga kartu ter-render secara visible — replika pakai panel berlabel + catatan.

### FAQ
- Heading: “FAQ”.
- Lima pertanyaan, semuanya dengan jawaban yang terlihat (diringkas):
  1. “What file formats can I export?” — PNG, GIF, MP4 dan GLB, resolusi tinggi.
  2. “Do I need design experience?” — tidak, upload logo 2D dan tool mengubahnya secara otomatis.
  3. “What materials are available?” — chrome, gold, rose gold, matte black, glass, brushed steel, gradients dan lainnya.
  4. “Is there a watermark?” — ekspor gratis menyertakan watermark kecil, Pro bebas watermark dan dapat dipakai komersial.
  5. “Do you store my uploaded logos?” — tidak, semua pemrosesan terjadi di browser dan file tidak pernah meninggalkan perangkat.
- Tidak ada interaksi expand/collapse yang diuji (klik tidak diizinkan) — replika tampilkan semua jawaban terbuka.

### Final CTA + Footer
- Heading tipis besar: “TRANSFORM YOUR / LOGO TO 3D” dengan tombol pill biru cerah “TRY IT NOW” (TIDAK diklik).
- Baris footer: “All rights reserved © 2026”. TIDAK ADA nama perusahaan, alamat, tautan sosial atau tautan footer lain yang terlihat.
- Satu scroll lagi ke bawah dari footer mengembalikan tampilan ke hero di atas; tidak diselidiki lebih lanjut, karena mungkin perilaku scroll-snap/loop halaman.

### 404 (404.html — template yang sama untuk /pricing /about /blog /contact /careers)
- Judul browser “404 Not Found”, heading serif tebal “Not Found”, satu baris “The requested URL was not found on this server.” di atas halaman putih yang kosong, tanpa header, navigasi, konten atau tautan situs.
- TIDAK ADA konten pricing, about, blog, contact-form atau careers di alamat mana pun ini.

## §8. KOMPONEN & INTERAKSI

- Header sticky dengan anchor ABOUT/EXAMPLES/CASES/FAQ/CONTACT (anchor, BUKAN halaman — jangan bangun subpage).
- Bintang/asterisk 3D raksasa berotasi terus-menerus dan menutupi teks (rotasi CSS + catatan): hitam terpotong di tepi kiri hero, asterisk abu-abu gelap di atas subheading hero, asterisk hitam besar menumpuk kartu “HOW IT WORKS”, asterisk emas di atas kartu Pricing, asterisk perak besar di atas baris “USE CASES”. Bentuk-bentuk ini berulang kali MENUTUPI teks di bawahnya — misalnya subheading hero, kartu “01”, tengah daftar Free, dan kartu Use Cases keempat.
- Konten section muncul di tempatnya saat di-scroll ke tampilan (tidak ada timing fade/slide yang terukur).
- Pill divider “MATERIAL” → “CONCRETE” / “METAL” berubah saat scroll.
- Grid EXAMPLES 6 tile = panel berlabel, BUKAN video.
- FAQ 5 Q&A ditampilkan terjawab langsung (tidak ada accordion yang diklik).
- Satu scroll ekstra melewati footer mengembalikan tampilan ke hero (kemungkinan scroll-snap/loop — hanya satu kali teramati, BELUM terverifikasi).
- Tidak ada loader, carousel, video autoplay, atau efek hover yang teramati.
- Tidak ada form di homepage.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Bintang/asterisk 3D raksasa berotasi terus-menerus | Page load (kontinu) | Bintang/asterisk 3D raksasa berotasi TERUS-MENERUS dan berulang kali MENUTUPI teks — hitam terpotong di tepi kiri hero, abu-abu gelap di atas subheading hero, hitam besar menumpuk kartu HOW IT WORKS, emas di atas kartu Pricing, perak besar di atas baris USE CASES | kontinu, durasi tidak tercatat | Terverifikasi |
| 2 | Konten section muncul di tempatnya saat scroll | Scroll ke tampilan | Konten section muncul di tempatnya saat di-scroll ke tampilan; tidak ada timing fade/slide yang terukur dari tampilan diam | tidak tercatat | Terverifikasi |
| 3 | Pill divider “MATERIAL” → “CONCRETE” / “METAL” berubah saat scroll | Scroll | Pill divider kiri “MATERIAL”; kata di kanan berubah — “CONCRETE” di dekat Features, “METAL” di dekat Pricing | tidak tercatat | Terverifikasi |
| 4 | Hover effect | Hover | Tidak ada efek hover yang diuji atau teramati (hovering/clicking tidak diizinkan) | tidak tercatat | BELUM terverifikasi |
| 5 | Scroll-snap / loop kembali ke hero | Scroll melewati footer | Satu scroll ekstra melewati footer mengembalikan tampilan ke hero (kemungkinan scroll-snap/loop) — hanya satu kali teramati | tidak tercatat | BELUM terverifikasi |
| 6 | FAQ accordion membuka/tutup | Klik | Kelima Q&A FAQ sudah terlihat terjawab di tampilan (tidak ada accordion yang diklik) — replika tampilkan jawaban langsung | tidak tercatat | BELUM terverifikasi |
| 7 | Carousel / kontrol carousel di EXAMPLES | Page load | TIDAK ADA kontrol carousel, panah atau dot — grid EXAMPLES statis | tidak tercatat | TIDAK ada |
| 8 | Loader / spinner / intro | Page load | TIDAK ADA loader, spinner atau animasi intro — hero muncul langsung | 0.8s ease (opacity fade-out .preloader) + mark pulse 2.2s cubic-bezier(.16,1,.3,1) infinite | TIDAK ada |
| 9 | Video autoplay (grid EXAMPLES) | Page load | 6 tile EXAMPLES adalah video di situs asli tetapi ditampilkan sebagai placeholder abu-abu/putih “Unable to play media.” — replika pakai panel berlabel, BUKAN tag video | 20 <video class='ex'> autoplay + loop + muted + playsInline terverifikasi di HTML mentah (data-src 3dlogospin.com, preload='none'); durasi klip tidak tercatat | TIDAK ada |
| 10 | Marquee | Page load | TIDAK ADA marquee | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://veloracraft.example — dicek terminal 27 Nov 2026, homepage 29.660 byte, CSS 2 file, total 117.429 karakter (lato.css 93.770; style.css 23.659).
- Font: Lato (display) + Inter (sans); --display 'Lato', ...; --sans Inter, ...
- Warna token: #000, #fff, aksen biru #1e86e2, #2b2b2b, #4a4a4a.
- Prompt box / elemen utama: tidak ada form/prompt box; H1 .hero__title Lato 900, clamp(3.9rem, 17vw, 15.5rem), line-height .9, letter-spacing -.045em; stage 3D fixed (.stage, canvas Three.js — three.bundle.js).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Mark logo (.mark, pulse scale 1→1.07, opacity .85→1) | 2.2s infinite | cubic-bezier(.16, 1, .3, 1) (--ease-io) | style.css (@keyframes markIn) |
  | Tombol nav CTA orbit (.navcta::before) | 4.2s linear infinite | linear | style.css (@keyframes navctaOrbit) |
  | Stage 3D (.stage, opacity fade-in) | 1.2s | cubic-bezier(.16, 1, .3, 1) | style.css |
  | Preloader (.preloader, opacity + visibility) | 0.8s | cubic-bezier(.22, .61, .36, 1) (--ease) | style.css |
  | Tombol menu (.menu__btn span) | 0.28s (transform) / 0.18s (opacity) | cubic-bezier(.22, .61, .36, 1) | style.css |
  | Sosial footer (.foot__social) | 0.4s (transform) / 0.3s (opacity) | cubic-bezier(.16, 1, .3, 1) | style.css |
  | Transisi umum | 0.2s / 0.3s / 0.35s | cubic-bezier(.22, .61, .36, 1) | style.css |
  | Video EXAMPLES (20 video) | autoplay + loop + muted + playsInline, preload none (data-src 3dlogospin.com) | — | HTML mentah |
- Layout & mobile: H1 62,4px–248px (clamp 3.9rem–15.5rem, 17vw); breakpoint min-width 1320/1440/1500px, max-width 900/620px; prefers-reduced-motion ada (1 aturan); radius tersering 99px (pill), lalu 14px.
- Yang BELUM TERAMATI: durasi rotasi asterisk 3D raksasa (canvas Three.js — three.bundle.js — tanpa durasi di CSS; pulse .mark 2.2s hanya berlaku untuk mark logo kecil, BUKAN asterisk raksasa); durasi scroll-snap/loop; durasi accordion FAQ (tidak ada aturan accordion di CSS); durasi klip video (tidak tercatat).
- Temuan: HTML mentah berisi 20 <video class="ex"> autoplay + loop + muted + playsInline (data-src 3dlogospin.com, preload="none") di grid EXAMPLES — observasi browser mencatat tile ter-render sebagai placeholder abu-abu/putih "Unable to play media". Status §8A baris 9 TIDAK diubah (tetap "TIDAK ada"); perlu verifikasi ulang. Preloader ADA di HTML mentah (class="preloader", fade-out 0.8s + mark pulse 2.2s) — observasi browser tidak menangkap layar loader (aturan .preloader{display:none} hanya berlaku untuk html.no-js). Status §8A baris 8 TIDAK diubah; perlu verifikasi ulang.

## §9. ALUR

- Tidak ada alur form/keranjang/checkout. Tidak ada form di situs.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Perilaku tablet/mobile BELUM terverifikasi — jangan ditebak.

## §11. YANG TIDAK ADA

- Tidak ada harga/angka uang di mana pun (Pricing Free vs Pro tanpa angka).
- Tidak ada halaman about/contact (header ABOUT/CONTACT adalah anchor).
- Tidak ada loader, dialog cookie, atau video autoplay.
- Tidak ada badge Awwwards atau referensi “#389” di homepage.

## §12. YANG BELUM PASTI

- Durasi rotasi bintang dan semua efek scroll TIDAK tercatat — tidak terukur dari tampilan diam dan langkah scroll.
- Scroll-snap/loop kembali ke hero hanya satu kali teramati — BELUM terverifikasi.
- Kata “preview” di situs asli (“Live preview that updates as you make changes or edits”, “2D to 3D logo preview in seconds”, “animation as preview”) TIDAK dipakai di build — diganti “live view” / “render” / “live render” (larangan kata “preview” di build berlaku untuk proyek ini).
- Baris keempat grup Motion dan grup Design ada di teks halaman tetapi tidak ter-render jelas — tidak ditebak.
- Tujuan tautan yang tidak diklik tidak diperiksa.
- Tidak ada rute selain homepage dan kelima path yang diperiksa.
