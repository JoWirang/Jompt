# PROMPT FINAL — REPLIKA VantageGrid Studio

Bangun ulang website VantageGrid Studio agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — VantageGrid Studio

- URL: https://vantagegridstudio.example
- Jenis situs: company profile / product showcase satu halaman (platform bisnis profesional untuk firma hukum & akuntansi)
- Tanggal observasi: 26 Nov 2026 (23:50–23:58 +03); homepage dibuka, di-reload sekali (reload ke hero yang sama), lalu di-scroll dari atas ke bawah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: VantageGrid Studio
- URL: https://vantagegridstudio.example
- Jenis situs: product showcase satu halaman (rilis VantageGrid Studio '26 untuk firma hukum)
- Tanggal observasi: 26 Nov 2026 (23:50–23:58 +03), viewport desktop 1919×998
- Judul halaman: homepage (judul tab tidak tercatat); /pricing, /about, /blog, /contact dan /careers berjudul "Page not found"

## §2. PETA SITUS

Homepage adalah showcase satu halaman; tidak satu pun dari kelima path ini ada di subdomain ini.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 Netlify generik ("Page not found") |
| About | /about | 404 Netlify generik (identik dengan /pricing) |
| Blog | /blog | 404 Netlify generik (identik dengan /pricing) |
| Contact | /contact | 404 Netlify generik (identik dengan /pricing) |
| Careers | /careers | 404 Netlify generik (identik dengan /pricing) |

- Masing-masing 404 dibuka langsung di tabnya sendiri; semuanya tetap di URL yang diminta, tanpa redirect.
- Tidak ada dialog cookie yang terlihat dan tidak ada yang diterima atau ditolak; tidak ada yang di-sign-in, dibeli, diisi atau dikirim.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Navy gelap | #0E1B33 | Hero dan section demo, teks putih |
| Putih | #FFFFFF | Section tengah, teks navy gelap |
| Oranye terang | #FF6A1A | Wordmark "VantageGrid Studio", tombol "Get a demo" |
| Pastel kartu remi | #F7E9A0 / #F2B8C6 / #D9E021 / #BFE3F2 / #BFE8D2 / #7FC8C8 / #F2C9A0 | 14 kartu fitur (kuning pucat, pink/merah, kuning-hijau, biru pucat, hijau mint, teal, peach) |

## §4. TIPOGRAFI

- Tipografi sans-serif bersih, tebal, membulat di seluruhnya: heading hero dan section yang sangat besar di tengah, judul kartu yang lebih kecil dan tebal, dan tagline uppercase kecil di kartu. Teks isi kecil dan abu-abu/gelap.
- Nama font dan kode hex tidak terlihat di mana pun; hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Layout full-bleed, di tengah, dengan jarak yang lega dan header sticky.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah): header/nav (bar atas fixed dengan wordmark "VantageGrid Studio Showcase" kiri atas — "VantageGrid Studio" oranye, "Showcase" putih — dan satu tombol hamburger melingkar ("Open menu") kanan atas; tidak ada tautan nav lain yang terlihat tanpa membuka menu); hero (navy gelap, full screen: heading "VantageGrid Studio Showcase — VantageGrid Studio ’26 release"; sub-line: "Our newest innovations, built to help law firms run smarter, get paid faster, and reclaim their day."; kiri bawah: "VantageGrid Studio ’26"; kanan bawah: "Run your firm, reclaim your day"; tengah bawah: "SCROLL TO LEARN MORE"; bar progres tipis muncul di paling atas viewport saat scroll); story/collage section (grid kolase foto — pengacara bekerja, rapat, ruang sidang, jabat tangan, scene kantor — dengan kartu putih di tengah yang teksnya berubah saat scroll: pertama "Good work should pay off.", lalu "But maybe that’s not always in the cards." (dengan grafik kartu remi oranye kecil); paragraf pendamping diringkas: hukum adalah panggilan dan kasus klien mengubah hidup, tapi dibayar lebih sulit dari seharusnya — invoice, mengejar pembayaran, tekanan cash-flow dan lembur — dan VantageGrid Studio dibangun untuk membantu firma dibayar lebih cepat dengan tool AI, pembayaran, pembiayaan dan visibilitas cash-flow real-time); gambar transisi full-screen (pria bersetelan berdiri di dekat jendela besar saat matahari terbenam, dengan teks "But today at VantageGrid Studio, it is…" di atasnya); section "Solutions" (putih: heading "Solutions that stack the deck in your favor"; di bawahnya, 14 fitur disajikan sebagai kartu remi berwarna dalam kipas yang berputar/menyebar saat scroll dan akhirnya menetap menjadi grid 2 baris × 7; tiap kartu adalah tombol — tidak diklik — lihat §7); section Integrations (putih: heading "Integrations to help you win the day"; kiri, kartu besar "Log calls with VXT" — teks ringkasan: VXT menangkap apa yang dikatakan di setiap rapat klien dan mengarsipkan ringkasan, waktu dan draft follow-up; tautan "Explore VXT (opens in new tab)"; mock interface-nya menampilkan "Conversation in progress 21:24", "AI notes", "Draft email" dan "Time entry", dengan draft berbunyi "Prepare summary of today’s meeting with Sarah Johnson and add 2 hrs @ $500/hr to invoice #1038"; di kanan ada empat tab pill vertikal: "LawToolBox — Court calendaring, automated", "InfoTrack — Court filing, simplified", "smith.ai — Virtual receptionist, always on", "Lawmatics — Intake automation, end to end"); section demo/form (navy gelap, kartu fitur mengambang di belakangnya: heading "Ready to stack the deck in your favor?"; field form ditampilkan — tidak diisi: First name, Last name, Email address, Firm name, Firm zip code, Firm size, Phone number, Business type (opsi: Law firm, Accounting firm, Association, Other), dan tombol oranye "Get a demo"; teks kecil diringkas: dengan mengirim, Anda setuju VantageGrid Studio boleh mengumpulkan dan memakai info kontak Anda untuk merespons, dan boleh menghubungi Anda lewat email, telepon atau teks; tautannya "Privacy Policy"); footer (tidak ada navigasi footer konvensional, alamat perusahaan atau baris copyright yang terlihat; satu-satunya item footer, di tengah paling bawah, adalah tautan "Cookies" dan "Do Not Sell or Share My Personal Information"; menekan End mengonfirmasi section demo adalah bawah halaman).
/pricing, /about, /blog, /contact, /careers: halaman Netlify generik "Page not found" yang sama (latar putih, kartu kecil di tengah): heading "Page not found", teks "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site." dan "If this is your site, and you weren’t expecting a 404 for this path, please visit Netlify’s ‘page not found’ support guide for troubleshooting tips."

## §7. PER SECTION

- 14 kartu fitur "Solutions" (nama + tagline): Payment Preferences — "ACCEPT PAYMENTS ON YOUR TERMS"; Firm Agent — "SEE EXACTLY WHERE THINGS STAND" (berlabel "VantageGrid Studio IQ"); Discovery Assistant — "EVERY DETAIL SURFACED" ("VantageGrid Studio IQ"); Case Assistant — "NO SWITCHING TABS OR SCREENS" ("VantageGrid Studio IQ"); MyCase MCP — "ASK CLAUDE ANYTHING, GET THE FULL PICTURE"; Client Messaging — "WRITE LESS, CONNECT MORE" ("VantageGrid Studio IQ"); Draft — "FASTER DRAFTS AT EVERY STAGE" ("VantageGrid Studio IQ"); Smart Spend Intelligence — "TRACK EVERY CASE DOLLAR"; VantageGrid Studio Capital — "FAST, FLEXIBLE FUNDING"; Pay Later — "CLIENT FINANCING AT CHECKOUT"; Quick Charge — "PAYMENTS WITHOUT THE SETUP"; Customizable Dashboards — "SEE WHAT MATTERS FIRST"; Next Day Payments — "PREDICTABLE DEPOSITS EVERY TIME"; Apple Pay — "THE CHECKOUT YOUR CLIENTS WANT".
- Angka uang di mock interface (BUKAN harga): "Invoice #1038 Paid $2,500.00" di mock pembayaran, dan "2 hrs @ $500/hr" di mock draft-email VXT. Angka-angka ini adalah data contoh di mock, BUKAN harga — jangan disajikan sebagai harga di replika.

## §8. KOMPONEN & INTERAKSI

- Animasi yang digerakkan scroll di seluruhnya: kartu tengah kolase menukar headline-nya saat scroll; kipas kartu remi berputar, menyebar lalu merata menjadi grid datar; bar progres tipis tumbuh di sepanjang atas viewport; foto matahari terbenam full-screen masuk sebagai transisi.
- Saat load dan reload status browser berbunyi "Loading VantageGrid Studio showcase"; hero sudah terlihat di screenshot yang diambil, dan tidak ada layar loader atau durasi yang tertangkap.
- Tidak ada video autoplay yang terkonfirmasi (gambar matahari terbenam tidak menunjukkan kontrol play atau gerakan yang terlihat di screenshot diam), tidak ada carousel yang berotasi otomatis, dan tidak ada timing yang diukur.
- Hamburger ("Open menu") tidak dibuka, jadi isi/tautan menu tidak diketahui.
- Form demo tidak diisi atau dikirim, dan opsi Business type hanya dibaca dari halaman, bukan dipilih.
- Empat tab pill vertikal di section Integrations (LawToolBox, InfoTrack, smith.ai, Lawmatics) tidak diklik/diuji.

## §9. ALUR

- Form demo: field First name, Last name, Email address, Firm name, Firm zip code, Firm size, Phone number, Business type (Law firm, Accounting firm, Association, Other), tombol "Get a demo". Form tidak diisi atau dikirim.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/responsif tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, plan atau angka pricing aktual di mana pun di homepage, dan tidak ada halaman pricing.
- Tidak ada navigasi footer konvensional, alamat perusahaan atau baris copyright.
- Tidak ada dialog cookie yang muncul selama kunjungan.
- Tidak ada video autoplay yang terkonfirmasi, tidak ada carousel yang berotasi otomatis.

## §12. YANG BELUM PASTI

- Apakah gambar matahari terbenam full-screen adalah foto diam atau video, dan timing load/animasi scroll yang tepat, tidak diketahui.
- Isi menu hamburger ("Open menu") tidak diketahui — replika menampilkan tombol sebagaimana teramati tanpa mengarang isi menunya.
- Tautan yang tidak diklik: 14 kartu fitur, "Explore VXT", "Privacy Policy", "Cookies", "Do Not Sell or Share My Personal Information".
- Pemeriksaan gambar browser menandai beberapa gambar kolase/kartu sebagai tidak tersedia di beberapa tampilan, meskipun foto dan muka kartu terlihat di screenshot; ini tidak diselidiki lebih lanjut.
- Hanya homepage dan kelima path yang terdaftar yang dikunjungi; tidak ada halaman lain di situs yang dicek.
- Durasi animasi apa pun tidak ditiming.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kartu tengah kolase ganti headline saat scroll | Scroll | Headline kartu putih tengah berubah ("Good work should pay off." → "But maybe that’s not always in the cards.") saat scroll — di replika headline berganti saat scroll | tidak tercatat | V |
| 2 | Kipas kartu remi berputar/menyebar lalu merata jadi grid | Scroll | Kipas 14 kartu berputar, menyebar lalu merata menjadi grid 2 baris × 7 — di replika kartu bertransformasi dari kipas ke grid saat scroll | 400ms cubic-bezier(.34,1.45,.64,1) (transform kartu .wheel-card) / 300ms ease (box-shadow); penyebaran kipas digerakkan scroll (GSAP), tanpa durasi waktu di CSS | V |
| 3 | Bar progres tipis tumbuh di atas viewport | Scroll | Bar progres tumbuh di sepanjang atas viewport saat scroll — di replika bar progres JS | tidak tercatat | V |
| 4 | Foto matahari terbenam masuk sebagai transisi | Scroll | Foto full-screen masuk (wipe) sebagai transisi — di replika panel berlabel masuk saat scroll | tidak tercatat | V |
| 5 | Gambar matahari terbenam diam vs video | Page load | Apakah gambar itu foto diam atau video tidak diketahui | 0 <video> di HTML mentah — foto diam terverifikasi | B |
| 6 | Isi menu hamburger ("Open menu") | Klik | Menu tidak dibuka, isinya tidak diketahui | 350ms ease (overlay fade, .menu__overlay) | B |
| 7 | 14 kartu fitur (klik) | Klik | Kartu tidak diklik/diuji | tidak tercatat | B |
| 8 | Tautan "Explore VXT" | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 9 | Form demo (kirim) | Submit | Form tidak diisi atau dikirim | tidak tercatat | B |
| 10 | Tautan "Privacy Policy" / "Cookies" / "Do Not Sell or Share My Personal Information" | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 11 | Efek hover | Hover | Efek hover tidak diuji | 400ms cubic-bezier(.34,1.45,.64,1) (transform) / 300ms ease (box-shadow) — .wheel-card | B |
| 12 | Loader | Page load | TIDAK ADA layar loader yang tertangkap (hanya status browser "Loading VantageGrid Studio showcase") | fade-out overlay 500ms ease (.hero__loading); wheel spin 12s linear infinite; dot 1.6s step-end infinite; durasi total tampil tidak tercatat | X |
| 13 | Video autoplay | Page load | TIDAK ADA video autoplay yang terkonfirmasi | 0 <video> di HTML mentah | X |
| 14 | Carousel auto-rotate | Page load | TIDAK ADA carousel yang berotasi otomatis | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 7 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vantagegridstudio.example — dicek terminal 27 Nov 2026, homepage 122.954 byte, CSS 0 file eksternal (situs Vite — semua CSS inline), 2 blok `<style>` inline, total 65.162 karakter.
- Font: PP Neue Montreal Book / SemiBold / BookItalic; woff2 `ppneuemontreal-book-DvK-x3VP.woff2`, `ppneuemontreal-semibold-CeJ5oJqU.woff2`, `PPNeueMontreal-BookItalic-qV1fWxQ7.woff2`.
- Warna token: navy #13193b, oranye #f05722, #fff, #f5f5f7; kartu pastel #FFF2C9, #F5C76B, #FFD0BC, #81B8A3, #89CFDB, #FFE8CD, #CAF3FE, #91E4C2.
- Prompt box / elemen utama: form demo (First name, Last name, Email, Firm name, Firm zip, Firm size, Phone, Business type, tombol "Get a demo") — tidak ada inline style transition di form; H1: TIDAK ADA tag `<h1>` di HTML mentah (heading hero dirender React).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Hero lockup reveal (logo) | 3,2s | ease-out | CSS (`hero-lockup-reveal`) |
  | Hero lockup wipe (logo shine) | 1,6s, 2× | linear | CSS (`hero-lockup-wipe`) |
  | Chevron "SCROLL TO LEARN MORE" | 3s infinite (delay 1s/2s) | ease-out | CSS (`hero-scroll-move`) |
  | Teks scroll (pulse) | 2s alternate infinite | linear | CSS (`hero-scroll-pulse`) |
  | Latar hero drift | 26s / 30s infinite (reverse) | ease-in-out | CSS (`bg-drift`) |
  | Loader: fade-out overlay | 500ms | ease | CSS (`.hero__loading`) |
  | Loader: wheel spin | 12s linear infinite | linear | CSS (`loading-wheel-spin`) |
  | Loader: dot | 1,6s step-end infinite | step-end | CSS (`loading-dot-2`) |
  | Mouse (ikon scroll) | 1,5s / 2s infinite | ease-in-out | CSS (`mouse-line` / `mouse-pulse`) |
  | Rotate gate tip | 2,4s infinite | ease-in-out | CSS (`rotate-gate-tip`) |
  | Kartu fitur (`.wheel-card`) | 400ms transform / 300ms box-shadow | cubic-bezier(.34,1.45,.64,1) / ease | CSS |
  | Menu overlay fade | 350ms | ease | CSS (`.menu__overlay`) |
  | Bar progres (`.timebar__fill`) | tanpa transition (lebar diatur JS scroll) | — | CSS |
- Layout & mobile: breakpoint max-width 480px / 768px / 900px / 1024px; radius tersering 999px (pill) lalu 8px; skala font `--fs-*`: 12px–96px; `prefers-reduced-motion: reduce` ada (11 aturan).
- Yang BELUM TERAMATI: durasi ganti headline kartu kolase (GSAP scroll-driven, tidak ada di CSS); durasi penyebaran kipas kartu ke grid (GSAP scroll-driven — hanya transition transform kartu 400ms yang terukur); durasi masuk foto matahari terbenam (GSAP, tidak ada di CSS); durasi total tampil loader (hanya fade-out 500ms yang terukur).
- Temuan (dicatat, tidak diubah sepihak): (1) **Loader ADA di code** — overlay `.hero__loading` fixed full-screen (z-index 9999, navy #13193b) dengan wheel spin 12s + dot 1,6s — tetapi observasi browser tidak menangkap layar loader (hanya status browser "Loading VantageGrid Studio showcase"). §8A baris 12 diisi nilai terukur ini; status (X) tidak diubah — perlu verifikasi ulang apakah loader memang tampil sepintas. (2) HTML mentah berisi 0 `<video>` — foto matahari terbenam terverifikasi sebagai foto diam.
