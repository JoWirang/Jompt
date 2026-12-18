# PROMPT FINAL — REPLIKA Henrik Solberg 92

Bangun ulang website Henrik Solberg 92 (https://henriksolberg92.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag <video> — video asli diganti panel berlabel animasi, bukan tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu).

# SPESIFIKASI REPLIKA — Henrik Solberg 92

- URL: https://henriksolberg92.example
- Jenis situs: portfolio personal (content/UX designer — narrative, systems, AI tooling)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Henrik Solberg 92
- URL: https://henriksolberg92.example
- Jenis situs: portfolio personal — content/UX designer yang bekerja di narrative, systems, dan AI tooling ("narrative · systems · ai tooling")
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Henrik Solberg 92"

## §2. PETA SITUS

Situs SATU HALAMAN (homepage, presentasi scroll-snap enam section) + halaman 404 putih polos untuk semua sub-path standar.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Diketik langsung — 404 putih polos: H1 "404", H2 "This page could not be found.", tanpa tombol, link, atau navigasi |
| About | /about | Diketik langsung — 404 yang sama; padanan live terdekat: homepage section 6 (résumé) |
| Blog | /blog | Diketik langsung — 404 yang sama; padanan live terdekat: homepage |
| Contact | /contact | Diketik langsung — 404 yang sama; tidak ada contact form; padanan live terdekat: homepage section 6 ("hello@henriksolberg92.example", "LinkedIn", "X") |
| Careers | /careers | Diketik langsung — 404 yang sama; padanan live terdekat: homepage |

Catatan peta situs:

- Tidak ada halaman internal lain yang live.
- Tidak ada sign-in di situs dan tidak ada yang dicoba.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman |
| Hitam | #111111 | Teks utama, judul section aktif |
| Abu-abu | #9CA3AF | Subtitle / judul section tidak aktif |
| Hijau | #00D54B | Layar Cash App hijau solid di video ponsel |

## §4. TIPOGRAFI

- Font display: sans-serif tebal (teramati) untuk judul section.
- Font isi: sans-serif (teramati), berat regular.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage: presentasi scroll-snap vertikal enam section full-screen; kolom kiri tetap (nama, tagline, enam titik navigasi, judul section aktif hitam + subtitle abu-abu); kolom kanan berisi konten per section; video mockup ponsel di tengah; kiri bawah setiap slide: "Built with Claude · Codex · Vercel".
- Tidak ada bar header atas. Tidak ada footer konvensional atau teks copyright.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://henriksolberg92.example) — 6 section scroll-snap:

1. "Henrik Solberg 92" / "Work" (hero; kanan: "Language is the interface." dan "I design systems that shape how products communicate.")
2. "Cash App" / "Cash App Green" — "Principal Content Designer", "{01}", "Block · Cash App", "2025–Present"
3. "Apple" / "Play-by-Play" — "Contract UX Writer", "{02}", "Apple", "2024–2025"
4. "Tempo" / "Readiness Score" — "Staff Content Designer", "{03}", "Tempo", "2021–2024"
5. "Runway" / "App concept" — "Product design", "{04}", "Self made", "2026"
6. "Resume" — tombol "Download ↓" + halaman résumé lengkap

## §7. PER SECTION

### §7.1 Kolom kiri (tetap di semua slide)

- "Henrik Solberg 92", "narrative · systems · ai tooling", enam titik ("Go to section 1" sampai "Go to section 6"), lalu judul section saat ini berwarna hitam dengan subtitle abu-abu.
- Kiri bawah di setiap slide: "Built with Claude · Codex · Vercel".

### §7.2 Section 1 — Henrik Solberg 92 / Work

- H1: "Henrik Solberg 92", subtitle: "Work".
- Kanan: "Language is the interface." dan "I design systems that shape how products communicate."
- Tidak ada tombol call-to-action hero yang terlihat.

### §7.3 Section 2 — Cash App / Cash App Green

- "Cash App" / "Cash App Green" — "Principal Content Designer", "{01}", "Block · Cash App", "2025–Present".
- "Led narrative and product language for a new banking benefits program centered on the Cash App Card".
- Fokus: "Narrative systems", "Product language", "Financial experience".
- Dampak: "+6.2M active customers since launch", "22% program growth year over year", "#1 on trending on X".

### §7.4 Section 3 — Apple / Play-by-Play

- "Apple" / "Play-by-Play" — "Contract UX Writer", "{02}", "Apple", "2024–2025".
- "Designed language for real-time play-by-play features that highlight scoring drives and key moments."
- Dampak: "Highlighted by TechCrunch following launch".

### §7.5 Section 4 — Tempo / Readiness Score

- "Tempo" / "Readiness Score" — "Staff Content Designer", "{03}", "Tempo", "2021–2024".
- "Designed the conversational voice and readiness scoring system for Tempo's AI strength coach."
- Dampak: "+36% member workouts", "TIME Best Inventions of the Year".

### §7.6 Section 5 — Runway / App concept

- "Runway" / "App concept" — "Product design", "{04}", "Self made", "2026".
- "A smarter way to manage the mess of getting hired. Runway connects to email and calendar, tracks eve…" (terpotong di observasi).
- Proses: "Designed in figma", "Planned with claude", "Built with codex", "Managed in xcode", "GITHUB", link "github.com/feasdog/Runway" (destinasi tidak dibuka).

### §7.7 Section 6 — Resume

- Tombol "Download ↓" (destinasi/file tidak dicek).
- Halaman résumé lengkap: "Henrik Solberg 92", "narrative · systems · ai tooling", "oakland, ca", "hello@henriksolberg92.example", "240.505.0617", "henriksolberg92.example"; peran di Kiosk, Block/Cash App, Apple, Tempo, eBay, TripAdvisor; "craft", "ai", "industries", "outside of work", "education".
- Blok footer/kontak terdekat: "OPEN TO", "Full-time", "Contract", "CONTACT", "hello@henriksolberg92.example", "LinkedIn", "X".

### §7.8 Halaman 404 (/pricing, /about, /blog, /contact, /careers)

- Halaman putih polos: H1 "404", H2 "This page could not be found.", tanpa tombol, link, atau form.

## §8. KOMPONEN & INTERAKSI

- Scroll-snap vertikal: scroll kecil maju satu section; scroll besar melompati section.
- Enam titik navigasi kiri ("Go to section 1" sampai "Go to section 6").
- Video mockup ponsel di tengah: autoplay tanpa suara; berganti klip rekaman layar aplikasi (listing eBay, Tempo, layar Cash App hijau solid, klip Apple Sports/Cash App); spinner melingkar kecil di tengah layar ponsel hitam saat buffering, lalu video diputar; tidak ada durasi di layar, progress bar, atau kontrol play/pause yang terbaca jelas.
- Angka dolar yang terlihat hanya di dalam rekaman layar ponsel, bukan harga situs: "$199.99", "$239.99", "$59.99", "$219.99", "+ $14.95 eBay shipping", "$789.13", "$320.00".
- Tidak ada cookie banner, pop-up, modal, atau form di situs ini.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Transisi slide scroll-snap vertikal | Scroll | Enam section full-screen berganti (scroll kecil maju satu section; scroll besar melompati section) | tidak tercatat | V |
| 2 | Video ponsel autoplay berganti klip | Otomatis | Video mockup ponsel di tengah autoplay tanpa suara; berganti rekaman layar aplikasi (listing eBay, Tempo, layar Cash App hijau solid, klip Apple Sports/Cash App) | autoplay + muted + loop + playsInline (terverifikasi di HTML — 5 video proyek); durasi klip tidak tercatat | V |
| 3 | Kolom teks kiri/kanan berubah per section | Scroll | Judul section dan kolom kanan berubah mengikuti section yang aktif | 500ms ease (opacity + transform, kolom teks kiri, inline style) | V |
| 4 | Spinner buffering di layar ponsel | Page load / buffering | Spinner melingkar kecil di tengah layar ponsel hitam saat video buffering, lalu video diputar | 900ms linear infinite (videoLoadingSpin, CSS) | V |
| 5 | Tombol "Download ↓" | Klik tombol | Destinasi/file tidak dicek saat observasi | 200ms ease (color, link Download, inline style) | B |
| 6 | Link "LinkedIn", "X", "github.com/feasdog/Runway" | Klik link | Destinasi tidak dibuka saat observasi | tidak tercatat | B |
| 7 | Enam titik section (dots) | Klik titik | Titik di luar yang dipakai untuk navigasi tidak diuji | 350ms ease (all, tombol titik section, inline style) | B |
| 8 | Hover states | Hover | Belum terverifikasi — efek hover tidak diuji | tidak tercatat | B |
| 9 | Durasi per video; satu reel vs video proyek terpisah | Otomatis | Durasi persis tidak terverifikasi; apakah ponsel hero menampilkan satu reel atau video proyek terpisah tidak terverifikasi | tidak tercatat | B |
| 10 | Loader / preloader full-page muncul | Page load | TIDAK ADA loader/preloader full-page; teks homepage langsung ter-render di kedua reload | tidak tercatat | X |
| 11 | Cookie banner / pop-up / modal / form muncul | Page load | TIDAK ADA cookie banner, pop-up, modal, atau form di homepage maupun halaman 404 | tidak tercatat | X |
| 12 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 13 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini (navigasi memakai scroll-snap, bukan carousel) | tidak tercatat | X |
| 14 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 15 | Efek typing / fade | Page load | TIDAK ADA efek typing atau fade yang teramati jelas | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 11 movement(s).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://henriksolberg92.example — dicek terminal 27 Nov 2026, homepage 51.514 byte, CSS 1 file, total 1.453 karakter.
- Font: GeistSans / Geist Variable (weight 100–900, font-display swap); file woff2 `Geist_Variable-s.p.92592eb2.woff2`; fallback Arial.
- Warna token: --bg #f5f4f1; --text-primary #1a1a1a; --text-muted #999; --text-subtle #ccc; --frame #0d0d0d.
- Prompt box / elemen utama: tidak ada form/prompt box. Scroll-snap: `scroll-snap-type: y mandatory` (mobile-layout), `scroll-snap-align: start`, `scroll-snap-stop: always` (CSS).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Kolom teks kiri berubah per section | 500ms | ease (opacity + transform) | inline style, kolom teks kiri |
  | Judul/section (opacity) | 500ms | ease | inline style |
  | Tombol titik section (dots) | 350ms | ease (all) | inline style, button "Go to section N" |
  | Panel detail bawah (slide-up) | 320ms | ease (transform) | inline style |
  | Overlay video (background) | 280ms | ease | inline style |
  | Spinner buffering video | 900ms | linear infinite (videoLoadingSpin) | CSS |
  | Chevron mobile (pulse + halo) | 2.2s | ease-in-out infinite | inline style (mobileChevronPulse / mobileChevronHaloPulse, CSS) |
  | Link "Download ↓" (warna) | 200ms | ease (color) | inline style |
  | Indikator titik video | 300ms | ease (all) | inline style |
  | Spinner video (opacity) | 220ms | ease | inline style |
- Layout & mobile: H1 24px, weight 600, line-height 1.2, letter-spacing -0.01em; grid desktop 20% / 55% / 25%, padding 52px 48px; breakpoint 768px (desktop ≥768px, mobile ≤767px, mobile-layout scroll-snap); tidak ada prefers-reduced-motion.
- Yang BELUM TERAMATI: durasi transisi slide scroll-snap itu sendiri tidak ada di code (scroll-snap-type tidak membawa durasi; tidak ada scroll-behavior); durasi tiap klip video tidak ada di code (hanya atribut autoplay/loop/muted/playsInline); hover states umum tidak terpetakan ke satu nilai. Video: 9 elemen <video> di HTML mentah, semua autoplay + loop + muted + playsInline (5 video proyek: intro.mp4, Cash App Green, Play-by-play, Tempo Readiness, Runway — 4 di antaranya duplikat untuk layout mobile/desktop).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Navigasi section: scroll (snap) atau klik titik navigasi kiri.
- Résumé: section 6 → tombol "Download ↓" (destinasi/file tidak dicek).
- Kontak: section 6 — "hello@henriksolberg92.example", "LinkedIn", "X" (destinasi tidak dibuka).
- Tidak ada form, pencarian, akun, atau checkout di situs ini.

## §10. RESPONSIF

- Observasi hanya desktop (1919×998). Layout tablet/mobile tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada bar header atas.
- Tidak ada tombol CTA hero.
- Tidak ada harga, plan, atau mata uang situs (situs tidak menjual apa pun).
- Tidak ada loader/preloader full-page.
- Tidak ada cookie banner, pop-up, modal, atau form.
- Tidak ada footer konvensional atau teks copyright.
- Tidak ada halaman pricing/about/blog/contact/careers live; tidak ada sign-in.

## §12. YANG BELUM PASTI

- "Download ↓" (destinasi/file tidak dicek); link "LinkedIn", "X" dan "github.com/feasdog/Runway" (destinasi tidak dibuka); enam titik section di luar yang dipakai untuk navigasi; hover states; durasi per video yang persis dan apakah ponsel hero menampilkan satu reel atau video proyek terpisah; layout mobile/tablet; alur pencarian, akun, atau checkout apa pun (tidak ada yang terlihat); dan apa pun di balik halaman 404.
- Teks deskripsi Runway terpotong di observasi ("tracks eve…") — replika menulis seperti tertulis dengan catatan terpotong.
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
- Layout tablet/mobile tidak terverifikasi.
