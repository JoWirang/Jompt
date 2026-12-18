Bangun ulang website Alder Systems Craft agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Alder Systems Craft

- URL: https://aldersystemscraft.example
- Jenis situs: Kontraktor pertambangan bawah tanah, Meksiko (bahasa Inggris)
- Tanggal observasi: 27 Nov 2026 (06:21–06:34 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll section demi section; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Alder Systems Craft
- URL: https://aldersystemscraft.example
- Jenis situs: Kontraktor pertambangan bawah tanah di Meksiko
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:21–06:34 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /blog dan /contact termuat; /pricing, /about, /careers 404 dengan template yang sama (foto sunset miner).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 (foto sunset miner) |
| About | /about | 404 (template sama) |
| Blog | /blog | Termuat (tanpa redirect) |
| Contact | /contact | Termuat (tanpa redirect) |
| Careers | /careers | 404 (template sama) |

- TIDAK ADA dialog cookie di homepage maupun subpage mana pun.
- Loader: pada capture pertama /pricing, /about, /blog, /contact, /careers layar hitam polos dengan hanya logo Alder Systems Craft putih di tengah (ikon miner + wordmark dalam persegi membulat); di /about logo tampak di tengah-reveal hanya menunjukkan "COM", mengesankan animasi wipe/reveal. Konten muncul pada observasi berikutnya; durasi TIDAK dapat ditiming. Pada reload homepage TIDAK ada frame loader yang tertangkap — halaman langsung ke hero. Replika: pakai loader hitam + logo Alder Systems Craft + catatan.
- TIDAK ADA harga di mana pun.
- Catatan: fragmen Cloudflare "Verification failed" (tautan Troubleshoot / Privacy / Help) hadir dalam data halaman di /blog dan /contact tetapi TIDAK terlihat di screenshot mana pun dan TIDAK berinteraksi — maknanya TIDAK dapat diverifikasi.
- Beberapa gambar homepage sempat dilaporkan gagal di-decode pada posisi scroll tertentu (kartu hero saat first load, kartu fleet saat mid-scroll) tetapi tampil normal di posisi lain — dicatat sebagai yang teramati; penyebabnya TIDAK dapat diverifikasi.

## §3. PALET WARNA

- Hitam (#0A0A0A perkiraan) untuk hero dan section gelap
- Putih (#FFFFFF) untuk header dan teks
- Oranye (#F97316 perkiraan) untuk kartu ter-expand dan aksen
- Abu-abu (#9CA3AF perkiraan) untuk teks pucat sebelum reveal

## §4. TIPOGRAFI

- Heading: sans-serif tebal besar huruf kapital ("Your trusted partner in underground mining", "OUR STRENGTH IS OUR PEOPLE")
- Body: sans-serif
- Statistik: angka besar tebal dengan label kapital

## §5. LAYOUT UMUM

- Header putih: logo "Alder Systems Craft" kiri atas; "Menu" + tombol hamburger bundar kanan atas. Label nav (Our Services, Technology, Safety, About us, Blog, Contact, Join the Team, En/Es, LinkedIn/Instagram/Facebook) ada di struktur halaman tetapi TIDAK terlihat di desktop sebelum menu dibuka — menu TIDAK dibuka; tampilan menu saat terbuka TIDAK dapat diverifikasi. Header menghilang saat scroll ke bawah, muncul kembali saat scroll ke atas (hide on scroll down, reveal on scroll up); tidak fixed permanen.
- Hero gelap full-screen; section bernomor S.01–S.08; footer hitam.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Header (logo Alder Systems Craft + "Menu" + hamburger bundar) → Hero S.01 gelap full-screen (H1 "Your trusted partner in underground mining" + "OVER TIME" + "+ 1.000.000 LINEAR METERS" + 2 kartu foto kecil) → S.01 ABOUT US (teks + foto 2 miner + 6 statistik) → S.02 OUR SERVICES (intro + 5 kartu accordion + "Minerals we extract" 5 mineral) → S.03 MINERALS (batu abu-abu dalam lingkaran putus-putus + daftar mineral + simbol aktif) → S.04 SAFETY POLICY (teks + foto miner oranye) → S.05 TECHNOLOGY (intro + 6 kartu mesin + merek) → S.06 OUR TEAM (2 testimoni + indikator 01/02 + 5 kartu departemen) → S.07 OUR PARTNERS (intro + 14 nama) → S.08 NEXT PAGE ("NEXT PAGE" + foto terowongan + pill "OUR SERVICES") → footer hitam.
- Blog (blog.html): Hero foto 3 miner + tablet "CCV APP" + tanggal "NOV 13, 2025" + headline "Safety First: How Alder Systems Craft Builds a Culture of Protection Underground" + intro + tombol "READ" → filter "All" (aktif, bergaris bawah) / "Blog" / "University" → 3 artikel → footer sama.
- Contact (contact.html): Peta jalan pucat León, Guanajuato + pin oranye (kiri) → "Central Office" + TEL + MAIL + ADDRESS (kanan) → form "Drop us a line" → footer sama.
- 404 (404.html): Foto full-screen matahari terbenam miner berhelm oranye di lokasi industri → "Page not found" + "4 0 4" raksasa berjarak + pill "HOME PAGE" — TIDAK ADA footer/form.

## §7. KONTEN TEKS (ringkasan per section — salin verbatim string pendek di bawah)

- Hero: H1 "Your trusted partner in underground mining"; teks kecil "OVER TIME" dan "+ 1.000.000 LINEAR METERS"; 2 kartu foto kecil (dua miner berhelm dengan lampu kepala + masker pelindung di dalam terowongan gelap; satu berlabel "Technology" / "TECHNOLOGY").
- S.01 ABOUT US: "Alder Systems Craft is a leading underground mining contractor with our Corporate Office and Central Workshop based in Guanajuato, Mexico."; statistik persis: "1M LINEAR METERS", "20M TONS OF MINERAL EXTRACTED", "5,1k INDIRECT JOBS", "1,7k CURRENT DIRECT JOBS", "7 ACTIVE PROJECTS", "36 PROJECTS DELIVERED"; pengembangan terowongan 20+ tahun; tautan "See more about us".
- S.02 OUR SERVICES: intro "Leveraging our deep geological insight and engineering prowess, we partner with clients to transform raw opportunity into operational excellence."; 5 kartu: Engineering (desain/rencana infrastruktur pertambangan bawah tanah yang aman, efisien, berkelanjutan, disesuaikan dengan kondisi geologis/operasional tiap proyek), Ground Support & Fortification (anchor, mesh, shotcrete, steel frame), Development (ramp/jalan akses; drilling, blasting, excavation), Production (metode stoping terkontrol), Hauling (scooptram, low-profile truck); tautan "SEE MORE" / "learn more about our services"; pada satu posisi scroll kartu Hauling tampak ter-expand oranye dengan deskripsi sementara yang lain hanya judul — pemicunya TIDAK dapat diverifikasi (tidak ada klik/hover).
- "Minerals we extract": Gold: 600 Tonnes mined in 2025; Silver: 588 Tonnes mined in 2024; Lead: 731 Tonnes mined in 2025; Copper: 854 Tonnes mined in 2023; Zinc: 312 Tonnes mined in 2022.
- S.03 MINERALS: batu abu-abu besar dengan flek mineral dalam lingkaran putus-putus; daftar Gold, Silver, Lead, Copper, Zinc; mineral aktif berubah seiring scrolling, TANPA klik: Gold "AU [#79]" → Lead "PB [#82]" → Zinc "ZN [#30]"; simbol Silver/Copper TIDAK teramati dalam state aktif.
- S.04 SAFETY POLICY: "At Alder Systems Craft, we are convinced that all incidents and occupational illnesses are foreseeable, which is why we direct our efforts to make decisions and actions that reduce incidents of team members and our assets." + "To this end, we are committed to providing our collaborators with a safe and healthy workplace."; foto miner berseragam oranye, helm berlampu, masker; tautan "Read more about our safety policy".
- S.05 TECHNOLOGY: "Our underground fleet features more than 360 specialized machines across key mining categories." / "Over 360 machines FOR UNDERGROUND PERFORMANCE"; 6 kartu mesin (foto hitam + deskripsi): Motor Grader (Komatsu kuning), Telehandler (kuning/hitam, boom extendable), Compactor (kuning/hitam Lonking CDM520A9), Backhoe Loaders With Baskets (Komatsu WB93R kuning), Face-Drilling Rig (Epiroc Boomer, electrohydraulic), Load-Haul-Dump Loader (LHD); penutup "We operate leading brands like Epiroc, Sandvik, Caterpillar, among others ensuring maximum uptime and productivity where it matters most."; tautan "See more about our fleet".
- S.06 OUR TEAM: "OUR STRENGTH IS OUR PEOPLE"; 2 testimoni dengan indikator 01/02: 01 — "I enjoy working at this company because it has a strong presence and reputation both locally and nationally. I feel proud to represent it legally." oleh Juan Erasmo Aguirre Morales; 02 — "Thanks to Alder Systems Craft, I've been able to develop my skills and improve my family's quality of life." oleh Sebastián Caldera Nava; indikator berubah 01→02 saat scrolling, TANPA klik; auto-advance vs scroll-linked TIDAK dapat diverifikasi; 5 kartu departemen: Operation, Quality Processes, Security, Maintenance, Administration & ressources (dieja persis "ressources"); tautan "See our job offers".
- S.07 OUR PARTNERS: "Leading mining companies trust Alder Systems Craft to carry out their underground operations with safety, precision, and proven results."; 14 nama: Silver Crest, Trafigura, Agnico Eagle, Aura Mineral Inc., Capstone, Coeur Mining, Endeavour silver, Penoles, Fresnillo, First Majestic, Leagold Mining, Magna Gold, Minera Frisco, Equinox gold.
- S.08 NEXT PAGE: "NEXT PAGE" di atas foto miner di terowongan gelap + pill putih "OUR SERVICES".
- Footer: logo, ikon LinkedIn/Instagram/Facebook; EXPLORE — Our Services, Technology, Safety, About us, Join the team; LIBRARY — Blog; LEGAL — Notice of Privacy; CONTACT — Contact, hello@aldersystemscraft.example, +52 477 690 4050; TIDAK ADA alamat jalan di footer; baris bawah persis: "2026 Alder Systems Craft - Designed and developed by Holographik®".
- Blog: hero foto 3 miner berseragam oranye, helm putih, masker respirator melihat tablet bertuliskan "CCV APP"; tanggal "NOV 13, 2025"; headline "Safety First: How Alder Systems Craft Builds a Culture of Protection Underground"; intro "In underground mining, safety is not just a regulation — it's a way of life."; tombol hitam "READ"; filter "All" (aktif, bergaris bawah), "Blog", "University"; 3 artikel: 13 Nov 2025 "Safety First: How Alder Systems Craft Builds a Culture of Protection Underground"; 12 Nov 2025 "Open-Pit vs. Underground Mining: Two Worlds Beneath the Same Goal"; 12 Nov 2025 "CCRM Bootcamp: Leadership in Action, Every Shift". Form berlabel "Email Form" dalam data halaman hanya berisi kontrol filter — TIDAK ADA field input teks/email yang terlihat — replika tampilkan filter saja + catatan.
- Contact: peta jalan pucat León, Guanajuato (jalan termasuk Calle Olimpia, Boulevard José María Morelos, Boulevard Paseo de los Insurgentes) dengan pin oranye + kontrol − / kompas / +; kanan "Central Office"; TEL "+52 477 690 4050"; MAIL "hello@aldersystemscraft.example"; ADDRESS "Blvd. Paseo de los Insurgentes 3356, Col. Cumbres del Campestre C.P. 37128, Edificio Puerta Bajío, Piso 7, León, Guanajuato, México".
- 404: judul "Page Not Found | 404 Error"; teks "Page not found" di atas tengah, "4 0 4" raksasa berjarak di layar, pill putih "HOME PAGE" di bawah tengah; apakah latar foto still atau video TIDAK dapat diverifikasi.

## §8. FORMULIR

- Contact — "Drop us a line": Name, Email (required), Message placeholder "How can we help?" (required), tombol hitam "SEND" dengan panah play putih — TIDAK diisi/dikirim. Replika: tampilkan form terlihat saja; tombol non-fungsional.
- Blog — TIDAK ADA form input; hanya kontrol filter All/Blog/University (lihat §7).

## §9. POPUP / OVERLAY

- TIDAK ADA dialog cookie di homepage maupun subpage mana pun.
- Loader hitam + logo Alder Systems Craft (lihat §2): pada capture pertama subpage layar hitam polos dengan hanya logo Alder Systems Craft putih di tengah; di /about logo tampak mid-reveal hanya "COM" (wipe/reveal). Replika: loader hitam + logo + catatan.

## §10. PERILAKU / INTERAKSI

- Header menghilang saat scroll ke bawah, muncul kembali saat scroll ke atas.
- Scroll-linked word-by-word colour reveal: heading besar + teks paragraf (About, intro Services, intro Technology, kutipan Team, intro Partners) berubah abu-abu pucat → hitam kata demi kata seiring scrolling.
- Mineral aktif bergilir Gold → Lead → Zinc dengan scroll, mengubah gambar batu + simbol; Silver/Copper TIDAK teramati aktif.
- Fokus daftar Partners bergerak ke bawah daftar saat scroll (nama di tengah hitam/tebal, sisanya abu-abu pucat — Silver Crest, lalu Capstone, lalu Leagold Mining terlihat dalam fokus).
- Kartu fleet tampak mencerah/fade-in saat memasuki tampilan (satu tampilan blok gelap/hitam, berikutnya menyala penuh).
- Indikator testimoni Team berubah 01 → 02 saat scrolling.
- Kartu Hauling ter-expand oranye pada satu posisi scroll — pemicunya TIDAK dapat diverifikasi.
- TIDAK ADA hover yang diuji.

## §11. RESPONSIVE / CATATAN TEKNIS

- Desktop 1919×998. Menu TIDAK dibuka — tampilan menu saat terbuka TIDAK dapat diverifikasi; replika tidak membangun menu terbuka.
- Beberapa gambar sempat gagal di-decode pada posisi scroll tertentu lalu tampil normal — artefak loading, penyebab TIDAK dapat diverifikasi.
- Fragmen Cloudflare "Verification failed" hanya di data halaman /blog dan /contact, tidak terlihat di screenshot — maknanya TIDAK dapat diverifikasi.

## §12. ANOTASI / PERBEDAAN YANG DICATAT

- TIDAK ADA harga di mana pun; TIDAK ADA alamat jalan di footer (jangan karang); TIDAK ADA dialog cookie.
- Loader hitam + logo Alder Systems Craft hanya tertangkap di subpage, tidak di homepage — replika pakai loader + catatan.
- Silver/Copper TIDAK teramati dalam state aktif di S.03 MINERALS — replika menampilkan Gold/Lead/Zinc sebagai state aktif bergilir + catatan; Silver/Copper tetap terdaftar sebagai daftar mineral.
- Kartu Hauling ter-expand oranye — pemicu tidak dapat diverifikasi; replika menampilkan Hauling ter-expand + catatan.
- Testimoni Team: auto-advance vs scroll-linked TIDAK dapat diverifikasi — replika memakai pergantian saat scroll + catatan.
- Latar 404 foto still atau video TIDAK dapat diverifikasi — replika memakai panel berlabel foto still.
- "Administration & ressources" dieja persis seperti di situs.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---

| 1 | Header hide on scroll down / reveal on scroll up | Scroll | Header menghilang saat scroll ke bawah, muncul kembali saat scroll ke atas | Tidak ditiming | Terverifikasi |
| 2 | Word-by-word colour reveal heading/paragraf | Scroll | Heading besar + paragraf berubah abu-abu pucat ke hitam kata demi kata saat scroll | Tidak ditiming | Terverifikasi |
| 3 | Mineral aktif Gold ke Lead ke Zinc bergilir saat scroll | Scroll | State aktif berubah Gold AU [#79] ke Lead PB [#82] ke Zinc ZN [#30]; gambar batu + simbol berubah | Tidak ditiming | Terverifikasi |
| 4 | Fokus daftar Partners bergerak saat scroll | Scroll | Nama di tengah daftar hitam/tebal, sisanya abu-abu pucat; fokus bergerak ke bawah | Tidak ditiming | Terverifikasi |
| 5 | Kartu fleet fade-in/mencerah saat masuk tampilan | Scroll | Kartu fleet gelap/hitam lalu menyala penuh saat memasuki tampilan | Tidak ditiming | Terverifikasi |
| 6 | Indikator testimoni Team 01 ke 02 saat scroll | Scroll | Indikator testimoni berubah 01 ke 02 saat scrolling, tanpa klik | Tidak ditiming | Terverifikasi |
| 7 | Loader hitam + logo Alder Systems Craft reveal di subpage | Load subpage | Layar hitam polos + logo Alder Systems Craft putih di tengah; di /about tampak mid-reveal hanya COM | Tidak ditiming | Terverifikasi |
| 8 | Kartu Hauling ter-expand oranye | Scroll/load | Hauling tampak ter-expand oranye pada satu posisi scroll; pemicu tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Efek hover (tautan/tombol/kartu) | Hover | Tidak diuji — hovering/klik dilarang saat observasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Dialog cookie muncul | Load halaman | Tidak ada dialog cookie di homepage maupun subpage mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 2 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystemscraft.example — dicek terminal 27 Nov 2026, homepage 265.759 byte, CSS 1 file, total 157.571 karakter (+ 10.132 karakter inline dalam 6 blok `<style>`). Webflow.
- Font: Helvetica Now Display (Bold/Medium) + PP Supply Mono (Light). File woff2: `HelveticaNowDisplay-Bold.woff2`, `HelveticaNowDisplay-Medium.woff2`, `PPSupplyMono-Light.woff2`.
- Warna token: primer #151515, latar #fafafa, aksen oranye #f47920; biru #3898ec adalah default Webflow, bukan token situs.
- Prompt box / elemen utama: tidak ada prompt box; form kontak ada di /contact (tidak dicek terminal — hanya homepage). Header hide-on-scroll.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Spinner generik Webflow | .8s linear infinite | linear | webflow-shared.css (`@keyframes spin`) |
  | Kontrol lightbox | .3s | — | webflow-shared.css (`transition: all .3s` — milik komponen lightbox Webflow, BUKAN hover situs; tidak dipetakan ke §8A) |
  | Dot slider | .1s | — | webflow-shared.css (`transition: background-color .1s, color .1s` — milik dot slider Webflow; tidak dipetakan ke §8A) |
  | Video hero | muted + playsInline, TANPA autoplay di markup | — | HTML mentah (`<video id="hero-bg-video">`, preload none, poster home-background.avif) |
- Layout & mobile: H1 `.is-h1-span` 3.5em desktop / 2em ≤991px, line-height 110%, weight 700 (font-size dasar fluid `var(--size-font)`, nilai px tidak tercatat); breakpoint Webflow 991/767/479px + min-width 1440px; `prefers-reduced-motion` ada (1 aturan); radius pill 100%/1000px.
- Yang BELUM TERAMATI: semua durasi gerakan situs (header hide/reveal, word-by-word colour reveal, pergantian mineral Gold→Lead→Zinc, fokus daftar Partners, fade-in kartu fleet, indikator testimoni 01→02, loader logo wipe/reveal) — semuanya digerakkan JS Webflow, tidak ada durasi di CSS; durasi total loader.
- Temuan vs observasi browser: HTML mentah berisi 1 `<video id="hero-bg-video">` (muted + playsInline, preload none, poster home-background.avif, sumber home-background.mp4/.webm via data-src, TANPA atribut autoplay) — observasi browser tidak mencatat video apa pun di hero. Status §8A tidak diubah; perlu verifikasi ulang.
