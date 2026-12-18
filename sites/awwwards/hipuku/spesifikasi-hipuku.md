# SPESIFIKASI REPLIKA — Oakhaven Studio Press

- URL: https://oakhavenstudiopress.example
- Jenis situs: Portofolio design engineer / design systems — homepage satu viewport, /about halaman panjang
- Tanggal observasi: 27 Nov 2026 (04:00–04:02 +03), viewport desktop 1919×998; homepage dimuat, di-reload sekali, lalu di-scroll; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Oakhaven Studio Press
- URL: https://oakhavenstudiopress.example
- Jenis situs: Portofolio design engineer (design systems) — homepage satu viewport
- Tanggal observasi: 27 Nov 2026 (04:00–04:02 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage satu viewport (pas tepat satu layar, tanpa scroll, tanpa footer). /about TERMUAT (halaman scrolling panjang). /pricing, /blog, /contact, /careers semuanya 404 kustom yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (satu viewport) |
| About | /about | Termuat (halaman panjang) |
| Pricing | /pricing | 404 kustom (“404 / this page isn’t here”) |
| Blog | /blog | 404 kustom (identik) |
| Contact | /contact | 404 kustom (identik) — TANPA form |
| Careers | /careers | 404 kustom (identik) |

- Header (gelap): wordmark “Oakhaven Studio Press” warna-warni di kiri; readout performa live di sampingnya “LCP 1.9s SLOW 752ms WIRE 0kB”; nav tengah “work, experiments, writing, snippets, about”; tautan ikon di kanan untuk Figma, GitHub, CodePen, RSS feed dan Email. Tautan “Skip to content” ada di struktur halaman.
- Tab tepi kanan: tab Sitehonors vertikal hitam “S.” dengan “Honors” tertulis vertikal.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hampir hitam | #0B0B0D | Latar hero dan /about |
| Pink pucat | #F6D9DC | Layar kosong saat load pertama (bukan fitur — lihat §12) |
| Lavender | #B7A6E8 | Huruf “h” dan “i” wordmark |
| Pink | #F27BAC | Huruf “p” wordmark |
| Merah-oranye | #F2542D | Huruf “u” pertama wordmark |
| Oranye | #F59E42 | Huruf “k” wordmark; highlight nav “about” di /about |
| Biru | #4A7DFF | Huruf “u” kedua wordmark |
| Putih | #FFFFFF | Teks utama |
| Abu-abu | #9AA0A6 | Teks sekunder |
| Abu-abu gelap | #1C1C20 | Toolbar pill, kartu |

## §4. TIPOGRAFI

- Wordmark dan hero: sans-serif bulat tebal yang sangat besar.
- Body: sans-serif putih/abu-abu kecil yang bersih.
- /about: huruf warna-warni besar (palet yang sama dengan homepage) di section “Hello”.

## §5. LAYOUT UMUM

- Homepage: satu viewport penuh — header gelap di atas, hero “Oakhaven Studio Press” raksasa di tengah, toolbar pill di bawahnya. Latar hampir hitam dengan grid abu-abu gelap samar. TIDAK ADA scroll, TIDAK ADA footer di homepage.
- /about: halaman scrolling panjang di atas latar grid hampir hitam yang sama, diakhiri footer umum.

## §6. URUTAN SECTION PER HALAMAN

Homepage (atas ke bawah): header gelap → hero satu viewport (wordmark raksasa + garis konektor + label pill + sub-copy + toolbar pill) → (tidak ada section lain; scroll/End tidak menggerakkan tampilan).

/about (atas ke bawah): header (nav “about” di-highlight oranye) → “Hello” → “Journey” → “On this site” → “Recognition” → “What I use” → “The particulars” → footer umum.

404 kustom (atas ke bawah): header → heading “404 / this page isn’t here” + copy → empat kartu miring bertumpuk → footer umum.

## §7. PER SECTION

### Homepage — hero
- Wordmark “Oakhaven Studio Press” sans-serif bulat tebal yang sangat besar, setiap huruf berwarna berbeda: “h” dan “i” lavender, “p” pink, “u” merah-oranye, “k” oranye, “u” biru.
- Garis konektor putih tipis berjalan dari huruf-huruf ke atas menuju label pill kecil “WRITING”, “EXPERIMENTS”, “WORK”, “SNIPPETS”, “ABOUT”.
- Di bawah, dalam sans-serif putih: “Design engineer working on design systems. I design the interface and write the code for it.”
- Di bawah itu, toolbar pill gelap dengan lima ikon berwarna, dilabeli “COLOUR, TYPE, SPACING, RADIUS, OPACITY”, dan instruksi “hover the letters for a new hue”.
- Hitungan area: work 6 (“case studies”), experiments 5 (“small builds, end to end”), writing 6 (“essays on design systems”), snippets 15 (“motion, taken apart”), about (“me”, “who and how”).
- Tidak ada harga atau angka uang di homepage.

### /about — “Hello”
- Huruf warna-warni besar (palet yang sama dengan homepage) dengan gambar gaya potret yang tinggi di kanan (panel berlabel) dan paragraf intro yang mengatakan dia mendesain interface dan membangunnya juga, dari colour token ke atas; tautan ke design systems, small tools, GitHub, Figma, CodePen dan tulisannya.
- Readout header di halaman ini: “LCP 7.1s WIRE 50kB”.

### /about — “Journey”
- Hampir tiga tahun di Tallymark, platform SaaS Port Ellery, bergabung untuk mendesain dan membangun website lalu pindah ke produk; dia juga menjalankan studio kecil, “nine41”, mendesain dan membangun situs klien dan app internal yang dijalankan studio.

### /about — “On this site”
- Proyek-proyeknya: “hearth” (design system token-first di OKLCH, dipublikasikan ke npm), “tideline” (melaporkan design system yang benar-benar di-ship sebuah situs, di-crawl dengan Playwright), “alder” (tempat studio desain menyimpan brand setiap klien, dengan Postgres row-level security), “strongbox” (app Mac offline untuk colour dan type, Electron di atas SQLite native), plus “small tools” mandiri di “bench”, dan esai tentang defaults, naming, motion, colour scales dan disabled states; “Snippets” mengumpulkan teknik motion/interaksi sebagai demo live.

### /about — “Recognition”
- Esai yang di-feature oleh Interface Dispatch, Pixel Weekly, Margin Notes, Hello Maker, Brief Design, Utility Weekly, Access Digest, srcroll (semua ditandai [2026]); “wemakethings” — Internet Gem; “Night Theme Index” — Featured; “Sitehonors” — Honorable Mention; “Gallerino” — Editor’s pick; Cobalt Design Prizes — Gold in Website Design and Digital untuk Mira’s Notebook (platform edukasi, bersama Tess Orne), Shortlisted Freelancers of the Year (studio), Gold in Mobile App, Silver in Branding, Animation & Illustration untuk Calmwell, dan Gold in Website Design, Silver in Interactive Design untuk UNIFORMA (situs ecommerce).

### /about — “What I use”
- 20 item dengan ikon: Figma, TypeScript, JavaScript, HTML, CSS, React, Next.js, Tailwind, GSAP, Electron, Vite, Node, Storybook, Chromatic, Vitest, Shopify, Git, GitHub, npm, Vercel.

### /about — “The particulars”
- Situs di-set dalam rounded sans dan monospace, ditulis dalam TypeScript dan React di Next.js, dengan GSAP untuk motion dan Playwright untuk checks-nya, disajikan oleh Vercel; small tools berada di “bench”. Ditutup dengan mengundang pekerjaan pada design systems, komponen dan product work di mana desain dan code bertemu.

### Footer umum (terlihat di /about dan di halaman 404, setelah scroll ke bawah)
- Heading “that’s the bottom. say hello?”, email “hello@oakhavenstudiopress.example” dengan tombol “Copy address”, nav footer “work, experiments, writing, snippets, about, privacy”, tautan “Elsewhere” Figma, GitHub, CodePen, Bluesky dan RSS feed, wordmark “Oakhaven Studio Press” warna-warni raksasa yang terpotong, “© 2026 oakhavenstudiopress.example”, dan tautan “Oakhaven Studio Press on Sitehonors, Honorable Mention”.

### Halaman 404 kustom (/pricing, /blog, /contact, /careers)
- Heading “404 / this page isn’t here”, dengan copy: “It may have moved, or it may never have existed. Either way that is the site’s bookkeeping, not your typing. Four things that are, picked at random:” diikuti empat kartu miring yang bertumpuk (masing-masing satu untuk WRITING, WORK, EXPERIMENT, SNIPPET).
- Kartu contoh yang terlihat: “What the 500 in Blue-500 Means” (WRITING), “tallymark” (WORK), “specsheet” (EXPERIMENT), “Velocity marquee” (SNIPPET) — pilihan kartu ACAK/berotasi, bukan tetap (lihat §12).
- Warna latar kartu berubah per halaman (peach di /pricing, teal/mint di /blog, peach/cream di /contact, biru di /careers) — replika memakai satu varian dengan catatan (lihat §12).
- Readout header di halaman 404: “LCP 2.7s SLOW 1.1s WIRE 33kB” (/pricing), “WIRE 33kB” (/blog, /contact, /careers).
- TIDAK ADA form di /contact — satu-satunya rute contact adalah email footer hello@oakhavenstudiopress.example. TIDAK ADA konten pricing, jobs, atau blog.

## §8. KOMPONEN & INTERAKSI

- Toolbar pill hero: lima ikon berwarna “COLOUR, TYPE, SPACING, RADIUS, OPACITY” + instruksi “hover the letters for a new hue” (hover TIDAK dites — replika pakai hover CSS sederhana dengan catatan).
- Tombol “Copy address” di footer (menyalin hello@oakhavenstudiopress.example).
- Navigasi dan tautan tidak diklik saat observasi — tujuan tidak terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader | Page load | Load pertama hanya layar kosong pink pucat tanpa konten; hero muncul setelah reload; tidak ada loader/spinner yang terlihat | tidak tercatat | TIDAK ada |
| 2 | Page-transition wipe | Navigasi antar halaman | Band/bar horizontal berwarna di atas saat halaman 404 pertama muncul (peach di /pricing, biru di /contact) | tidak tercatat | Terverifikasi |
| 3 | Kartu 404 acak | Page load | Empat kartu miring yang bertumpuk; pilihan kartu berubah antar pembacaan /pricing yang sama | 700ms cubic-bezier(.22,1,.36,1), stagger 50ms/.17s/.29s/.41s (nf-deal) | Terverifikasi |
| 4 | Header About blur/fade | Scroll | Header About blur/fade saat di-scroll | 300ms cubic-bezier(.45,0,.55,1) (.nav-wrapper) | Terverifikasi |
| 5 | Hover huruf hero | Hover | Interaksi “hover the letters for a new hue” tidak dites saat observasi | tidak tercatat | BELUM terverifikasi |
| 6 | Animasi scroll | Scroll | Scroll satu layar dan End tidak menggerakkan tampilan sama sekali di homepage (satu viewport) — tidak ada gerakan | tidak tercatat | TIDAK ada |
| 7 | Video | Page load | TIDAK ADA video yang terlihat | 0 <video> di HTML mentah | TIDAK ada |
| 8 | Carousel | Page load | TIDAK ADA carousel yang terlihat | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 1 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §9. ALUR

- Tidak ada form, keranjang, atau checkout. Satu-satunya rute contact adalah email footer hello@oakhavenstudiopress.example.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati; tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, plan, gaji, atau angka mata uang di halaman mana pun. Tidak ada video, carousel, loader spinner, dialog cookie, form contact, atau halaman pricing/blog/careers yang sebenarnya (keempat path itu 404 kustom).

## §12. YANG BELUM PASTI

- Load pertama homepage hanya menampilkan layar kosong pink pucat tanpa konten; hero muncul setelah satu reload. Replika menampilkan hero LANGSUNG — layar kosong pink pucat TIDAK ditiru sebagai fitur.
- Empat kartu di halaman 404 adalah pilihan ACAK/berotasi (kartu yang terlihat pada dua pembacaan tab /pricing yang sama berbeda) — replika menampilkan empat kartu contoh dengan anotasi terlihat bahwa pilihannya acak; jangan klaim tetap.
- Warna latar kartu 404 berubah per halaman (peach, teal/mint, cream, biru) — replika memakai satu varian (peach) dengan catatan di laporan beda.
- Interaksi “hover the letters for a new hue” tidak dites — replika memakai hover CSS sederhana (huruf berubah hue saat di-hover) dengan catatan.
- Tautan nav, sosial, RSS, Email, footer, kartu 404, dan tautan proyek About tidak diklik — tujuan tidak terverifikasi.
