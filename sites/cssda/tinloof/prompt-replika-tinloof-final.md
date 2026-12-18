# PROMPT FINAL — REPLIKA Note & Type Craft

Bangun ulang website Note & Type Craft (https://notetypecraft.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu). Redirect /blog → /writing direplika dengan halaman redirect (meta-refresh); /contact direplika sebagai homepage "Work" dengan modal "Contact" yang terbuka.

# SPESIFIKASI REPLIKA — Note & Type Craft

- URL: https://notetypecraft.example
- Jenis situs: agensi desain dan pengembangan ("Note & Type Craft is a design and development agency.")
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Note & Type Craft
- URL: https://notetypecraft.example
- Jenis situs: agensi desain dan pengembangan ("Note & Type Craft is a design and development agency.")
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Work"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage "Work" + "Writing" live; halaman 404 untuk /pricing, /about, /careers; /blog redirect ke /writing; /contact membuka homepage "Work" dengan modal "Contact" di atasnya (live sebagai modal, bukan halaman standalone).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Work (homepage) | / | — |
| Writing | /writing | Nav "Writing" |
| Pricing | /pricing | Diketik langsung — 404 (teks "This page doesn't exist." / "Error code: 404" / tombol "Back to Work") |
| About | /about | Diketik langsung — 404; padanan live terdekat: panel Info "About" — "Note & Type Craft is a design and development agency." di homepage |
| Blog | /blog | Redirect ke /writing (live) |
| Contact | /contact | URL tetap "/contact", tetapi membuka homepage "Work" dengan modal/dialog "Contact" di atasnya — live sebagai modal |
| Careers | /careers | Diketik langsung — 404; padanan live terdekat: "hello@notetypecraft.example" di panel Info, dan kartu Work "Vega" / "A careers page you can play" |

Catatan peta situs:

- Tidak ada sign-in di situs dan tidak ada yang dicoba.
- Tidak ada footer tradisional; hanya kontrol tema kiri bawah dan "Imprint" kanan bawah. Tidak ada baris copyright yang terlihat.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama (tema terang) |
| Hitam | #111111 | Teks utama |
| Abu-abu | #6B7280 | Teks sekunder |
| Abu-abu terang | #F3F4F6 | Latar thumbnail kartu |
| Biru | #2563EB | Tautan aktif / aksen |

## §4. TIPOGRAFI

- Font sans-serif untuk navigasi, judul, dan isi (teramati).
- H1 "Work" / "Writing" besar dan tebal.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Layout tiga kolom: nav kiri, konten tengah (grid Work / daftar Writing), panel Info kanan.
- Tidak ada hero atau footer konvensional.
- Nav kiri: "Note & Type Craft", "Search", "Work", "Writing", "Contact", "Internal Projects", "Clients" (27 nama), lalu "Dark theme", "Light theme", "System theme".
- Panel Info kanan: "Info", "About", "Company", "Services", "Contact", "Socials", "Latest articles".

## §6. URUTAN SECTION PER HALAMAN

Work — homepage (https://notetypecraft.example):

1. Nav kiri — "Note & Type Craft", "Search", "Work", "Writing", "Contact", "Internal Projects", "Clients" (27 nama: "ARC Prize", "Ableton", "Brevo", "Brex", "Enroute" — "New", "FC Basel", "FastHTML", "Flying Blue", "Heavybit", "Helly Hansen", "Jennifer Fisher", "Mario Testino", "Mux", "Omnist", "Optro", "Pika", "Pritch", "Ramp", "Sanity", "Tessl", "Vega", "Vercel", "Vivenu", "Watershed", "Wayflyer", "Zego", "Zuru"), lalu "Dark theme", "Light theme", "System theme".
2. H1 "Work". Tidak ada subtext H1 dan tidak ada tombol hero.
3. Filter atas: "Featured", "Branding", "Engineering", "Design".
4. Grid Work, 10 kartu berurutan: "Enroute" / "Brand Identity"; "Ramp" / "Zero-Downtime Migration from Webflow"; "Pritch" / "Brand Identity"; "Vega" / "A careers page you can play"; "Enroute" / "Mobile App"; "Omnist" / "Brand Identity"; "Helly Hansen" / "60% Faster INP"; "Enroute" / "Online Store"; "Pritch" / "Store Relaunch"; "ARC Prize" / "ARC Arcade".
5. Panel Info kanan — "Info", "About" ("Note & Type Craft is a design and development agency."), "Company" ("Since 2020", "Fully remote", "25+ people"), "Services" ("Branding", "Design", "Engineering"), "Contact" ("hello@notetypecraft.example", "hello@notetypecraft.example"), "Socials" ("Are.na", "Instagram", "LinkedIn", "Twitter"), "Latest articles" ("Adjusting Typefaces for Dark Interfaces" / "Laura Csocsán" / "18 min read", "Behind Enroute's rebrand" / "Viktor Horváth and others" / "9 min read", "Deconstructing the Pritch Identity" / "Fred Heinsohn" / "12 min read").
6. Bawah kiri: kontrol tema; bawah kanan: "Imprint". Tidak ada footer tradisional dan tidak ada baris copyright yang terlihat.

Writing (/writing/): H1 "Writing"; subtext (panel Info): "Articles about branding, design, and engineering."; nav kiri menambah folder "Agency insights", "Behind-the-scenes", "Research", "Sanity"; hanya 3 artikel: "Adjusting Typefaces for Dark Interfaces", "Behind Enroute's rebrand", "Deconstructing the Pritch Identity".

## §7. PER SECTION

- Modal "Contact": dibuka dari nav "Contact" (URL tetap "/contact"). Field form verbatim: "Full name", "Email", "Budget", "< $50K", "$50K – $300K", "> $300K", "Start date", "ASAP", "In 1–2 months", "In 3+ months", "Provide an overview of your project", "Attach file", "Submit", "Close". Default yang terlihat tercentang: "$50K – $300K" dan "In 1–2 months". Tidak ada yang diketik atau dikirim.
- Harga: tidak ada harga, plan, atau mata uang untuk layanan/produk apa pun yang terlihat di homepage, halaman Writing, atau halaman 404. Satu-satunya string mirip uang: opsi budget modal Contact "< $50K", "$50K – $300K", "> $300K".
- Loader: tidak ada yang terlihat. Load awal dan kedua reload homepage langsung ke grid "Work".
- Video: tidak ada elemen video, player, kontrol play, autoplay, atau durasi yang teridentifikasi. Lima kartu Work dan satu kartu Writing ("Behind Enroute's rebrand") membawa gambar berlabel "Video thumbnail" — yaitu hanya gambar thumbnail; pemutaran tidak terverifikasi.
- Cookie banner: tidak ada yang terlihat di halaman mana pun yang dikunjungi. Pop-up: tidak ada yang terlihat.
- Kontrol "Search" dan "Show shortcuts" terlihat tapi tidak dibuka.

## §8. KOMPONEN & INTERAKSI

- Grid Work tengah bisa di-scroll (konten bergerak ke atas saat daftar di-scroll).
- Hover kartu "Enroute" / "Brand Identity" tidak menghasilkan perubahan yang terlihat di screenshot.
- Modal "Contact" (buka via nav "Contact"; tutup via "Close").
- Kontrol tema ("Dark theme" / "Light theme" / "System theme") — perilaku ganti tema belum terverifikasi.
- Filter ("Featured" / "Branding" / "Engineering" / "Design") — perilaku filter belum terverifikasi.
- Tidak ada carousel, marquee, counter, fade, typing, atau gerakan lain yang teramati.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scroll grid Work tengah | Scroll | Konten grid Work tengah bergerak ke atas saat daftar di-scroll | tidak tercatat | V |
| 2 | Hover kartu "Enroute" / "Brand Identity" | Hover | Hover tidak menghasilkan perubahan yang terlihat di screenshot | tidak tercatat | V |
| 3 | Halaman proyek individual (10 kartu Work) | Klik kartu | Halaman proyek individual tidak dibuka saat observasi | tidak tercatat | B |
| 4 | Halaman klien individual (27 nama) | Klik nama klien | Halaman klien individual tidak dibuka saat observasi | tidak tercatat | B |
| 5 | Halaman artikel individual (3 artikel) | Klik artikel | Halaman artikel individual tidak dibuka saat observasi | tidak tercatat | B |
| 6 | Ekspansi "Internal Projects" | Klik | Ekspansi "Internal Projects" tidak dibuka/diuji | tidak tercatat | B |
| 7 | Konten "Imprint" | Klik | Konten "Imprint" tidak dibuka/diuji | tidak tercatat | B |
| 8 | Kontrol "Search" | Klik | Search tidak dibuka/diuji | tidak tercatat | B |
| 9 | Dialog "Show shortcuts" | Klik | Dialog "Show shortcuts" tidak dibuka/diuji | tidak tercatat | B |
| 10 | Ganti tema "Dark theme" / "Light theme" / "System theme" | Klik kontrol tema | Ganti tema tidak diuji; perilaku tema belum terverifikasi | tidak tercatat | B |
| 11 | Link filter "Featured" / "Branding" / "Engineering" / "Design" | Klik filter | Filter tidak diklik/diuji | tidak tercatat | B |
| 12 | Folder Writing ("Agency insights", "Behind-the-scenes", "Research", "Sanity") | Klik folder | Folder Writing tidak dibuka/diuji | tidak tercatat | B |
| 13 | Link sosial "Are.na" / "Instagram" / "LinkedIn" / "Twitter" | Klik link | Link sosial tidak diklik/diuji | tidak tercatat | B |
| 14 | Submit form kontak | Isi + klik "Submit" | Form tidak diisi atau dikirim saat observasi | tidak tercatat | B |
| 15 | Pemutaran video (thumbnail "Video thumbnail") | Klik thumbnail | Pemutaran video tidak terverifikasi; hanya gambar thumbnail | tidak tercatat | B |
| 16 | Loader / preloader muncul | Page load | TIDAK ADA loader — load awal dan kedua reload homepage langsung ke grid "Work"; tidak ada teks preloader, animasi logo, atau spinner | tidak tercatat | X |
| 17 | Video muncul | Page load / scroll | TIDAK ADA video embedded — hanya gambar berlabel "Video thumbnail" | tidak tercatat | X |
| 18 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel yang teramati | tidak tercatat | X |
| 19 | Marquee bergerak | Otomatis | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 20 | Counter animasi | Scroll | TIDAK ADA animasi counter yang teramati | tidak tercatat | X |
| 21 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 22 | Fade ber-timing | Page load / scroll | TIDAK ADA fade ber-timing yang teramati | tidak tercatat | X |

Documented: 2 movement(s). Not observed: 20 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://notetypecraft.example — dicek terminal 27 Nov 2026, homepage 1.449.489 byte, CSS 1 file, total 112.492 karakter (base-layout.5VH3umqg.css) + 9 blok `<style>` inline, total 3.255 karakter.
- Font: "ABC Oracle" (Oracle Variable, woff2 ABCOracleVariable.woff2) + "Oracle Mono Variable" (woff2 ABCOracleMonoVariable.woff2).
- Warna token: #fffaf2 (krem, 8×), #000, #1a1a1a, aksen merah #c9000d, #666, #999.
- Prompt box / elemen utama: H1 `<h1 class="sr-only">Work</h1>` (hanya screen-reader, konsisten dengan observasi); grid grid-cols-1 / md:grid-cols-2; sidebar kiri dengan spring-duration-300 (0.3s) + spring-bounce-10.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Sidebar mengambang nav[data-floating-sidebar] (transform + opacity + filter) | 0.3s | cubic-bezier(.5,1,.89,1) | base-layout.css |
  | Kontrol video .tl-video-controls (opacity) | 0.3s | cubic-bezier(.22,.61,.36,1) | base-layout.css — TIDAK ADA di homepage (halaman proyek) |
  | Slot Pritch pritch-slot-in/out | 0.35s, delay 0.25s | ease-out | base-layout.css — halaman proyek Pritch |
  | References references-fade-in | 0.95s | cubic-bezier(.15,.42,0,.97) | base-layout.css — halaman references |
  | Sidenote .pt-sidenote (opacity + transform) | 0.5s | cubic-bezier(.22,.61,.36,1) | base-layout.css — halaman proyek |
  | Pasangan gelap .tl-pair-dark (opacity) | 0.45s | cubic-bezier(.22,.61,.36,1) | base-layout.css — halaman proyek |
- Layout & mobile: breakpoint min-width 48rem (768px), 992px, 40rem, 64rem, 80rem (mobile-first); radius tersering 2px; font-size tersering 14px; prefers-reduced-motion ada (7 aturan).
- Yang BELUM TERAMATI: durasi scroll grid Work, hover kartu Work, ganti tema, modal Contact, Search, dan dialog shortcuts — tidak ada transisi untuk gerakan-gerakan itu di CSS homepage. Tidak ada satu pun aturan :hover dengan transition di CSS.
- Catatan: HTML mentah mengandung 6 elemen `<video loop muted playsInline preload="metadata">` (src cdn.krud.app) — BERBEDA dari observasi browser batch 43 yang mencatat tidak ada elemen `<video>` di homepage (kartu hanya berlabel "Video thumbnail"). Perlu verifikasi ulang saat observasi berikutnya, bukan keputusan sepihak di sini.

## §9. ALUR

- Menghubungi: klik "Contact" → modal "Contact" terbuka di atas homepage "Work" → isi form (tidak diuji) → klik "Submit" (tidak diuji) → tutup via "Close".
- Membaca artikel: klik "Writing" → /writing/ → klik artikel (tidak dibuka).
- Melihat karya: klik kartu Work (tidak dibuka).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada hero atau footer konvensional; tidak ada baris copyright; tidak ada halaman pricing, about, atau careers live (semua 404); tidak ada harga/plan/mata uang; tidak ada loader; tidak ada video embedded; tidak ada cookie banner/pop-up; tidak ada carousel, marquee, counter, fade, atau efek typing.

## §12. YANG BELUM PASTI

- Halaman proyek individual (semua 10 kartu Work), halaman klien individual (semua 27 nama), halaman artikel individual (semua 3), ekspansi "Internal Projects", konten "Imprint", "Search", dialog "Show shortcuts", ganti tema, link filter, folder Writing, link sosial, pengiriman form kontak, pemutaran video, dan layout mobile tidak diklik/dibuka/diuji.
- Lima kartu Work mana yang berlabel "Video thumbnail" tidak tercatat persis saat observasi.
- Durasi animasi tidak dicatat (tidak ada gerakan ber-timing yang teramati).
- Tampilan mobile/responsive tidak terverifikasi.
