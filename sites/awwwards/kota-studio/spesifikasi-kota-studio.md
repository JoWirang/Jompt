# SPESIFIKASI REPLIKA — Note & Type Group

- URL: https://notetypegroup.example
- Jenis situs: Studio web Canvasly (template & jasa desain) — satu halaman scrolling panjang
- Tanggal observasi: 27 Nov 2026 (~04:00–04:09 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, lalu di-scroll dari atas ke bawah; lima sub-path dibuka langsung di tab terpisah dan masing-masing di-retry sekali — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Note & Type Group
- URL: https://notetypegroup.example
- Jenis situs: Studio web Canvasly (template & jasa desain)
- Tanggal observasi: 27 Nov 2026 (~04:00–04:09 +03), viewport desktop 1919×998

## §2. PETA SITUS

Satu halaman scrolling panjang. Kelima path /pricing, /about, /blog, /contact, /careers semuanya 404 generik Canvasly yang sama (tanpa redirect).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (satu halaman panjang) |
| Pricing | /pricing | 404 generik Canvasly (“Page not found”) |
| About | /about | 404 generik Canvasly (identik) |
| Blog | /blog | 404 generik Canvasly (identik) |
| Contact | /contact | 404 generik Canvasly (identik) |
| Careers | /careers | 404 generik Canvasly (identik) |

- Header: bar pill hitam mengambang — “Note & Type Group” (kiri), ikon hamburger (tengah) dan “Get in touch” (kanan). Menu hamburger TIDAK dibuka.
- Judul halaman: “Note & Type Group — Canvasly Website Design & Templates”.
- Homepage menautkan ke “Contact” (Index footer) dan “Book a call”, tetapi tautan itu TIDAK diklik — rute contact asli TIDAK terverifikasi dari navigasi homepage.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #0A0A0A | Latar hero, reel, CTA, footer; header pill |
| Putih | #FFFFFF | Teks di atas hitam |
| Abu-abu terang / off-white | #F2F2F0 | Latar section About, Services, Testimonials, Templates, FAQ |
| Abu-abu terang (wordmark) | #D8D8D8 | Wordmark “Note & Type Group” raksasa di footer |
| Hijau | #22C55E | Titik “Available for new projects” |
| Abu-abu | #888888 | Teks sekunder |

## §4. TIPOGRAFI

- Grotesque sans besar dengan tracking ketat (headline hero).
- Label outline besar (“PLAY REEL”).
- Body: sans-serif kecil yang bersih.

## §5. LAYOUT UMUM

- Gelap, berpusat dan dipimpin gambar (hero, reel, CTA, footer hitam); section terang di tengah (About, Services, Testimonials, Templates, FAQ).
- Foto/gambar asli diganti panel berlabel (tanpa tag img).

## §6. URUTAN SECTION PER HALAMAN

Homepage (atas ke bawah): loader hitam → header pill hitam mengambang → hero (hitam) → PLAY REEL (hitam) → About (terang) + galeri “Selected Work” → Services — “Our Services” (sticky, terang) → Testimonials (di-pin, terang) → Featured Templates (carousel, terang) → FAQ (terang) → Final CTA (hitam) → footer (hitam).

## §7. PER SECTION

### Loader
- Loader hitam full-screen dengan gambar template website yang berpusat dan counter persentase besar yang naik dari 0% ke 100%; gambar template berubah selama loading. Durasi loader tidak tercatat (tidak ditiming).
- Replika: counter 0%→100% via JS + panel template berlabel yang berganti teks; durasi loader di replika adalah perkiraan praktis (lihat §12).

### Hero (latar hitam)
- Pill: “Official Canvasly Expert”. Headline sans-serif putih tebal yang sangat besar, dalam baris bertumpuk: “Turning ideas into high — impact Canvasly websites”. Sub-copy: “Note & Type Group creates motion-rich, interactive websites that engage users and boost conversions.”
- Titik hijau kecil dengan “Available for new projects” muncul dua kali. Kiri bawah: “For inquiries / hello@notetypegroup.example”. Tengah-bawah/kanan: “Scroll for more”.
- Di belakang/di sekitar headline ada kolase screenshot website yang dikipasi dan miring (termasuk “FORM STUDIO” dan situs arsitektur dengan heading “We Design Dream Buildings”) — panel berlabel; parallax/tilt saat scroll, durasi tidak tercatat.

### PLAY REEL / About
- Section hitam dengan label outline besar “PLAY REEL”, label durasi “[ 00:44 ]” dan tombol “PLAY” melingkar di atas gambar proyek abu-abu (panel berlabel). Reel TIDAK diputar, jadi playback tidak terverifikasi — replika pakai panel berlabel + tombol non-fungsional, BUKAN tag video.
- Lalu “About” (latar abu-abu terang/off-white): copy (diringkas) — “You’ve already built something great… it deserves a website that matches the work you’ve put in. Note & Type Group has everything you need to make that happen.” Di bawahnya: “Project completed / 15+” dan “We've designed and shipped websites for founders, SaaS companies, and agencies around the world.”
- Galeri proyek “Selected Work” dengan kartu gambar besar mengikuti copy About; judul proyek individual di galeri itu TIDAK terbaca di screenshot yang diambil — jangan karang judul (panel berlabel tanpa judul).

### Services — “Our Services”
- Section scroll-driven sticky di latar terang, dengan panel hitam bulat di kanan yang berisi kolase screenshot situs yang di-scroll. Layanan yang ditampilkan berubah saat Anda scroll (Landing Page → Marketing Site → Motion Design), dengan daftar di kanan bawah.
- HARGA NYATA:
  - Landing Page — “Starting from $4,000”, timeline 1–2 minggu, deliverables “1 page + CMS”.
  - Marketing Site — “Starting from $6,000”, timeline 2–4 minggu, deliverables “5+ pages”.
  - Motion Design — “Starting from $3,000”, timeline 1–2 minggu, deliverables “Video, explainer, or animation” (“Motion that makes your product feel alive and trustworthy…”).
- Masing-masing punya tautan “Start a project” (tidak diklik). FAQ juga menyebut penawaran keempat, Canvasly Implementation, yang di-quote sesuai scope — JANGAN buat harga untuknya.

### Testimonials
- Section testimoni panjang yang di-pin di latar terang. Teks quote terungkap kata demi kata, menggelap dari abu-abu ke hitam saat Anda scroll, lalu memudar.
- Testimoni bernama yang terlihat: Tom Haller, OpenGrid (“I'm thrilled with how the final website turned out — just as I envisioned it… 10/10 would recommend!” — diringkas, quote panjang); Aman Chand, BEYOND (tentang landing page Web3/crypto untuk beyondtrade.example, dengan pembayaran bertahap); dan LumenCee Studio (“Note & Type Group is really professional, dedicated and thoughtful…”).
- Indikator bernomor 1–5 terlihat, menyiratkan carousel, tetapi hanya tiga quote bernama di atas yang tertangkap dengan jelas — jangan karang 2 sisanya.

### Featured Templates
- Carousel scroll-driven full-screen di latar terang: mock-up laptop di tengah (dengan tangan di trackpad di beberapa frame) dan dial melingkar berputar dengan angka 1–5 di sekelilingnya. Carousel bersiklus melalui lima template, semuanya $99: 1 Orbitra (Agency), 2 Finlume (Finance), 3 Intellix (AI), 4 AURUM (Agency), 5 Jamie Nolen (Portfolio). Tautan “View all templates” ditampilkan (tidak diklik).

### FAQ — “Question before you decide.” / “Ask a question”
- Delapan pertanyaan yang collapsed terlihat (jawaban dibaca dari teks halaman; item TIDAK diklik buka): “Who is this for?”; “What do you actually help with?”; “Are you a designer, or do you also build the site?”; “Can you build my site from scratch?”; “How much does it cost?”; “How fast can you start?”; “How do we work together day to day?”; “What happens after the site launches?”
- Jawaban (diringkas): untuk founders/tim SaaS/pemilik agensi yang menginginkan situs yang terlihat seperti build $10k tanpa timeline $10k; empat layanan (landing pages, marketing sites, motion, Canvasly implementation); desain dan build keduanya dilakukan di Canvasly oleh Note & Type Group, tanpa handoff developer terpisah; situs bisa dibangun dari nol dari ide/deck/produk; landing page mulai $4k dan marketing site $6k, harga tetap sebelum memulai, tanpa billing per jam; biasanya bisa langsung mulai; kickoff call, update async dan review round sebelum launch; dan dukungan pasca-launch — jawaban sebagaimana ditampilkan dimulai “No. Every project includes 2 weeks of support after launch for any fixes…”

### Final CTA dan footer (hitam)
- “Let’s get started!” dengan tombol “Start a project” — heading ini blur masuk/keluar saat scroll.
- Footer: “For Inquiries: hello@notetypegroup.example”, “Prefer to talk? Book a 30-minute call”, Index: Home, Store, Contact; Socials: Twitter (X), Instagram, Thread, Folio; panah back-to-top (kanan bawah); dan wordmark “Note & Type Group” abu-abu terang raksasa yang mengisi lebar, dengan “Designed by LumenCee Studio” di bawahnya. Tautan footer tidak diklik.
- Tidak ada form yang terlihat atau diisi di homepage; contact lewat alamat email dan tautan call.

### Halaman 404 generik Canvasly (kelima path, identik)
- Halaman putih polos generik Canvasly: logo Canvasly kecil, heading “Page not found”, teks “This page doesn’t exist or has moved.”, dan tombol abu-abu “Back to home” (tidak diklik). Tidak ada header Note & Type Group, footer atau konten halaman.

## §8. KOMPONEN & INTERAKSI

- Loader 0%→100% dengan gambar template yang berubah.
- Kolase hero parallax/tilt saat scroll.
- Panel layanan sticky yang berganti dengan kolase gambar yang di-scroll.
- Reveal testimoni kata demi kata/fade.
- Carousel template yang bersiklus dengan dial angka berputar dan layar laptop yang berubah.
- Blur CTA final saat scroll.
- FAQ accordion (item tidak diklik buka saat observasi — jawaban dibaca dari teks halaman).
- Reel tidak diputar; menu hamburger tidak dibuka; tautan tidak diklik.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader 0%→100% | Page load | Loader hitam full-screen; counter 0%→100%; gambar template di tengah berubah selama loading | tidak tercatat | Terverifikasi |
| 2 | Hero parallax/tilt | Scroll | Kolase hero parallax/tilt saat scroll | tidak tercatat | Terverifikasi |
| 3 | Services sticky switch | Scroll | Layanan yang ditampilkan berubah saat scroll (Landing Page → Marketing Site → Motion Design) + kolase gambar di-scroll | tidak tercatat | Terverifikasi |
| 4 | Testimonial word-by-word | Scroll | Teks quote terungkap kata demi kata, menggelap dari abu-abu ke hitam, lalu memudar | 200ms ease-out (filter + opacity per kata, inline style) | Terverifikasi |
| 5 | Carousel template + dial | Scroll | Carousel bersiklus melalui lima template; dial angka berputar; layar laptop berubah | tidak tercatat | Terverifikasi |
| 6 | CTA blur | Scroll | Heading “Let's get started!” blur masuk/keluar saat scroll | tidak tercatat | Terverifikasi |
| 7 | PLAY REEL | Klik | Reel tidak diputar; playback tidak terverifikasi | video reel terverifikasi di HTML mentah (hosted mp4, loop + muted + playsInline, tanpa autoplay) | BELUM terverifikasi |
| 8 | FAQ accordion | Klik | Item FAQ tidak dibuka dengan klik (jawaban dibaca dari teks halaman) | tidak tercatat | BELUM terverifikasi |
| 9 | Hamburger menu | Klik | Menu hamburger tidak dibuka | tidak tercatat | BELUM terverifikasi |
| 10 | Efek hover | Hover | Hover tidak dites saat observasi | tidak tercatat | BELUM terverifikasi |
| 11 | Video autoplay | Page load | TIDAK ADA video autoplay yang terlihat | 18 <video> di HTML mentah (loop + muted + playsInline, tanpa autoplay — diputar via JS Canvasly) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §9. ALUR

- Tidak ada form yang diisi atau dikirim saat observasi. Contact lewat alamat email dan tautan call (tautan tidak diklik).

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati; tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA dialog cookie. TIDAK ADA form di homepage. TIDAK ADA halaman pricing, about, blog, contact, atau careers yang sebenarnya (kelima path itu 404 generik Canvasly).

## §12. YANG BELUM PASTI

- Durasi loader di replika adalah perkiraan praktis — di situs asli counter naik 0%→100% dengan gambar template yang berubah; durasi tidak tercatat.
- Judul proyek individual di galeri “Selected Work” TIDAK terbaca di screenshot — jangan karang judul; panel berlabel tanpa judul.
- Hanya 3 dari 5 testimoni yang tertangkap dengan jelas (indikator bernomor 1–5 menyiratkan carousel) — jangan karang 2 sisanya.
- Item FAQ TIDAK dibuka dengan klik — jawaban dibaca dari teks halaman.
- Reel TIDAK diputar; menu hamburger TIDAK dibuka; tautan footer/header TIDAK diklik — rute contact asli TIDAK terverifikasi.
- Penawaran keempat Canvasly Implementation hanya disebut di FAQ, di-quote sesuai scope — JANGAN buat harga untuknya.
