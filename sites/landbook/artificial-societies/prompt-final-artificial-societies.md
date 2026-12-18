Bangun ulang website VergeCloud North agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — VergeCloud North

- URL: https://vergecloudnorth.example (redirect homepage ke https://vergecloudnorth.example)
- Jenis situs: Simulasi perilaku AI untuk keputusan (foundation model of human VergeCloud North)
- Tanggal observasi: 27 Nov 2026 (07:12–07:14 +03), viewport desktop 1919×998; homepage discroll penuh (langkah 0,5 layar) lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: VergeCloud North
- URL: https://vergecloudnorth.example → https://vergecloudnorth.example
- Jenis situs: Simulasi perilaku AI untuk keputusan
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (07:12–07:14 +03), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / (vergecloudnorth.example) | Termuat (redirect dari vergecloudnorth.example) |
| Pricing | /pricing | 404 polos di vergecloudnorth.example |
| About | /about | 404 polos di vergecloudnorth.example |
| Blog | /blog | 404 polos di vergecloudnorth.example |
| Contact | /contact | 404 polos di vergecloudnorth.example |
| Careers | /careers | 404 polos di vergecloudnorth.example |

- Homepage redirect dari vergecloudnorth.example ke vergecloudnorth.example (hanya root — kelima sub-path di vergecloudnorth.example TIDAK redirect).
- Kelima path menampilkan halaman putih polos yang sama dengan satu baris teks hitam di kiri atas dan judul tab "Not Found" — TIDAK ADA header, footer, navigasi, logo, dialog cookie atau konten situs lain. Pesan 404: "HTTP Status: 404 (not found)". Replika membangun index.html (homepage) + satu 404.html bersama untuk kelima path + catatan.
- Tautan footer memang ada sebagai label (terutama "Careers" di bawah Footer company), tapi TIDAK diklik — tujuannya TIDAK terverifikasi.

## §3. DESAIN GLOBAL

- Header putih, teks hitam; heading serif hitam besar; footer hitam dengan wordmark raksasa "VergeCloud North" putih.
- Tipografi serif untuk headline, sans-serif untuk teks tubuh.

## §4. HEADER / NAVIGASI (HOMEPAGE)

- Header di atas saat load pertama, latar putih, teks hitam. Kiri: mark logo kotak hitam dengan tanda mirip "A" putih, lalu tautan "Home" (digarisbawahi = halaman saat ini), "Solutions", "Partnerships", "Company", "Publications". Kanan: tautan "Rothko", "Radiant", "Book demo" + kotak hitam kecil.
- Tautan "Skip to content" ada di teks halaman tapi tidak terlihat sebagai elemen di screenshot.
- Perilaku header TIDAK terverifikasi secara meyakinkan sebagai sticky/fixed: header terlihat di atas saat load pertama dan terlihat lagi segera setelah reload meski reload mengembalikan halaman di posisi scroll bawah (area Why/footer). Di sebagian besar screenshot tengah scroll, TIDAK ADA bar header di atas viewport — konten berjalan sampai tepi atas. Replika membangun header statis (tidak fixed) + catatan di §9.

## §5. HOMEPAGE

### Hero
- Foto full-bleed: menara kantor batu dan bata yang disinari matahari di distrik finansial kota, dengan tangga darurat hitam di gedung kanan (panel berlabel + deskripsi gambar dari teks halaman: "Sunlit stone and brick office towers in a city financial district").
- H1 (serif putih besar, kiri bawah di atas foto): "Simulate decisions that matter."
- Subheadline (putih, kiri bawah): "We’re building the foundation model of human VergeCloud North for the world’s most consequential decisions."
- Tombol/tautan di bawah subheadline, tombol putih teks hitam: "Solutions".
- Marker persegi putih kecil terlihat di jendela gedung yang berbeda-beda di screenshot yang berbeda (load awal vs setelah reload). TIDAK ADA gerakan yang teramati dalam satu screenshot diam; durasi atau nama animasi TIDAK dapat dinyatakan — hanya posisi marker berbeda antar screenshot (replika tampilkan marker yang berpindah posisi via animasi CSS + catatan).

### Intro
- Heading (serif hitam besar, rata kiri): "We combine deep expertise in behavioural science with cutting edge technology to help organisations make their most consequential decisions with confidence."

### Testimoni
- Empat kutipan, masing-masing dengan peran dan organisasi (wording sesuai screenshot):
  - "What we were able to accomplish with VergeCloud North would simply have been impossible with traditional research methods." — "Senior Managing Director, Global Head of Research", "Teneo"
  - "By fusing real-world audience intelligence with VergeCloud North’ simulations, we’re turning static research into living, breathing insight." — "Chief Executive Officer", "Pulsar"
  - "Without VergeCloud North, we wouldn’t have the quantitative insights that could help us narrow down the best direction for the brand in the world." — "Head of Innovation", "Global Consumer Goods Conglomerate"
  - "It gives teams a safe, consequence-free way to stress-test potentially expensive decisions before they make them in the real world." — "Partner", "Global Consulting Leader"
- TIDAK ADA rating bintang, tanggal atau metadata testimoni lain yang terlihat.

### Trusted by — logo klien
- Label: "Trusted by". Logo/gambar terlihat, berurutan: PwC, Meta, Uber, FGS Global, Rational 360, Teneo, Suntory, Traton, Autodesk, Bancolombia. TIDAK ADA nama klien lain yang terlihat.

### Video / "Technology in service of human understanding."
- Elemen video yang dideskripsikan di teks halaman sebagai "A slow pan through a colonnade of stone pillars and arches in a neoclassical courtyard". Di screenshot tampak halaman/kolom batu neoklasik.
- Heading: "Technology in service of human understanding."
- TIDAK ADA kontrol play/pause yang dipakai atau terverifikasi; apakah video autoplay, loop atau bersuara TIDAK terverifikasi (replika pakai panel berlabel + animasi CSS pan lambat + catatan).

### Method list
- Daftar vertikal di kiri, berurutan: "Mix-method surveys", "Interactive focus groups", "Follow-up interviews", "Multiverse experiments", "Conjoint analysis", "Scenario cascade".
- Highlight scroll-linked teramati: di satu posisi scroll "Scenario cascade" hitam/tebal sementara item lain abu-abu (replika pakai JS highlight mengikuti scroll + catatan durasi tidak teramati).

### Solutions
- Label grup: "Solutions".
- Setiap item Solutions tampil sebagai heading besar + pertanyaan "What if…?" dan "How would…?", dengan foto besar di kanan/bawah. Pertanyaan yang terbaca di screenshot:
  - Strategic Communications — "What would the public think?" / "How would public opinion shift if we changed our messaging?"
  - Crisis & Issues — "What if a crisis hit tomorrow?" / "How would our reputation hold up if a crisis hit tomorrow?"
  - Market Expansion — "What if we entered a new market?" / "How would a new market react if we entered it?" — gambar: lukisan gaya Rothko (blok oranye/merah).
  - Investor Relations — "What if investors asked the hard questions?" / "How would investors react if we shared bad news?" — gambar: "A tree-lined gravel avenue in a formal garden, three people walking away".
  - Government Affairs — "What if a policy changed overnight?" / "How would a policy change affect our business?" — gambar: fasad bangunan batu full-width.
- Tautan terlihat di area ini: "Learn more : Government Affairs case study" (spasi/tanda baca persis seperti di teks halaman). Kaitan pastinya dengan satu item Solutions TIDAK sepenuhnya jelas dari screenshot — tampilkan apa adanya + catatan.
- Highlight scroll-linked teramati: saat scroll, item aktif berganti berurutan — pertama "Strategic Communications", lalu "Crisis & Issues", lalu "Market Expansion", lalu "Investor Relations", lalu "Government Affairs" — masing-masing menjadi hitam/tebal sementara yang lain abu-abu. TIDAK ADA klik; perubahan mengikuti scroll.
- Body copy pendukung di bawah setiap pertanyaan Solutions hanya sebagian terbaca dan terpotong di ekstraksi teks — TIDAK dikutip sebagai terverifikasi (replika TIDAK membangun body copy tersebut).

### Why VergeCloud North
- Heading: "Why VergeCloud North". Subheading: "Simulate decisions that matter." Tombol/tautan: "Book demo".
- Enam kartu (statistik/heading tebal + baris pendek di bawahnya):
  - "3m+ nuanced personas" — "Built from what real people say and do."
  - "Model groups of thousands" — "Networks that capture how opinions form at scale."
  - "See multiple steps ahead" — "Map out second and third order impact."
  - "Industry-leading security" — "GDPR and SOC-2 compliant, EU hosted."
  - "No exposure" — "Test sensitive strategies with no human risk."
  - "89.6% top-line accuracy" — "Comparable to human self-replication across 1000 panels."
- Tautan di bawah kartu: "Read more about our evaluation".
- Ringkasan statistik: 3m+ personas; 89.6% top-line accuracy; 1000 panels. TIDAK ADA angka lain di homepage.

### Harga
- TIDAK ADA harga di mana pun di homepage. TIDAK ADA jumlah "$", tabel harga atau label harga di screenshot maupun teks halaman homepage. Ini dinyatakan sebagai tidak adanya harga yang teramati, bukan klaim situs tidak punya pricing.

## §6. 404 (404.html — template yang sama untuk kelima path)

- Halaman putih polos, satu baris teks hitam di kiri atas, judul tab "Not Found". TIDAK ADA header, footer, navigasi, logo, dialog cookie atau konten situs lain.
- Pesan 404: "HTTP Status: 404 (not found)".
- Berlaku untuk /pricing, /about, /blog, /contact dan /careers di vergecloudnorth.example.

## §7. FOOTER (HOMEPAGE)

- Latar hitam, teks putih.
- Heading: "Subscribe". Field email berlabel "Email address" (wajib) + tombol: "Sign up for updates" (form TIDAK diisi/dikirim — replika tampilkan form non-fungsional + catatan).
- Baris consent di bawah form (terpotong di ekstraksi): "By submitting your details you consent to receive marketing emails from VergeCloud North. See ou…" — sisanya terpotong dan tidak sepenuhnya terbaca di screenshot, jadi TIDAK dikutip penuh (tampilkan awal kalimat + catatan). Tautan "Privacy Policy" mengikutinya.
- Kolom tautan footer (sesuai teks halaman):
  - Footer solutions: "Customer Stories", "Quality Check"
  - Footer demos: "Live Focus Group", "Live Society", "Talk of the Town", "Daily Demo", "Budget Simulation", "Midterm Simulation", "Dead Internet", "Roast my LinkedIn"
  - Footer company: "Publications", "Method & Evaluation", "Knowledge Base", "Careers", "Trust Center", "Legal", "Privacy Policy"
  - Footer social: "LinkedIn (opens in a new tab)", "X (opens in a new tab)", "Email"
  - Tautan "VergeCloud North — home" juga ada di footer.
- Wordmark sangat besar di paling bawah footer: "VergeCloud North", serif kapital putih besar di hitam, terpotong tepi bawah viewport di screenshot.
- Detail kontak: TIDAK ADA alamat email, nomor telepon atau alamat fisik di teks footer atau screenshot. Hanya label tautan "Email", "LinkedIn" dan "X" yang terlihat; tujuan/URL-nya TIDAK terverifikasi (tidak ada tautan yang diklik).
- Copyright: TIDAK ADA baris copyright, tahun, simbol "©" atau teks "All rights reserved" yang terlihat di teks halaman (pencarian "©" kosong) maupun screenshot footer. Footer yang teramati berakhir di wordmark besar "VergeCloud North". Ini dilaporkan sebagai tidak terlihat, bukan bukti tidak ada copyright di tempat lain — JANGAN tambah baris copyright.

## §8. DIALOG COOKIE

- TIDAK ADA dialog cookie, banner cookie, tombol cookie atau popup lain yang terlihat di homepage kapan pun, sebelum atau sesudah reload, maupun di kelima halaman 404 — JANGAN bangun dialog cookie.

## §9. CATATAN & ANOMALI

- Homepage redirect vergecloudnorth.example → vergecloudnorth.example (root saja); kelima path di vergecloudnorth.example 404 polos — replika = homepage saja + 404.html bersama + catatan.
- Perilaku header (sticky/fixed atau hide-on-scroll) TIDAK terverifikasi meyakinkan — replika membangun header statis + catatan.
- Body copy Solutions, intro, kutipan testimoni dan baris consent footer sebagian terpotong di ekstraksi teks — hanya yang terbaca penuh di screenshot yang dikutip.
- Kaitan tautan "Learn more : Government Affairs case study" dengan satu item Solutions TIDAK sepenuhnya jelas.
- Apakah item Solutions, tautan demo footer, tautan header "Rothko"/"Radiant", atau "Book demo" membuka sesuatu, dan ke mana tautan LinkedIn/X/Email footer mengarah — TIDAK terverifikasi (tidak ada yang diklik).
- Perilaku video (autoplay, suara, kontrol), carousel, accordion atau tab, dan durasi animasi — TIDAK diklik/ditiming.
- TIDAK ADA harga (tidak ada di homepage dan /pricing 404).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Highlight scroll-linked pada daftar Method | Scroll | Item aktif hitam/tebal, lainnya abu-abu; "Scenario cascade" aktif di satu posisi scroll | 300ms ease (transisi warna highlight) | Terverifikasi |
| 2 | Highlight scroll-linked pada daftar Solutions | Scroll | Item aktif berganti berurutan: Strategic Communications → Crisis & Issues → Market Expansion → Investor Relations → Government Affairs | 300ms ease (transisi warna highlight) | Terverifikasi |
| 3 | Marker persegi putih di foto hero berpindah posisi antar screenshot | Otomatis/waktu | Marker di jendela gedung berbeda posisinya antar capture; gerakan kontinu tidak teramati dalam satu tampilan | Tidak ditiming | Terverifikasi |
| 4 | Video colonnade diputar (slow pan) | Otomatis | Video bergerak / loop / suara tidak terverifikasi | muted + loop + playsInline terverifikasi; TANPA autoplay (home-columns.mp4, preload=none) | BELUM terverifikasi |
| 5 | Header sticky/fixed atau hide-on-scroll | Scroll | Bukti campuran: header terlihat saat load dan setelah reload di posisi scroll, tapi tidak terlihat di sebagian besar screenshot tengah scroll | Tidak terverifikasi | BELUM terverifikasi |
| 6 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 7 | Dialog cookie muncul | Load | Tidak ada dialog cookie di halaman mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vergecloudnorth.example (redirect dari https://vergecloudnorth.example) — dicek terminal 27 Nov 2026, homepage 223.077 byte, CSS 2 file, total 240.266 karakter (Next.js) + 264 karakter inline.
- Font: Martina Plantijn (serif) + Die Grotesk (sans) + latinModernMath. File woff2: martina_plantijn_vf, martina_plantijn_vf_italic, die_grotesk_vf, die_grotesk_vf_italic.
- Warna token: porcelain #f4f4f0, ember #ef4800, forest #10211a, canopy #7a9788, terracotta #732110, midnight #111b31, limestone #d6cfbe, horizon #90aede.
- Prompt box / elemen utama: tidak ada form prompt; token gerak situs: --motion-default .3s, --motion-quick .15s, --motion-slow .6s; default transition .15s.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber |
| Highlight scroll-linked (Method / Solutions): perubahan warna item | 300ms | ease | CSS `transition:color var(--motion-default) ease` |
| Reveal umum (reveal-fade) | 300ms | ease | CSS `animation:reveal-fade var(--motion-default) ease both`; varian slow 600ms ease-out |
| Reveal naik (reveal-up) | 300ms / 600ms | cubic-bezier(.2,.7,.2,1) | CSS `animation:reveal-up var(--motion-default)/var(--motion-slow) cubic-bezier(.2,.7,.2,1) both` |
| Header: baris nav masuk | 300ms | ease | CSS `.nav-row-in` animation nav-row-in var(--motion-default) ease both; stagger 40ms per baris |
| Caret blink | 1s | step-end infinite | CSS `animation:1s step-end infinite caret-blink` |
| Chat dot / pulse | 1.2s / 2s | ease-in-out / cubic-bezier(.4,0,.6,1) infinite | CSS chat-dot 1.2s ease-in-out infinite; pulse 2s cubic-bezier(.4, 0, .6, 1) infinite |
| CRT power on / off | 1.2s / 0.55s | cubic-bezier(.2,.7,.2,1) / cubic-bezier(.6,0,.8,.4) | CSS crt-power-on 1.2s, crt-power-off .55s |
| CRT roll | 6s | linear infinite | CSS `animation:6s linear infinite crt-roll` |
| Video colonnade (home-columns.mp4) | muted + loop + playsInline terverifikasi; TANPA autoplay | — | HTML mentah `<video src="/media/home-columns.mp4" poster="...">` preload=none |
- Layout & mobile: H1 `<h1 class="font-serif text-off-black cap-trim text-h3">` — font-size var(--text-size-h3): 40px desktop / 24px HP; container max-width 1300px / 1800px; grid 2 / 3 / 4 / 5 kolom; breakpoint min-width 48rem / 60rem / 90rem / 120rem; `prefers-reduced-motion: reduce` ada (14 aturan).
- Yang BELUM TERAMATI: durasi perpindahan marker persegi putih di foto hero (class `.splash-chunks` 1.44s steps(18,end) infinite ada di CSS bersama, tapi class itu TIDAK ada di HTML homepage — marker digerakkan JS); durasi perilaku sticky/fixed header (nav-row-in hanya animasi masuk link, bukan perilaku sticky); durasi loader (tidak ada loader di situs).
- Temuan: video colonnade ADA di HTML mentah (muted + loop + playsInline, preload=none) TANPA atribut autoplay — observasi browser mencatat autoplay/loop/suara "tidak terverifikasi", konsisten (tidak ada autoplay di markup).
