# PROMPT FINAL — REPLIKA Henrik Solberg Two

Bangun ulang website Henrik Solberg Two agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Henrik Solberg Two

- URL: https://henriksolbergtwo.example (redirect ke https://henriksolbergtwo.example)
- Jenis situs: Portofolio desainer multidisiplin (Arc Henrik Solberg Two) — satu viewport, carousel kaset VHS yang digerakkan scroll
- Tanggal observasi: 27 Nov 2026 (00:17–00:24 +03); homepage dibuka, di-reload sekali, dan di-scroll; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Henrik Solberg Two
- URL: https://henriksolbergtwo.example (redirect ke https://henriksolbergtwo.example)
- Jenis situs: Portofolio desainer multidisiplin
- Tanggal observasi: 27 Nov 2026 (00:17–00:24 +03), viewport desktop 1919×998
- Judul halaman: "Arc ©'26"; kelima path berjudul "404 — Arc ©'26"

## §2. PETA SITUS

Homepage adalah SATU viewport tanpa scroll vertikal dan tanpa footer. Scroll ke bawah (mouse wheel) memajukan carousel horizontal kaset VHS yang berputar. Kelima path yang diuji (/pricing, /about, /blog, /contact, /careers) SEMUANYA 404 dengan halaman 404 situs — tidak ada redirect.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / (www) | Termuat |
| Pricing | /pricing | 404 |
| About | /about | 404 |
| Blog | /blog | 404 |
| Contact | /contact | 404 (catatan: "CONTACT" memang muncul sebagai tautan header di homepage, tapi path /contact itu sendiri 404; tautannya tidak diklik) |
| Careers | /careers | 404 |

- Tidak ada proyek yang dibuka dan tidak ada tautan nav yang diklik.
- Tidak ada dialog cookie yang muncul di halaman mana pun.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam nyaris / arang gelap | #141414 | Latar CRT, cover kaset |
| Putih / abu terang | #F2F2F2 | Label kecil, teks, "404" raksasa |
| Merah | #E03131 | Kaset RemyShoots, tepi kromatik 404 |
| Hijau | #2FA84F | Kaset Refresh, tepi kromatik 404 |
| Ungu gelap | #5B2D8E | Kaset DepthFirst |
| Kuning di atas hitam | #F2C200 | Kaset Pollen |
| Hijau pucat | #9FD8B4 | Kaset MakeReign |
| Putih/abu | #DDDDDD | Kaset Rumor, SCZA |

## §4. TIPOGRAFI

- Label kecil berupa huruf uppercase putih/abu terang, gaya typewriter/monospace. Nama proyek di kaset berupa huruf dekoratif sangat besar, tiap kaset dengan warna aksen sendiri.
- Tidak ada nama font atau nilai warna yang terlihat di halaman, jadi tidak ada yang diberikan.

## §5. LAYOUT UMUM

- Satu frame full-screen: header di atas, satu kaset besar di tengah dengan tetangga yang miring, dan bar status tiga bagian di bawah.
- Estetika televisi CRT: layar sudut membulat, vignette gelap di tepi, scanline halus dan grain/noise di seluruh halaman.
- Halaman 404: "404" putih raksasa mengisi layar dengan tepi kromatik merah/hijau (di satu tampilan merah/biru) di latar gelap bergaya CRT bergrain, teks kecil di tengah "PAGE NOT FOUND" dan tautan "[←]GO BACK". Tidak ada header, nav, footer atau konten lain di halaman 404.

## §6. URUTAN SECTION PER HALAMAN

Homepage (satu viewport): header / bar atas (kiri atas "≡ HOME"; kiri tengah atas timecode yang berjalan; tengah atas logo "Arc" dengan garis pelangi dan "YEAR 2026" di bawahnya; kanan atas navigasi "PROFILE", "NEWS WATCH", "CONTACT"); carousel 7 kaset VHS di tengah (kaset tengah besar dan tegak, kaset tetangga miring dan sebagian terpotong di tepi kiri dan kanan); bar bawah (kiri "B&W [OFF]" (switch); tengah nama proyek saat ini, tagline dan disiplinnya; kanan "SOURCE: LINUX" dan waktu Afrika Selatan seperti "23:22SAST"). Teks region aksesibel halaman: "USE THE LEFT AND RIGHT ARROW KEYS TO MOVE BETWEEN PROJECTS, AND ENTER TO OPEN THE ONE IN THE CENTRE." Meng-hover kaset tengah menampilkan "[PLAY TAPE]". Tidak ada section lain di bawah carousel — tidak ada section about, services, testimonial, pricing, blog, contact atau footer.
Loader (saat load pertama dan lagi setelah reload): layar hitam dengan logo "Arc", "LOADING" dengan persentase yang naik, "Henrik Solberg Two Home Video", "SELECTING TAPE", "PLAY" dan "PLAYING".
/pricing, /about, /blog, /contact, /careers: halaman 404 yang sama (lihat §5).

## §7. PER SECTION

- Carousel — tujuh kaset VHS, dalam urutan terlihat saat scroll ke bawah:
  1. RemyShoots — "001, 2026". Kaset: "REMY SHOOTS" merah, "Home Video", "VHS", 2026, foto seseorang bersandar di mobil. Caption: "BUILT TO GET THE WORK SEEN, AND RECOGNISED WITH FOUR CSSDA AWARDS" — "WEB DESIGN • DEVELOPMENT".
  2. Rumor — "006, 2026". Kaset: "RUMOR" putih/abu, foto pria berkacamata hitam. Caption: "EVENT INFRASTRUCTURE POWERING 1,000+ GUESTS IN REAL TIME" — "UI/UX DESIGN".
  3. Refresh — "004, 2024". Kaset: "REFRESH" hijau. Caption: "A WEBSITE RE-DESIGN THAT BRINGS FRESH EYES TO A 90-YEAR-OLD INSTITUTION" — "BRAND IDENTITY • WEB DESIGN".
  4. DepthFirst — "002, 2025". Kaset: "DEPTH FIRST" ungu gelap. Caption: "LEADING ALL DESIGN FROM PRE-SEED TO A $500M VALUATION" — "WEB DESIGN • WEB APP".
  5. Pollen — "007, 2025". Kaset: "POL LEN" hitam/kuning. Caption: "RE-IMAGINING PARENTING FOR THE NEXT GENERATION OF FAMILIES" — "WEB DESIGN • WEB APP".
  6. SCZA (Startup Club ZA) — "005, 2023". Kaset: "STARTUP CLUB ZA" / "SCZA". Caption: "BUILDING A COMMUNITY OF FOUNDERS, CREATIVES & OPERATORS" — "BRAND IDENTITY".
  7. MakeReign Academy — "003, 2023". Kaset: "MAKEREIGN ACADEMY". Caption: "A GLOBAL EDUCATION PLATFORM POWERING 10,000+ LEARNERS" — "BRAND IDENTITY • WEB DESIGN".
  Lalu carousel berputar kembali ke RemyShoots.
- Loader: "LOADING" dengan persentase yang naik (71 dan 98 terlihat pada dua load), "Henrik Solberg Two Home Video", "SELECTING TAPE", "PLAY" dan "PLAYING".
- Timecode berjalan di kiri atas (terlihat dari "00:00:..." sampai "00:04:35"); jam SAST di kanan bawah maju per menit (mis. "23:22SAST").
- Harga: TIDAK ADA harga di mana pun. Tidak ada halaman pricing (404) dan tidak ada harga, jumlah mata uang, plan atau biaya yang ditampilkan di homepage atau di path mana pun. Satu-satunya angka terkait uang di mana pun adalah di copy proyek: "$500M VALUATION" (DepthFirst) — itu copy proyek, BUKAN harga. Angka lain adalah hitungan, bukan uang: "1,000+ GUESTS", "10,000+ LEARNERS", "FOUR CSSDA AWARDS", "90-YEAR-OLD INSTITUTION".

## §8. KOMPONEN & INTERAKSI

- Loader: counter persentase naik dan state "SELECTING TAPE" / "PLAY" / "PLAYING" di kedua load — durasi tidak tercatat.
- Carousel: kaset bergeser, miring dan bertukar posisi tengah sebagai respons terhadap scroll; caption kaset tengah berubah mengikutinya — durasi tidak tercatat. Setelah tujuh scroll, carousel kembali ke kaset pertama.
- Timecode di kiri atas terus naik (terlihat sampai "00:04:35") dan jam SAST maju per menit — durasi tidak tercatat.
- Tekstur grain/scanline CRT dan sedikit pergeseran kromatik pada "404" 404 (merah/hijau di sebagian besar tampilan, merah/biru di tampilan /careers) — durasi tidak tercatat.
- Tidak ada video autoplay yang terlihat: kaset tengah adalah gambar diam; "[PLAY TAPE]" hanya label hover dan tidak diklik. Tidak ada rotasi carousel otomatis yang terlihat — carousel hanya bergerak saat di-scroll.
- Navigasi keyboard: teks aksesibel "USE THE LEFT AND RIGHT ARROW KEYS TO MOVE BETWEEN PROJECTS, AND ENTER TO OPEN THE ONE IN THE CENTRE." — tidak dioperasikan saat observasi.
- Switch "B&W [OFF]" tidak dioperasikan; tautan "[←]GO BACK" di halaman 404 tidak diklik; tidak ada proyek yang dibuka.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://henriksolbergtwo.example — dicek terminal 27 Nov 2026, homepage 23.159 byte, CSS 1 file, total 47.449 karakter.
- Font: neueMontreal (NeueMontreal_Regular woff2), mono PPNeueMontrealMono (woff2), display Advercase (woff2), bit NeueBit Bold (woff2).
- Warna token: --bg #111; --brand #ff3131; --ink #ece9e1; --ink-dim #ece9e180; --light #fcf8ef; --gray-100 #e4dfd9; --gray-200 #b2aeab.
- Prompt box / elemen utama: tidak ada form/prompt box; H1 .vhs-caption-name (nama proyek kaset tengah, font:inherit; ukuran mengikuti --type: 10px/13px/max(12px, 18u)); loader .vhs-loader (fade-out opacity 500ms).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | loader fade-out | 500ms | opacity | CSS (.vhs-loader.is-out) |
  | media-tracking (loader) | 2,4s | linear infinite | CSS |
  | media-blink (label loader) | 1,1s | step-end infinite | CSS |
  | pergantian channel (view-transition) | 900ms (--channel-ms) | steps(1,end) both | CSS (channel-in) |
  | channel-snow | 150ms | steps(1,end) ×6 | CSS |
  | kaset masuk (swap-in) | 800ms | cubic-bezier(.16,1,.3,1) both | CSS |
  | kaset keluar (swap-out) | 420ms | cubic-bezier(.7,0,.84,0) both | CSS |
  | sleeve masuk | 900ms (delay 150ms) | cubic-bezier(.16,1,.3,1) both | CSS (sleeve-in) |
  | buka proyek (pj-zoom-in) | 400ms | both | CSS |
  | grain-shift (CRT) | 900ms | step-end infinite | CSS |
  | crt-flicker | 120ms | steps(2,end) infinite | CSS |
  | crt-roll | 7s | linear infinite | CSS |
  | nw-ticker | 45s | linear infinite | CSS |
  | nf-bars-in | 1,4s | cubic-bezier(.16,1,.3,1) both | CSS |
  | hover tautan (garis bawah) | 500ms | cubic-bezier(.215,.61,.355,1) | CSS |
  | hover tautan/tombol (channel-hover) | 360ms | step-end | CSS |
  | filter B&W (.tv) | 600ms | filter | CSS |
  | caption (delay) | delay 420ms | inline style .rv-i | HTML |
- Layout & mobile: layout memakai unit container --u (100cqw/820; min(100cqw/1728, 100cqh/1117)); breakpoint max-width 700/900/1024px, min-width 701/1025px; radius 4px/6px; prefers-reduced-motion ada (6 aturan).
- Yang BELUM TERAMATI: timecode dan jam SAST dihitung JS per detik/menit, tanpa durasi CSS — baris 5–6 tetap "tidak tercatat"; label "[PLAY TAPE]" saat hover tidak punya durasi transisi di CSS — baris 8 tetap "tidak tercatat"; navigasi keyboard dan tautan "[←]GO BACK" tidak punya durasi di CSS — baris 9 dan 11 tetap "tidak tercatat"; 0 elemen <video> di HTML mentah (konsisten dengan observasi); durasi total tampil loader tidak tercatat (counter % digerakkan JS).

## §9. ALUR

- Tidak ada form yang diisi atau dikirim, tidak ada yang di-sign-in atau dibeli. Tidak ada tautan nav yang diklik (PROFILE, NEWS WATCH, CONTACT, HOME, EMAIL, "Open [project]" / "[PLAY TAPE]"), jadi tujuan tautan homepage, halaman profile/news, tautan email, dan halaman proyek individual tidak terverifikasi.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/responsif tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada scroll vertikal halaman dan tidak ada footer di homepage.
- Tidak ada harga di mana pun.
- Tidak ada video autoplay, tidak ada rotasi carousel otomatis.
- Tidak ada dialog cookie.
- Tidak ada halaman /pricing, /about, /blog, /contact atau /careers yang termuat (semuanya 404).
- Tidak ada section about, services, testimonial, pricing, blog, atau contact di homepage.

## §12. YANG BELUM PASTI

- Paragraf proyek di luar caption singkat yang dikutip di §7 tidak ada di homepage sebagaimana terlihat; teks proyek yang lebih panjang, jika ada, berada di balik halaman proyek yang tidak dibuka.
- Selama transisi carousel, ekstraksi teks halaman kadang tertinggal satu langkah dari screenshot; nama proyek, nomor dan tahun di §7 diambil dari artwork kaset tengah dan caption bawahnya, yang saling cocok.
- Tahun persis di kaset samping yang terlihat sebagian tidak dijadikan pegangan (mis. kaset samping Startup Club ZA sulit dibaca; tampilan tengahnya memberi 005, 2023).
- Timing loader, timing transisi carousel dan suara apa pun tidak diukur atau dicek.
- Tautan "[←]GO BACK" di halaman 404 tidak diklik.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader: "LOADING" + % naik + "Henrik Solberg Two Home Video" / "SELECTING TAPE" / "PLAY" / "PLAYING" | Page load | Layar hitam dengan logo "Arc" dan persentase yang naik (71 dan 98 terlihat pada dua load) — di replika loader tampil lalu hilang | fade-out loader 500ms (opacity .vhs-loader); media-tracking 2,4s linear infinite; media-blink 1,1s step-end infinite; durasi total tampil tidak tercatat | V |
| 2 | Carousel kaset VHS maju saat scroll (mouse wheel) | Scroll | Kaset bergeser, miring dan bertukar posisi tengah sebagai respons terhadap scroll — di replika scroll memajukan carousel | swap-in 800ms cubic-bezier(.16,1,.3,1) both; swap-out 420ms cubic-bezier(.7,0,.84,0) both; channel-in 900ms steps(1,end) | V |
| 3 | Carousel berputar kembali ke kaset pertama setelah 7 scroll | Scroll | Setelah tujuh scroll, carousel kembali ke RemyShoots — di replika carousel berputar | swap-in 800ms cubic-bezier(.16,1,.3,1) both; swap-out 420ms cubic-bezier(.7,0,.84,0) both; channel-in 900ms steps(1,end) | V |
| 4 | Caption kaset tengah berubah mengikuti carousel | Scroll | Nama proyek, tagline dan disiplin di bar bawah berubah mengikuti kaset tengah — di replika caption berubah mengikuti kaset | swap-in 800ms cubic-bezier(.16,1,.3,1); delay 420ms (inline style .rv-i) | V |
| 5 | Timecode berjalan di kiri atas | Page load | Timecode naik terus (terlihat dari "00:00:..." sampai "00:04:35") — di replika timecode dihitung JS | tidak tercatat | V |
| 6 | Jam SAST di kanan bawah maju per menit | Page load | Jam Afrika Selatan maju per menit (mis. "23:22SAST") — di replika jam SAST dihitung JS | tidak tercatat | V |
| 7 | Grain/scanline CRT + pergeseran kromatik pada "404" | Page load | Tekstur grain/scanline di seluruh halaman; "404" dengan tepi kromatik merah/hijau (merah/biru di tampilan /careers) — di replika grain CSS + bayangan kromatik | grain-shift 900ms step-end infinite; crt-flicker 120ms steps(2,end) infinite; crt-roll 7s linear infinite | V |
| 8 | Label "[PLAY TAPE]" saat hover kaset tengah | Hover | Meng-hover kaset tengah menampilkan "[PLAY TAPE]" — di replika label tampil saat hover | tidak tercatat | V |
| 9 | Navigasi keyboard (panah kiri/kanan + Enter) | Keyboard | Teks aksesibel "USE THE LEFT AND RIGHT ARROW KEYS TO MOVE BETWEEN PROJECTS, AND ENTER TO OPEN THE ONE IN THE CENTRE." — tidak dioperasikan | tidak tercatat | B |
| 10 | Switch "B&W [OFF]" | Klik | Switch di bar bawah kiri; tidak dioperasikan | 600ms (transition filter .tv) | B |
| 11 | Tautan "[←]GO BACK" di halaman 404 | Klik | Tautan tidak diklik | tidak tercatat | B |
| 12 | Membuka proyek (Enter / klik kaset tengah) | Klik | Tidak ada proyek yang dibuka; halaman proyek individual tidak terverifikasi | pj-zoom-in 400ms both | B |
| 13 | Video autoplay | Page load | TIDAK ADA video autoplay yang terlihat; kaset tengah adalah gambar diam | tidak tercatat | X |
| 14 | Rotasi carousel otomatis | Page load | TIDAK ADA rotasi otomatis — carousel hanya bergerak saat di-scroll | tidak tercatat | X |
| 15 | Dialog cookie | Page load | TIDAK ADA dialog cookie yang muncul di halaman mana pun | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 8 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.
