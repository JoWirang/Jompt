# SPESIFIKASI REPLIKA — Lumen Craft 93

- URL: https://lumencraft93.example
- Jenis situs: landing produk fisik (Lumen Craft 93 inspeksi LiDAR otonom) — tech demo satu halaman
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Lumen Craft 93
- URL: https://lumencraft93.example
- Jenis situs: landing produk fisik — tech demo non-komersial untuk "Lumen Craft 93", sistem Lumen Craft 93 inspeksi LiDAR otonom (payload SkyCorp Vantage L2) untuk inspeksi jembatan, bendungan, jaringan listrik, turbin angin, dan ladang surya
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Lumen Craft 93 — autonomous LiDAR inspection Lumen Craft 93"

## §2. PETA SITUS

Situs SATU HALAMAN (homepage) + template 404. Hanya homepage dan template 404 yang live di domain ini.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Diketik langsung — 404 (tidak redirect, tetap di /pricing); template 404 "Page not found \| Lumen Craft 93" |
| About | /about | Diketik langsung — 404 yang sama |
| Blog | /blog | Diketik langsung — 404 yang sama |
| Contact | /contact | Diketik langsung — 404 yang sama; tidak ada form di dalamnya; padanan live terdekat: link "Contact Us" di footer → halaman kontak eksternal Lumen Craft 93 https://lumencraft93.example (situs eksternal, TIDAK direplika) |
| Careers | /careers | Diketik langsung — 404 yang sama |

Catatan peta situs:

- Tidak ada sign-in di situs Lumen Craft 93 dan tidak ada yang dicoba.
- Halaman kontak eksternal Lumen Craft 93 (lumencraft93.example) hanya dibuka tampilan atasnya: H1 "Let's see what your product needs.", subtext "We work with tech companies that take design seriously. From a focused first project to a long-term partnership.", "Write to us" / "Describe your project. You'll hear back within one business day.", "hello@lumencraft93.example", form "First Name", "Last Name", "Email", "What are you looking for?", tombol "SEND REQUEST", tombol "COOKIE SETTINGS" di footer — situs eksternal TIDAK direplika; cukup dicatat linknya.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #0A0A0A | Latar halaman utama |
| Putih | #FFFFFF | Teks utama, overlay preloader |
| Abu-abu | #8A8A8A | Teks sekunder |
| Abu-abu gelap | #1A1A1A | Latar kartu / panel |
| Hijau LiDAR (aksen) | #4ADE80 | Aksen visual LiDAR (perkiraan visual) |
| Oranye (aksen) | #F97316 | Aksen temuan risiko (perkiraan visual) |

## §4. TIPOGRAFI

- Font display: grotesque besar (teramati) untuk wordmark raksasa "Lumen Craft 93" dan headline section.
- Font isi: sans-serif (teramati), berat regular.
- Font mono: monospace (teramati) untuk label teknis ("[ MAX RETURNS ]", "[ Lumen Craft 93 ]", "[ D:02 M:CIF ]").
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Satu halaman panjang; header satu baris: logo "Lumen Craft 93" kiri, "Lidar Lumen Craft 93 Scanning", "Tech Demo By Lumen Craft 93", jam live GMT, tombol "menu" kanan.
- Badge "Web Honours" / "Site of the Day" menempel di tepi kanan (fixed).
- Hero: wordmark raksasa "Lumen Craft 93" di atas model Lumen Craft 93 3D (WebGL library/WebGL), headline, subline, tombol "Scroll Down", subtext.
- Section bernomor 01–06: MISSION, APPROACH, PAYLOAD (Gear), SOLUTIONS, CAPABILITIES, PLATFORM (Software).
- Footer: ajakan tech demo, "Contact Us", "Tech Stack", "Lumen Craft 93 Services", trademark SkyCorp, "© Lumen Craft 93 2026. All rights reserved".
- Preloader putih full-screen dengan "Loading" + counter besar di tengah (hanya homepage).
- Overlay menu full-screen (dibuka tombol "menu").

## §6. URUTAN SECTION PER HALAMAN

### Homepage (/)

1. Preloader — overlay putih, teks kecil "Loading", counter besar 0→98
2. Header — logo "Lumen Craft 93", "Lidar Lumen Craft 93 Scanning", "Tech Demo By Lumen Craft 93", jam live GMT, tombol "menu"; badge "Web Honours" / "Site of the Day" di tepi kanan
3. Hero — wordmark raksasa "Lumen Craft 93" + model Lumen Craft 93 3D; headline "Autonomous LiDAR inspection systems."; subline "Precision that secures critical infrastructure."; tombol "Scroll Down"; subtext "Detecting cracks, deformations and structural risks before they become failures."
4. 01 "MISSION" — "Infrastructure is failing silently."
5. 02 "APPROACH" — "Autonomous flights, engineered for precision."
6. 03 "PAYLOAD" — heading "Gear" — "Engineered around the SkyCorp Vantage L2 LiDAR payload." + statistik
7. 04 "SOLUTIONS" — heading "Solutions", tab "Energy" / "Infrastructure" / "Industry" / "Geospatial" + video + statistik + tag
8. 05 "CAPABILITIES" — heading "Capabilities", tab "Scan" / "Connection" / "Compactness"
9. 06 "PLATFORM" — heading "Software" — "Our processing pipeline integrates directly with SkyCorp Mapper" + 3 temuan
10. Strip berulang "[ Lumen Craft 93 ]" / "[ D:02 M:CIF ]" di kaki section Software
11. Footer — ajakan tech demo, "Contact Us", "Tech Stack", "Lumen Craft 93 Services", trademark SkyCorp, "© Lumen Craft 93 2026. All rights reserved"

### Halaman 404 (/pricing, /about, /blog, /contact, /careers)

1. "404", "ERROR 404"
2. "This page went off the map. The route you followed doesn't exist — or it drifted somewhere else."
3. Tombol "BACK TO HOME"

## §7. PER SECTION

### Homepage — Preloader

- Overlay putih full-screen dengan teks kecil "Loading" dan counter besar di tengah yang menghitung naik (teramati 0 → 48 → 78 → 84 → 98) sebelum hero muncul.
- Terlihat di load awal, kedua reload, dan load ketiga saat kembali dari halaman kontak.
- Durasi persis tidak tercatat (berlangsung beberapa detik setiap kali).
- Tidak ada loader di halaman 404.

### Homepage — Header

- Logo "Lumen Craft 93" (kiri), "Lidar Lumen Craft 93 Scanning", "Tech Demo By Lumen Craft 93", jam live "GMT 12:16 pm", tombol "menu" (kanan).
- Badge "Web Honours" / "Site of the Day" menempel di tepi kanan (link tidak dibuka).
- Link "Lumen Craft 93" di header tidak dibuka.

### Homepage — Overlay menu

- Dibuka tombol "menu"; item berurutan: "Gear", "Solutions", "Capabilities", "Software", "Contact", plus tombol "Get a Quote" (tujuan tidak diuji).

### Homepage — Hero

- Wordmark raksasa "Lumen Craft 93" di atas model Lumen Craft 93 3D (WebGL library/WebGL — rotasi/gerakannya tidak terkonfirmasi di screenshot diam).
- Headline: "Autonomous LiDAR inspection systems."
- Subline: "Precision that secures critical infrastructure."
- Tombol "Scroll Down" (target tidak diuji).
- Subtext: "Detecting cracks, deformations and structural risks before they become failures."

### 01 MISSION

- Heading: "Infrastructure is failing silently."
- Teks: "Critical assets — bridges, dams, power lines — are ageing faster than inspection teams can assess them."

### 02 APPROACH

- Heading: "Autonomous flights, engineered for precision."
- Teks: "Manual inspection is slow, expensive, and dangerous."

### 03 PAYLOAD — Gear

- Heading: "Gear".
- "Engineered around the SkyCorp Vantage L2 LiDAR payload."
- Statistik: "5 returns" / "[ MAX RETURNS ]", "±2 cm" / "[ DETECTION ACCURACY ]", "450 m" / "[ MAX RANGE ]".

### 04 SOLUTIONS

- Heading: "Solutions".
- Tab: "Energy" / "Infrastructure" / "Industry" / "Geospatial".
- Tab Energy (terverifikasi): copy "Power grids, wind turbines, and solar arrays span thousands of acres."; statistik "SCOPE 360°", "SCAN MODES 2", "COVERAGE 100 km²/day", "MAX ALTITUDE 500", "ACCURACY ±2 cm", "POINT RATE 240"; tag "WIND TURBINES" / "SOLAR FARMS" / "POWER LINES" / "SUBSTATIONS"; video "Aerial LiDAR view of a solar farm spanning open terrain".
- Tab Infrastructure (terverifikasi, diklik): copy "Bridges, tunnels, dams and road networks demand inspection cycles that traditional methods can no longer sustain." dan "Autonomous LiDAR scanning eliminates access risk and cuts survey time by up to 80%."; tag "BRIDGES" / "TUNNELS" / "DAMS" / "ROADS"; video "Aerial LiDAR view of a dam spillway".
- Tab Industry / Geospatial: TIDAK dibuka — konten tidak terverifikasi.
- Video: satu elemen video di section Solutions, berubah mengikuti tab; autoplay tidak bisa ditentukan (frame tampak statis di screenshot); durasi tidak ditampilkan di mana pun.

### 05 CAPABILITIES

- Heading: "Capabilities".
- Tab: "Scan" / "Connection" / "Compactness".
- Tab Scan (terverifikasi): "360°" / "Full-hemisphere LiDAR capture at 240,000 points per second".
- Tab Compactness (copy terverifikasi): "42 cm" / "Folds down to 42 cm and deploys in minutes" — switching tab ke Compactness tidak diuji.
- Tab Connection: TIDAK dibuka — konten tidak terverifikasi.

### 06 PLATFORM — Software

- Heading: "Software".
- "Our processing pipeline integrates directly with SkyCorp Mapper".
- Temuan "01 Structural Fault Zone": "Confidence threshold exceeded at 87%." / "risk level: moderate".
- Temuan "02 Sediment Drift": "risk level: low".
- Temuan "03 Erosion Scarp": "Material loss tracked at 3 cm per week." / "risk level: moderate".
- Tombol detail temuan 01/02/03 tidak diuji di luar teks yang terlihat.
- Strip berulang di kaki section: "[ Lumen Craft 93 ]" / "[ D:02 M:CIF ]".

### Homepage — Footer

- "This website is a tech demo. Want something similar?"
- "Use our imagination to accelerate your brand, product or technology."
- Link "Contact Us" → https://lumencraft93.example (eksternal).
- "Tech Stack" — "React framework", "WebGL library", "WebGL", "utility CSS", "headless CMS", "edge hosting".
- "Lumen Craft 93 Services" — "3D Design", "Motion Design", "Branding", "Marketing Design", "Product Design", "Creative Development".
- ""SkyCorp" and "Kestrel 2 Pro" are trademarks of SkyCorp Robotics Ltd."
- "© Lumen Craft 93 2026. All rights reserved".
- Tidak ada email atau nomor telepon di situs Lumen Craft 93 itu sendiri.

### Halaman 404

- Judul: "Page not found | Lumen Craft 93".
- Verbatim: "404", "ERROR 404", "This page went off the map. The route you followed doesn't exist — or it drifted somewhere else.", tombol "BACK TO HOME".

## §8. KOMPONEN & INTERAKSI

- Preloader: overlay putih + counter 0→98 di tiap load homepage.
- Jam GMT header: berdetak (teramati "GMT 12:12 pm" → "12:14 pm" → "12:16 pm").
- Overlay menu: dibuka tombol "menu"; item "Gear", "Solutions", "Capabilities", "Software", "Contact" + "Get a Quote".
- Tab Solutions: switching terverifikasi (Energy → Infrastructure: copy, tag, video berubah seketika); tab Industry/Geospatial tidak dibuka.
- Tab Capabilities: Scan dan Compactness copy-nya terverifikasi; Connection tidak dibuka.
- Video Solutions: satu elemen video yang berubah mengikuti tab (Energy = solar farm, Infrastructure = dam spillway); autoplay dan durasi tidak terverifikasi.
- Kanvas Lumen Craft 93 3D hero (WebGL library/WebGL): terlihat, rotasi/gerakannya tidak terkonfirmasi.
- Tidak ada cookie banner, pop-up, atau form di situs drone.
- Tidak ada harga (semua angka adalah spesifikasi teknis: "240,000 points per second", "±2 cm", "450 m", "100 km²/day").

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Counter preloader 0→98 | Page load homepage | Overlay putih full-screen, teks "Loading", counter besar menghitung naik (teramati 0 → 48 → 78 → 84 → 98) sebelum hero muncul | tidak tercatat | V |
| 2 | Jam GMT header berdetak | Otomatis | Jam live di header berdetak (teramati "GMT 12:12 pm" → "12:14 pm" → "12:16 pm") | 2s linear infinite (colon-blink — kedip titik dua jam GMT; angka jam diperbarui JS per menit) | V |
| 3 | Section ter-reveal saat scroll | Scroll | Section muncul saat halaman di-scroll (transisi sticky/section, contoh hero → Mission → Approach) | tidak tercatat | V |
| 4 | Tab Solutions berganti | Klik tab Solutions | Copy, tag, dan video berubah seketika saat tab "Infrastructure" diklik | 150ms (transition-colors, label tab — default transition; pergantian copy/tag tidak ada durasi sendiri di CSS) | V |
| 5 | Video Solutions berubah mengikuti tab | Klik tab Solutions | Video berubah dari "Aerial LiDAR view of a solar farm spanning open terrain" (Energy) ke "Aerial LiDAR view of a dam spillway" (Infrastructure) | 300ms (transition-opacity duration-300, crossfade video Solutions) | V |
| 6 | Tab Solutions Industry | Klik tab "Industry" | Tab tidak dibuka — konten tidak terverifikasi | tidak tercatat | B |
| 7 | Tab Solutions Geospatial | Klik tab "Geospatial" | Tab tidak dibuka — konten tidak terverifikasi | tidak tercatat | B |
| 8 | Tab Capabilities Connection | Klik tab "Connection" | Tab tidak dibuka — konten tidak terverifikasi | tidak tercatat | B |
| 9 | Tombol "Get a Quote" | Klik tombol di overlay menu | Tujuan tidak diuji | tidak tercatat | B |
| 10 | Tombol "Scroll Down" | Klik tombol hero | Target tidak diuji | tidak tercatat | B |
| 11 | Tombol detail temuan Software 01/02/03 | Klik tombol temuan | Tombol tidak diuji di luar teks yang terlihat | tidak tercatat | B |
| 12 | Rotasi / motion kanvas Lumen Craft 93 3D hero | Otomatis | Kanvas WebGL library/WebGL terlihat; rotasi/gerakannya tidak terkonfirmasi di screenshot diam | tidak tercatat | B |
| 13 | Autoplay + durasi video Solutions | Otomatis | Autoplay tidak bisa ditentukan (frame tampak statis); durasi tidak ditampilkan | tidak tercatat | B |
| 14 | Loader di halaman 404 | Page load 404 | TIDAK ADA loader di halaman 404 — langsung ter-render | tidak tercatat | X |
| 15 | Cookie banner / pop-up / form muncul | Page load | TIDAK ADA cookie banner, pop-up, atau form di situs Lumen Craft 93 | tidak tercatat | X |
| 16 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini (strip "[ Lumen Craft 93 ]" / "[ D:02 M:CIF ]" statis) | tidak tercatat | X |
| 17 | Efek typing | Page load | TIDAK ADA efek typing di situs ini | tidak tercatat | X |
| 18 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 8 gerakan. Tidak ada: 5 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

### Membuka overlay menu

1. Klik tombol "menu" di header → overlay full-screen dengan "Gear", "Solutions", "Capabilities", "Software", "Contact" + "Get a Quote".

### Mengganti tab Solutions

1. Klik tab "Infrastructure" → copy, tag, dan video berubah seketika (Energy → Infrastructure).

### Membuka halaman 404

1. Ketik /pricing, /about, /blog, /contact, atau /careers → template 404 "This page went off the map..." + tombol "BACK TO HOME".

## §10. RESPONSIF

- Observasi hanya desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, plan, fee, atau angka mata uang di situs Lumen Craft 93 (semua angka adalah spesifikasi teknis).
- Tidak ada cookie banner, pop-up, atau form di situs drone.
- Tidak ada loader di halaman 404.
- Tidak ada marquee, efek typing, atau carousel.
- Tidak ada email atau nomor telepon di situs Lumen Craft 93 itu sendiri.
- Tidak ada halaman pricing/about/blog/contact/careers live (semuanya 404).

## §12. YANG BELUM PASTI

- Konten tab Solutions Industry dan Geospatial tidak dibuka.
- Konten tab Capabilities Connection tidak dibuka.
- Tujuan tombol "Get a Quote" di menu tidak diuji.
- Target tombol "Scroll Down" tidak diuji.
- Tombol detail temuan Software (01/02/03) tidak diuji di luar teks yang terlihat.
- Link badge "Web Honours" tidak dibuka; link "Lumen Craft 93" di header tidak dibuka.
- Autoplay video, durasi, dan pemutaran tidak terverifikasi.
- Rotasi/motion kanvas Lumen Craft 93 3D hero tidak terkonfirmasi.
- Hover state di mana pun tidak diuji.
- Durasi preloader yang persis tidak di-timing.
- Apa pun di balik situs Lumen Craft 93 eksternal di luar tampilan atas halaman kontaknya tidak terverifikasi.
- Layout mobile/tablet tidak terverifikasi.
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
