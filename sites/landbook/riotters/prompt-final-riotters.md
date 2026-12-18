Bangun ulang website Margin Journal Digital agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Margin Journal Digital

- URL: https://marginjournaldigital.example
- Jenis situs: Studio desain 3D & produk (Landbook — situs Landbook pertama fase 2)
- Tanggal observasi: 27 Nov 2026 (06:21–06:29 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll section demi section; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Margin Journal Digital
- URL: https://marginjournaldigital.example
- Jenis situs: Studio desain 3D & produk
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:21–06:29 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /about redirect ke /studio; /contact termuat; /pricing, /blog, /careers 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 (template line art) |
| About | /about | Redirect ke /studio, termuat |
| Blog | /blog | 404 (template sama) |
| Contact | /contact | Termuat (tanpa redirect) |
| Careers | /careers | 404 (template sama) |

- Dialog cookie hadir di homepage, Studio dan Contact, kiri bawah, DIBIARKAN tidak disentuh: kotak putih, teks "Yes, you guessed it: cookies, for analytics, ads and booking calls. Read our Cookies Policy, or choose which to allow."; tombol "REJECT" dan "ACCEPT" + tautan/tombol "choose which to allow"; menutupi area kiri bawah footer di homepage + sebagian daftar Awards di halaman Studio. TIDAK ADA dialog cookie yang terlihat di screenshot tab 404 /pricing, /blog, /careers.
- Loader: TIDAK ADA loader/logo/teks loading yang teramati; dinyatakan apa adanya: dua capture homepage pertama setelah membuka dan setelah satu reload kosong putih, konten terlihat pada tampilan berikutnya — durasi TIDAK dapat ditiming/diestimasi.
- TIDAK ADA harga di mana pun di homepage — tidak ada harga/paket/mata uang yang ditampilkan; situs tidak memiliki halaman pricing, tidak ada harga yang muncul di halaman mana pun yang dikunjungi.
- Konten fotografis sebagian besar kartu Selected Works/Lab/Studio tampak sebagai persegi abu-abu pucat / gagal di-decode dalam sesi browser ini — konten fotografis TIDAK dapat dideskripsikan; dicatat sebagai yang teramati, BUKAN sebagai desain situs.
- Perilaku scroll dalam sesi ini tidak konsisten di sekitar Capabilities/Lab — scroll down dari Lab mengembalikan viewport ke Capabilities — footer akhirnya dicapai dengan tombol End; dicatat sebagai observasi sesi, BUKAN klaim desain.

## §3. PALET WARNA

- Putih (#FFFFFF) untuk latar homepage dan header
- Hitam (#000000) untuk teks, band statistik, CTA dan footer
- Cyan terang (#00E5FF perkiraan) untuk aksen dan tombol "CONTACT US →" / bar CTA
- Abu-abu pucat (#EDEDED perkiraan) untuk panel showreel dan kartu gambar yang gagal decode

## §4. TIPOGRAFI

- Heading: sans-serif tebal besar ("Your product is complex. We make it obvious.", "SELECTED WORKS", "CAPABILITIES")
- Body: sans-serif
- Statistik: angka besar putih di atas band hitam

## §5. LAYOUT UMUM

- Header putih fixed/sticky (tetap di atas pada setiap scroll): kiri wordmark lowercase "Margin Journal Digital"; tengah/kanan WORK, CAPABILITIES, STUDIO, LAB, MUSIC TECH, switch "SOUND: OFF", tombol cyan full-height "CONTACT US →" paling kanan.
- Hero putih polos + headline raksasa; section Selected Works, Statistik (band hitam), Testimonials, Capabilities, Studio, Lab, Final CTA (band hitam), footer hitam.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Header putih fixed → hero putih polos (headline + subheadline + line art flow-field) → Clients "CURRENTLY WORKING WITH" → Showreel (persegi abu-abu pucat + logo "R" raksasa) → Selected Works (counter "05 \ 09" + 5 kartu) → Statistik band hitam → Testimonials (2 kutipan + counter) → Capabilities (5 kartu, Creative Development ter-expand) → Studio (4 prinsip) → Lab (6 eksperimen) → Final CTA band hitam → footer hitam → dialog cookie kiri bawah.
- Studio (studio.html): Heading "Senior talent. Direct access. No surprises." + intro studio sama seperti homepage → 3 orang (kartu gambar) → foto tim lebar penuh 7 orang hiking → tabel "Awards & Recognition" → CTA hitam + footer sama — TIDAK ADA form.
- Contact (contact.html): Heading "Let's see what your product needs." + subteks → form "Write to us" (kiri) + kolom kanan "Schedule a call" → CTA hitam + footer sama.
- 404 (404.html): "Page not found." + "The page you are looking for could not be found." + "404" raksasa pucat dari line art tipis + bar lebar penuh "BACK TO HOMEPAGE →" (hitam di /pricing, cyan di /blog dan /careers — replika pakai bar hitam + catatan) — TIDAK ADA footer/form/harga.

## §7. KONTEN TEKS (ringkasan per section — salin verbatim string pendek di bawah)

- Header: wordmark lowercase "Margin Journal Digital"; "WORK", "CAPABILITIES", "STUDIO", "LAB", "MUSIC TECH", switch "SOUND: OFF", tombol cyan full-height "CONTACT US →".
- Hero: latar putih polos, headline sangat besar hitam "Your product is complex. We make it obvious."; subheadline "3D. Motion. Branding. Product Design. Creative Development." lalu "Everything your product needs to explain itself."; di bawah area besar line art flow-field garis hitam tipis bergelombang; TIDAK ADA foto hero/produk/tombol hero yang terlihat di viewport.
- Clients: "CURRENTLY WORKING WITH" — BIZEE, NORTON, MEDALLIA, NAME.COM, SPOTNANA (teks saja).
- Showreel: persegi abu-abu pucat besar dengan logo "R" raksasa pucat, berlabel "Margin Journal Digital REEL · 2026", dengan "SEE THE WORK", "PLAY", "UNMUTE", "EXPAND"; dalam sesi ini area gambar/video reel tampak sebagai blok abu-abu datar, BUKAN frame video yang bermain — panel berlabel, BUKAN tag video.
- Selected Works: heading "SELECTED WORKS", counter "05 \ 09" kanan atas; 5 kartu studi kasus dalam teks halaman berurutan: (1) SEDAI — "CLOUD OPTIMIZATION", "$20M SERIES B", 2025–ongoing, 3D / Motion / Branding / Product Design / Creative Dev; (2) BIZEE — "BUSINESS MANAGEMENT PLATFORM", "+130% BUSINESS GROWTH", 2021–ongoing, lima layanan yang sama; (3) KNOCK AUDIO — "VIRTUAL INSTRUMENTS", "SOUNDS ON KENDRICK, THE WEEKND, BEYONCÉ", 2025–ongoing, Branding / Web; (4) RTT-01 — "R&D PROJECT", "IDEA TO PROOF OF CONCEPT", 2024, 3D / Motion / Branding / Product Design / Creative Dev; (5) EYEBOU — "MEDTECH", "USED BY THOUSANDS OF SUBSCRIBERS", 2022–2024, 3D / Motion / Branding / Product Design; masing-masing kartu memiliki tautan "case study"; dalam screenshot sebagian besar gambar kartu tampak sebagai persegi abu-abu pucat / gagal di-decode dalam sesi browser ini — konten fotografis TIDAK dapat dideskripsikan; dicatat sebagai yang teramati, BUKAN sebagai desain situs.
- Statistik (band hitam, teks putih): "5 YEARS — LONGEST ONGOING PARTNERSHIP", "500M+ — USERS REACHED BY BRANDS WE WORK WITH", "4.8/5 — ACROSS 32 CLUTCH REVIEWS", "24 — INDUSTRY AWARDS".
- Testimonials: 2 kutipan dalam teks halaman, counter carousel "01 \ 04" dan "04 \ 04" terlihat: "They have a really modern design sense and are sensitive to your expectations even if you can't describe them as well." — EDDIE, ATOMWORKS; "Their creative ideation abilities were top notch." — KYLE LINDENBOOM, INTANDEM MARKETING.
- Capabilities: heading "CAPABILITIES", "Most agencies pick a lane. We built five."; daftar 3D DESIGN, MOTION DESIGN, BRANDING, PRODUCT DESIGN, CREATIVE DEVELOPMENT; kartu ter-expand yang terlihat adalah "Creative Development" (counter "05 \ 05", kontrol "PAUSE"): "Design that's ready to build. And when you need us to, we build it too. Payload CMS. Webflow. WebGL. Three.js." + "SEE WHAT'S POSSIBLE"; 4 deskripsi kapabilitas lain TIDAK ter-expand/terlihat selama pass ini — JANGAN karang.
- Studio (homepage): heading "STUDIO", teks berulang "Direct access to senior designers, engineers, and strategists from day one. No layers between you and the people doing the work."; 4 prinsip masing-masing berulang dalam teks: "Straight talk — We'll tell you if your idea won't work… No surprises, no spin."; "Beautiful and effective — Craft matters. But every pixel also has a job to do. Bizee didn't grow 130% because the design was pretty. It grew because design made a complex product feel simple."; "One team, not five agencies — No coordinating between your design agency, your 3D freelancer, your motion studio, and your dev shop. One Slack channel. One team. One delivery. Everything under one roof."; "Partners, not vendors — Longest client relationship: 5 years and counting. Most clients come back for the next project. 4.8/5 across 32 Clutch reviews.".
- Lab: heading "LAB", "Built between client projects. Our own tools and experiments, tested here so the technology is ready when your project needs it.", "MORE EXPERIMENTS", nama eksperimen tersebar dalam berbagai ukuran/posisi: AEVION, REAL-TIME POINT CLOUD, VALESSA, SMARTCITY, LIGHTHOUSE, ANIWALL; tile tampak sebagai persegi abu-abu pucat dalam sesi ini.
- Final CTA (band hitam): "Like what you see? Let's talk. A 30-minute call. No pitch deck, no pressure." + bar cyan lebar penuh "BOOK A DISCOVERY CALL →".
- Footer (hitam): kolom kiri sebagian besar tertutup dialog cookie; nav tengah WORK / CAPABILITIES / STUDIO / LAB / MUSIC TECH / CONTACT; tautan sosial LINKEDIN, CLUTCH, DRIBBBLE, BEHANCE, INSTAGRAM, X; kanan "Clutch 4.8/5 ACROSS 32 REVIEWS"; bawah "PRIVACY POLICY \ COOKIES POLICY \ COOKIE SETTINGS © 2026"; TIDAK ADA alamat pos/telepon/email terlihat di footer homepage.
- Studio: judul "Studio / Margin Journal Digital"; heading "Senior talent. Direct access. No surprises."; intro studio sama seperti homepage; 3 orang dalam 3 kartu gambar (gambar gagal di-decode pada capture pertama): DAWID LEGIERSKI — CEO & HEAD OF GROWTH; OLGA PODZIEMSKA — HEAD OF DELIVERY & CLIENT RELATIONSHIPS; PAWEŁ KALISIŃSKI — HEAD OF PRODUCTION & TECHNOLOGY; foto tim lebar penuh: 7 orang berpakaian outdoor/hiking berdiri/duduk di batu di depan tebing gunung hijau yang curam; tabel "Awards & Recognition": Behance — 1 "Best in Behance", 11 "Featured in Web Design", 3 "Featured in Branding", 3 "Featured in 3D Motion"; Awwwards — 1 "Site of the Day", 1 "Developer Award", 1 "Product Honors", 1 "Honorable Mention"; FWA — 1 "FWA of the Day"; CSS Design Awards — 1 "CSSDA of the Day"; CTA hitam + footer sama seperti homepage; TIDAK ADA form.
- Contact: judul "Contact / Margin Journal Digital"; heading "Let's see what your product needs."; subteks "We work with tech companies that take design seriously. From a focused first project to a long-term partnership."; form "Write to us — Describe your project. You'll hear back within one business day."; field SEMUA required: First Name, Last Name, Email, "What are you looking for?" (field teks besar), tombol "SEND REQUEST", catatan "We use these details only to reply to you. See our Privacy Policy."; kolom kanan "Schedule a call" — DAWID LEGIERSKI, CEO & HEAD OF GROWTH (potret kecil), blok voice-memo "Start recording": "Brief us with a 30-second voice memo. SKIP THE CALL. JUST TALK.", plus "hello@marginjournaldigital.example" dan LINKEDIN / INSTAGRAM / X / DRIBBBLE / BEHANCE / CLUTCH; CTA hitam + footer sama; catatan: di screenshot pada posisi scroll itu kolom form kiri tampak kosong putih sementara kolom kanan "Schedule a call" terlihat, meskipun field ada dalam teks halaman — rendering visual pada posisi itu TIDAK dapat diverifikasi.
- 404: judul browser sama seperti homepage; heading "Page not found."; pesan verbatim "The page you are looking for could not be found."; "404" raksasa pucat terbentuk dari line art tipis yang sama mengisi latar + bar lebar penuh "BACK TO HOMEPAGE →" (hitam dalam capture setelah scrolling di tab ini); TIDAK ADA footer/form/harga; konten apa pun di bawah halaman 404 TIDAK terlihat (scrolling tidak menunjukkan footer).

## §8. FORMULIR

- Contact — "Write to us — Describe your project. You'll hear back within one business day.": field SEMUA required: First Name, Last Name, Email, "What are you looking for?" (field teks besar), tombol "SEND REQUEST" — TIDAK diisi/dikirim. Replika: tampilkan form terlihat saja; tombol non-fungsional.
- TIDAK ADA form lain di halaman mana pun yang teramati.

## §9. POPUP / OVERLAY

- Dialog cookie kiri bawah (kotak putih) hadir di homepage, Studio dan Contact — DIBIARKAN tidak disentuh (lihat §2); menutupi kiri bawah footer di homepage + sebagian daftar Awards di Studio. TIDAK ADA dialog cookie yang terlihat di screenshot tab 404.
- TIDAK ADA loader.

## §10. PERILAKU / INTERAKSI

- Line art flow-field hero memiliki pola gelombang berbeda di screenshot berturut-turut.
- Area reel/works/testimonial/capabilities memakai presentasi carousel/scroll-reveal (counter berubah, contoh testimonial 01\04 lalu 04\04, capabilities 05\05).
- Teks halaman fade-in saat load di beberapa halaman.
- TIDAK ADA durasi animasi yang ditiming.
- Perilaku scroll tidak konsisten di sekitar Capabilities/Lab (scroll down dari Lab kembali ke Capabilities) + footer dicapai dengan End — observasi sesi, BUKAN klaim desain — catat di spec §12.
- TIDAK ADA hover yang diuji.

## §11. RESPONSIVE / CATATAN TEKNIS

- Desktop 1919×998. Header putih fixed/sticky.
- Konten fotografis sebagian besar kartu tampak abu-abu pucat/gagal decode dalam sesi ini — penyebab TIDAK dapat diverifikasi.
- Kolom form kiri contact tampak kosong putih di satu posisi scroll sementara kolom kanan terlihat — rendering visual pada posisi itu TIDAK dapat diverifikasi.
- TIDAK ADA alamat pos atau nomor telepon yang teramati di mana pun.

## §12. ANOTASI / PERBEDAAN YANG DICATAT

- TIDAK ADA harga di mana pun (situs tidak memiliki halaman pricing; tidak ada harga yang muncul di halaman mana pun yang dikunjungi); TIDAK ADA alamat pos/telepon/email di footer homepage (jangan karang).
- Gambar kartu Selected Works/Lab/Studio sebagian besar abu-abu pucat/gagal decode — replika memakai panel berlabel + catatan, JANGAN karang foto.
- 4 deskripsi kapabilitas lain TIDAK ter-expand/terlihat — JANGAN karang; hanya Creative Development yang dibangun ter-expand.
- Bar "BACK TO HOMEPAGE →" hitam di /pricing, cyan di /blog dan /careers — replika pakai bar hitam + catatan.
- Perilaku scroll tidak konsisten di sekitar Capabilities/Lab — observasi sesi, BUKAN klaim desain.
- Dialog cookie DIBIARKAN — tampilkan terlihat saja.
- Loader TIDAK ADA — state putih lalu konten muncul + catatan.
- "$20M SERIES B" ditulis "$" saja (tanpa kode mata uang tiga huruf) sesuai keputusan Jo 26 Nov 2026.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---

| 1 | Line art flow-field pola gelombang berubah | Load/scroll | Pola gelombang line art hero berbeda di screenshot berturut-turut | hero-reveal .95s cubic-bezier(.4,0,.2,1); hero-lift .6s (H1 inline 320ms, delay 2112ms); letter-fade 352ms stagger 8ms; art-reveal 1.1s cubic-bezier(.5,0,0,1) (pola gelombang kontinu — durasi tetap tidak ada di code) | Terverifikasi |
| 2 | Carousel/scroll-reveal Selected Works (counter berubah) | Scroll | Area works memakai presentasi carousel/scroll-reveal; counter berubah | reveal-wipe .5s cubic-bezier(.5,0,0,1) stagger 75ms; photo-settle .5s; copy-rise 1s stagger .14s; video kartu loop + muted + playsInline terverifikasi (tanpa autoplay di markup) | Terverifikasi |
| 3 | Testimonial carousel counter 01\04 ke 04\04 | Load/scroll | Counter testimonial berubah 01\04 lalu 04\04 | testimonial-in .5s cubic-bezier(.5,0,0,1) delay .3s; testimonial-out .5s | Terverifikasi |
| 4 | Capabilities counter 05\05 + card ter-expand | Scroll | Kartu Creative Development ter-expand dengan counter 05\05 dan kontrol PAUSE | card hover .42s cubic-bezier(.5,0,0,1); nav-sheet .4s | Terverifikasi |
| 5 | Teks fade-in saat load | Load halaman | Teks halaman fade-in saat load di beberapa halaman | copy-rise 1s cubic-bezier(.5,0,0,1) stagger .14s; hero-reveal .95s | Terverifikasi |
| 6 | Header tetap fixed/sticky saat scroll | Scroll | Header putih tetap di atas pada setiap scroll | Tidak ada | Terverifikasi |
| 7 | Perilaku scroll tidak konsisten Capabilities/Lab | Scroll | Scroll down dari Lab mengembalikan viewport ke Capabilities — observasi sesi, bukan klaim desain | Tidak ditiming | BELUM terverifikasi |
| 8 | Efek hover (tautan/tombol/kartu) | Hover | Tidak diuji — hovering/klik dilarang saat observasi | card hover .42s cubic-bezier(.5,0,0,1); transisi umum .15–.8s | BELUM terverifikasi |
| 9 | Loader/spinner | Load halaman | Tidak ada loader/logo/teks loading yang teramati | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 2 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://marginjournaldigital.example — dicek terminal 27 Nov 2026, homepage 199.511 byte, CSS 2 file, total 104.694 karakter (+ 667 karakter inline dalam 10 blok `<style>`). Next.js.
- Font: helveticaDisplay / helveticaMicro / helveticaText. File woff2: `font-s.p.2q89xh41ma5_v.woff2`, `font-s.p.39fh-l4fc8kf_.woff2`, `font-s.p.3wlu9cnuq4ong.woff2`.
- Warna token: #0a0b16 (7×), #f8f8f8 (7×), #eaeaea (5×), aksen cyan #12dcd4.
- Prompt box / elemen utama: tidak ada prompt box; form kontak ada di /contact (tidak dicek terminal — hanya homepage). Header putih fixed dengan tombol cyan full-height "CONTACT US →".
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Hero reveal | .95s | cubic-bezier(.4,0,.2,1) (`--ease-hero`) | chunks-1.css |
  | Hero lift (H1) | .6s (inline H1: 320ms, delay 2112ms) | cubic-bezier(.5,0,0,1) (`--ease-brand`) | HTML mentah + chunks-1.css |
  | Letter fade (H1) | 352ms, stagger 8ms | — | HTML mentah (inline style H1) |
  | Art reveal / swell | 1.1s | cubic-bezier(.5,0,0,1) | chunks-1.css (`--art-reveal-ms`) |
  | Copy rise | 1s, stagger .14s | cubic-bezier(.5,0,0,1) | chunks-1.css (`--copy-rise-ms`) |
  | Reveal wipe / photo settle | .5s, stagger 75ms | cubic-bezier(.5,0,0,1) | chunks-1.css (`--reveal-wipe-ms`, `--reveal-stagger`) |
  | Unreveal | .6s | cubic-bezier(.65,0,.35,1) | chunks-1.css (`--unreveal-ms`) |
  | Testimonial in / out | .5s (in delay .3s) | cubic-bezier(.5,0,0,1) | chunks-1.css (`--testimonial-in-ms`) |
  | Slider fill (interval) | 8s | — | chunks-1.css (`--slider-interval` default) |
  | Slider letter | 63ms; out .112s, delay 7.2s | cubic-bezier(.5,0,0,1) | chunks-1.css (`--slider-letter-ms`) |
  | Slider wipe | .48s; out delay 7.209s | cubic-bezier(.5,0,0,1) | chunks-1.css (`--slider-wipe-ms`) |
  | Nav sheet in / out | .4s | cubic-bezier(.5,0,0,1) | chunks-1.css (`--nav-sheet-ms`) |
  | Lens pass | .76s | cubic-bezier(.5,0,0,1) | chunks-1.css (`--lens-pass-ms`) |
  | Card hover | .42s | cubic-bezier(.5,0,0,1) (`--ease-brand`) | chunks-1.css (`--card-hover-ms`) |
  | Pulse | 2s cubic-bezier(.4,0,.6,1) infinite | — | chunks-1.css (`--animate-pulse`) |
  | Transisi umum | .1–.8s; duration class 100/150/200/300/450/500/650/800ms | — | chunks-1.css |
  | Video (32) | loop + muted + playsInline, TANPA autoplay di markup | — | HTML mentah (src Cloudinary mp4, preload none, `visibility: hidden` — dimainkan via JS) |
- Layout & mobile: H1 `.text-display` `--fs-display` 2rem (32px) / 3rem (48px ≥64rem), line-height 2.5rem/3.5rem, letter-spacing -.1rem/-.1125rem; grid 1 / 12 / 24 kolom (lg: 1/2/4/12/24); breakpoint min-width 40/48/64/80/96rem (640/768/1024/1280/1536px); `prefers-reduced-motion` 12 penyebutan (8 no-preference + 4 reduce); radius pill 2147483647px.
- Yang BELUM TERAMATI: durasi tetap pola gelombang flow-field (kontinu, tidak ada durasi di code); durasi perilaku scroll tidak konsisten Capabilities/Lab.
- Temuan vs observasi browser: HTML mentah berisi 32 `<video>` (semua loop + muted + playsInline, preload none, src Cloudinary mp4, `visibility: hidden` — dimainkan via JS; TANPA atribut autoplay) — termasuk video showreel (riotters-reel-2_bmvnq8.mp4) dan video cover case (sedai, eyebou, knock-audio, dll.) — BERBEDA dari observasi browser yang mencatat area showreel sebagai blok abu-abu datar BUKAN video yang sedang bermain, dan gambar kartu sebagai persegi abu-abu/gagal decode. Status §8A tidak diubah; perlu verifikasi ulang apakah video harus direplikasi.
